import concurrent.futures
import json
from pathlib import Path
import sys
import tempfile
import threading
import unittest
import urllib.error
import urllib.request

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import server as srv


class LetrinhasServerTests(unittest.TestCase):
    def setUp(self):
        self.tmpdir = tempfile.TemporaryDirectory()
        self.db_path = Path(self.tmpdir.name) / 'test.db'
        self.httpd = srv.create_server(host='127.0.0.1', port=0, db_path=str(self.db_path))
        self.port = self.httpd.server_address[1]
        self.base = f'http://127.0.0.1:{self.port}'
        self.thread = threading.Thread(target=self.httpd.serve_forever, daemon=True)
        self.thread.start()

    def tearDown(self):
        self.httpd.shutdown()
        self.httpd.server_close()
        self.thread.join(timeout=3)
        self.tmpdir.cleanup()

    def request(self, method, path, body=None, token=None):
        url = self.base + path
        headers = {}
        data = None
        if body is not None:
            data = json.dumps(body).encode('utf-8')
            headers['Content-Type'] = 'application/json'
        if token:
            headers['Authorization'] = f'Bearer {token}'
        req = urllib.request.Request(url, data=data, headers=headers, method=method)
        try:
            with urllib.request.urlopen(req, timeout=5) as resp:
                raw = resp.read()
                ctype = resp.headers.get('Content-Type', '')
                parsed = json.loads(raw.decode('utf-8')) if 'application/json' in ctype else raw.decode('utf-8', errors='replace')
                return resp.status, parsed
        except urllib.error.HTTPError as err:
            raw = err.read()
            ctype = err.headers.get('Content-Type', '')
            parsed = json.loads(raw.decode('utf-8')) if 'application/json' in ctype else raw.decode('utf-8', errors='replace')
            code = err.code
            err.close()
            return code, parsed

    def test_health_and_static_allowlist(self):
        st, body = self.request('GET', '/api/health')
        self.assertEqual(st, 200)
        self.assertTrue(body['ok'])
        self.assertTrue(srv.APP_VERSION)
        self.assertEqual(body.get('version'), srv.APP_VERSION)

        st, html = self.request('GET', '/')
        self.assertEqual(st, 200)
        self.assertIn('Letrinhas', html)
        self.assertIn(f'name="app-version" content="{srv.APP_VERSION}"', html)

        st, parent_js = self.request('GET', '/js/parent.js')
        self.assertEqual(st, 200)

        st, js_body = self.request('GET', '/js/app.js')
        self.assertEqual(st, 200)
        self.assertIn('AppStorage', js_body)

        for forbidden in ('/server.py', '/data/letrinhas.db', '/../etc/passwd', '/js/../server.py', '/.gitignore'):
            st, _ = self.request('GET', forbidden)
            self.assertEqual(st, 404, f'Deveria bloquear {forbidden}')

    def test_create_list_and_validations(self):
        for bad in (
            {'name': '   ', 'avatar': 'gato'},
            {'name': 'Ana', 'avatar': 'dinossauro'},
            {'name': 'Ana', 'avatar': 'gato', 'pin': '123'},
            {'name': 'Ana', 'avatar': 'gato', 'pin': 'abcd'},
        ):
            st, _ = self.request('POST', '/api/profiles', body=bad)
            self.assertEqual(st, 400)

        st, res = self.request('POST', '/api/profiles', body={'name': 'Alice', 'avatar': 'coruja'})
        self.assertEqual(st, 201)
        self.assertEqual(res['profile']['name'], 'Alice')
        self.assertFalse(res['profile']['hasPin'])
        self.assertTrue(res['token'])

        st, lst = self.request('GET', '/api/profiles')
        self.assertEqual(st, 200)
        self.assertEqual(len(lst['profiles']), 1)
        self.assertEqual(lst['profiles'][0]['unlockedCount'], 0)

    def test_pin_verification_and_rate_limit(self):
        st, created = self.request('POST', '/api/profiles', body={'name': 'Pedro', 'avatar': 'urso', 'pin': '2468'})
        self.assertEqual(st, 201)
        pid = created['profile']['id']
        self.assertTrue(created['profile']['hasPin'])

        # Sem PIN ou PIN errado -> 403 até 5 tentativas, 6ª -> 429
        for i in range(5):
            st, _ = self.request('POST', f'/api/profiles/{pid}/select', body={'pin': '0000'})
            self.assertEqual(st, 403, f'Tentativa {i+1}')

        st, res = self.request('POST', f'/api/profiles/{pid}/select', body={'pin': '2468'})
        self.assertEqual(st, 429)
        self.assertIn('Muitas tentativas', res['error'])

        # Limpa janela artificialmente e confirma sucesso com PIN correto
        self.httpd.limiter._failures.clear()
        st, res = self.request('POST', f'/api/profiles/{pid}/select', body={'pin': '2468'})
        self.assertEqual(st, 200)
        self.assertEqual(res['profile']['id'], pid)

    def test_concurrent_multi_user_isolation(self):
        _, a = self.request('POST', '/api/profiles', body={'name': 'Luna', 'avatar': 'gato'})
        _, b = self.request('POST', '/api/profiles', body={'name': 'Theo', 'avatar': 'sapo'})
        tok_a, tok_b = a['token'], b['token']

        words_a = ['gato', 'pato', 'sapo', 'vaca', 'foca', 'rato', 'lobo', 'urso']
        words_b = ['uva', 'bolo', 'pera', 'ovo', 'sopa', 'suco', 'bola', 'casa']

        def worker(tok, wlist, lowercase_val):
            for w in wlist:
                st, _ = self.request('POST', '/api/me/unlock', body={'wordId': w, 'modeId': 'build-word'}, token=tok)
                if st != 200:
                    return f'unlock failed {st}'
            st, _ = self.request('PATCH', '/api/me/settings', body={'settings': {'lowercase': lowercase_val}}, token=tok)
            if st != 200:
                return f'settings failed {st}'
            return 'ok'

        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
            futs = [
                pool.submit(worker, tok_a, words_a[:4], True),
                pool.submit(worker, tok_a, words_a[4:], True),
                pool.submit(worker, tok_b, words_b[:4], False),
                pool.submit(worker, tok_b, words_b[4:], False),
            ]
            for f in futs:
                self.assertEqual(f.result(), 'ok')

        _, me_a = self.request('GET', '/api/me', token=tok_a)
        _, me_b = self.request('GET', '/api/me', token=tok_b)
        self.assertEqual(set(me_a['data']['unlocked'].keys()), set(words_a))
        self.assertEqual(set(me_b['data']['unlocked'].keys()), set(words_b))
        self.assertTrue(me_a['data']['settings']['lowercase'])
        self.assertFalse(me_b['data']['settings']['lowercase'])

    def test_unlock_modes_count_and_reset_isolation(self):
        _, a = self.request('POST', '/api/profiles', body={'name': 'Bia', 'avatar': 'foca'})
        _, b = self.request('POST', '/api/profiles', body={'name': 'Leo', 'avatar': 'lobo'})
        tok_a, tok_b = a['token'], b['token']

        st, r1 = self.request('POST', '/api/me/unlock', body={'wordId': 'gato', 'modeId': 'missing-letter'}, token=tok_a)
        self.assertEqual(st, 200)
        self.assertTrue(r1['isNew'])
        self.assertEqual(r1['entry']['count'], 1)

        st, r2 = self.request('POST', '/api/me/unlock', body={'wordId': 'gato', 'modeId': 'missing-letter'}, token=tok_a)
        self.assertEqual(st, 200)
        self.assertFalse(r2['isNew'])
        self.assertEqual(r2['entry']['count'], 2)
        self.assertEqual(r2['entry']['modes'], ['missing-letter'])

        self.request('POST', '/api/me/unlock', body={'wordId': 'gato', 'modeId': 'dictation'}, token=tok_a)
        self.request('POST', '/api/me/unlock', body={'wordId': 'sol', 'modeId': 'read-match'}, token=tok_b)

        st, reset_a = self.request('POST', '/api/me/reset-progress', body={}, token=tok_a)
        self.assertEqual(st, 200)
        self.assertEqual(reset_a['data']['unlocked'], {})

        _, me_b = self.request('GET', '/api/me', token=tok_b)
        self.assertIn('sol', me_b['data']['unlocked'])

    def test_word_stats_errors_hints_and_decay(self):
        _, a = self.request('POST', '/api/profiles', body={'name': 'Bia', 'avatar': 'foca'})
        _, b = self.request('POST', '/api/profiles', body={'name': 'Leo', 'avatar': 'lobo'})
        tok_a, tok_b = a['token'], b['token']
        self.assertEqual(a['data']['stats'], {})

        for _ in range(3):
            st, res = self.request('POST', '/api/me/stats', body={'wordId': 'gato', 'kind': 'error'}, token=tok_a)
            self.assertEqual(st, 200)
        st, res = self.request('POST', '/api/me/stats', body={'wordId': 'gato', 'kind': 'hint'}, token=tok_a)
        self.assertEqual(res['stat'], {'errors': 3, 'hints': 1})

        # Estatísticas não contam como figurinhas desbloqueadas.
        _, me = self.request('GET', '/api/me', token=tok_a)
        self.assertEqual(me['data']['stats']['gato'], {'errors': 3, 'hints': 1})
        self.assertEqual(me['data']['unlocked'], {})
        _, profiles = self.request('GET', '/api/profiles')
        bia = [p for p in profiles['profiles'] if p['name'] == 'Bia'][0]
        self.assertEqual(bia['unlockedCount'], 0)

        # Acerto limpo "esfria" a dificuldade.
        st, res = self.request('POST', '/api/me/stats', body={'wordId': 'gato', 'kind': 'clean'}, token=tok_a)
        self.assertEqual(res['stat'], {'errors': 2, 'hints': 0})
        for _ in range(5):
            self.request('POST', '/api/me/stats', body={'wordId': 'gato', 'kind': 'clean'}, token=tok_a)
        _, me = self.request('GET', '/api/me', token=tok_a)
        self.assertNotIn('gato', me['data']['stats'])

        # Validações e isolamento.
        st, _ = self.request('POST', '/api/me/stats', body={'wordId': 'BAD ID!', 'kind': 'error'}, token=tok_a)
        self.assertEqual(st, 400)
        st, _ = self.request('POST', '/api/me/stats', body={'wordId': 'gato', 'kind': 'x'}, token=tok_a)
        self.assertEqual(st, 400)
        st, _ = self.request('POST', '/api/me/stats', body={'wordId': 'gato', 'kind': 'error'})
        self.assertEqual(st, 401)

        self.request('POST', '/api/me/stats', body={'wordId': 'sol', 'kind': 'error'}, token=tok_b)
        st, reset_b = self.request('POST', '/api/me/reset-progress', body={}, token=tok_b)
        self.assertEqual(reset_b['data']['stats'], {})

    def test_parent_area_pin_and_dashboard(self):
        st, status = self.request('GET', '/api/parent/status')
        self.assertEqual((st, status['configured']), (200, False))

        st, _ = self.request('GET', '/api/parent/dashboard')
        self.assertEqual(st, 401)
        st, _ = self.request('POST', '/api/parent/unlock', body={'pin': '1234'})
        self.assertEqual(st, 409)
        st, _ = self.request('POST', '/api/parent/setup', body={'pin': '12'})
        self.assertEqual(st, 400)

        st, setup = self.request('POST', '/api/parent/setup', body={'pin': '4321'})
        self.assertEqual(st, 200)
        st, _ = self.request('POST', '/api/parent/setup', body={'pin': '1111'})
        self.assertEqual(st, 409)
        st, status = self.request('GET', '/api/parent/status')
        self.assertTrue(status['configured'])

        # Token de perfil infantil não abre a área dos pais.
        _, a = self.request('POST', '/api/profiles', body={'name': 'Bia', 'avatar': 'foca'})
        tok = a['token']
        st, _ = self.request('GET', '/api/parent/dashboard', token=tok)
        self.assertEqual(st, 401)

        self.request('POST', '/api/me/unlock', body={'wordId': 'gato', 'modeId': 'missing-letter'}, token=tok)
        self.request('POST', '/api/me/unlock', body={'wordId': 'gato', 'modeId': 'missing-letter'}, token=tok)
        self.request('POST', '/api/me/unlock', body={'wordId': 'gato', 'modeId': 'dictation'}, token=tok)
        self.request('POST', '/api/me/unlock', body={'wordId': 'sol', 'modeId': 'missing-letter'}, token=tok)
        for _ in range(2):
            self.request('POST', '/api/me/stats', body={'wordId': 'sol', 'kind': 'error'}, token=tok)
        self.request('POST', '/api/me/stats', body={'wordId': 'gato', 'kind': 'hint'}, token=tok)

        st, bad = self.request('POST', '/api/parent/unlock', body={'pin': '0000'})
        self.assertEqual(st, 403)
        st, unlocked = self.request('POST', '/api/parent/unlock', body={'pin': '4321'})
        self.assertEqual(st, 200)
        ptok = unlocked['token']

        st, dash = self.request('GET', '/api/parent/dashboard', token=ptok)
        self.assertEqual(st, 200)
        self.assertEqual(len(dash['profiles']), 1)
        prof = dash['profiles'][0]
        self.assertEqual(prof['name'], 'Bia')
        self.assertEqual(prof['unlockedCount'], 2)
        self.assertEqual(prof['modes']['missing-letter'], 2)
        self.assertEqual(prof['modes']['dictation'], 1)
        self.assertEqual(prof['hardest'][0], {'wordId': 'sol', 'errors': 2, 'hints': 0})
        self.assertEqual(len(prof['weekly']), srv.DASHBOARD_WEEKS)
        last = prof['weekly'][-1]
        # gato(2 modos) + sol(1 modo) = 3 dominâncias novas; repetição não conta.
        self.assertEqual((last['mastered'], last['errors'], last['hints']), (3, 2, 1))

        # Excluir o perfil limpa seus dados do painel.
        self.request('POST', '/api/me/reset-progress', body={}, token=tok)
        st, dash = self.request('GET', '/api/parent/dashboard', token=ptok)
        self.assertEqual(dash['profiles'][0]['weekly'][-1]['mastered'], 0)

    def test_parent_pin_rate_limit(self):
        self.request('POST', '/api/parent/setup', body={'pin': '4321'})
        for _ in range(srv.PIN_MAX_FAILS):
            st, _ = self.request('POST', '/api/parent/unlock', body={'pin': '0000'})
            self.assertEqual(st, 403)
        st, _ = self.request('POST', '/api/parent/unlock', body={'pin': '4321'})
        self.assertEqual(st, 429)

    def test_update_profile_pin_revokes_other_sessions_and_delete(self):
        _, p1 = self.request('POST', '/api/profiles', body={'name': 'Nina', 'avatar': 'tucano', 'pin': '1111'})
        pid = p1['profile']['id']
        tok1 = p1['token']

        _, s2 = self.request('POST', f'/api/profiles/{pid}/select', body={'pin': '1111'})
        tok2 = s2['token']

        # Trocar PIN sem currentPin -> 403
        st, _ = self.request('PATCH', '/api/me/profile', body={'pin': '2222'}, token=tok1)
        self.assertEqual(st, 403)

        # Trocar PIN com currentPin -> 200 e revoga tok2
        st, upd = self.request('PATCH', '/api/me/profile', body={'name': 'Nina S.', 'currentPin': '1111', 'pin': '2222'}, token=tok1)
        self.assertEqual(st, 200)
        self.assertEqual(upd['profile']['name'], 'Nina S.')

        st, _ = self.request('GET', '/api/me', token=tok2)
        self.assertEqual(st, 401)
        st, _ = self.request('GET', '/api/me', token=tok1)
        self.assertEqual(st, 200)

        # Excluir com PIN errado -> 403; certo -> 200 e invalida tok1
        st, _ = self.request('DELETE', '/api/me', body={'pin': '1111'}, token=tok1)
        self.assertEqual(st, 403)
        st, _ = self.request('DELETE', '/api/me', body={'pin': '2222'}, token=tok1)
        self.assertEqual(st, 200)
        st, _ = self.request('GET', '/api/me', token=tok1)
        self.assertEqual(st, 401)

    def test_import_legacy(self):
        _, p = self.request('POST', '/api/profiles', body={'name': 'Dani', 'avatar': 'zebra'})
        tok = p['token']
        st, res = self.request('POST', '/api/me/import', body={
            'unlocked': {
                'gato': {'modes': ['build-word', 'invalid-mode'], 'count': 3},
                'BAD ID!': {'modes': ['build-word'], 'count': 1},
            },
            'settings': {'lowercase': True, 'selectedCategory': 'animais', 'unknown': 123},
        }, token=tok)
        self.assertEqual(st, 200)
        self.assertIn('gato', res['data']['unlocked'])
        self.assertEqual(res['data']['unlocked']['gato']['modes'], ['build-word'])
        self.assertEqual(res['data']['unlocked']['gato']['count'], 3)
        self.assertNotIn('BAD ID!', res['data']['unlocked'])
        self.assertTrue(res['data']['settings']['lowercase'])
        self.assertEqual(res['data']['settings']['selectedCategory'], 'animais')

    def test_selected_level_setting_and_level3_unlock(self):
        _, p = self.request('POST', '/api/profiles', body={'name': 'Lia', 'avatar': 'coruja'})
        tok = p['token']
        self.assertEqual(p['data']['settings']['selectedLevel'], 'todos')

        st, res = self.request('PATCH', '/api/me/settings', body={'settings': {'selectedLevel': '3'}}, token=tok)
        self.assertEqual(st, 200)
        self.assertEqual(res['settings']['selectedLevel'], '3')

        st, res_bad = self.request('PATCH', '/api/me/settings', body={'settings': {'selectedLevel': '99'}}, token=tok)
        self.assertEqual(st, 200)
        self.assertEqual(res_bad['settings']['selectedLevel'], '3')

        for wid in ('leao', 'maca', 'passaro'):
            st, unl = self.request('POST', '/api/me/unlock', body={'wordId': wid, 'modeId': 'dictation'}, token=tok)
            self.assertEqual(st, 200)
            self.assertTrue(unl['isNew'])

    def test_new_phase2_modes_unlock(self):
        st, p = self.request('POST', '/api/profiles', body={'name': 'Bento', 'avatar': 'gato'})
        self.assertEqual(st, 201)
        tok = p['token']
        for mode_id in ('missing-syllable', 'sound-hunt', 'mini-phrases'):
            st, res = self.request('POST', '/api/me/unlock', body={'wordId': 'gato', 'modeId': mode_id}, token=tok)
            self.assertEqual(st, 200)
            self.assertIn(mode_id, res['entry']['modes'])

    def test_unlockable_avatars_and_themes_progression(self):
        # Avatar desbloqueável não pode ser escolhido na criação (0 figurinhas)
        st, _ = self.request('POST', '/api/profiles', body={'name': 'Clara', 'avatar': 'leao'})
        self.assertEqual(st, 400)

        st, created = self.request('POST', '/api/profiles', body={'name': 'Clara', 'avatar': 'gato'})
        self.assertEqual(st, 201)
        self.assertEqual(created['profile']['theme'], 'sol')
        tok = created['token']

        # Sem figurinhas suficientes -> 403 para avatar e tema desbloqueáveis
        st, _ = self.request('PATCH', '/api/me/profile', body={'avatar': 'coelho'}, token=tok)
        self.assertEqual(st, 403)

        st, _ = self.request('PATCH', '/api/me/settings', body={'settings': {'theme': 'invalido'}}, token=tok)
        self.assertEqual(st, 400)

        st, _ = self.request('PATCH', '/api/me/settings', body={'settings': {'theme': 'floresta'}}, token=tok)
        self.assertEqual(st, 403)

        # Desbloquear 5 palavras -> libera 'coelho' (5), ainda bloqueia 'floresta' (8)
        for wid in ('gato', 'pato', 'sapo', 'vaca', 'foca'):
            st, _ = self.request('POST', '/api/me/unlock', body={'wordId': wid, 'modeId': 'build-word'}, token=tok)
            self.assertEqual(st, 200)

        st, upd = self.request('PATCH', '/api/me/profile', body={'avatar': 'coelho'}, token=tok)
        self.assertEqual(st, 200)
        self.assertEqual(upd['profile']['avatar'], 'coelho')

        st, _ = self.request('PATCH', '/api/me/settings', body={'settings': {'theme': 'floresta'}}, token=tok)
        self.assertEqual(st, 403)

        # Desbloquear mais 3 palavras (total 8) -> libera tema 'floresta'
        for wid in ('rato', 'lobo', 'urso'):
            st, _ = self.request('POST', '/api/me/unlock', body={'wordId': wid, 'modeId': 'build-word'}, token=tok)
            self.assertEqual(st, 200)

        st, set_res = self.request('PATCH', '/api/me/settings', body={'settings': {'theme': 'floresta'}}, token=tok)
        self.assertEqual(st, 200)
        self.assertEqual(set_res['settings']['theme'], 'floresta')

        _, me = self.request('GET', '/api/me', token=tok)
        self.assertEqual(me['profile']['avatar'], 'coelho')
        self.assertEqual(me['profile']['theme'], 'floresta')
        self.assertEqual(me['data']['settings']['theme'], 'floresta')

        _, lst = self.request('GET', '/api/profiles')
        self.assertEqual(lst['profiles'][0]['avatar'], 'coelho')
        self.assertEqual(lst['profiles'][0]['theme'], 'floresta')

        st, eng_js = self.request('GET', '/js/engagement.js')
        self.assertEqual(st, 200)
        self.assertIn('AppEngagement', eng_js)


if __name__ == '__main__':
    unittest.main()
