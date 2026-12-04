#!/usr/bin/env python3
"""Servidor HTTP multithread e API REST + SQLite para o Letrinhas multi-usuário."""

import argparse
from datetime import datetime, timedelta, timezone
import hashlib
import hmac
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import mimetypes
import os
from pathlib import Path
import re
import secrets
import signal
import socket
import sqlite3
import threading
import time
import urllib.parse

ROOT = Path(__file__).resolve().parent

APP_VERSION_RE = re.compile(
    r'<meta\s+name=["\']app-version["\']\s+content=["\']([^"\']+)["\']',
    re.IGNORECASE,
)


def read_app_version():
    try:
        html = (ROOT / 'index.html').read_text(encoding='utf-8')
    except OSError:
        return '1.0.0'
    match = APP_VERSION_RE.search(html)
    return match.group(1).strip() if match else '1.0.0'


APP_VERSION = read_app_version()

STARTER_AVATAR_IDS = (
    'gato', 'pato', 'sapo', 'coruja', 'tucano', 'zebra',
    'macaco', 'peixe', 'urso', 'lobo', 'foca', 'vaca',
)
UNLOCKABLE_AVATARS = {
    'coelho': 5,
    'abelha': 10,
    'girafa': 15,
    'baleia': 20,
    'leao': 30,
    'tigre': 40,
    'jacare': 50,
    'tubarao': 60,
    'foguete': 70,
    'raposa': 80,
    'panda': 90,
    'unicornio': 100,
}
AVATAR_IDS = STARTER_AVATAR_IDS + tuple(UNLOCKABLE_AVATARS.keys())
THEME_UNLOCKS = {
    'sol': 0,
    'floresta': 8,
    'oceano': 18,
    'doces': 32,
    'espaco': 50,
    'arco-iris': 75,
}
VALID_THEMES = tuple(THEME_UNLOCKS.keys())
VALID_MODES = (
    'missing-letter',
    'missing-syllable',
    'build-word',
    'build-syllables',
    'read-match',
    'sound-hunt',
    'dictation',
    'mini-phrases',
)
VALID_CATEGORIES = ('todos', 'animais', 'comidas', 'objetos', 'natureza')
VALID_LEVELS = ('todos', '1', '2', '3')
DEFAULT_SETTINGS = {
    'vowelColors': True,
    'lowercase': False,
    'extraLetters': False,
    'soundEnabled': True,
    'autoSpeak': False,
    'selectedCategory': 'todos',
    'selectedLevel': 'todos',
    'theme': 'sol',
}

PIN_RE = re.compile(r'^\d{4}$')
WORD_ID_RE = re.compile(r'^[a-z0-9_-]{1,40}$')
AUDIO_EXTS = {'.mp3', '.ogg', '.wav', '.m4a', '.webm'}
MAX_BODY_BYTES = 64 * 1024
MAX_IMPORT_WORDS = 200
STAT_MAX = 99
PARENT_SESSION_TTL_SECONDS = 15 * 60
DASHBOARD_WEEKS = 8
HARDEST_LIMIT = 5
PARENT_LIMITER_KEY = '__parent__'
PIN_MAX_FAILS = 5
PIN_WINDOW_SECONDS = 60.0
SESSION_TTL_DAYS = 30
PBKDF2_ITERATIONS = 120000

mimetypes.add_type('application/javascript; charset=utf-8', '.js')
mimetypes.add_type('text/css; charset=utf-8', '.css')


def utc_now_iso():
    return datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.%fZ')


def session_cutoff_iso():
    cutoff = datetime.now(timezone.utc) - timedelta(days=SESSION_TTL_DAYS)
    return cutoff.strftime('%Y-%m-%dT%H:%M:%S.%fZ')


def hash_pin(pin, salt_hex=None):
    if salt_hex is None:
        salt_hex = secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac(
        'sha256',
        pin.encode('utf-8'),
        bytes.fromhex(salt_hex),
        PBKDF2_ITERATIONS,
    ).hex()
    return salt_hex, digest


def verify_pin(pin, salt_hex, expected_hash):
    if not salt_hex or not expected_hash or not isinstance(pin, str):
        return False
    _, computed = hash_pin(pin, salt_hex)
    return hmac.compare_digest(computed, expected_hash)


def normalize_settings(raw, base=None):
    out = dict(base if base is not None else DEFAULT_SETTINGS)
    if not isinstance(raw, dict):
        return out
    for key in ('vowelColors', 'lowercase', 'extraLetters', 'soundEnabled', 'autoSpeak'):
        if isinstance(raw.get(key), bool):
            out[key] = raw[key]
    cat = raw.get('selectedCategory')
    if isinstance(cat, str) and cat in VALID_CATEGORIES:
        out['selectedCategory'] = cat
    lvl = raw.get('selectedLevel')
    if isinstance(lvl, str) and lvl in VALID_LEVELS:
        out['selectedLevel'] = lvl
    theme = raw.get('theme')
    if isinstance(theme, str) and theme in VALID_THEMES:
        out['theme'] = theme
    return out


class ApiError(Exception):
    def __init__(self, status, message):
        super().__init__(message)
        self.status = status
        self.message = message


class PinRateLimiter:
    """Rate limiter em memória por (client_ip, profile_id)."""

    def __init__(self, max_fails=PIN_MAX_FAILS, window_seconds=PIN_WINDOW_SECONDS):
        self.max_fails = max_fails
        self.window_seconds = window_seconds
        self._lock = threading.Lock()
        self._failures = {}

    def _prune(self, key, now):
        items = self._failures.get(key)
        if not items:
            return []
        cutoff = now - self.window_seconds
        items = [t for t in items if t > cutoff]
        if items:
            self._failures[key] = items
        else:
            self._failures.pop(key, None)
        return items

    def is_blocked(self, client_ip, profile_id):
        key = (client_ip, profile_id)
        now = time.monotonic()
        with self._lock:
            items = self._prune(key, now)
            return len(items) >= self.max_fails

    def record_failure(self, client_ip, profile_id):
        key = (client_ip, profile_id)
        now = time.monotonic()
        with self._lock:
            items = self._prune(key, now)
            items.append(now)
            self._failures[key] = items

    def clear(self, client_ip, profile_id):
        key = (client_ip, profile_id)
        with self._lock:
            self._failures.pop(key, None)


