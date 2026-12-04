(function () {
  'use strict';

  var LEGACY_KEY = 'letrinhas_v1';
  var LEGACY_MIGRATED_KEY = 'letrinhas_v1_migrated';
  var LOCAL_PROFILES_KEY = 'letrinhas_profiles_v2';
  var LOCAL_ACTIVE_KEY = 'letrinhas_local_active_id';
  var TOKEN_KEY = 'letrinhas_session_token';

  var STARTER_AVATAR_IDS = [
    'gato', 'pato', 'sapo', 'coruja', 'tucano', 'zebra',
    'macaco', 'peixe', 'urso', 'lobo', 'foca', 'vaca'
  ];

  var UNLOCKABLE_AVATARS = {
    coelho: 5,
    abelha: 10,
    girafa: 15,
    baleia: 20,
    leao: 30,
    tigre: 40,
    jacare: 50,
    tubarao: 60,
    foguete: 70,
    raposa: 80,
    panda: 90,
    unicornio: 100
  };

  var AVATAR_IDS = STARTER_AVATAR_IDS.concat(Object.keys(UNLOCKABLE_AVATARS));

  var THEME_UNLOCKS = {
    sol: 0,
    floresta: 8,
    oceano: 18,
    doces: 32,
    espaco: 50,
    'arco-iris': 75
  };

  var VALID_THEMES = Object.keys(THEME_UNLOCKS);

  var mode = 'local';
  var sessionToken = null;
  var activeProfile = null;
  var activeData = cloneDefaults();
  var syncQueue = Promise.resolve();
  var sessionExpiredListener = null;
  var syncErrorListener = null;
  var localStoreFallback = null;

  function cloneDefaults() {
    return {
      unlocked: {},
      stats: {},
      settings: {
        vowelColors: true,
        lowercase: false,
        extraLetters: false,
        soundEnabled: true,
        autoSpeak: false,
        selectedCategory: 'todos',
        selectedLevel: 'todos',
        theme: 'sol'
      }
    };
  }

  function normalize(raw) {
    var base = cloneDefaults();
    if (!raw || typeof raw !== 'object') return base;

    if (raw.unlocked && typeof raw.unlocked === 'object') {
      var keys = Object.keys(raw.unlocked);
      for (var i = 0; i < keys.length; i++) {
        var id = keys[i];
        var entry = raw.unlocked[id];
        if (entry && typeof entry === 'object') {
          base.unlocked[id] = {
            modes: Array.isArray(entry.modes) ? entry.modes.slice() : [],
            count: typeof entry.count === 'number' ? entry.count : 1
          };
        }
      }
    }

    if (raw.stats && typeof raw.stats === 'object') {
      var statKeys = Object.keys(raw.stats);
      for (var s = 0; s < statKeys.length; s++) {
        var st = raw.stats[statKeys[s]];
        if (st && typeof st === 'object') {
          var errs = Math.max(0, Math.floor(Number(st.errors) || 0));
          var hnts = Math.max(0, Math.floor(Number(st.hints) || 0));
          if (errs > 0 || hnts > 0) {
            base.stats[statKeys[s]] = { errors: errs, hints: hnts };
          }
        }
      }
    }

    if (raw.settings && typeof raw.settings === 'object') {
      if (typeof raw.settings.vowelColors === 'boolean') base.settings.vowelColors = raw.settings.vowelColors;
      if (typeof raw.settings.lowercase === 'boolean') base.settings.lowercase = raw.settings.lowercase;
      if (typeof raw.settings.extraLetters === 'boolean') base.settings.extraLetters = raw.settings.extraLetters;
      if (typeof raw.settings.soundEnabled === 'boolean') base.settings.soundEnabled = raw.settings.soundEnabled;
      if (typeof raw.settings.autoSpeak === 'boolean') base.settings.autoSpeak = raw.settings.autoSpeak;
      if (typeof raw.settings.selectedCategory === 'string') base.settings.selectedCategory = raw.settings.selectedCategory;
      var lvl = raw.settings.selectedLevel;
      if (lvl === 'todos' || lvl === '1' || lvl === '2' || lvl === '3') {
        base.settings.selectedLevel = lvl;
      }
      var th = raw.settings.theme;
      if (typeof th === 'string' && VALID_THEMES.indexOf(th) !== -1) {
        base.settings.theme = th;
      }
    }

    return base;
  }

  function safeSessionGet(key) {
    try {
      return window.sessionStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSessionSet(key, val) {
    try {
      if (val === null || val === undefined) {
        window.sessionStorage.removeItem(key);
      } else {
        window.sessionStorage.setItem(key, val);
      }
    } catch (e) {
      // Ignore
    }
  }

  function safeLocalGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeLocalSet(key, val) {
    try {
      if (val === null || val === undefined) {
        window.localStorage.removeItem(key);
      } else {
        window.localStorage.setItem(key, val);
      }
    } catch (e) {
      // Ignore
    }
  }

  function readToken() {
    if (sessionToken) return sessionToken;
    var s = safeSessionGet(TOKEN_KEY);
    if (s) {
      sessionToken = s;
      return s;
    }
    var l = safeLocalGet(TOKEN_KEY);
    if (l) {
      sessionToken = l;
      safeSessionSet(TOKEN_KEY, l);
      return l;
    }
    return null;
  }

  function writeToken(token) {
    sessionToken = token || null;
    safeSessionSet(TOKEN_KEY, sessionToken);
    if (sessionToken) {
      safeLocalSet(TOKEN_KEY, sessionToken);
    }
  }

  function clearStoredToken() {
    var prev = sessionToken || safeSessionGet(TOKEN_KEY);
    sessionToken = null;
    safeSessionSet(TOKEN_KEY, null);
    if (prev && safeLocalGet(TOKEN_KEY) === prev) {
      safeLocalSet(TOKEN_KEY, null);
    } else if (!prev) {
      safeLocalSet(TOKEN_KEY, null);
    }
  }

  // ---------------- LOCAL FALLBACK STORE ----------------

  function loadLocalStore() {
    var parsed = null;
    try {
      var raw = safeLocalGet(LOCAL_PROFILES_KEY);
      if (raw) parsed = JSON.parse(raw);
    } catch (e) {
      parsed = null;
    }
    if (!parsed && localStoreFallback) parsed = localStoreFallback;
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.profiles)) {
      parsed = { profiles: [] };
    }
    return parsed;
  }

  function saveLocalStore(store) {
    localStoreFallback = store;
    safeLocalSet(LOCAL_PROFILES_KEY, JSON.stringify(store));
  }

  function findLocalProfile(store, profileId) {
    for (var i = 0; i < store.profiles.length; i++) {
      if (store.profiles[i].id === profileId) return store.profiles[i];
    }
    return null;
  }

  function formatLocalProfileSummary(p) {
    var theme = (p.data && p.data.settings && p.data.settings.theme) || 'sol';
    if (VALID_THEMES.indexOf(theme) === -1) theme = 'sol';
    return {
      id: p.id,
      name: p.name,
      avatar: p.avatar,
      theme: theme,
      hasPin: !!p.pin,
      unlockedCount: Object.keys((p.data && p.data.unlocked) || {}).length,
      updatedAt: p.updatedAt || ''
    };
  }

  function formatActiveProfile(p) {
    if (!p) return null;
    return {
      id: p.id,
      name: p.name,
      avatar: p.avatar,
      theme: p.theme || 'sol',
      hasPin: !!p.hasPin
    };
  }

  function persistActiveToLocalStore() {
    if (mode !== 'local' || !activeProfile) return;
    var store = loadLocalStore();
    var p = findLocalProfile(store, activeProfile.id);
    if (!p) return;
    p.data = normalize(activeData);
    p.updatedAt = new Date().toISOString();
    saveLocalStore(store);
  }

  // ---------------- HTTP HELPERS ----------------

  function apiFetch(path, options) {
    var opts = options || {};
    var headers = { 'Accept': 'application/json' };
    if (opts.body !== undefined) {
      headers['Content-Type'] = 'application/json';
    }
    var tok = opts.auth === false ? null : readToken();
    if (tok) {
      headers['Authorization'] = 'Bearer ' + tok;
    }

    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timeoutId = null;
    if (controller && opts.timeoutMs) {
      timeoutId = window.setTimeout(function () {
        controller.abort();
      }, opts.timeoutMs);
    }

    return window.fetch(path, {
      method: opts.method || 'GET',
      headers: headers,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
      cache: 'no-store',
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      if (timeoutId) window.clearTimeout(timeoutId);
      return res.text().then(function (text) {
        var json = {};
        if (text) {
          try {
            json = JSON.parse(text);
          } catch (e) {
            json = {};
          }
        }
        if (!res.ok) {
          var err = new Error(json.error || ('Erro ' + res.status));
          err.status = res.status;
          err.payload = json;
          throw err;
        }
        return json;
      });
    }, function (err) {
      if (timeoutId) window.clearTimeout(timeoutId);
      throw err;
    });
  }

  function enqueueSync(fn) {
    syncQueue = syncQueue.then(fn).then(function (res) {
      if (typeof syncErrorListener === 'function') {
        syncErrorListener('');
      }
      return res;
    }, function (err) {
      if (err && err.status === 401) {
        clearStoredToken();
        activeProfile = null;
        activeData = cloneDefaults();
        if (typeof sessionExpiredListener === 'function') {
          sessionExpiredListener();
        }
        return;
      }
      if (typeof syncErrorListener === 'function') {
        syncErrorListener('Sem conexão com o servidor. Tentando novamente...');
      }
    });
    return syncQueue;
  }

  function getLegacyLocalProgress() {
    if (safeLocalGet(LEGACY_MIGRATED_KEY)) return null;
    try {
      var raw = safeLocalGet(LEGACY_KEY);
      if (!raw) return null;
      var parsed = normalize(JSON.parse(raw));
      var count = Object.keys(parsed.unlocked).length;
      if (count === 0) return null;
      return { unlockedCount: count, data: parsed };
    } catch (e) {
      return null;
    }
  }

  function markLegacyMigrated() {
    safeLocalSet(LEGACY_MIGRATED_KEY, '1');
  }

  function restoreLocalFallbackSession() {
    mode = 'local';
    var localId = safeSessionGet(LOCAL_ACTIVE_KEY) || safeLocalGet(LOCAL_ACTIVE_KEY);
    if (localId) {
      var store = loadLocalStore();
      var found = findLocalProfile(store, localId);
      if (found) {
        activeData = normalize(found.data);
        activeProfile = {
          id: found.id,
          name: found.name,
          avatar: found.avatar,
          theme: activeData.settings.theme || 'sol',
          hasPin: !!found.pin
        };
      }
    }
    return { mode: mode, profile: activeProfile, data: activeData };
  }

  // ---------------- PUBLIC API ----------------

  window.AppStorage = {
    STARTER_AVATAR_IDS: STARTER_AVATAR_IDS,
    UNLOCKABLE_AVATARS: UNLOCKABLE_AVATARS,
    AVATAR_IDS: AVATAR_IDS,
    THEME_UNLOCKS: THEME_UNLOCKS,
    VALID_THEMES: VALID_THEMES,

    getMode: function () {
      return mode;
    },

    getActiveProfile: function () {
      return activeProfile ? Object.assign({}, activeProfile) : null;
    },

    setSessionExpiredListener: function (fn) {
      sessionExpiredListener = typeof fn === 'function' ? fn : null;
    },

    setSyncErrorListener: function (fn) {
      syncErrorListener = typeof fn === 'function' ? fn : null;
    },

    getLegacyLocalProgress: getLegacyLocalProgress,

    init: function () {
      if (window.location.protocol === 'file:' || typeof window.fetch !== 'function') {
        return Promise.resolve(restoreLocalFallbackSession());
      }

      return apiFetch('/api/health', { auth: false, timeoutMs: 2500 }).then(function () {
        mode = 'server';
        var tok = readToken();
        if (!tok) {
          return { mode: mode, profile: null, data: activeData };
        }
        return apiFetch('/api/me', { timeoutMs: 4000 }).then(function (res) {
          activeProfile = formatActiveProfile(res.profile);
          activeData = normalize(res.data);
          return { mode: mode, profile: activeProfile, data: activeData };
        }, function (err) {
          if (err && err.status === 401) {
            clearStoredToken();
          }
          activeProfile = null;
          activeData = cloneDefaults();
          return { mode: mode, profile: null, data: activeData };
        });
      }, function () {
        return restoreLocalFallbackSession();
      });
    },

    listProfiles: function () {
      if (mode === 'server') {
        return apiFetch('/api/profiles', { auth: false, timeoutMs: 5000 }).then(function (res) {
          return res.profiles || [];
        });
      }
      var store = loadLocalStore();
      var list = store.profiles.map(formatLocalProfileSummary);
      list.sort(function (a, b) {
        return String(b.updatedAt).localeCompare(String(a.updatedAt));
      });
      return Promise.resolve(list);
    },

    createProfile: function (opts) {
      var name = String(opts && opts.name || '').trim();
      var avatar = (opts && opts.avatar) || STARTER_AVATAR_IDS[0];
      var pin = opts && opts.pin ? String(opts.pin) : '';
      var importLegacy = !!(opts && opts.importLegacy);

      if (mode === 'server') {
        return apiFetch('/api/profiles', {
          method: 'POST',
          auth: false,
          body: { name: name, avatar: avatar, pin: pin || null }
        }).then(function (res) {
          syncQueue = Promise.resolve();
          writeToken(res.token);
          activeProfile = formatActiveProfile(res.profile);
          activeData = normalize(res.data);

          var legacy = importLegacy ? getLegacyLocalProgress() : null;
          if (legacy) {
            return apiFetch('/api/me/import', {
              method: 'POST',
              body: legacy.data
            }).then(function (imp) {
              activeData = normalize(imp.data);
              markLegacyMigrated();
              return { profile: activeProfile, data: activeData };
            });
          }
          return { profile: activeProfile, data: activeData };
        });
      }

      if (!name || name.length > 24) {
        return Promise.reject(new Error('O nome precisa ter entre 1 e 24 letras.'));
      }
      if (STARTER_AVATAR_IDS.indexOf(avatar) === -1) {
        return Promise.reject(new Error('Escolha um bichinho válido.'));
      }
      if (pin && !/^\d{4}$/.test(pin)) {
        return Promise.reject(new Error('O PIN precisa ter 4 números.'));
      }
      var store = loadLocalStore();
      var newId = 'loc_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
      var legacyLocal = importLegacy ? getLegacyLocalProgress() : null;
      var initialData = legacyLocal ? normalize(legacyLocal.data) : cloneDefaults();
      if (legacyLocal) markLegacyMigrated();

      var entry = {
        id: newId,
        name: name,
        avatar: avatar,
        pin: pin || '',
        data: initialData,
        updatedAt: new Date().toISOString()
      };
      store.profiles.push(entry);
      saveLocalStore(store);

      safeSessionSet(LOCAL_ACTIVE_KEY, newId);
      safeLocalSet(LOCAL_ACTIVE_KEY, newId);
      activeData = normalize(entry.data);
      activeProfile = {
        id: entry.id,
        name: entry.name,
        avatar: entry.avatar,
        theme: activeData.settings.theme || 'sol',
        hasPin: !!entry.pin
      };
      return Promise.resolve({ profile: activeProfile, data: activeData });
    },

    selectProfile: function (profileId, pin) {
      if (mode === 'server') {
        return apiFetch('/api/profiles/' + encodeURIComponent(profileId) + '/select', {
          method: 'POST',
          auth: false,
          body: { pin: pin || '' }
        }).then(function (res) {
          syncQueue = Promise.resolve();
          writeToken(res.token);
          activeProfile = formatActiveProfile(res.profile);
          activeData = normalize(res.data);
          return { profile: activeProfile, data: activeData };
        });
      }

      var store = loadLocalStore();
      var p = findLocalProfile(store, profileId);
      if (!p) return Promise.reject(new Error('Perfil não encontrado.'));
      if (p.pin && p.pin !== String(pin || '')) {
        return Promise.reject(new Error('PIN incorreto. Tente de novo!'));
      }
      p.updatedAt = new Date().toISOString();
      saveLocalStore(store);

      safeSessionSet(LOCAL_ACTIVE_KEY, p.id);
      safeLocalSet(LOCAL_ACTIVE_KEY, p.id);
      activeData = normalize(p.data);
      activeProfile = {
        id: p.id,
        name: p.name,
        avatar: p.avatar,
        theme: activeData.settings.theme || 'sol',
        hasPin: !!p.pin
      };
      return Promise.resolve({ profile: activeProfile, data: activeData });
    },

    refreshActiveProfile: function () {
      if (!activeProfile) return Promise.resolve(null);
      if (mode === 'server') {
        var expectedProfileId = activeProfile.id;
        return syncQueue.then(function () {
          if (!activeProfile || activeProfile.id !== expectedProfileId) return null;
          return apiFetch('/api/me', { timeoutMs: 4000 }).then(function (res) {
            if (!activeProfile || activeProfile.id !== expectedProfileId) return null;
            activeProfile = formatActiveProfile(res.profile);
            activeData = normalize(res.data);
            return { profile: activeProfile, data: activeData };
          }, function (err) {
            if (err && err.status === 401) {
              clearStoredToken();
              activeProfile = null;
              activeData = cloneDefaults();
              if (typeof sessionExpiredListener === 'function') {
                sessionExpiredListener();
              }
            }
            return null;
          });
        });
      }
      var store = loadLocalStore();
      var p = findLocalProfile(store, activeProfile.id);
      if (p) {
        activeData = normalize(p.data);
      }
      return Promise.resolve({ profile: activeProfile, data: activeData });
    },

    updateActiveProfile: function (opts) {
      if (!activeProfile) return Promise.reject(new Error('Nenhum perfil ativo.'));
      if (mode === 'server') {
        return syncQueue.then(function () {
          return apiFetch('/api/me/profile', {
            method: 'PATCH',
            body: opts
          });
        }).then(function (res) {
          activeProfile = formatActiveProfile(res.profile);
          return activeProfile;
        });
      }

      var store = loadLocalStore();
      var p = findLocalProfile(store, activeProfile.id);
      if (!p) return Promise.reject(new Error('Perfil não encontrado.'));
      if (opts.name !== undefined) {
        var trimmed = String(opts.name).trim();
        if (!trimmed || trimmed.length > 24) {
          return Promise.reject(new Error('O nome precisa ter entre 1 e 24 letras.'));
        }
        p.name = trimmed;
      }
      if (opts.avatar !== undefined && opts.avatar !== null) {
        if (AVATAR_IDS.indexOf(opts.avatar) === -1) {
          return Promise.reject(new Error('Avatar inválido.'));
        }
        var reqAv = UNLOCKABLE_AVATARS[opts.avatar] || 0;
        var unlockedCnt = Object.keys((p.data && p.data.unlocked) || {}).length;
        if (reqAv > 0 && opts.avatar !== p.avatar && unlockedCnt < reqAv) {
          return Promise.reject(new Error('Este bichinho desbloqueia com ' + reqAv + ' figurinhas no álbum!'));
        }
        p.avatar = opts.avatar;
      }
      var changingPin = !!opts.removePin || (opts.pin !== undefined && opts.pin !== '');
      if (changingPin) {
        if (p.pin && p.pin !== String(opts.currentPin || '')) {
          return Promise.reject(new Error('PIN atual incorreto.'));
        }
        if (opts.removePin) {
          p.pin = '';
        } else {
          if (!/^\d{4}$/.test(String(opts.pin))) {
            return Promise.reject(new Error('O PIN precisa ter 4 números.'));
          }
          p.pin = String(opts.pin);
        }
      }
      p.updatedAt = new Date().toISOString();
      saveLocalStore(store);
      activeProfile = {
        id: p.id,
        name: p.name,
        avatar: p.avatar,
        theme: (activeData && activeData.settings && activeData.settings.theme) || 'sol',
        hasPin: !!p.pin
      };
      return Promise.resolve(activeProfile);
    },

    deleteActiveProfile: function (pin) {
      if (!activeProfile) return Promise.reject(new Error('Nenhum perfil ativo.'));
      if (mode === 'server') {
        return syncQueue.then(function () {
          return apiFetch('/api/me', {
            method: 'DELETE',
            body: { pin: pin || '' }
          });
        }).then(function () {
          clearStoredToken();
          activeProfile = null;
          activeData = cloneDefaults();
          return true;
        });
      }

      var store = loadLocalStore();
      var p = findLocalProfile(store, activeProfile.id);
      if (p && p.pin && p.pin !== String(pin || '')) {
        return Promise.reject(new Error('PIN incorreto. Tente de novo!'));
      }
      store.profiles = store.profiles.filter(function (item) {
        return item.id !== activeProfile.id;
      });
      saveLocalStore(store);
      safeSessionSet(LOCAL_ACTIVE_KEY, null);
      safeLocalSet(LOCAL_ACTIVE_KEY, null);
      activeProfile = null;
      activeData = cloneDefaults();
      return Promise.resolve(true);
    },

    clearActiveProfile: function () {
      activeProfile = null;
      activeData = cloneDefaults();
      syncQueue = Promise.resolve();
      clearStoredToken();
      safeSessionSet(LOCAL_ACTIVE_KEY, null);
      safeLocalSet(LOCAL_ACTIVE_KEY, null);
    },

    // ---------------- SYNC METHODS (USED BY APP & AUDIO) ----------------

    load: function () {
      return activeData;
    },

    save: function (data) {
      activeData = normalize(data);
      persistActiveToLocalStore();
    },

    unlockWord: function (wordId, modeId) {
      var isNew = !activeData.unlocked[wordId];
      if (!activeData.unlocked[wordId]) {
        activeData.unlocked[wordId] = { modes: [], count: 0 };
      }
      var entry = activeData.unlocked[wordId];
      entry.count += 1;
      if (modeId && entry.modes.indexOf(modeId) === -1) {
        entry.modes.push(modeId);
      }

      if (mode === 'server' && readToken()) {
        enqueueSync(function () {
          return apiFetch('/api/me/unlock', {
            method: 'POST',
            body: { wordId: wordId, modeId: modeId || null }
          });
        });
      } else {
        persistActiveToLocalStore();
      }
      return isNew;
    },

    // Registra erro/dica/acerto limpo por palavra (repetição espaçada).
    recordStat: function (wordId, kind) {
      if (!wordId || (kind !== 'error' && kind !== 'hint' && kind !== 'clean')) return;
      if (!activeData.stats) activeData.stats = {};
      var cur = activeData.stats[wordId] || { errors: 0, hints: 0 };
      if (kind === 'error') cur.errors = Math.min(cur.errors + 1, 99);
      else if (kind === 'hint') cur.hints = Math.min(cur.hints + 1, 99);
      else {
        cur.errors = Math.max(cur.errors - 1, 0);
        cur.hints = Math.max(cur.hints - 1, 0);
      }
      if (cur.errors > 0 || cur.hints > 0) {
        activeData.stats[wordId] = cur;
      } else {
        delete activeData.stats[wordId];
      }

      if (mode === 'server' && readToken()) {
        enqueueSync(function () {
          return apiFetch('/api/me/stats', {
            method: 'POST',
            body: { wordId: wordId, kind: kind }
          });
        });
      } else {
        persistActiveToLocalStore();
      }
    },

    getWordStat: function (wordId) {
      var s = activeData.stats && activeData.stats[wordId];
      return s ? { errors: s.errors, hints: s.hints } : { errors: 0, hints: 0 };
    },

    isUnlocked: function (wordId) {
      return !!activeData.unlocked[wordId];
    },

    getUnlockedCount: function () {
      return Object.keys(activeData.unlocked).length;
    },

    updateSetting: function (key, value) {
      if (key === 'theme') {
        if (typeof value !== 'string' || VALID_THEMES.indexOf(value) === -1) {
          return activeData.settings;
        }
        var reqTheme = THEME_UNLOCKS[value] || 0;
        if (reqTheme > 0 && value !== activeData.settings.theme && Object.keys(activeData.unlocked).length < reqTheme) {
          return activeData.settings;
        }
        if (activeProfile) {
          activeProfile.theme = value;
        }
      }
      activeData.settings[key] = value;
      if (mode === 'server' && readToken()) {
        var patch = {};
        patch[key] = value;
        enqueueSync(function () {
          return apiFetch('/api/me/settings', {
            method: 'PATCH',
            body: { settings: patch }
          });
        });
      } else {
        persistActiveToLocalStore();
      }
      return activeData.settings;
    },

    resetProgress: function () {
      activeData.unlocked = {};
      activeData.stats = {};
      if (mode === 'server' && readToken()) {
        enqueueSync(function () {
          return apiFetch('/api/me/reset-progress', {
            method: 'POST',
            body: {}
          });
        });
      } else {
        persistActiveToLocalStore();
      }
      return activeData;
    }
  };
})();
