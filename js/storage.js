(function () {
  'use strict';

  var STORAGE_KEY = 'letrinhas_v1';

  var DEFAULT_DATA = {
    unlocked: {},
    settings: {
      vowelColors: true,
      lowercase: false,
      extraLetters: false,
      soundEnabled: true,
      autoSpeak: false,
      selectedCategory: 'todos'
    }
  };

  var memoryFallback = null;

  function cloneDefaults() {
    return {
      unlocked: {},
      settings: {
        vowelColors: true,
        lowercase: false,
        extraLetters: false,
        soundEnabled: true,
        autoSpeak: false,
        selectedCategory: 'todos'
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

    if (raw.settings && typeof raw.settings === 'object') {
      if (typeof raw.settings.vowelColors === 'boolean') base.settings.vowelColors = raw.settings.vowelColors;
      if (typeof raw.settings.lowercase === 'boolean') base.settings.lowercase = raw.settings.lowercase;
      if (typeof raw.settings.extraLetters === 'boolean') base.settings.extraLetters = raw.settings.extraLetters;
      if (typeof raw.settings.soundEnabled === 'boolean') base.settings.soundEnabled = raw.settings.soundEnabled;
      if (typeof raw.settings.autoSpeak === 'boolean') base.settings.autoSpeak = raw.settings.autoSpeak;
      if (typeof raw.settings.selectedCategory === 'string') base.settings.selectedCategory = raw.settings.selectedCategory;
    }

    return base;
  }

  function load() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return memoryFallback ? normalize(memoryFallback) : cloneDefaults();
      }
      return normalize(JSON.parse(raw));
    } catch (e) {
      return memoryFallback ? normalize(memoryFallback) : cloneDefaults();
    }
  }

  function save(data) {
    memoryFallback = normalize(data);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryFallback));
    } catch (e) {
      // Safe fallback when storage is unavailable
    }
  }

  window.AppStorage = {
    load: load,
    save: save,

    unlockWord: function (wordId, modeId) {
      var data = load();
      var isNew = !data.unlocked[wordId];
      if (!data.unlocked[wordId]) {
        data.unlocked[wordId] = { modes: [], count: 0 };
      }
      var entry = data.unlocked[wordId];
      entry.count += 1;
      if (modeId && entry.modes.indexOf(modeId) === -1) {
        entry.modes.push(modeId);
      }
      save(data);
      return isNew;
    },

    isUnlocked: function (wordId) {
      var data = load();
      return !!data.unlocked[wordId];
    },

    getUnlockedCount: function () {
      var data = load();
      return Object.keys(data.unlocked).length;
    },

    updateSetting: function (key, value) {
      var data = load();
      data.settings[key] = value;
      save(data);
      return data.settings;
    },

    resetProgress: function () {
      var data = load();
      data.unlocked = {};
      save(data);
      return data;
    }
  };
})();