class Database:
    """Camada SQLite thread-safe com WAL e escrita serializada."""

    def __init__(self, db_path):
        self.db_path = Path(db_path)
        self.db_path.parent.mkdir(parents=True, exist_ok=True)
        self.write_lock = threading.Lock()
        self.parent_sessions = {}
        self.parent_lock = threading.Lock()
        self._init_schema()

    def connect(self):
        conn = sqlite3.connect(
            str(self.db_path),
            timeout=5.0,
            isolation_level=None,
            check_same_thread=False,
        )
        conn.row_factory = sqlite3.Row
        conn.execute('PRAGMA journal_mode=WAL;')
        conn.execute('PRAGMA foreign_keys=ON;')
        conn.execute('PRAGMA busy_timeout=5000;')
        return conn

    def _init_schema(self):
        with self.write_lock:
            conn = self.connect()
            try:
                conn.execute('BEGIN IMMEDIATE')
                conn.execute(
                    '''
                    CREATE TABLE IF NOT EXISTS profiles (
                        id TEXT PRIMARY KEY,
                        name TEXT NOT NULL,
                        avatar TEXT NOT NULL,
                        pin_salt TEXT,
                        pin_hash TEXT,
                        settings_json TEXT NOT NULL,
                        created_at TEXT NOT NULL,
                        updated_at TEXT NOT NULL
                    )
                    '''
                )
                conn.execute(
                    '''
                    CREATE TABLE IF NOT EXISTS profile_progress (
                        profile_id TEXT NOT NULL,
                        word_id TEXT NOT NULL,
                        modes_json TEXT NOT NULL,
                        count INTEGER NOT NULL DEFAULT 1,
                        updated_at TEXT NOT NULL,
                        PRIMARY KEY (profile_id, word_id),
                        FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
                    )
                    '''
                )
                conn.execute(
                    '''
                    CREATE TABLE IF NOT EXISTS word_stats (
                        profile_id TEXT NOT NULL,
                        word_id TEXT NOT NULL,
                        errors INTEGER NOT NULL DEFAULT 0,
                        hints INTEGER NOT NULL DEFAULT 0,
                        updated_at TEXT NOT NULL,
                        PRIMARY KEY (profile_id, word_id),
                        FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
                    )
                    '''
                )
                conn.execute(
                    '''
                    CREATE TABLE IF NOT EXISTS app_settings (
                        key TEXT PRIMARY KEY,
                        value TEXT NOT NULL
                    )
                    '''
                )
                conn.execute(
                    '''
                    CREATE TABLE IF NOT EXISTS activity_log (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        profile_id TEXT NOT NULL,
                        kind TEXT NOT NULL,
                        word_id TEXT NOT NULL,
                        mode TEXT,
                        created_at TEXT NOT NULL,
                        FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
                    )
                    '''
                )
                conn.execute(
                    'CREATE INDEX IF NOT EXISTS idx_activity_profile_time ON activity_log(profile_id, created_at)'
                )
                conn.execute(
                    '''
                    CREATE TABLE IF NOT EXISTS sessions (
                        token TEXT PRIMARY KEY,
                        profile_id TEXT NOT NULL,
                        created_at TEXT NOT NULL,
                        last_seen_at TEXT NOT NULL,
                        FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
                    )
                    '''
                )
                conn.execute(
                    'CREATE INDEX IF NOT EXISTS idx_sessions_profile ON sessions(profile_id)'
                )
                conn.execute(
                    'CREATE INDEX IF NOT EXISTS idx_progress_profile ON profile_progress(profile_id)'
                )
                conn.execute(
                    'DELETE FROM sessions WHERE last_seen_at < ?',
                    (session_cutoff_iso(),),
                )
                conn.execute('COMMIT')
            except Exception:
                conn.execute('ROLLBACK')
                raise
            finally:
                conn.close()

    def _extract_theme(self, settings_json):
        try:
            raw = json.loads(settings_json)
            theme = raw.get('theme') if isinstance(raw, dict) else None
            if isinstance(theme, str) and theme in VALID_THEMES:
                return theme
        except Exception:
            pass
        return 'sol'

    def _format_profile(self, row):
        return {
            'id': row['id'],
            'name': row['name'],
            'avatar': row['avatar'],
            'theme': self._extract_theme(row['settings_json']),
            'hasPin': bool(row['pin_hash']),
            'updatedAt': row['updated_at'],
        }

    def _load_profile_data(self, conn, profile_row):
        try:
            raw_settings = json.loads(profile_row['settings_json'])
        except Exception:
            raw_settings = {}
        settings = normalize_settings(raw_settings)

        rows = conn.execute(
            'SELECT word_id, modes_json, count FROM profile_progress WHERE profile_id = ?',
            (profile_row['id'],),
        ).fetchall()

        unlocked = {}
        for r in rows:
            try:
                modes = json.loads(r['modes_json'])
                if not isinstance(modes, list):
                    modes = []
            except Exception:
                modes = []
            unlocked[r['word_id']] = {
                'modes': [m for m in modes if m in VALID_MODES],
                'count': int(r['count']) if r['count'] is not None else 1,
            }

        stats = {}
        stat_rows = conn.execute(
            'SELECT word_id, errors, hints FROM word_stats WHERE profile_id = ?',
            (profile_row['id'],),
        ).fetchall()
        for r in stat_rows:
            errors = int(r['errors'] or 0)
            hints = int(r['hints'] or 0)
            if errors > 0 or hints > 0:
                stats[r['word_id']] = {'errors': errors, 'hints': hints}

        return {'unlocked': unlocked, 'settings': settings, 'stats': stats}

    def list_profiles(self):
        conn = self.connect()
        try:
            rows = conn.execute(
                '''
                SELECT
                    p.id, p.name, p.avatar, p.pin_hash, p.settings_json, p.updated_at,
                    COUNT(pp.word_id) AS unlocked_count
                FROM profiles p
                LEFT JOIN profile_progress pp ON pp.profile_id = p.id
                GROUP BY p.id
                ORDER BY p.updated_at DESC, p.created_at DESC
                '''
            ).fetchall()
            return [
                {
                    'id': r['id'],
                    'name': r['name'],
                    'avatar': r['avatar'],
                    'theme': self._extract_theme(r['settings_json']),
                    'hasPin': bool(r['pin_hash']),
                    'unlockedCount': int(r['unlocked_count'] or 0),
                    'updatedAt': r['updated_at'],
                }
                for r in rows
            ]
        finally:
            conn.close()

    def create_profile(self, name, avatar, pin=None):
        profile_id = secrets.token_hex(8)
        token = secrets.token_urlsafe(32)
        now = utc_now_iso()
        pin_salt, pin_hash = (None, None)
        if pin:
            pin_salt, pin_hash = hash_pin(pin)
        settings_json = json.dumps(DEFAULT_SETTINGS)

        with self.write_lock:
            conn = self.connect()
            try:
                conn.execute('BEGIN IMMEDIATE')
                conn.execute(
                    '''
                    INSERT INTO profiles (
                        id, name, avatar, pin_salt, pin_hash,
                        settings_json, created_at, updated_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                    ''',
                    (profile_id, name, avatar, pin_salt, pin_hash, settings_json, now, now),
                )
                conn.execute(
                    '''
                    INSERT INTO sessions (token, profile_id, created_at, last_seen_at)
                    VALUES (?, ?, ?, ?)
                    ''',
                    (token, profile_id, now, now),
                )
                conn.execute('COMMIT')
                row = conn.execute(
                    'SELECT * FROM profiles WHERE id = ?',
                    (profile_id,),
                ).fetchone()
                return {
                    'token': token,
                    'profile': self._format_profile(row),
                    'data': {'unlocked': {}, 'settings': dict(DEFAULT_SETTINGS), 'stats': {}},
                }
            except Exception:
                conn.execute('ROLLBACK')
                raise
            finally:
                conn.close()

    def select_profile(self, profile_id, pin, client_ip, limiter):
        conn = self.connect()
        try:
            row = conn.execute(
                'SELECT * FROM profiles WHERE id = ?',
                (profile_id,),
            ).fetchone()
        finally:
            conn.close()

        if not row:
            raise ApiError(404, 'Perfil não encontrado.')

        if row['pin_hash']:
            if limiter.is_blocked(client_ip, profile_id):
                raise ApiError(429, 'Muitas tentativas. Espere um minutinho e tente de novo.')
            if not verify_pin(pin or '', row['pin_salt'], row['pin_hash']):
                limiter.record_failure(client_ip, profile_id)
                raise ApiError(403, 'PIN incorreto. Tente de novo!')
            limiter.clear(client_ip, profile_id)

        token = secrets.token_urlsafe(32)
        now = utc_now_iso()
        cutoff = session_cutoff_iso()

        with self.write_lock:
            conn = self.connect()
            try:
                conn.execute('BEGIN IMMEDIATE')
                row = conn.execute(
                    'SELECT * FROM profiles WHERE id = ?',
                    (profile_id,),
                ).fetchone()
                if not row:
                    raise ApiError(404, 'Perfil não encontrado.')
                conn.execute('DELETE FROM sessions WHERE last_seen_at < ?', (cutoff,))
                conn.execute(
                    '''
                    INSERT INTO sessions (token, profile_id, created_at, last_seen_at)
                    VALUES (?, ?, ?, ?)
                    ''',
                    (token, profile_id, now, now),
                )
                conn.execute(
                    'UPDATE profiles SET updated_at = ? WHERE id = ?',
                    (now, profile_id),
                )
                data = self._load_profile_data(conn, row)
                conn.execute('COMMIT')
                row_dict = dict(row)
                row_dict['updated_at'] = now
                return {
                    'token': token,
                    'profile': self._format_profile(row_dict),
                    'data': data,
                }
            except ApiError:
                conn.execute('ROLLBACK')
                raise
            except Exception:
                conn.execute('ROLLBACK')
                raise
            finally:
                conn.close()

    def _require_session(self, conn, token):
        if not token:
            raise ApiError(401, 'Sessão inválida ou expirada.')
        row = conn.execute(
            '''
            SELECT p.*
            FROM sessions s
            JOIN profiles p ON p.id = s.profile_id
            WHERE s.token = ?
            ''',
            (token,),
        ).fetchone()
        if not row:
            raise ApiError(401, 'Sessão inválida ou expirada.')
        return row

    def get_me(self, token):
        now = utc_now_iso()
        with self.write_lock:
            conn = self.connect()
            try:
                conn.execute('BEGIN IMMEDIATE')
                row = self._require_session(conn, token)
                conn.execute(
                    'UPDATE sessions SET last_seen_at = ? WHERE token = ?',
                    (now, token),
                )
                data = self._load_profile_data(conn, row)
                conn.execute('COMMIT')
                return {
                    'profile': self._format_profile(row),
                    'data': data,
                }
            except ApiError:
                conn.execute('ROLLBACK')
                raise
            except Exception:
                conn.execute('ROLLBACK')
                raise
            finally:
                conn.close()

    def update_profile(self, token, payload, client_ip, limiter):
        now = utc_now_iso()
        with self.write_lock:
            conn = self.connect()
            try:
                conn.execute('BEGIN IMMEDIATE')
                row = self._require_session(conn, token)
                profile_id = row['id']

                new_name = row['name']
                if 'name' in payload and payload['name'] is not None:
                    if not isinstance(payload['name'], str):
                        raise ApiError(400, 'Nome inválido.')
                    candidate = payload['name'].strip()
                    if not candidate or len(candidate) > 24:
                        raise ApiError(400, 'O nome precisa ter entre 1 e 24 letras.')
                    new_name = candidate

                new_avatar = row['avatar']
                if 'avatar' in payload and payload['avatar'] is not None:
                    candidate_avatar = payload['avatar']
                    if candidate_avatar not in AVATAR_IDS:
                        raise ApiError(400, 'Avatar inválido.')
                    if candidate_avatar in UNLOCKABLE_AVATARS and candidate_avatar != row['avatar']:
                        req_count = UNLOCKABLE_AVATARS[candidate_avatar]
                        unlocked_cnt = conn.execute(
                            'SELECT COUNT(*) AS cnt FROM profile_progress WHERE profile_id = ?',
                            (profile_id,),
                        ).fetchone()['cnt']
                        if int(unlocked_cnt or 0) < req_count:
                            raise ApiError(
                                403,
                                f'Este bichinho desbloqueia com {req_count} figurinhas no álbum!',
                            )
                    new_avatar = candidate_avatar

                remove_pin = bool(payload.get('removePin'))
                new_pin = payload.get('pin')
                changing_pin = remove_pin or (new_pin is not None and new_pin != '')

                if new_pin is not None and new_pin != '':
                    if not isinstance(new_pin, str) or not PIN_RE.match(new_pin):
                        raise ApiError(400, 'O PIN precisa ter 4 números.')

                pin_salt = row['pin_salt']
                pin_hash = row['pin_hash']

                if changing_pin:
                    if row['pin_hash']:
                        if limiter.is_blocked(client_ip, profile_id):
                            raise ApiError(
                                429,
                                'Muitas tentativas. Espere um minutinho e tente de novo.',
                            )
                        current_pin = payload.get('currentPin') or ''
                        if not verify_pin(current_pin, row['pin_salt'], row['pin_hash']):
                            limiter.record_failure(client_ip, profile_id)
                            raise ApiError(403, 'PIN atual incorreto.')
                        limiter.clear(client_ip, profile_id)

                    if remove_pin:
                        pin_salt, pin_hash = (None, None)
                    else:
                        pin_salt, pin_hash = hash_pin(new_pin)

                    # Revoga outras sessões quando o PIN muda ou é removido.
                    conn.execute(
                        'DELETE FROM sessions WHERE profile_id = ? AND token != ?',
                        (profile_id, token),
                    )

                conn.execute(
                    '''
                    UPDATE profiles
                    SET name = ?, avatar = ?, pin_salt = ?, pin_hash = ?, updated_at = ?
                    WHERE id = ?
                    ''',
                    (new_name, new_avatar, pin_salt, pin_hash, now, profile_id),
                )
                updated = conn.execute(
                    'SELECT * FROM profiles WHERE id = ?',
                    (profile_id,),
                ).fetchone()
                conn.execute('COMMIT')
                return {'profile': self._format_profile(updated)}
            except ApiError:
                conn.execute('ROLLBACK')
                raise
            except Exception:
                conn.execute('ROLLBACK')
                raise
            finally:
                conn.close()

    def delete_profile(self, token, pin, client_ip, limiter):
        with self.write_lock:
            conn = self.connect()
            try:
                conn.execute('BEGIN IMMEDIATE')
                row = self._require_session(conn, token)
                profile_id = row['id']
                if row['pin_hash']:
                    if limiter.is_blocked(client_ip, profile_id):
                        raise ApiError(
                            429,
                            'Muitas tentativas. Espere um minutinho e tente de novo.',
                        )
                    if not verify_pin(pin or '', row['pin_salt'], row['pin_hash']):
                        limiter.record_failure(client_ip, profile_id)
                        raise ApiError(403, 'PIN incorreto. Tente de novo!')
                    limiter.clear(client_ip, profile_id)
                conn.execute('DELETE FROM profiles WHERE id = ?', (profile_id,))
                conn.execute('COMMIT')
                return {'ok': True}
            except ApiError:
                conn.execute('ROLLBACK')
                raise
            except Exception:
                conn.execute('ROLLBACK')
                raise
            finally:
                conn.close()

    def unlock_word(self, token, word_id, mode_id):
        if not isinstance(word_id, str) or not WORD_ID_RE.match(word_id):
            raise ApiError(400, 'Palavra inválida.')
        if mode_id is not None and mode_id != '':
            if not isinstance(mode_id, str) or mode_id not in VALID_MODES:
                raise ApiError(400, 'Modo inválido.')
        else:
            mode_id = None

        now = utc_now_iso()
        with self.write_lock:
            conn = self.connect()
            try:
                conn.execute('BEGIN IMMEDIATE')
                row = self._require_session(conn, token)
                profile_id = row['id']

                existing = conn.execute(
                    '''
                    SELECT modes_json, count FROM profile_progress
                    WHERE profile_id = ? AND word_id = ?
                    ''',
                    (profile_id, word_id),
                ).fetchone()

                if existing is None:
                    is_new = True
                    modes = [mode_id] if mode_id else []
                    mode_added = bool(mode_id)
                    count = 1
                    conn.execute(
                        '''
                        INSERT INTO profile_progress (
                            profile_id, word_id, modes_json, count, updated_at
                        ) VALUES (?, ?, ?, ?, ?)
                        ''',
                        (profile_id, word_id, json.dumps(modes), count, now),
                    )
                else:
                    is_new = False
                    try:
                        modes = json.loads(existing['modes_json'])
                        if not isinstance(modes, list):
                            modes = []
                    except Exception:
                        modes = []
                    modes = [m for m in modes if m in VALID_MODES]
                    mode_added = bool(mode_id and mode_id not in modes)
                    if mode_id and mode_id not in modes:
                        modes.append(mode_id)
                    count = int(existing['count'] or 0) + 1
                    conn.execute(
                        '''
                        UPDATE profile_progress
                        SET modes_json = ?, count = ?, updated_at = ?
                        WHERE profile_id = ? AND word_id = ?
                        ''',
                        (json.dumps(modes), count, now, profile_id, word_id),
                    )

                if mode_added:
                    conn.execute(
                        '''
                        INSERT INTO activity_log (profile_id, kind, word_id, mode, created_at)
                        VALUES (?, 'mastered', ?, ?, ?)
                        ''',
                        (profile_id, word_id, mode_id, now),
                    )
                conn.execute(
                    'UPDATE profiles SET updated_at = ? WHERE id = ?',
                    (now, profile_id),
                )
                conn.execute(
                    'UPDATE sessions SET last_seen_at = ? WHERE token = ?',
                    (now, token),
                )
                unlocked_count = conn.execute(
                    'SELECT COUNT(*) AS cnt FROM profile_progress WHERE profile_id = ?',
                    (profile_id,),
                ).fetchone()['cnt']
                conn.execute('COMMIT')
                return {
                    'isNew': is_new,
                    'entry': {'modes': modes, 'count': count},
                    'unlockedCount': int(unlocked_count),
                }
            except ApiError:
                conn.execute('ROLLBACK')
                raise
            except Exception:
                conn.execute('ROLLBACK')
                raise
            finally:
                conn.close()

    def record_stat(self, token, word_id, kind):
        """Registra erro/dica por palavra (base da repetição espaçada).

        kind='error' / 'hint' incrementam; kind='clean' (palavra resolvida sem
        erros nem dicas) reduz 1 de cada, para a dificuldade "esfriar".
        """
        if not isinstance(word_id, str) or not WORD_ID_RE.match(word_id):
            raise ApiError(400, 'Palavra inválida.')
        if kind not in ('error', 'hint', 'clean'):
            raise ApiError(400, 'Tipo de registro inválido.')

        now = utc_now_iso()
        with self.write_lock:
            conn = self.connect()
            try:
                conn.execute('BEGIN IMMEDIATE')
                row = self._require_session(conn, token)
                existing = conn.execute(
                    'SELECT errors, hints FROM word_stats WHERE profile_id = ? AND word_id = ?',
                    (row['id'], word_id),
                ).fetchone()
                errors = int(existing['errors']) if existing else 0
                hints = int(existing['hints']) if existing else 0
                if kind == 'error':
                    errors = min(errors + 1, STAT_MAX)
                elif kind == 'hint':
                    hints = min(hints + 1, STAT_MAX)
                else:
                    errors = max(errors - 1, 0)
                    hints = max(hints - 1, 0)
                if kind in ('error', 'hint'):
                    conn.execute(
                        '''
                        INSERT INTO activity_log (profile_id, kind, word_id, mode, created_at)
                        VALUES (?, ?, ?, NULL, ?)
                        ''',
                        (row['id'], kind, word_id, now),
                    )
                if existing is None and errors == 0 and hints == 0:
                    conn.execute('COMMIT')
                    return {'stat': {'errors': 0, 'hints': 0}}
                conn.execute(
                    '''
                    INSERT INTO word_stats (profile_id, word_id, errors, hints, updated_at)
                    VALUES (?, ?, ?, ?, ?)
                    ON CONFLICT(profile_id, word_id) DO UPDATE SET
                        errors = excluded.errors,
                        hints = excluded.hints,
                        updated_at = excluded.updated_at
                    ''',
                    (row['id'], word_id, errors, hints, now),
                )
                conn.execute(
                    'UPDATE sessions SET last_seen_at = ? WHERE token = ?',
                    (now, token),
                )
                conn.execute('COMMIT')
                return {'stat': {'errors': errors, 'hints': hints}}
            except ApiError:
                conn.execute('ROLLBACK')
                raise
            except Exception:
                conn.execute('ROLLBACK')
                raise
            finally:
                conn.close()

    # ------------------------------------------------------------------
    # Área de Pais / Professor (PIN único do responsável)
    # ------------------------------------------------------------------

    def _get_parent_pin(self, conn):
        rows = conn.execute(
            "SELECT key, value FROM app_settings WHERE key IN ('parent_pin_salt', 'parent_pin_hash')"
        ).fetchall()
        values = {r['key']: r['value'] for r in rows}
        if 'parent_pin_salt' in values and 'parent_pin_hash' in values:
            return values['parent_pin_salt'], values['parent_pin_hash']
        return None

    def parent_status(self):
        conn = self.connect()
        try:
            return {'configured': self._get_parent_pin(conn) is not None}
        finally:
            conn.close()

    def _issue_parent_token(self):
        token = secrets.token_urlsafe(32)
        now = time.monotonic()
        with self.parent_lock:
            expired = [t for t, exp in self.parent_sessions.items() if exp <= now]
            for t in expired:
                del self.parent_sessions[t]
            self.parent_sessions[token] = now + PARENT_SESSION_TTL_SECONDS
        return token

    def require_parent(self, token):
        now = time.monotonic()
        with self.parent_lock:
            exp = self.parent_sessions.get(token) if token else None
            if exp is None or exp <= now:
                self.parent_sessions.pop(token, None)
                raise ApiError(401, 'Acesso dos pais expirado. Digite o PIN novamente.')
            self.parent_sessions[token] = now + PARENT_SESSION_TTL_SECONDS

    def parent_setup(self, pin):
        if not isinstance(pin, str) or not PIN_RE.match(pin):
            raise ApiError(400, 'O PIN precisa ter exatamente 4 números.')
        with self.write_lock:
            conn = self.connect()
            try:
                conn.execute('BEGIN IMMEDIATE')
                if self._get_parent_pin(conn) is not None:
                    raise ApiError(409, 'O PIN dos pais já foi definido.')
                salt, digest = hash_pin(pin)
                conn.execute(
                    "INSERT INTO app_settings (key, value) VALUES ('parent_pin_salt', ?)",
                    (salt,),
                )
                conn.execute(
                    "INSERT INTO app_settings (key, value) VALUES ('parent_pin_hash', ?)",
                    (digest,),
                )
                conn.execute('COMMIT')
            except Exception:
                conn.execute('ROLLBACK')
                raise
            finally:
                conn.close()
        return {'token': self._issue_parent_token()}

    def parent_unlock(self, pin, client_ip, limiter):
        conn = self.connect()
        try:
            stored = self._get_parent_pin(conn)
        finally:
            conn.close()
        if stored is None:
            raise ApiError(409, 'O PIN dos pais ainda não foi definido.')
        if limiter.is_blocked(client_ip, PARENT_LIMITER_KEY):
            raise ApiError(429, 'Muitas tentativas. Espere um minutinho e tente de novo.')
        if not verify_pin(pin or '', stored[0], stored[1]):
            limiter.record_failure(client_ip, PARENT_LIMITER_KEY)
            raise ApiError(403, 'PIN incorreto.')
        limiter.clear(client_ip, PARENT_LIMITER_KEY)
        return {'token': self._issue_parent_token()}

    def get_dashboard(self):
        today = datetime.now(timezone.utc).date()
        this_monday = today - timedelta(days=today.weekday())
        week_starts = [
            this_monday - timedelta(weeks=i) for i in range(DASHBOARD_WEEKS - 1, -1, -1)
        ]
        week_index = {d.isoformat(): i for i, d in enumerate(week_starts)}
        cutoff = week_starts[0].isoformat()

        conn = self.connect()
        try:
            profiles = conn.execute(
                'SELECT id, name, avatar, updated_at FROM profiles ORDER BY name COLLATE NOCASE'
            ).fetchall()
            result = []
            for p in profiles:
                pid = p['id']
                modes_count = {m: 0 for m in VALID_MODES}
                unlocked = 0
                for r in conn.execute(
                    'SELECT modes_json FROM profile_progress WHERE profile_id = ?', (pid,)
                ):
                    unlocked += 1
                    try:
                        modes = json.loads(r['modes_json'])
                    except Exception:
                        modes = []
                    if isinstance(modes, list):
                        for m in set(modes):
                            if m in modes_count:
                                modes_count[m] += 1

                hardest = []
                for r in conn.execute(
                    '''
                    SELECT word_id, errors, hints FROM word_stats
                    WHERE profile_id = ? AND (errors > 0 OR hints > 0)
                    ORDER BY (errors * 2 + hints) DESC, word_id
                    LIMIT ?
                    ''',
                    (pid, HARDEST_LIMIT),
                ):
                    hardest.append({
                        'wordId': r['word_id'],
                        'errors': int(r['errors']),
                        'hints': int(r['hints']),
                    })

                weekly = [
                    {'weekStart': d.isoformat(), 'mastered': 0, 'errors': 0, 'hints': 0}
                    for d in week_starts
                ]
                for r in conn.execute(
                    '''
                    SELECT kind, substr(created_at, 1, 10) AS day FROM activity_log
                    WHERE profile_id = ? AND created_at >= ?
                    ''',
                    (pid, cutoff),
                ):
                    try:
                        day = datetime.strptime(r['day'], '%Y-%m-%d').date()
                    except ValueError:
                        continue
                    monday = (day - timedelta(days=day.weekday())).isoformat()
                    idx = week_index.get(monday)
                    if idx is None:
                        continue
                    key = {'mastered': 'mastered', 'error': 'errors', 'hint': 'hints'}.get(r['kind'])
                    if key:
                        weekly[idx][key] += 1

                result.append({
                    'id': pid,
                    'name': p['name'],
                    'avatar': p['avatar'],
                    'lastActive': p['updated_at'],
                    'unlockedCount': unlocked,
                    'modes': modes_count,
                    'hardest': hardest,
                    'weekly': weekly,
                })
            return {'profiles': result}
        finally:
            conn.close()

    def update_settings(self, token, raw_settings):
        now = utc_now_iso()
        with self.write_lock:
            conn = self.connect()
            try:
                conn.execute('BEGIN IMMEDIATE')
                row = self._require_session(conn, token)
                try:
                    current = normalize_settings(json.loads(row['settings_json']))
                except Exception:
                    current = dict(DEFAULT_SETTINGS)

                if isinstance(raw_settings, dict) and 'theme' in raw_settings and raw_settings['theme'] is not None:
                    candidate_theme = raw_settings['theme']
                    if not isinstance(candidate_theme, str) or candidate_theme not in VALID_THEMES:
                        raise ApiError(400, 'Tema inválido.')
                    if candidate_theme != current.get('theme'):
                        req_theme = THEME_UNLOCKS[candidate_theme]
                        if req_theme > 0:
                            unlocked_cnt = conn.execute(
                                'SELECT COUNT(*) AS cnt FROM profile_progress WHERE profile_id = ?',
                                (row['id'],),
                            ).fetchone()['cnt']
                            if int(unlocked_cnt or 0) < req_theme:
                                raise ApiError(
                                    403,
                                    f'Este tema desbloqueia com {req_theme} figurinhas no álbum!',
                                )

                updated = normalize_settings(raw_settings, base=current)
                conn.execute(
                    'UPDATE profiles SET settings_json = ?, updated_at = ? WHERE id = ?',
                    (json.dumps(updated), now, row['id']),
                )
                conn.execute(
                    'UPDATE sessions SET last_seen_at = ? WHERE token = ?',
                    (now, token),
                )
                conn.execute('COMMIT')
                return {'settings': updated}
            except ApiError:
                conn.execute('ROLLBACK')
                raise
            except Exception:
                conn.execute('ROLLBACK')
                raise
            finally:
                conn.close()

    def reset_progress(self, token):
        now = utc_now_iso()
        with self.write_lock:
            conn = self.connect()
            try:
                conn.execute('BEGIN IMMEDIATE')
                row = self._require_session(conn, token)
                conn.execute(
                    'DELETE FROM profile_progress WHERE profile_id = ?',
                    (row['id'],),
                )
                conn.execute(
                    'DELETE FROM word_stats WHERE profile_id = ?',
                    (row['id'],),
                )
                conn.execute(
                    'DELETE FROM activity_log WHERE profile_id = ?',
                    (row['id'],),
                )
                conn.execute(
                    'UPDATE profiles SET updated_at = ? WHERE id = ?',
                    (now, row['id']),
                )
                conn.execute(
                    'UPDATE sessions SET last_seen_at = ? WHERE token = ?',
                    (now, token),
                )
                data = self._load_profile_data(conn, row)
                conn.execute('COMMIT')
                return {'data': data}
            except ApiError:
                conn.execute('ROLLBACK')
                raise
            except Exception:
                conn.execute('ROLLBACK')
                raise
            finally:
                conn.close()

    def import_legacy(self, token, payload):
        now = utc_now_iso()
        with self.write_lock:
            conn = self.connect()
            try:
                conn.execute('BEGIN IMMEDIATE')
                row = self._require_session(conn, token)
                profile_id = row['id']

                try:
                    current_settings = normalize_settings(json.loads(row['settings_json']))
                except Exception:
                    current_settings = dict(DEFAULT_SETTINGS)

                if isinstance(payload.get('settings'), dict):
                    merged_settings = normalize_settings(
                        payload['settings'],
                        base=current_settings,
                    )
                    conn.execute(
                        'UPDATE profiles SET settings_json = ? WHERE id = ?',
                        (json.dumps(merged_settings), profile_id),
                    )

                raw_unlocked = payload.get('unlocked')
                if isinstance(raw_unlocked, dict):
                    imported = 0
                    for word_id, entry in raw_unlocked.items():
                        if imported >= MAX_IMPORT_WORDS:
                            break
                        if not isinstance(word_id, str) or not WORD_ID_RE.match(word_id):
                            continue
                        if not isinstance(entry, dict):
                            continue
                        raw_modes = entry.get('modes')
                        modes = (
                            [m for m in raw_modes if isinstance(m, str) and m in VALID_MODES]
                            if isinstance(raw_modes, list)
                            else []
                        )
                        dedup_modes = []
                        for m in modes:
                            if m not in dedup_modes:
                                dedup_modes.append(m)
                        raw_count = entry.get('count')
                        count = (
                            max(1, min(10000, int(raw_count)))
                            if isinstance(raw_count, (int, float))
                            else 1
                        )

                        existing = conn.execute(
                            '''
                            SELECT modes_json, count FROM profile_progress
                            WHERE profile_id = ? AND word_id = ?
                            ''',
                            (profile_id, word_id),
                        ).fetchone()

                        if existing is None:
                            conn.execute(
                                '''
                                INSERT INTO profile_progress (
                                    profile_id, word_id, modes_json, count, updated_at
                                ) VALUES (?, ?, ?, ?, ?)
                                ''',
                                (profile_id, word_id, json.dumps(dedup_modes), count, now),
                            )
                        else:
                            try:
                                cur_modes = json.loads(existing['modes_json'])
                                if not isinstance(cur_modes, list):
                                    cur_modes = []
                            except Exception:
                                cur_modes = []
                            merged_modes = [m for m in cur_modes if m in VALID_MODES]
                            for m in dedup_modes:
                                if m not in merged_modes:
                                    merged_modes.append(m)
                            merged_count = max(int(existing['count'] or 1), count)
                            conn.execute(
                                '''
                                UPDATE profile_progress
                                SET modes_json = ?, count = ?, updated_at = ?
                                WHERE profile_id = ? AND word_id = ?
                                ''',
                                (json.dumps(merged_modes), merged_count, now, profile_id, word_id),
                            )
                        imported += 1

                conn.execute(
                    'UPDATE profiles SET updated_at = ? WHERE id = ?',
                    (now, profile_id),
                )
                conn.execute(
                    'UPDATE sessions SET last_seen_at = ? WHERE token = ?',
                    (now, token),
                )
                updated_row = conn.execute(
                    'SELECT * FROM profiles WHERE id = ?',
                    (profile_id,),
                ).fetchone()
                data = self._load_profile_data(conn, updated_row)
                conn.execute('COMMIT')
                return {'data': data}
            except ApiError:
                conn.execute('ROLLBACK')
                raise
            except Exception:
                conn.execute('ROLLBACK')
                raise
            finally:
                conn.close()


def resolve_static_file(raw_path):
    """Resolve apenas arquivos permitidos pela allowlist estática."""
    if raw_path in ('/', '/index.html'):
        candidate = ROOT / 'index.html'
        return candidate if candidate.is_file() else None

    if raw_path == '/styles.css':
        candidate = ROOT / 'styles.css'
        return candidate if candidate.is_file() else None

    if raw_path.startswith('/js/'):
        name = raw_path[len('/js/'):]
        if not name or '/' in name or '\\' in name or '..' in name or not name.endswith('.js'):
            return None
        js_root = (ROOT / 'js').resolve()
        candidate = (js_root / name).resolve()
        if candidate.parent != js_root or not candidate.is_file():
            return None
        return candidate

    if raw_path.startswith('/audio/'):
        name = raw_path[len('/audio/'):]
        if not name or '/' in name or '\\' in name or '..' in name:
            return None
        audio_root = (ROOT / 'audio').resolve()
        if not audio_root.is_dir():
            return None
        candidate = (audio_root / name).resolve()
        if candidate.parent != audio_root or candidate.suffix.lower() not in AUDIO_EXTS:
            return None
        return candidate if candidate.is_file() else None

    return None


class LetrinhasHTTPServer(ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True

    def __init__(self, server_address, handler_class, db, limiter):
        self.db = db
        self.limiter = limiter
        super().__init__(server_address, handler_class)


class LetrinhasHandler(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def log_message(self, fmt, *args):
        # Mantém saída limpa; erros continuam visíveis via log_error se necessário
        pass

    def _client_ip(self):
        return self.client_address[0] if self.client_address else 'unknown'

    def _bearer_token(self):
        auth = self.headers.get('Authorization', '')
        if auth.startswith('Bearer '):
            return auth[7:].strip()
        return ''

    def _send_json(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(body)

    def _send_bytes(self, status, body, content_type):
        self.send_response(status)
        self.send_header('Content-Type', content_type)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-cache')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(body)

    def _read_json_body(self, required=False):
        raw_len = self.headers.get('Content-Length')
        if raw_len is None or raw_len == '':
            if required:
                raise ApiError(400, 'Corpo JSON obrigatório.')
            return {}
        try:
            length = int(raw_len)
        except ValueError:
            raise ApiError(400, 'Content-Length inválido.')
        if length < 0:
            raise ApiError(400, 'Content-Length inválido.')
        if length > MAX_BODY_BYTES:
            raise ApiError(413, 'Requisição grande demais.')
        if length == 0:
            return {}
        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode('utf-8'))
        except Exception:
            raise ApiError(400, 'JSON inválido.')
        if not isinstance(data, dict):
            raise ApiError(400, 'JSON deve ser um objeto.')
        return data

    def _handle_api(self, method, path):
        db = self.server.db
        limiter = self.server.limiter

        if method == 'GET' and path == '/api/health':
            self._send_json(200, {'ok': True, 'version': APP_VERSION})
            return

        if method == 'GET' and path == '/api/profiles':
            self._send_json(200, {'profiles': db.list_profiles()})
            return

        if method == 'POST' and path == '/api/profiles':
            body = self._read_json_body(required=True)
            name = body.get('name')
            if not isinstance(name, str):
                raise ApiError(400, 'Informe um nome para o perfil.')
            name = name.strip()
            if not name or len(name) > 24:
                raise ApiError(400, 'O nome precisa ter entre 1 e 24 letras.')

            avatar = body.get('avatar')
            if avatar not in STARTER_AVATAR_IDS:
                raise ApiError(400, 'Escolha um bichinho válido.')

            pin = body.get('pin')
            if pin is not None and pin != '':
                if not isinstance(pin, str) or not PIN_RE.match(pin):
                    raise ApiError(400, 'O PIN precisa ter 4 números.')
            else:
                pin = None

            result = db.create_profile(name, avatar, pin)
            self._send_json(201, result)
            return

        select_match = re.fullmatch(r'/api/profiles/([a-f0-9]{8,32})/select', path)
        if method == 'POST' and select_match:
            profile_id = select_match.group(1)
            body = self._read_json_body(required=False)
            pin = body.get('pin') if isinstance(body.get('pin'), str) else ''
            result = db.select_profile(profile_id, pin, self._client_ip(), limiter)
            self._send_json(200, result)
            return

        token = self._bearer_token()

        if method == 'GET' and path == '/api/me':
            self._send_json(200, db.get_me(token))
            return

        if method == 'PATCH' and path == '/api/me/profile':
            body = self._read_json_body(required=True)
            result = db.update_profile(token, body, self._client_ip(), limiter)
            self._send_json(200, result)
            return

        if method == 'DELETE' and path == '/api/me':
            body = self._read_json_body(required=False)
            pin = body.get('pin') if isinstance(body.get('pin'), str) else ''
            result = db.delete_profile(token, pin, self._client_ip(), limiter)
            self._send_json(200, result)
            return

        if method == 'POST' and path == '/api/me/unlock':
            body = self._read_json_body(required=True)
            result = db.unlock_word(token, body.get('wordId'), body.get('modeId'))
            self._send_json(200, result)
            return

        if method == 'GET' and path == '/api/parent/status':
            self._send_json(200, db.parent_status())
            return

        if method == 'POST' and path == '/api/parent/setup':
            body = self._read_json_body(required=True)
            self._send_json(200, db.parent_setup(body.get('pin')))
            return

        if method == 'POST' and path == '/api/parent/unlock':
            body = self._read_json_body(required=True)
            self._send_json(200, db.parent_unlock(body.get('pin'), self._client_ip(), limiter))
            return

        if method == 'GET' and path == '/api/parent/dashboard':
            db.require_parent(token)
            self._send_json(200, db.get_dashboard())
            return

        if method == 'POST' and path == '/api/me/stats':
            body = self._read_json_body(required=True)
            result = db.record_stat(token, body.get('wordId'), body.get('kind'))
            self._send_json(200, result)
            return

        if method == 'PATCH' and path == '/api/me/settings':
            body = self._read_json_body(required=True)
            raw_settings = body.get('settings') if isinstance(body.get('settings'), dict) else body
            result = db.update_settings(token, raw_settings)
            self._send_json(200, result)
            return

        if method == 'POST' and path == '/api/me/reset-progress':
            result = db.reset_progress(token)
            self._send_json(200, result)
            return

        if method == 'POST' and path == '/api/me/import':
            body = self._read_json_body(required=True)
            result = db.import_legacy(token, body)
            self._send_json(200, result)
            return

        raise ApiError(404, 'Rota não encontrada.')

    def _serve_static(self, path):
        if path == '/favicon.ico':
            self.send_response(204)
            self.send_header('Content-Length', '0')
            self.end_headers()
            return

        file_path = resolve_static_file(path)
        if not file_path:
            body = b'Not Found'
            self._send_bytes(404, body, 'text/plain; charset=utf-8')
            return

        ctype, _ = mimetypes.guess_type(str(file_path))
        if file_path.suffix == '.html':
            ctype = 'text/html; charset=utf-8'
        elif file_path.suffix == '.js':
            ctype = 'application/javascript; charset=utf-8'
        elif file_path.suffix == '.css':
            ctype = 'text/css; charset=utf-8'
        elif not ctype:
            ctype = 'application/octet-stream'

        data = file_path.read_bytes()
        self._send_bytes(200, data, ctype)

    def _dispatch(self, method):
        parsed = urllib.parse.urlparse(self.path)
        path = urllib.parse.unquote(parsed.path)
        if path.startswith('/api/'):
            try:
                self._handle_api(method, path)
            except ApiError as err:
                self._send_json(err.status, {'error': err.message})
            except Exception:
                self._send_json(500, {'error': 'Erro interno no servidor.'})
        elif method in ('GET', 'HEAD'):
            self._serve_static(path)
        else:
            self._send_json(405, {'error': 'Método não permitido.'})

    def do_GET(self):
        self._dispatch('GET')

    def do_HEAD(self):
        self._dispatch('HEAD')

    def do_POST(self):
        self._dispatch('POST')

    def do_PATCH(self):
        self._dispatch('PATCH')

    def do_DELETE(self):
        self._dispatch('DELETE')


def create_server(host='0.0.0.0', port=8000, db_path=None):
    if db_path is None:
        db_path = os.environ.get('LETRINHAS_DB_PATH') or str(ROOT / 'data' / 'letrinhas.db')
    db = Database(db_path)
    limiter = PinRateLimiter()
    return LetrinhasHTTPServer((host, port), LetrinhasHandler, db, limiter)


def detect_lan_ip():
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        sock.connect(('8.8.8.8', 80))
        return sock.getsockname()[0]
    except Exception:
        return None
    finally:
        sock.close()


def main():
    parser = argparse.ArgumentParser(description='Servidor Letrinhas multi-usuário')
    parser.add_argument('--host', default=os.environ.get('HOST', '0.0.0.0'))
    parser.add_argument('--port', type=int, default=int(os.environ.get('PORT', '8000')))
    parser.add_argument('--db', default=os.environ.get('LETRINHAS_DB_PATH'))
    args = parser.parse_args()

    server = create_server(host=args.host, port=args.port, db_path=args.db)
    actual_port = server.server_address[1]

    def handle_sigterm(signum, frame):
        raise KeyboardInterrupt

    signal.signal(signal.SIGTERM, handle_sigterm)

    print(f'Letrinhas v{APP_VERSION} rodando em:')
    print(f'  Local:   http://localhost:{actual_port}')
    lan_ip = detect_lan_ip()
    if lan_ip and args.host in ('0.0.0.0', '::'):
        print(f'  Rede:    http://{lan_ip}:{actual_port}')
    print(f'  Banco:   {server.db.db_path}')

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print('\nEncerrando servidor Letrinhas...')
    finally:
        server.server_close()


if __name__ == '__main__':
    main()
