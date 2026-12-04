(function () {
  'use strict';

  function readAppVersion() {
    var meta = document.querySelector('meta[name="app-version"]');
    var content = meta && meta.getAttribute('content');
    return content && content.trim() ? content.trim() : '1.0.0';
  }

  var APP_VERSION = readAppVersion();
  window.AppVersion = APP_VERSION;

  var MODES = [
    {
      id: 'missing-letter',
      title: 'QUAL LETRA FALTA?',
      subtitle: 'Complete a letra que sumiu',
      badge: 'FÁCIL',
      color: 'mode-sky',
      iconKey: 'modeMissing'
    },
    {
      id: 'missing-syllable',
      title: 'QUAL SÍLABA FALTA?',
      subtitle: 'Escolha o pedacinho que falta',
      badge: 'SÍLABA',
      color: 'mode-teal',
      iconKey: 'modeMissingSyllable'
    },
    {
      id: 'build-word',
      title: 'MONTE A PALAVRA',
      subtitle: 'Arraste as letras para formar a palavra',
      badge: 'LETRAS',
      color: 'mode-amber',
      iconKey: 'modeWord'
    },
    {
      id: 'build-syllables',
      title: 'MONTE COM SÍLABAS',
      subtitle: 'Junte os pedacinhos da palavra',
      badge: 'SÍLABAS',
      color: 'mode-mint',
      iconKey: 'modeSyllable'
    },
    {
      id: 'read-match',
      title: 'LEIA E ENCONTRE',
      subtitle: 'Leia a palavra e escolha a figura',
      badge: 'LEITURA',
      color: 'mode-berry',
      iconKey: 'modeRead'
    },
    {
      id: 'sound-hunt',
      title: 'CAÇA-SOM E RIMA',
      subtitle: 'Encontre figuras com som parecido',
      badge: 'SONS',
      color: 'mode-coral',
      iconKey: 'modeSoundHunt'
    },
    {
      id: 'dictation',
      title: 'DITADO MÁGICO',
      subtitle: 'Ouça a palavra, monte as letras e descubra a figura!',
      badge: 'ÁUDIO',
      color: 'mode-violet',
      iconKey: 'modeDictation'
    },
    {
      id: 'mini-phrases',
      title: 'MINI-FRASES',
      subtitle: 'Organize as palavras para montar uma frase',
      badge: 'FRASES',
      color: 'mode-indigo',
      iconKey: 'modeMiniPhrases'
    }
  ];

  var state = {
    screen: 'loading',
    mode: null,
    roundWords: [],
    currentIndex: 0,
    roundScore: 0,
    wordSolved: false,
    solvedAt: 0,
    newlyUnlockedInWord: false,
    wordJustMastered: false,
    newMedalsInWord: [],
    newRewardsInWord: [],
    roundMasteredWords: [],
    roundNewMedals: [],
    roundNewRewards: [],
    hintLevel: 0,
    wordErrors: 0,
    wrongStreak: 0,
    activeDragCleanup: null,
    activeTapTile: null,
    keyBuffer: '',
    keyBufferTimer: null,
    albumTab: 'stickers',
    albumCategory: 'todos',
    albumLevel: 'todos',
    albumStatus: 'todos',
    albumPendingMode: 'todos',
    confirmReset: false,
    roundPuzzle: null,
    profiles: [],
    profilesLoading: false,
    profilesError: '',
    modal: null,
    syncWarning: ''
  };

  var appEl = document.getElementById('app');

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function applyBodySettings(settings) {
    document.body.classList.toggle('show-vowel-colors', !!settings.vowelColors);
    document.body.classList.toggle('is-lowercase', !!settings.lowercase);
    var hasProfile = window.AppStorage && window.AppStorage.getActiveProfile();
    var themeId = (hasProfile && state.screen !== 'profiles' && state.screen !== 'loading' && settings && settings.theme)
      ? settings.theme
      : 'sol';
    document.documentElement.setAttribute('data-theme', themeId);
  }

  function clearKeyBuffer() {
    state.keyBuffer = '';
    if (state.keyBufferTimer) {
      window.clearTimeout(state.keyBufferTimer);
      state.keyBufferTimer = null;
    }
  }

  function clearDrag() {
    if (state.activeDragCleanup) {
      state.activeDragCleanup();
      state.activeDragCleanup = null;
    }
    state.activeTapTile = null;
    clearKeyBuffer();
  }

  function getModeInfo(modeId) {
    for (var i = 0; i < MODES.length; i++) {
      if (MODES[i].id === modeId) return MODES[i];
    }
    return MODES[0];
  }

  function getCategoryInfo(catId) {
    var cats = window.AppCategories;
    for (var i = 0; i < cats.length; i++) {
      if (cats[i].id === catId) return cats[i];
    }
    return cats[0];
  }

  function getLevelInfo(levelId) {
    var lvls = window.AppLevels || [];
    var target = String(levelId || 'todos');
    for (var i = 0; i < lvls.length; i++) {
      if (String(lvls[i].id) === target) return lvls[i];
    }
    return lvls[0];
  }

  function getLevelStats(data, levelId, categoryId) {
    var total = 0;
    var unlocked = 0;
    var unlockedMap = (data && data.unlocked) || {};
    for (var i = 0; i < window.AppWords.length; i++) {
      var w = window.AppWords[i];
      var catOk = !categoryId || categoryId === 'todos' || w.category === categoryId;
      var lvlOk = !levelId || levelId === 'todos' || String(w.level) === String(levelId);
      if (catOk && lvlOk) {
        total += 1;
        if (unlockedMap[w.id]) unlocked += 1;
      }
    }
    return { unlocked: unlocked, total: total };
  }

  function getPoolForMode(modeId, categoryId, levelId) {
    if (modeId === 'mini-phrases') {
      var phraseItems = window.AppPhrases || [];
      var filtered = phraseItems.filter(function (p) {
        var catOk = categoryId === 'todos' || p.category === categoryId;
        var lvlOk = !levelId || levelId === 'todos' || String(p.level) === String(levelId);
        return catOk && lvlOk;
      });
      if (filtered.length === 0) {
        filtered = phraseItems.filter(function (p) {
          return categoryId === 'todos' || p.category === categoryId;
        });
      }
      if (filtered.length === 0) filtered = phraseItems;
      return filtered.map(function (p) {
        return {
          id: p.wordId,
          word: p.words.join(' '),
          category: p.category,
          level: p.level,
          phrase: p
        };
      });
    }

    var pool = window.AppWords.filter(function (w) {
      var catOk = categoryId === 'todos' || w.category === categoryId;
      var lvlOk = !levelId || levelId === 'todos' || String(w.level) === String(levelId);
      var sylOk = (modeId !== 'build-syllables' && modeId !== 'missing-syllable') || w.syllables.length >= 2;
      var soundOk = modeId !== 'sound-hunt' || window.AppWordHelpers.isSoundHuntEligible(w);
      return catOk && lvlOk && sylOk && soundOk;
    });
    return pool;
  }

  var STRUGGLE_MIN_SCORE = 2;
  var MAX_STRUGGLING_PER_ROUND = 2;
  var AUTO_HINT_AFTER_WRONG = 3;

  // Dificuldade da palavra: erros pesam mais que dicas.
  function getDifficultyScore(wordId) {
    var s = window.AppStorage.getWordStat(wordId);
    return s.errors * 2 + s.hints;
  }

  function pickRoundWords(modeId, categoryId, levelId, focusWordId) {
    var data = window.AppStorage.load();
    var pool = getPoolForMode(modeId, categoryId, levelId);

    var focusObj = null;
    var unlearned = [];
    var learned = [];
    for (var i = 0; i < pool.length; i++) {
      var w = pool[i];
      if (focusWordId && w.id === focusWordId) {
        focusObj = w;
        continue;
      }
      var entry = data.unlocked[w.id];
      if (!entry || entry.modes.indexOf(modeId) === -1) {
        unlearned.push(w);
      } else {
        learned.push(w);
      }
    }

    var orderedUnlearned;
    if (!levelId || levelId === 'todos') {
      // Progressão automática: prioriza não aprendidas do nível 1, depois 2, depois 3.
      var l1 = window.AppWordHelpers.shuffle(unlearned.filter(function (w) { return w.level === 1; }));
      var l2 = window.AppWordHelpers.shuffle(unlearned.filter(function (w) { return w.level === 2; }));
      var l3 = window.AppWordHelpers.shuffle(unlearned.filter(function (w) { return w.level === 3; }));
      orderedUnlearned = l1.concat(l2, l3);
    } else {
      orderedUnlearned = window.AppWordHelpers.shuffle(unlearned);
    }

    var combined = orderedUnlearned.concat(window.AppWordHelpers.shuffle(learned));
    // Repetição espaçada: palavras com mais erros/dicas entram primeiro (até 2 por rodada).
    var struggling = pool.filter(function (w) {
      return w !== focusObj && getDifficultyScore(w.id) >= STRUGGLE_MIN_SCORE;
    }).sort(function (a, b) {
      return getDifficultyScore(b.id) - getDifficultyScore(a.id);
    }).slice(0, MAX_STRUGGLING_PER_ROUND);
    if (struggling.length > 0) {
      combined = struggling.concat(combined.filter(function (w) {
        return struggling.indexOf(w) === -1;
      }));
    }
    if (focusObj) {
      combined = [focusObj].concat(combined);
    }
    return combined.slice(0, Math.min(5, combined.length));
  }

  function startMode(modeId, opts) {
    var data = window.AppStorage.load();
    var cat = (opts && opts.category) || data.settings.selectedCategory;
    var lvl = (opts && opts.level) || data.settings.selectedLevel;
    var focusWordId = opts && opts.focusWordId ? opts.focusWordId : null;
    var words = pickRoundWords(modeId, cat, lvl, focusWordId);
    if (words.length === 0 && (cat !== 'todos' || lvl !== 'todos')) {
      words = pickRoundWords(modeId, 'todos', 'todos', focusWordId);
    }
    if (words.length === 0) return;

    state.modal = null;
    state.screen = 'game';
    state.mode = modeId;
    state.roundWords = words;
    state.currentIndex = 0;
    state.roundScore = 0;
    state.roundMasteredWords = [];
    state.roundNewMedals = [];
    state.roundNewRewards = [];
    state.confirmReset = false;
    prepareCurrentWord();
    render();
  }

  function prepareCurrentWord() {
    var wordObj = state.roundWords[state.currentIndex];
    var data = window.AppStorage.load();
    state.wordSolved = false;
    state.newlyUnlockedInWord = false;
    state.wordJustMastered = false;
    state.newMedalsInWord = [];
    state.newRewardsInWord = [];
    state.hintLevel = 0;
    state.wordErrors = 0;
    state.wrongStreak = 0;

    if (state.mode === 'missing-letter') {
      var chars = wordObj.word.split('');
      var missingIdx = 0;
      if (Math.random() < 0.5) {
        var vowelIndices = [];
        for (var i = 0; i < chars.length; i++) {
          if (window.AppWordHelpers.isVowel(chars[i])) vowelIndices.push(i);
        }
        if (vowelIndices.length > 0) {
          missingIdx = vowelIndices[Math.floor(Math.random() * vowelIndices.length)];
        }
      }
      var targetChar = chars[missingIdx];
      var distractors = window.AppWordHelpers.getDistractorLetters([targetChar], 3);
      var options = window.AppWordHelpers.shuffle([targetChar].concat(distractors));
      state.roundPuzzle = {
        chars: chars,
        missingIdx: missingIdx,
        options: options
      };
    } else if (state.mode === 'missing-syllable') {
      var mSyls = wordObj.syllables.slice();
      var mIdx = Math.floor(Math.random() * mSyls.length);
      var targetSyl = mSyls[mIdx];
      var sylDistractors = window.AppWordHelpers.getDistractorSyllables([targetSyl], 3);
      var sylOptions = window.AppWordHelpers.shuffle([targetSyl].concat(sylDistractors));
      state.roundPuzzle = {
        syllables: mSyls,
        missingIdx: mIdx,
        options: sylOptions
      };
    } else if (state.mode === 'build-word' || state.mode === 'dictation') {
      var letters = wordObj.word.split('');
      var extras = data.settings.extraLetters
        ? window.AppWordHelpers.getDistractorLetters(letters, 2)
        : [];
      var tray = window.AppWordHelpers.shuffleNotEqual(letters.concat(extras));
      state.roundPuzzle = {
        expected: letters,
        tray: tray
      };
    } else if (state.mode === 'build-syllables') {
      var syls = wordObj.syllables.slice();
      var extraSyls = window.AppWordHelpers.getDistractorSyllables(syls, 2);
      var sylTray = window.AppWordHelpers.shuffleNotEqual(syls.concat(extraSyls));
      state.roundPuzzle = {
        expected: syls,
        tray: sylTray
      };
    } else if (state.mode === 'read-match') {
      var sameCat = window.AppWords.filter(function (w) {
        return w.id !== wordObj.id && w.category === wordObj.category;
      });
      var otherCat = window.AppWords.filter(function (w) {
        return w.id !== wordObj.id && w.category !== wordObj.category;
      });
      var distractorPool = window.AppWordHelpers.shuffle(sameCat).concat(window.AppWordHelpers.shuffle(otherCat));
      var choices = window.AppWordHelpers.shuffle([wordObj].concat(distractorPool.slice(0, 2)));
      state.roundPuzzle = {
        choices: choices,
        eliminatedIds: {}
      };
    } else if (state.mode === 'sound-hunt') {
      var prompt = window.AppWordHelpers.getSoundHuntPrompt(wordObj);
      state.roundPuzzle = {
        kind: prompt.kind,
        answerId: prompt.answer.id,
        answerWord: prompt.answer,
        choices: prompt.choices,
        eliminatedIds: {}
      };
    } else if (state.mode === 'mini-phrases') {
      var pWords = wordObj.phrase.words.slice();
      var pExtras = data.settings.extraLetters && wordObj.phrase.distractors && wordObj.phrase.distractors.length > 0
        ? [wordObj.phrase.distractors[0]]
        : [];
      var pTray = window.AppWordHelpers.shuffleNotEqual(pWords.concat(pExtras));
      state.roundPuzzle = {
        expected: pWords,
        tray: pTray
      };
    }
  }

  function tileClassForText(text) {
    if (state.mode === 'mini-phrases') {
      return 'tile-phrase';
    }
    if (text.length === 1) {
      return window.AppWordHelpers.isVowel(text) ? 'tile-vowel' : 'tile-consonant';
    }
    return 'tile-syllable';
  }

  function triggerShake(el) {
    if (!el) return;
    el.classList.remove('gentle-shake');
    void el.offsetWidth;
    el.classList.add('gentle-shake');
  }

  function render() {
    clearDrag();
    var data = window.AppStorage.load();
    applyBodySettings(data.settings);

    if (state.screen === 'loading') {
      renderLoading();
      return;
    }

    if (state.screen === 'profiles') {
      renderProfiles();
      renderModalOverlay();
      return;
    }

    if (!window.AppStorage.getActiveProfile()) {
      openProfilesScreen();
      return;
    }

    if (state.screen === 'menu') {
      renderMenu(data);
    } else if (state.screen === 'game') {
      renderGame(data);
    } else if (state.screen === 'round-complete') {
      renderRoundComplete();
    } else if (state.screen === 'album') {
      renderAlbum(data);
    }

    renderSyncBanner();
    renderModalOverlay();
  }

  function renderSyncBanner() {
    var existing = document.getElementById('sync-warning-banner');
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
    if (!state.syncWarning) return;
    var banner = document.createElement('div');
    banner.id = 'sync-warning-banner';
    banner.className = 'sync-banner';
    banner.textContent = state.syncWarning;
    document.body.appendChild(banner);
  }

  function renderVersionFooterHtml() {
    return (
      '<div class="app-version-footer" aria-label="Versão da aplicação">' +
        '<span class="app-version-badge">Letrinhas · v' + escapeHtml(APP_VERSION) + '</span>' +
      '</div>'
    );
  }

  function renderLoading() {
    appEl.innerHTML =
      '<div class="page-shell profiles-shell">' +
        '<div class="loading-card">' +
          '<div class="brand-tiles" aria-hidden="true">' +
            '<span class="mini-tile tile-consonant">L</span>' +
            '<span class="mini-tile tile-vowel">E</span>' +
            '<span class="mini-tile tile-consonant">R</span>' +
          '</div>' +
          '<p class="loading-text">Carregando Letrinhas...</p>' +
        '</div>' +
      '</div>';
  }

  function openProfilesScreen(errorMessage) {
    window.AppAudio.stop();
    state.screen = 'profiles';
    state.modal = null;
    state.profilesLoading = true;
    state.profilesError = errorMessage || '';
    render();

    window.AppStorage.listProfiles().then(function (list) {
      state.profiles = list || [];
      state.profilesLoading = false;
      if (state.screen === 'profiles') render();
    }, function () {
      state.profiles = [];
      state.profilesLoading = false;
      state.profilesError = 'Não foi possível carregar os perfis.';
      if (state.screen === 'profiles') render();
    });
  }

  function enterProfileMenu() {
    state.modal = null;
    state.screen = 'menu';
    state.albumTab = 'stickers';
    state.albumCategory = 'todos';
    state.albumLevel = 'todos';
    state.albumStatus = 'todos';
    state.albumPendingMode = 'todos';
    state.confirmReset = false;
    state.profilesError = '';
    render();
  }

  function renderProfiles() {
    var totalWords = window.AppWords.length;
    var isLocalMode = window.AppStorage.getMode() === 'local';

    var cardsHtml = state.profiles.map(function (p) {
      var avatarSvg = window.AppIllustrations[p.avatar] || window.AppIllustrations.gato;
      var lockBadge = p.hasPin
        ? '<span class="profile-lock-badge" title="Protegido com PIN">' + window.AppIcons.lock + '</span>'
        : '';
      var pTheme = escapeHtml(p.theme || 'sol');
      return (
        '<button type="button" class="profile-card" data-profile-id="' + escapeHtml(p.id) + '" data-profile-theme="' + pTheme + '">' +
          lockBadge +
          '<div class="profile-card-avatar">' + avatarSvg + '</div>' +
          '<div class="profile-card-name">' + escapeHtml(p.name) + '</div>' +
          '<div class="profile-card-stars">' +
            window.AppIcons.star +
            '<span>' + (p.unlockedCount || 0) + ' / ' + totalWords + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    cardsHtml +=
      '<button type="button" class="profile-card is-add" id="add-profile-btn">' +
        '<div class="profile-add-circle">' + window.AppIcons.plus + '</div>' +
        '<div class="profile-card-name">NOVO PERFIL</div>' +
        '<div class="profile-add-sub">Criar jogador</div>' +
      '</button>';

    var emptyNotice = !state.profilesLoading && state.profiles.length === 0
      ? '<p class="profiles-empty-hint">Crie o primeiro perfil para guardar suas figurinhas!</p>'
      : '';

    var errBanner = state.profilesError
      ? '<div class="form-error" style="max-width:520px;margin:0 auto;">' + escapeHtml(state.profilesError) + '</div>'
      : '';

    var modeBadge = isLocalMode
      ? '<span class="mode-local-badge" title="Sem servidor ativo — salvando apenas neste navegador">MODO OFFLINE</span>'
      : '';

    appEl.innerHTML =
      '<div class="page-shell profiles-shell">' +
        '<header class="profiles-header">' +
          '<div class="brand-tiles" aria-hidden="true">' +
            '<span class="mini-tile tile-consonant">L</span>' +
            '<span class="mini-tile tile-vowel">E</span>' +
            '<span class="mini-tile tile-consonant">R</span>' +
          '</div>' +
          '<h1 class="brand-title">LETRINHAS</h1>' +
          '<p class="profiles-subtitle">Quem vai jogar agora?</p>' +
          modeBadge +
        '</header>' +
        errBanner +
        emptyNotice +
        (state.profilesLoading
          ? '<p class="loading-text">Buscando perfis...</p>'
          : '<main class="profiles-grid" aria-label="Perfis de jogadores">' + cardsHtml + '</main>') +
        '<div class="parent-entry"><button type="button" class="parent-entry-btn" id="parent-area-btn">' +
          window.AppIcons.lock + '<span>ÁREA DOS PAIS</span></button></div>' +
        renderVersionFooterHtml() +
      '</div>';

    var profileBtns = appEl.querySelectorAll('.profile-card[data-profile-id]');
    for (var i = 0; i < profileBtns.length; i++) {
      profileBtns[i].addEventListener('click', function (e) {
        var pid = e.currentTarget.getAttribute('data-profile-id');
        var found = null;
        for (var j = 0; j < state.profiles.length; j++) {
          if (state.profiles[j].id === pid) {
            found = state.profiles[j];
            break;
          }
        }
        if (!found) return;
        window.AppAudio.playEffect('tap');
        if (found.hasPin) {
          state.modal = { type: 'pin', profile: found, pin: '', error: '', busy: false };
          renderModalOverlay();
        } else {
          state.profilesError = '';
          window.AppStorage.selectProfile(found.id, '').then(function () {
            enterProfileMenu();
          }, function (err) {
            state.profilesError = (err && err.message) || 'Erro ao abrir perfil.';
            render();
          });
        }
      });
    }

    var addBtn = document.getElementById('add-profile-btn');
    var parentBtn = document.getElementById('parent-area-btn');
    if (parentBtn) {
      parentBtn.addEventListener('click', function () {
        window.AppAudio.playEffect('tap');
        if (window.AppParent) window.AppParent.open();
      });
    }
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        window.AppAudio.playEffect('tap');
        var legacy = window.AppStorage.getLegacyLocalProgress();
        state.modal = {
          type: 'create-profile',
          name: '',
          avatar: window.AppStorage.AVATAR_IDS[0],
          usePin: false,
          pin: '',
          importLegacy: !!legacy,
          legacyCount: legacy ? legacy.unlockedCount : 0,
          error: '',
          busy: false
        };
        renderModalOverlay();
      });
    }
  }

  function renderMenu(data) {
    var totalWords = window.AppWords.length;
    var unlockedCount = Object.keys(data.unlocked).length;
    var allMedals = window.AppEngagement.getMedals(data.unlocked);
    var earnedMedalsCount = allMedals.filter(function (m) { return m.earned; }).length;
    var selectedCat = data.settings.selectedCategory || 'todos';
    var selectedLevel = data.settings.selectedLevel || 'todos';
    var activeProfile = window.AppStorage.getActiveProfile();
    var profilePillHtml = activeProfile
      ? '<button type="button" class="profile-pill" id="switch-profile-btn" title="Trocar de jogador">' +
          '<span class="profile-pill-avatar">' + (window.AppIllustrations[activeProfile.avatar] || window.AppIllustrations.gato) + '</span>' +
          '<span class="profile-pill-name">' + escapeHtml(activeProfile.name) + '</span>' +
          '<span class="profile-pill-switch">' + window.AppIcons.switchUser + '<span>TROCAR</span></span>' +
        '</button>'
      : '';

    var catChipsHtml = window.AppCategories.map(function (cat) {
      var active = cat.id === selectedCat ? ' is-active' : '';
      return (
        '<button type="button" class="cat-chip' + active + '" data-cat="' + cat.id + '" ' +
        'style="--chip-color:' + cat.color + '; --chip-bg:' + cat.bg + '">' +
        escapeHtml(cat.label) +
        '</button>'
      );
    }).join('');

    var levelChipsHtml = (window.AppLevels || []).map(function (lvl) {
      var active = String(lvl.id) === String(selectedLevel) ? ' is-active' : '';
      var countBadge = '';
      if (lvl.id !== 'todos') {
        var st = getLevelStats(data, lvl.id, selectedCat);
        var doneMark = st.total > 0 && st.unlocked === st.total ? ' ✓' : '';
        countBadge = ' <span class="level-chip-count">(' + st.unlocked + '/' + st.total + doneMark + ')</span>';
      }
      return (
        '<button type="button" class="cat-chip' + active + '" data-level="' + lvl.id + '" ' +
        'title="' + escapeHtml(lvl.title || '') + '" ' +
        'style="--chip-color:' + lvl.color + '; --chip-bg:' + lvl.bg + '">' +
        escapeHtml(lvl.label) + countBadge +
        '</button>'
      );
    }).join('');

    var modeCardsHtml = MODES.map(function (m) {
      var extraCls = m.featured ? ' mode-featured' : '';
      return (
        '<button type="button" class="mode-card ' + m.color + extraCls + '" data-mode="' + m.id + '">' +
          '<div class="mode-card-top">' +
            '<div class="mode-icon">' + window.AppIcons[m.iconKey] + '</div>' +
            '<span class="mode-badge">' + escapeHtml(m.badge) + '</span>' +
          '</div>' +
          '<div class="mode-title">' + escapeHtml(m.title) + '</div>' +
          '<div class="mode-subtitle">' + escapeHtml(m.subtitle) + '</div>' +
        '</button>'
      );
    }).join('');

    appEl.innerHTML =
      '<div class="page-shell menu-shell">' +
        '<header class="menu-header">' +
          '<div class="brand-block">' +
            '<div class="brand-tiles" aria-hidden="true">' +
              '<span class="mini-tile tile-consonant">L</span>' +
              '<span class="mini-tile tile-vowel">E</span>' +
              '<span class="mini-tile tile-consonant">R</span>' +
            '</div>' +
            '<div>' +
              '<h1 class="brand-title">LETRINHAS</h1>' +
              '<p class="brand-sub">Brincando de formar palavras</p>' +
            '</div>' +
          '</div>' +
          '<div class="header-actions">' +
            profilePillHtml +
            '<div class="sticker-pill" title="Figurinhas conquistadas">' +
              window.AppIcons.star +
              '<span><strong>' + unlockedCount + '</strong> / ' + totalWords + ' FIGURINHAS</span>' +
            '</div>' +
            '<button type="button" class="medal-pill" id="open-medals-btn" title="Ver medalhas e conquistas">' +
              window.AppIcons.medal +
              '<span><strong>' + earnedMedalsCount + '</strong> / ' + allMedals.length + '</span>' +
            '</button>' +
            '<button type="button" class="album-btn" id="open-album-btn">' +
              window.AppIcons.album +
              '<span>MEU ÁLBUM</span>' +
            '</button>' +
          '</div>' +
        '</header>' +

        '<section class="category-bar" aria-label="Escolher tema">' +
          '<span class="bar-label">TEMA:</span>' +
          '<div class="cat-chips">' + catChipsHtml + '</div>' +
        '</section>' +

        '<section class="category-bar level-bar" aria-label="Escolher nível">' +
          '<span class="bar-label">NÍVEL:</span>' +
          '<div class="cat-chips">' + levelChipsHtml + '</div>' +
        '</section>' +

        '<main class="mode-grid" aria-label="Modos de jogo">' +
          modeCardsHtml +
        '</main>' +

        '<footer class="settings-strip" aria-label="Opções de apoio">' +
          '<button type="button" class="toggle-pill' + (data.settings.vowelColors ? ' is-on' : '') + '" data-setting="vowelColors">' +
            '<span class="toggle-dot"></span>' +
            '<span>CORES NAS VOGAIS</span>' +
          '</button>' +
          '<button type="button" class="toggle-pill' + (data.settings.lowercase ? ' is-on' : '') + '" data-setting="lowercase">' +
            '<span class="toggle-dot"></span>' +
            '<span>LETRAS: ' + (data.settings.lowercase ? 'aa (minúscula)' : 'AA (MAIÚSCULA)') + '</span>' +
          '</button>' +
          '<button type="button" class="toggle-pill' + (data.settings.extraLetters ? ' is-on' : '') + '" data-setting="extraLetters">' +
            '<span class="toggle-dot"></span>' +
            '<span>LETRAS INTRUSAS</span>' +
          '</button>' +
          '<button type="button" class="toggle-pill' + (data.settings.soundEnabled ? ' is-on' : '') + '" data-setting="soundEnabled">' +
            '<span class="toggle-dot"></span>' +
            '<span>' + (data.settings.soundEnabled ? 'SOM: LIGADO' : 'SOM: MUDO') + '</span>' +
          '</button>' +
          '<button type="button" class="toggle-pill' + (data.settings.autoSpeak ? ' is-on' : '') + '" data-setting="autoSpeak">' +
            '<span class="toggle-dot"></span>' +
            '<span>FALAR AO ABRIR</span>' +
          '</button>' +
        '</footer>' +
        renderVersionFooterHtml() +
      '</div>';

    var switchBtn = document.getElementById('switch-profile-btn');
    if (switchBtn) {
      switchBtn.addEventListener('click', function () {
        window.AppAudio.stop();
        window.AppAudio.playEffect('tap');
        window.AppStorage.clearActiveProfile();
        openProfilesScreen();
      });
    }

    document.getElementById('open-album-btn').addEventListener('click', function () {
      window.AppAudio.stop();
      window.AppAudio.playEffect('tap');
      state.screen = 'album';
      state.albumTab = 'stickers';
      state.confirmReset = false;
      render();
    });

    var medalsBtn = document.getElementById('open-medals-btn');
    if (medalsBtn) {
      medalsBtn.addEventListener('click', function () {
        window.AppAudio.stop();
        window.AppAudio.playEffect('tap');
        state.screen = 'album';
        state.albumTab = 'medals';
        state.confirmReset = false;
        render();
      });
    }

    var catButtons = appEl.querySelectorAll('.cat-chip[data-cat]');
    for (var i = 0; i < catButtons.length; i++) {
      catButtons[i].addEventListener('click', function (e) {
        window.AppAudio.playEffect('tap');
        var catId = e.currentTarget.getAttribute('data-cat');
        window.AppStorage.updateSetting('selectedCategory', catId);
        render();
      });
    }

    var levelButtons = appEl.querySelectorAll('.cat-chip[data-level]');
    for (var l = 0; l < levelButtons.length; l++) {
      levelButtons[l].addEventListener('click', function (e) {
        window.AppAudio.playEffect('tap');
        var lvlId = e.currentTarget.getAttribute('data-level');
        window.AppStorage.updateSetting('selectedLevel', lvlId);
        render();
      });
    }

    var modeButtons = appEl.querySelectorAll('.mode-card');
    for (var j = 0; j < modeButtons.length; j++) {
      modeButtons[j].addEventListener('click', function (e) {
        window.AppAudio.playEffect('tap');
        var modeId = e.currentTarget.getAttribute('data-mode');
        startMode(modeId);
      });
    }

    var toggleButtons = appEl.querySelectorAll('.toggle-pill');
    for (var k = 0; k < toggleButtons.length; k++) {
      toggleButtons[k].addEventListener('click', function (e) {
        var key = e.currentTarget.getAttribute('data-setting');
        var current = window.AppStorage.load().settings[key];
        var nextVal = !current;
        window.AppStorage.updateSetting(key, nextVal);
        if (key === 'soundEnabled' && !nextVal) {
          window.AppAudio.stop();
        } else {
          window.AppAudio.playEffect('tap');
        }
        render();
      });
    }
  }

  function speakTileValue(value) {
    if (!value) return;
    if (state.mode === 'mini-phrases') {
      window.AppAudio.speakText(value);
      return;
    }
    if (value.length === 1) {
      window.AppAudio.speakLetter(value);
    } else {
      window.AppAudio.speakSyllable(value);
    }
  }

  function speakCurrentTarget(wordObj) {
    if (!wordObj) return;
    if (state.mode === 'mini-phrases') {
      window.AppAudio.speakText(wordObj.word);
    } else {
      window.AppAudio.speakWord(wordObj);
    }
  }

  function renderGame(data) {
    var modeInfo = getModeInfo(state.mode);
    var wordObj = state.roundWords[state.currentIndex];
    var catInfo = getCategoryInfo(wordObj.category);
    var soundOn = data && data.settings ? data.settings.soundEnabled !== false : true;
    var autoSpeak = data && data.settings ? !!data.settings.autoSpeak : false;

    var dotsHtml = state.roundWords.map(function (w, idx) {
      var cls = 'progress-dot';
      if (idx < state.currentIndex || (idx === state.currentIndex && state.wordSolved)) {
        cls += ' is-done';
      } else if (idx === state.currentIndex) {
        cls += ' is-current';
      }
      return '<span class="' + cls + '" aria-label="Palavra ' + (idx + 1) + '"></span>';
    }).join('');

    var bodyHtml = '';
    if (state.mode === 'missing-letter') {
      bodyHtml = buildMissingLetterHtml(wordObj, catInfo);
    } else if (state.mode === 'missing-syllable') {
      bodyHtml = buildMissingSyllableHtml(wordObj, catInfo);
    } else if (state.mode === 'build-word') {
      bodyHtml = buildWordHtml(wordObj, catInfo);
    } else if (state.mode === 'build-syllables') {
      bodyHtml = buildSyllablesHtml(wordObj, catInfo);
    } else if (state.mode === 'read-match') {
      bodyHtml = buildReadMatchHtml(wordObj, catInfo);
    } else if (state.mode === 'sound-hunt') {
      bodyHtml = buildSoundHuntHtml(wordObj, catInfo);
    } else if (state.mode === 'dictation') {
      bodyHtml = buildDictationHtml(wordObj, catInfo);
    } else if (state.mode === 'mini-phrases') {
      bodyHtml = buildMiniPhrasesHtml(wordObj, catInfo);
    }

    appEl.innerHTML =
      '<div class="page-shell game-shell">' +
        '<header class="game-topbar">' +
          '<button type="button" class="nav-back-btn" id="back-menu-btn">' +
            window.AppIcons.back +
            '<span>MENU</span>' +
          '</button>' +
          '<div class="topbar-center">' +
            '<span class="mode-pill ' + modeInfo.color + '">' + escapeHtml(modeInfo.title) + '</span>' +
            '<div class="progress-dots" aria-label="Progresso">' + dotsHtml + '</div>' +
          '</div>' +
          '<div class="topbar-right">' +
            '<button type="button" class="sound-btn' + (soundOn ? '' : ' is-muted') + '" id="sound-toggle-btn" title="' + (soundOn ? 'Desativar som' : 'Ativar som') + '" aria-label="' + (soundOn ? 'Desativar som' : 'Ativar som') + '">' +
              (soundOn ? window.AppIcons.speaker : window.AppIcons.speakerMuted) +
            '</button>' +
            '<button type="button" class="hint-btn" id="hint-btn"' + (state.wordSolved ? ' disabled' : '') + '>' +
              window.AppIcons.hint +
              '<span>DICA</span>' +
            '</button>' +
          '</div>' +
        '</header>' +
        '<main class="game-stage" id="game-stage">' +
          bodyHtml +
        '</main>' +
      '</div>';

    document.getElementById('back-menu-btn').addEventListener('click', function () {
      window.AppAudio.stop();
      window.AppAudio.playEffect('tap');
      state.screen = 'menu';
      render();
    });

    document.getElementById('sound-toggle-btn').addEventListener('click', function () {
      var cur = window.AppStorage.load().settings.soundEnabled !== false;
      var nextVal = !cur;
      window.AppStorage.updateSetting('soundEnabled', nextVal);
      if (!nextVal) {
        window.AppAudio.stop();
      } else {
        window.AppAudio.playEffect('tap');
      }
      var btn = document.getElementById('sound-toggle-btn');
      if (btn) {
        btn.classList.toggle('is-muted', !nextVal);
        btn.innerHTML = nextVal ? window.AppIcons.speaker : window.AppIcons.speakerMuted;
        btn.title = nextVal ? 'Desativar som' : 'Ativar som';
      }
      var speakBtn = document.getElementById('speak-word-btn');
      if (speakBtn && state.mode !== 'dictation') {
        speakBtn.disabled = !nextVal;
      }
    });

    document.getElementById('hint-btn').addEventListener('click', handleHint);

    function ensureSoundEnabledForDictation() {
      if (state.mode !== 'dictation') return;
      var curSound = window.AppStorage.load().settings.soundEnabled !== false;
      if (!curSound) {
        window.AppStorage.updateSetting('soundEnabled', true);
        var btn = document.getElementById('sound-toggle-btn');
        if (btn) {
          btn.classList.remove('is-muted');
          btn.innerHTML = window.AppIcons.speaker;
          btn.title = 'Desativar som';
        }
      }
    }

    var speakBtn = document.getElementById('speak-word-btn');
    if (speakBtn) {
      if (state.mode !== 'dictation') {
        speakBtn.disabled = !soundOn;
      }
      speakBtn.addEventListener('click', function () {
        ensureSoundEnabledForDictation();
        speakCurrentTarget(wordObj);
      });
    }

    var speakSlowBtn = document.getElementById('speak-slow-btn');
    if (speakSlowBtn) {
      speakSlowBtn.addEventListener('click', function () {
        ensureSoundEnabledForDictation();
        window.AppAudio.speakWordSlow(wordObj);
      });
    }

    var picBox = document.getElementById('illustration-box');
    if (picBox) {
      picBox.addEventListener('click', function () {
        ensureSoundEnabledForDictation();
        speakCurrentTarget(wordObj);
      });
    }

    window.AppAudio.setSpeakingListener(function (active) {
      var btn = document.getElementById('speak-word-btn');
      if (btn) btn.classList.toggle('is-speaking', active);
      var slowBtn = document.getElementById('speak-slow-btn');
      if (slowBtn) slowBtn.classList.toggle('is-speaking', active);
    });

    if (state.mode === 'read-match') {
      bindReadMatchEvents(wordObj);
    } else if (state.mode === 'sound-hunt') {
      bindSoundHuntEvents(wordObj);
    } else {
      bindSlotGameEvents(wordObj);
    }

    var nextBtn = document.getElementById('next-word-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', goToNextWord);
    }

    var shouldSpeakOnOpen = (state.mode === 'dictation' && soundOn) ||
      (autoSpeak && state.mode !== 'read-match' && soundOn);

    if (shouldSpeakOnOpen && !state.wordSolved) {
      window.setTimeout(function () {
        if (state.screen === 'game' && !state.wordSolved && state.roundWords[state.currentIndex] === wordObj) {
          speakCurrentTarget(wordObj);
        }
      }, 240);
    }
  }

  function renderPictureCard(wordObj, catInfo) {
    var lvlInfo = getLevelInfo(wordObj.level);
    return (
      '<div class="picture-card" id="picture-card">' +
        '<div class="picture-card-top">' +
          '<div class="picture-badges">' +
            '<span class="cat-badge" style="color:' + catInfo.color + '; background:' + catInfo.bg + '">' +
              escapeHtml(catInfo.label) +
            '</span>' +
            '<span class="level-badge" style="color:' + lvlInfo.color + '; background:' + lvlInfo.bg + '">' +
              escapeHtml(lvlInfo.shortLabel) +
            '</span>' +
          '</div>' +
          '<button type="button" class="speak-btn" id="speak-word-btn" title="Ouvir palavra">' +
            window.AppIcons.speaker +
            '<span>OUVIR</span>' +
          '</button>' +
        '</div>' +
        '<div class="illustration-box is-clickable" id="illustration-box" title="Toque para ouvir">' +
          window.AppIllustrations[wordObj.id] +
        '</div>' +
      '</div>'
    );
  }

  function buildDictationHtml(wordObj, catInfo) {
    var p = state.roundPuzzle;
    var lvlInfo = getLevelInfo(wordObj.level);
    var slotsHtml = p.expected.map(function (ch, idx) {
      return (
        '<div class="word-slot" data-slot-index="' + idx + '" data-expected="' + escapeHtml(ch) + '">' +
          '<span class="slot-ghost-hint case-sensitive" aria-hidden="true"></span>' +
        '</div>'
      );
    }).join('');

    var trayHtml = p.tray.map(function (ch, idx) {
      return (
        '<button type="button" class="tray-tile ' + tileClassForText(ch) + '" data-value="' + escapeHtml(ch) + '" data-tile-idx="' + idx + '">' +
          '<span class="case-sensitive">' + escapeHtml(ch) + '</span>' +
        '</button>'
      );
    }).join('');

    return (
      '<div class="picture-card dictation-card" id="picture-card">' +
        '<div class="picture-badges">' +
          '<span class="cat-badge" style="color:' + catInfo.color + '; background:' + catInfo.bg + '">' +
            escapeHtml(catInfo.label) +
          '</span>' +
          '<span class="level-badge" style="color:' + lvlInfo.color + '; background:' + lvlInfo.bg + '">' +
            escapeHtml(lvlInfo.shortLabel) +
          '</span>' +
        '</div>' +
        '<div class="illustration-box is-clickable is-mystery" id="illustration-box" title="Toque para ouvir">' +
          window.AppIcons.mysteryBox +
        '</div>' +
        '<div class="mystery-caption" id="mystery-caption">ESCUTE E MONTE PARA DESCOBRIR!</div>' +
        '<div class="dictation-audio-controls">' +
          '<button type="button" class="speak-btn speak-btn-lg" id="speak-word-btn" title="Ouvir palavra">' +
            window.AppIcons.speaker +
            '<span>OUVIR PALAVRA</span>' +
          '</button>' +
          '<button type="button" class="speak-slow-btn" id="speak-slow-btn" title="Ouvir sílaba por sílaba bem devagar">' +
            '<span>🐢 DEVAGAR</span>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="slots-row" id="slots-row">' + slotsHtml + '</div>' +
      renderCelebrationBanner() +
      '<div class="tray-row" id="tray-row">' + trayHtml + '</div>'
    );
  }

  function renderCelebrationBanner() {
    if (!state.wordSolved) {
      var instr = 'Arraste para o quadrinho ou clique na peça!';
      var kbdHint = 'Dica: no computador, você também pode digitar no teclado!';
      if (state.mode === 'read-match') {
        instr = 'Leia a palavra e clique na figura certa!';
        kbdHint = 'Teclado: pressione 1, 2 ou 3 para escolher (Espaço para ouvir)';
      } else if (state.mode === 'sound-hunt') {
        instr = 'Ouça as figuras e toque na que combina!';
        kbdHint = 'Teclado: pressione 1, 2 ou 3 para escolher (Espaço para ouvir)';
      } else if (state.mode === 'dictation') {
        instr = 'Ouça a palavra e monte as letras para revelar a figura!';
      } else if (state.mode === 'mini-phrases') {
        instr = 'Arraste ou clique nas palavras para montar a frase!';
        kbdHint = 'Teclado: digite a palavra ou pressione 1–9 (Espaço para ouvir)';
      }
      return '<div class="helper-instruction" id="helper-instruction">' +
        '<span>' + instr + '</span>' +
        '<span class="kbd-hint">' + kbdHint + '</span>' +
      '</div>';
    }
    var isLast = state.currentIndex >= state.roundWords.length - 1;
    var nextLabel = isLast ? 'VER RESULTADO →' : 'PRÓXIMA PALAVRA →';
    var badges = [];
    if (state.newlyUnlockedInWord) {
      badges.push('<span class="new-sticker-badge">⭐ NOVA FIGURINHA NO ÁLBUM!</span>');
    }
    if (state.wordJustMastered) {
      badges.push('<span class="mastered-badge">🏆 PALAVRA COMPLETA! Todos os modos!</span>');
    }
    for (var m = 0; m < state.newMedalsInWord.length; m++) {
      var medal = state.newMedalsInWord[m];
      badges.push('<span class="medal-earned-badge">🏅 MEDALHA: ' + escapeHtml(medal.title) + '</span>');
    }
    for (var r = 0; r < state.newRewardsInWord.length; r++) {
      var rw = state.newRewardsInWord[r];
      var prefix = rw.kind === 'theme' ? '🎨 NOVO TEMA: ' : '🐾 NOVO AVATAR: ';
      badges.push('<span class="reward-unlocked-badge">' + prefix + escapeHtml(rw.label) + '</span>');
    }

    return (
      '<div class="celebration-bar">' +
        '<div class="celebration-text">' +
          '<span class="muito-bem">MUITO BEM!</span>' +
          (badges.length > 0 ? '<div class="celebration-badges">' + badges.join('') + '</div>' : '') +
        '</div>' +
        '<button type="button" class="next-btn" id="next-word-btn">' + nextLabel + '</button>' +
      '</div>'
    );
  }

  function buildMissingLetterHtml(wordObj, catInfo) {
    var p = state.roundPuzzle;
    var slotsHtml = p.chars.map(function (ch, idx) {
      if (idx !== p.missingIdx) {
        return (
          '<div class="word-slot slot-filled slot-locked ' + tileClassForText(ch) + '">' +
            '<span class="case-sensitive">' + escapeHtml(ch) + '</span>' +
          '</div>'
        );
      }
      return (
        '<div class="word-slot" data-slot-index="' + idx + '" data-expected="' + escapeHtml(ch) + '">' +
          '<span class="slot-ghost-hint case-sensitive" aria-hidden="true"></span>' +
        '</div>'
      );
    }).join('');

    var trayHtml = p.options.map(function (ch, idx) {
      return (
        '<button type="button" class="tray-tile ' + tileClassForText(ch) + '" data-value="' + escapeHtml(ch) + '" data-tile-idx="' + idx + '">' +
          '<span class="case-sensitive">' + escapeHtml(ch) + '</span>' +
        '</button>'
      );
    }).join('');

    return (
      renderPictureCard(wordObj, catInfo) +
      '<div class="slots-row" id="slots-row">' + slotsHtml + '</div>' +
      renderCelebrationBanner() +
      '<div class="tray-row" id="tray-row">' + trayHtml + '</div>'
    );
  }

  function buildMissingSyllableHtml(wordObj, catInfo) {
    var p = state.roundPuzzle;
    var slotsHtml = p.syllables.map(function (syl, idx) {
      if (idx !== p.missingIdx) {
        return (
          '<div class="word-slot slot-syllable slot-filled slot-locked syl-tint-' + (idx % 3) + '">' +
            '<span class="case-sensitive">' + escapeHtml(syl) + '</span>' +
          '</div>'
        );
      }
      return (
        '<div class="word-slot slot-syllable syl-tint-' + (idx % 3) + '" data-slot-index="' + idx + '" data-expected="' + escapeHtml(syl) + '">' +
          '<span class="slot-ghost-hint case-sensitive" aria-hidden="true"></span>' +
        '</div>'
      );
    }).join('');

    var trayHtml = p.options.map(function (syl, idx) {
      return (
        '<button type="button" class="tray-tile tile-syllable" data-value="' + escapeHtml(syl) + '" data-tile-idx="' + idx + '">' +
          '<span class="case-sensitive">' + escapeHtml(syl) + '</span>' +
        '</button>'
      );
    }).join('');

    return (
      renderPictureCard(wordObj, catInfo) +
      '<div class="slots-row slots-row-syllables" id="slots-row">' + slotsHtml + '</div>' +
      renderCelebrationBanner() +
      '<div class="tray-row" id="tray-row">' + trayHtml + '</div>'
    );
  }

  function buildWordHtml(wordObj, catInfo) {
    var p = state.roundPuzzle;
    var slotsHtml = p.expected.map(function (ch, idx) {
      return (
        '<div class="word-slot" data-slot-index="' + idx + '" data-expected="' + escapeHtml(ch) + '">' +
          '<span class="slot-ghost-hint case-sensitive" aria-hidden="true"></span>' +
        '</div>'
      );
    }).join('');

    var trayHtml = p.tray.map(function (ch, idx) {
      return (
        '<button type="button" class="tray-tile ' + tileClassForText(ch) + '" data-value="' + escapeHtml(ch) + '" data-tile-idx="' + idx + '">' +
          '<span class="case-sensitive">' + escapeHtml(ch) + '</span>' +
        '</button>'
      );
    }).join('');

    return (
      renderPictureCard(wordObj, catInfo) +
      '<div class="slots-row" id="slots-row">' + slotsHtml + '</div>' +
      renderCelebrationBanner() +
      '<div class="tray-row" id="tray-row">' + trayHtml + '</div>'
    );
  }

  function buildSyllablesHtml(wordObj, catInfo) {
    var p = state.roundPuzzle;
    var slotsHtml = p.expected.map(function (syl, idx) {
      return (
        '<div class="word-slot slot-syllable syl-tint-' + (idx % 3) + '" data-slot-index="' + idx + '" data-expected="' + escapeHtml(syl) + '">' +
          '<span class="slot-ghost-hint case-sensitive" aria-hidden="true"></span>' +
        '</div>'
      );
    }).join('');

    var trayHtml = p.tray.map(function (syl, idx) {
      return (
        '<button type="button" class="tray-tile tile-syllable" data-value="' + escapeHtml(syl) + '" data-tile-idx="' + idx + '">' +
          '<span class="case-sensitive">' + escapeHtml(syl) + '</span>' +
        '</button>'
      );
    }).join('');

    return (
      renderPictureCard(wordObj, catInfo) +
      '<div class="slots-row slots-row-syllables" id="slots-row">' + slotsHtml + '</div>' +
      renderCelebrationBanner() +
      '<div class="tray-row" id="tray-row">' + trayHtml + '</div>'
    );
  }

  function buildReadMatchHtml(wordObj, catInfo) {
    var p = state.roundPuzzle;
    var wordHtml = wordObj.word.split('').map(function (ch) {
      var cls = window.AppWordHelpers.isVowel(ch) ? 'char-vowel' : 'char-consonant';
      return '<span class="' + cls + ' case-sensitive">' + escapeHtml(ch) + '</span>';
    }).join('');

    var choicesHtml = p.choices.map(function (choice) {
      var isEliminated = !!p.eliminatedIds[choice.id];
      return (
        '<button type="button" class="choice-card' + (isEliminated ? ' is-eliminated' : '') + '" data-choice-id="' + choice.id + '">' +
          '<div class="choice-svg">' + window.AppIllustrations[choice.id] + '</div>' +
        '</button>'
      );
    }).join('');

    return (
      '<div class="read-word-banner">' +
        '<div class="picture-card-top">' +
          '<span class="cat-badge" style="color:' + catInfo.color + '; background:' + catInfo.bg + '">' +
            escapeHtml(catInfo.label) +
          '</span>' +
          '<button type="button" class="speak-btn" id="speak-word-btn" title="Ouvir palavra">' +
            window.AppIcons.speaker +
            '<span>OUVIR PALAVRA</span>' +
          '</button>' +
        '</div>' +
        '<div class="read-word-text" id="read-word-text">' + wordHtml + '</div>' +
      '</div>' +
      renderCelebrationBanner() +
      '<div class="choices-grid" id="choices-grid">' + choicesHtml + '</div>'
    );
  }

  function buildSoundHuntHtml(wordObj, catInfo) {
    var p = state.roundPuzzle;
    var lvlInfo = getLevelInfo(wordObj.level);
    var promptText = p.kind === 'rhyme'
      ? '🎵 QUAL FIGURA RIMA COM <span class="case-sensitive">' + escapeHtml(wordObj.word) + '</span>?'
      : '🔊 QUAL FIGURA COMEÇA COM O MESMO SOM DE <span class="case-sensitive">' + escapeHtml(wordObj.word) + '</span>?';

    var choicesHtml = p.choices.map(function (choice) {
      var isEliminated = !!p.eliminatedIds[choice.id];
      return (
        '<div class="choice-card choice-card-sound' + (isEliminated ? ' is-eliminated' : '') + '" data-choice-id="' + choice.id + '" role="button" tabindex="0">' +
          '<button type="button" class="choice-audio-btn" data-audio-choice="' + choice.id + '" title="Ouvir esta figura" aria-label="Ouvir ' + escapeHtml(choice.word) + '">' +
            window.AppIcons.speaker +
          '</button>' +
          '<div class="choice-svg">' + window.AppIllustrations[choice.id] + '</div>' +
          '<div class="choice-word-reveal case-sensitive">' + escapeHtml(choice.word) + '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="picture-card sound-hunt-banner" id="picture-card">' +
        '<div class="picture-card-top">' +
          '<div class="picture-badges">' +
            '<span class="cat-badge" style="color:' + catInfo.color + '; background:' + catInfo.bg + '">' +
              escapeHtml(catInfo.label) +
            '</span>' +
            '<span class="level-badge" style="color:' + lvlInfo.color + '; background:' + lvlInfo.bg + '">' +
              escapeHtml(lvlInfo.shortLabel) +
            '</span>' +
          '</div>' +
          '<button type="button" class="speak-btn" id="speak-word-btn" title="Ouvir palavra">' +
            window.AppIcons.speaker +
            '<span>OUVIR</span>' +
          '</button>' +
        '</div>' +
        '<div class="sound-hunt-target-row">' +
          '<div class="illustration-box is-clickable sound-hunt-thumb" id="illustration-box" title="Toque para ouvir">' +
            window.AppIllustrations[wordObj.id] +
          '</div>' +
          '<div class="sound-hunt-prompt">' + promptText + '</div>' +
        '</div>' +
      '</div>' +
      renderCelebrationBanner() +
      '<div class="choices-grid" id="choices-grid">' + choicesHtml + '</div>'
    );
  }

  function buildMiniPhrasesHtml(wordObj, catInfo) {
    var p = state.roundPuzzle;
    var lvlInfo = getLevelInfo(wordObj.level);
    var slotsHtml = p.expected.map(function (wd, idx) {
      return (
        '<div class="word-slot slot-phrase syl-tint-' + (idx % 3) + '" data-slot-index="' + idx + '" data-expected="' + escapeHtml(wd) + '">' +
          '<span class="slot-ghost-hint case-sensitive" aria-hidden="true"></span>' +
        '</div>'
      );
    }).join('');

    var trayHtml = p.tray.map(function (wd, idx) {
      return (
        '<button type="button" class="tray-tile tile-phrase" data-value="' + escapeHtml(wd) + '" data-tile-idx="' + idx + '">' +
          '<span class="case-sensitive">' + escapeHtml(wd) + '</span>' +
        '</button>'
      );
    }).join('');

    return (
      '<div class="picture-card" id="picture-card">' +
        '<div class="picture-card-top">' +
          '<div class="picture-badges">' +
            '<span class="cat-badge" style="color:' + catInfo.color + '; background:' + catInfo.bg + '">' +
              escapeHtml(catInfo.label) +
            '</span>' +
            '<span class="level-badge" style="color:' + lvlInfo.color + '; background:' + lvlInfo.bg + '">' +
              escapeHtml(lvlInfo.shortLabel) +
            '</span>' +
          '</div>' +
          '<button type="button" class="speak-btn" id="speak-word-btn" title="Ouvir frase">' +
            window.AppIcons.speaker +
            '<span>OUVIR FRASE</span>' +
          '</button>' +
        '</div>' +
        '<div class="illustration-box is-clickable" id="illustration-box" title="Toque para ouvir">' +
          window.AppIllustrations[wordObj.id] +
        '</div>' +
      '</div>' +
      '<div class="slots-row slots-row-phrase" id="slots-row">' + slotsHtml + '</div>' +
      renderCelebrationBanner() +
      '<div class="tray-row" id="tray-row">' + trayHtml + '</div>'
    );
  }

  function bindSlotGameEvents(wordObj) {
    var stage = document.getElementById('game-stage');
    if (!stage) return;

    function placeTileInSlot(tileEl, slotEl, fromDrag) {
      if (state.wordSolved) return;
      var value = tileEl.getAttribute('data-value');
      var expected = slotEl.getAttribute('data-expected');

      if (value === expected) {
        state.wrongStreak = 0;
        tileEl.classList.add('is-used');
        tileEl.classList.remove('hint-pulse');
        tileEl.disabled = true;

        slotEl.classList.add('slot-filled', 'snap-pop');
        if (state.mode === 'mini-phrases') {
          slotEl.classList.add('tile-phrase');
        } else if (value.length === 1) {
          slotEl.classList.add(window.AppWordHelpers.isVowel(value) ? 'tile-vowel' : 'tile-consonant');
        } else {
          slotEl.classList.add('tile-syllable');
        }
        slotEl.innerHTML = '<span class="case-sensitive">' + escapeHtml(value) + '</span>';

        var remaining = document.querySelectorAll('#slots-row .word-slot:not(.slot-filled)');
        if (remaining.length > 0) {
          var filledCount = document.querySelectorAll('#slots-row .word-slot.slot-filled').length;
          window.AppAudio.playEffect('snap', filledCount - 1);
          if (!fromDrag) {
            speakTileValue(value);
          }
        } else {
          onWordSolved(wordObj, document.getElementById('picture-card'));
        }
      } else {
        window.AppAudio.playEffect('mismatch');
        if (!fromDrag) {
          speakTileValue(value);
        }
        triggerShake(tileEl);
        slotEl.classList.remove('slot-mismatch');
        void slotEl.offsetWidth;
        slotEl.classList.add('slot-mismatch');
        registerWrongAttempt();
      }
    }

    function tapTile(tileEl) {
      if (state.wordSolved) return;
      var firstEmpty = stage.querySelector('.word-slot:not(.slot-filled)');
      if (!firstEmpty) return;
      placeTileInSlot(tileEl, firstEmpty, false);
    }

    state.activeTapTile = tapTile;

    state.activeDragCleanup = window.AppDrag.attach({
      container: stage,
      tileSelector: '.tray-tile',
      slotSelector: '.word-slot:not(.slot-filled)',
      onDragStart: function (tileEl) {
        if (state.wordSolved) return;
        speakTileValue(tileEl.getAttribute('data-value'));
      },
      onAttemptPlace: function (tileEl, slotEl) {
        placeTileInSlot(tileEl, slotEl, true);
      },
      onTapTile: tapTile
    });
  }

  function bindReadMatchEvents(wordObj) {
    var grid = document.getElementById('choices-grid');
    if (!grid) return;

    var cards = grid.querySelectorAll('.choice-card');
    for (var i = 0; i < cards.length; i++) {
      cards[i].addEventListener('click', function (e) {
        if (state.wordSolved) return;
        var card = e.currentTarget;
        var id = card.getAttribute('data-choice-id');
        if (id === wordObj.id) {
          card.classList.add('is-correct');
          onWordSolved(wordObj, card);
        } else {
          window.AppAudio.playEffect('mismatch');
          state.roundPuzzle.eliminatedIds[id] = true;
          card.classList.add('is-eliminated');
          triggerShake(card);
          registerWrongAttempt();
        }
      });
    }
  }

  function bindSoundHuntEvents(wordObj) {
    var grid = document.getElementById('choices-grid');
    if (!grid) return;
    var p = state.roundPuzzle;

    var audioBtns = grid.querySelectorAll('.choice-audio-btn');
    for (var a = 0; a < audioBtns.length; a++) {
      audioBtns[a].addEventListener('click', function (e) {
        e.stopPropagation();
        var cid = e.currentTarget.getAttribute('data-audio-choice');
        for (var c = 0; c < p.choices.length; c++) {
          if (p.choices[c].id === cid) {
            window.AppAudio.speakWord(p.choices[c]);
            break;
          }
        }
      });
    }

    var cards = grid.querySelectorAll('.choice-card');
    for (var i = 0; i < cards.length; i++) {
      cards[i].addEventListener('click', function (e) {
        if (state.wordSolved) return;
        var card = e.currentTarget;
        var id = card.getAttribute('data-choice-id');
        if (id === p.answerId) {
          card.classList.add('is-correct');
          onWordSolved(wordObj, card);
        } else {
          window.AppAudio.playEffect('mismatch');
          p.eliminatedIds[id] = true;
          card.classList.add('is-eliminated');
          triggerShake(card);
          registerWrongAttempt();
        }
      });
    }
  }

  function pushUniqueByKey(arr, item, keyFn) {
    var key = keyFn(item);
    for (var i = 0; i < arr.length; i++) {
      if (keyFn(arr[i]) === key) return;
    }
    arr.push(item);
  }

  function onWordSolved(wordObj, burstOriginEl) {
    state.wordSolved = true;
    state.solvedAt = Date.now();
    state.roundScore += 1;
    if (state.wordErrors === 0 && state.hintLevel === 0) {
      window.AppStorage.recordStat(wordObj.id, 'clean');
    }

    var prevData = window.AppStorage.load();
    var snap = window.AppEngagement.snapshotProgress(prevData.unlocked, wordObj);
    state.newlyUnlockedInWord = window.AppStorage.unlockWord(wordObj.id, state.mode);
    var nextData = window.AppStorage.load();
    var diff = window.AppEngagement.diffAfterUnlock(snap, nextData.unlocked, wordObj);

    state.wordJustMastered = diff.wordJustMastered;
    state.newMedalsInWord = diff.newMedals;
    var newRewards = [];
    for (var a = 0; a < diff.newAvatars.length; a++) {
      newRewards.push({ kind: 'avatar', id: diff.newAvatars[a].id, label: diff.newAvatars[a].label });
    }
    for (var t = 0; t < diff.newThemes.length; t++) {
      newRewards.push({ kind: 'theme', id: diff.newThemes[t].id, label: diff.newThemes[t].label });
    }
    state.newRewardsInWord = newRewards;

    if (diff.wordJustMastered) {
      var canonical = window.AppEngagement.findWord(wordObj.id) || wordObj;
      pushUniqueByKey(state.roundMasteredWords, canonical, function (x) { return x.id; });
    }
    for (var m = 0; m < diff.newMedals.length; m++) {
      pushUniqueByKey(state.roundNewMedals, diff.newMedals[m], function (x) { return x.id; });
    }
    for (var r = 0; r < newRewards.length; r++) {
      pushUniqueByKey(state.roundNewRewards, newRewards[r], function (x) { return x.kind + ':' + x.id; });
    }

    var hintBtn = document.getElementById('hint-btn');
    if (hintBtn) hintBtn.disabled = true;

    var trayTiles = document.querySelectorAll('.tray-tile');
    for (var i = 0; i < trayTiles.length; i++) {
      trayTiles[i].classList.remove('hint-pulse');
      trayTiles[i].disabled = true;
    }

    var picBox = document.getElementById('illustration-box');
    if (picBox) {
      if (state.mode === 'dictation') {
        picBox.innerHTML = window.AppIllustrations[wordObj.id];
        picBox.classList.remove('is-mystery');
        picBox.classList.add('is-revealed');
        var mysteryCaption = document.getElementById('mystery-caption');
        if (mysteryCaption) mysteryCaption.style.display = 'none';
      }
      picBox.classList.add('celebrate-bounce');
    }

    var filledSlots = document.querySelectorAll('#slots-row .word-slot');
    for (var j = 0; j < filledSlots.length; j++) {
      filledSlots[j].style.animationDelay = (j * 65) + 'ms';
      filledSlots[j].classList.add('tile-wave');
    }

    var curDot = document.querySelector('.progress-dot.is-current');
    if (curDot) {
      curDot.classList.remove('is-current');
      curDot.classList.add('is-done');
    }

    var existingInstr = document.getElementById('helper-instruction');
    if (existingInstr) {
      var wrapper = document.createElement('div');
      wrapper.innerHTML = renderCelebrationBanner();
      existingInstr.parentNode.replaceChild(wrapper.firstChild, existingInstr);
      var nextBtn = document.getElementById('next-word-btn');
      if (nextBtn) {
        nextBtn.disabled = true;
        nextBtn.addEventListener('click', goToNextWord);
        window.setTimeout(function () {
          if (state.screen === 'game' && state.wordSolved && state.roundWords[state.currentIndex] === wordObj) {
            nextBtn.disabled = false;
          }
        }, 600);
      }
    }

    var choices = document.getElementById('choices-grid');
    if (choices) {
      var expectedChoiceId = state.mode === 'sound-hunt' && state.roundPuzzle
        ? state.roundPuzzle.answerId
        : wordObj.id;
      var allChoices = choices.querySelectorAll('.choice-card');
      for (var k = 0; k < allChoices.length; k++) {
        allChoices[k].classList.remove('hint-pulse');
        if (allChoices[k].getAttribute('data-choice-id') !== expectedChoiceId) {
          allChoices[k].classList.add('is-eliminated');
        }
      }
    }

    var hasSpecialCelebration = state.wordJustMastered || state.newMedalsInWord.length > 0 || state.newRewardsInWord.length > 0;
    window.AppConfetti.burst(burstOriginEl);
    if (state.wordJustMastered) {
      window.setTimeout(function () {
        if (state.screen === 'game' && state.wordSolved && state.roundWords[state.currentIndex] === wordObj) {
          window.AppConfetti.burst(burstOriginEl, {
            count: 44,
            colors: ['#FACC15', '#F59E0B', '#FDE047', '#FB7185', '#38BDF8', '#4ADE80'],
            starsOnly: true
          });
        }
      }, 180);
    }
    window.AppAudio.stop();
    window.AppAudio.playEffect(hasSpecialCelebration ? 'masterWord' : 'celebrate');
    window.setTimeout(function () {
      if (state.screen === 'game' && state.wordSolved && state.roundWords[state.currentIndex] === wordObj) {
        if (state.mode === 'mini-phrases') {
          window.AppAudio.speakText(wordObj.word);
        } else if (state.mode === 'sound-hunt' && state.roundPuzzle && state.roundPuzzle.answerWord) {
          window.AppAudio.speakText(wordObj.word + '... ' + state.roundPuzzle.answerWord.word);
        } else {
          window.AppAudio.speakWordCelebration(wordObj);
        }
      }
    }, 380);
  }

  function registerWrongAttempt() {
    var wordObj = state.roundWords[state.currentIndex];
    if (!wordObj || state.wordSolved) return;
    state.wordErrors += 1;
    state.wrongStreak += 1;
    window.AppStorage.recordStat(wordObj.id, 'error');
    if (state.wrongStreak >= AUTO_HINT_AFTER_WRONG) {
      state.wrongStreak = 0;
      applyVisualHint(true);
    }
  }

  function handleHint() {
    if (state.wordSolved) return;
    state.hintLevel += 1;
    var hintWord = state.roundWords[state.currentIndex];
    if (hintWord) window.AppStorage.recordStat(hintWord.id, 'hint');
    window.AppAudio.playEffect('hint');
    applyVisualHint(false);
  }

  // Dica visual. No modo automático (silent) ajuda sem som e não conta como dica pedida.
  function applyVisualHint(silent) {
    if (state.wordSolved) return;
    if (state.mode === 'read-match' || state.mode === 'sound-hunt') {
      var wordObj = state.roundWords[state.currentIndex];
      var expectedChoiceId = state.mode === 'sound-hunt' && state.roundPuzzle
        ? state.roundPuzzle.answerId
        : wordObj.id;
      var cards = document.querySelectorAll('#choices-grid .choice-card');
      var wrongCards = [];
      var rightCard = null;
      for (var i = 0; i < cards.length; i++) {
        var cid = cards[i].getAttribute('data-choice-id');
        if (cid === expectedChoiceId) {
          rightCard = cards[i];
        } else if (!cards[i].classList.contains('is-eliminated')) {
          wrongCards.push(cards[i]);
        }
      }
      if (wrongCards.length > 0) {
        var toElim = wrongCards[0];
        var elimId = toElim.getAttribute('data-choice-id');
        state.roundPuzzle.eliminatedIds[elimId] = true;
        toElim.classList.add('is-eliminated');
      } else if (rightCard) {
        rightCard.classList.add('hint-pulse');
      }
      if (!silent) window.AppAudio.speakWord(wordObj);
      return;
    }

    var firstEmpty = document.querySelector('#slots-row .word-slot:not(.slot-filled)');
    if (!firstEmpty) return;

    var expected = firstEmpty.getAttribute('data-expected');
    var ghostSpan = firstEmpty.querySelector('.slot-ghost-hint');
    if (ghostSpan) {
      ghostSpan.textContent = expected;
      firstEmpty.classList.add('has-ghost-hint');
    }

    var oldPulsed = document.querySelectorAll('.tray-tile.hint-pulse');
    for (var j = 0; j < oldPulsed.length; j++) {
      oldPulsed[j].classList.remove('hint-pulse');
    }

    var trayTiles = document.querySelectorAll('#tray-row .tray-tile:not(.is-used)');
    for (var k = 0; k < trayTiles.length; k++) {
      if (trayTiles[k].getAttribute('data-value') === expected) {
        trayTiles[k].classList.add('hint-pulse');
        break;
      }
    }

    if (!silent) speakTileValue(expected);
  }

  function goToNextWord() {
    if (state.wordSolved && Date.now() - state.solvedAt < 600) return;
    window.AppAudio.stop();
    window.AppAudio.playEffect('tap');
    if (state.currentIndex + 1 < state.roundWords.length) {
      state.currentIndex += 1;
      prepareCurrentWord();
      render();
    } else {
      state.screen = 'round-complete';
      render();
      window.AppAudio.playEffect('roundComplete');
      window.setTimeout(function () {
        var trophy = document.querySelector('.trophy-box');
        window.AppConfetti.burst(trophy);
      }, 120);
    }
  }

  function renderRoundComplete() {
    var modeInfo = getModeInfo(state.mode);
    var galleryHtml = state.roundWords.map(function (w) {
      return (
        '<div class="summary-chip">' +
          '<div class="summary-svg">' + window.AppIllustrations[w.id] + '</div>' +
          '<span class="summary-word case-sensitive">' + escapeHtml(w.word) + '</span>' +
        '</div>'
      );
    }).join('');

    var achievementsHtml = '';
    var hasAchievements = state.roundMasteredWords.length > 0 || state.roundNewMedals.length > 0 || state.roundNewRewards.length > 0;
    if (hasAchievements) {
      var chips = [];
      for (var mw = 0; mw < state.roundMasteredWords.length; mw++) {
        chips.push('<span class="round-achievement-chip is-mastered">🏆 Palavra completa: <strong class="case-sensitive">' + escapeHtml(state.roundMasteredWords[mw].word) + '</strong></span>');
      }
      for (var nm = 0; nm < state.roundNewMedals.length; nm++) {
        chips.push('<span class="round-achievement-chip is-medal">' + escapeHtml(state.roundNewMedals[nm].emojiOrIcon) + ' Medalha: <strong>' + escapeHtml(state.roundNewMedals[nm].title) + '</strong></span>');
      }
      for (var nr = 0; nr < state.roundNewRewards.length; nr++) {
        var rItem = state.roundNewRewards[nr];
        chips.push('<span class="round-achievement-chip is-reward">' + (rItem.kind === 'theme' ? '🎨 Tema: ' : '🐾 Avatar: ') + '<strong>' + escapeHtml(rItem.label) + '</strong></span>');
      }
      achievementsHtml =
        '<div class="round-achievements">' +
          '<div class="round-achievements-title">CONQUISTAS DESTA RODADA</div>' +
          '<div class="round-achievements-list">' + chips.join('') + '</div>' +
        '</div>';
    }

    appEl.innerHTML =
      '<div class="page-shell complete-shell">' +
        '<div class="complete-card">' +
          '<div class="trophy-box celebrate-bounce">' + window.AppIcons.trophy + '</div>' +
          '<h2 class="complete-title">PARABÉNS!</h2>' +
          '<p class="complete-sub">Você completou <strong>' + state.roundWords.length + '</strong> palavras no modo <strong>' + escapeHtml(modeInfo.title) + '</strong>!</p>' +
          '<div class="summary-gallery">' + galleryHtml + '</div>' +
          achievementsHtml +
          '<div class="complete-actions">' +
            '<button type="button" class="primary-big-btn" id="play-again-btn">JOGAR DE NOVO</button>' +
            '<button type="button" class="secondary-big-btn" id="complete-menu-btn">VOLTAR AO MENU</button>' +
            '<button type="button" class="album-btn" id="complete-album-btn">' + window.AppIcons.album + '<span>MEU ÁLBUM</span></button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById('play-again-btn').addEventListener('click', function () {
      window.AppAudio.playEffect('tap');
      startMode(state.mode);
    });
    document.getElementById('complete-menu-btn').addEventListener('click', function () {
      window.AppAudio.stop();
      window.AppAudio.playEffect('tap');
      state.screen = 'menu';
      render();
    });
    document.getElementById('complete-album-btn').addEventListener('click', function () {
      window.AppAudio.stop();
      window.AppAudio.playEffect('tap');
      state.screen = 'album';
      state.albumTab = 'stickers';
      render();
    });
  }

  function renderAlbumStickersTab(data, unlockedCount) {
    var total = window.AppWords.length;
    var catChipsHtml = window.AppCategories.map(function (cat) {
      var active = cat.id === state.albumCategory ? ' is-active' : '';
      return (
        '<button type="button" class="cat-chip' + active + '" data-album-cat="' + cat.id + '" ' +
        'style="--chip-color:' + cat.color + '; --chip-bg:' + cat.bg + '">' +
        escapeHtml(cat.label) +
        '</button>'
      );
    }).join('');

    var levelChipsHtml = (window.AppLevels || []).map(function (lvl) {
      var active = String(lvl.id) === String(state.albumLevel) ? ' is-active' : '';
      return (
        '<button type="button" class="cat-chip' + active + '" data-album-level="' + lvl.id + '" ' +
        'style="--chip-color:' + lvl.color + '; --chip-bg:' + lvl.bg + '">' +
        escapeHtml(lvl.label) +
        '</button>'
      );
    }).join('');

    var statusFilters = [
      { id: 'todos', label: 'TODAS', color: '#5C6BC0', bg: '#EEF0FF' },
      { id: 'unlocked', label: 'DESBLOQUEADAS', color: '#0369A1', bg: '#E0F2FE' },
      { id: 'in-progress', label: 'FALTAM MODOS', color: '#D97706', bg: '#FEF3C7' },
      { id: 'mastered', label: 'COMPLETAS ★', color: '#15803D', bg: '#DCFCE7' },
      { id: 'locked', label: 'BLOQUEADAS', color: '#64748B', bg: '#F1F5F9' }
    ];
    var statusChipsHtml = statusFilters.map(function (st) {
      var active = st.id === state.albumStatus ? ' is-active' : '';
      return (
        '<button type="button" class="cat-chip' + active + '" data-album-status="' + st.id + '" ' +
        'style="--chip-color:' + st.color + '; --chip-bg:' + st.bg + '">' +
        escapeHtml(st.label) +
        '</button>'
      );
    }).join('');

    var pendingChipsHtml =
      '<button type="button" class="cat-chip' + (state.albumPendingMode === 'todos' ? ' is-active' : '') + '" data-album-pending-mode="todos" ' +
      'style="--chip-color:#5C6BC0; --chip-bg:#EEF0FF">TODOS</button>' +
      window.AppEngagement.MODE_DEFS.map(function (m) {
        var active = m.id === state.albumPendingMode ? ' is-active' : '';
        return (
          '<button type="button" class="cat-chip' + active + '" data-album-pending-mode="' + m.id + '" ' +
          'style="--chip-color:' + m.color + '; --chip-bg:' + m.bg + '">' +
          escapeHtml(m.shortLabel.toUpperCase()) +
          '</button>'
        );
      }).join('');

    var filteredWords = window.AppWords.filter(function (w) {
      var catOk = state.albumCategory === 'todos' || w.category === state.albumCategory;
      var lvlOk = state.albumLevel === 'todos' || String(w.level) === String(state.albumLevel);
      if (!catOk || !lvlOk) return false;

      var prog = window.AppEngagement.getWordModeProgress(w, data.unlocked);
      if (state.albumStatus === 'unlocked' && !prog.isUnlocked) return false;
      if (state.albumStatus === 'in-progress' && (!prog.isUnlocked || prog.isMastered)) return false;
      if (state.albumStatus === 'mastered' && !prog.isMastered) return false;
      if (state.albumStatus === 'locked' && prog.isUnlocked) return false;

      if (state.albumPendingMode !== 'todos') {
        if (prog.pendingModes.indexOf(state.albumPendingMode) === -1) return false;
      }
      return true;
    });

    var pendingBarHtml = '';
    if (state.albumPendingMode !== 'todos') {
      var pModeMeta = window.AppEngagement.getModeMeta(state.albumPendingMode);
      pendingBarHtml =
        '<div class="album-pending-bar">' +
          '<span>Faltam <strong>' + filteredWords.length + '</strong> palavra' + (filteredWords.length === 1 ? '' : 's') +
          ' no modo <strong>' + escapeHtml(pModeMeta.label) + '</strong></span>' +
          (filteredWords.length > 0
            ? '<button type="button" class="pending-practice-btn" id="practice-pending-mode-btn">PRATICAR ESTE MODO →</button>'
            : '') +
        '</div>';
    }

    var cardsHtml = filteredWords.map(function (w) {
      var prog = window.AppEngagement.getWordModeProgress(w, data.unlocked);
      var syllablesLabel = w.syllables.join(' • ');
      var lvlInfo = getLevelInfo(w.level);
      var levelBadge = '<span class="sticker-level-badge" style="color:' + lvlInfo.color + '; background:' + lvlInfo.bg + '">N' + w.level + '</span>';

      if (prog.isUnlocked) {
        var starsHtml = '';
        for (var s = 0; s < prog.totalCount; s++) {
          if (s < prog.doneCount) {
            starsHtml += '<span class="mini-star" title="Modo concluído">★</span>';
          } else {
            starsHtml += '<span class="mini-star is-empty" title="Modo pendente">☆</span>';
          }
        }
        var crownBadge = prog.isMastered
          ? '<span class="sticker-crown-badge" title="Todos os modos concluídos!">' + window.AppIcons.crown + '<span>COMPLETA!</span></span>'
          : '';
        var detailLabel = prog.isMastered
          ? '🏆 Completa'
          : (prog.doneCount + '/' + prog.totalCount + ' modos');
        return (
          '<div class="sticker-card is-unlocked' + (prog.isMastered ? ' is-mastered' : '') + '" data-sticker-id="' + w.id + '" role="button" tabindex="0" title="Clique para ouvir">' +
            levelBadge +
            crownBadge +
            '<span class="sticker-audio-badge" aria-hidden="true">' + window.AppIcons.speaker + '</span>' +
            '<div class="sticker-art">' + window.AppIllustrations[w.id] + '</div>' +
            '<div class="sticker-word case-sensitive">' + escapeHtml(w.word) + '</div>' +
            '<div class="sticker-syllables case-sensitive">' + escapeHtml(syllablesLabel) + '</div>' +
            '<div class="sticker-stars">' + starsHtml + '</div>' +
            '<button type="button" class="sticker-detail-trigger" data-detail-id="' + w.id + '" title="Ver modos desta figurinha">' + detailLabel + '</button>' +
          '</div>'
        );
      }

      return (
        '<div class="sticker-card is-locked">' +
          levelBadge +
          '<div class="sticker-art">' + window.AppIllustrations[w.id] + '</div>' +
          '<div class="sticker-word case-sensitive">???</div>' +
          '<div class="sticker-syllables case-sensitive">BLOQUEADA</div>' +
        '</div>'
      );
    }).join('');

    var gridOrEmptyHtml = filteredWords.length > 0
      ? '<main class="album-grid">' + cardsHtml + '</main>'
      : '<div class="album-empty-state">' +
          '<p>Nenhuma figurinha encontrada com estes filtros.</p>' +
          '<button type="button" class="secondary-big-btn" id="album-clear-filters-btn">LIMPAR FILTROS</button>' +
        '</div>';

    var resetLabel = state.confirmReset
      ? 'CLIQUE DE NOVO PARA CONFIRMAR'
      : 'RECOMEÇAR ÁLBUM';

    return (
      '<section class="category-bar">' +
        '<span class="bar-label">TEMA:</span>' +
        '<div class="cat-chips">' + catChipsHtml + '</div>' +
      '</section>' +
      '<section class="category-bar level-bar">' +
        '<span class="bar-label">NÍVEL:</span>' +
        '<div class="cat-chips">' + levelChipsHtml + '</div>' +
      '</section>' +
      '<section class="category-bar">' +
        '<span class="bar-label">ESTRELAS:</span>' +
        '<div class="cat-chips">' + statusChipsHtml + '</div>' +
      '</section>' +
      '<section class="category-bar">' +
        '<span class="bar-label">PENDENTE EM:</span>' +
        '<div class="cat-chips">' + pendingChipsHtml + '</div>' +
      '</section>' +
      pendingBarHtml +
      gridOrEmptyHtml +
      '<footer class="album-footer">' +
        '<button type="button" class="edit-profile-btn" id="edit-profile-btn">' +
          window.AppIcons.edit +
          '<span>EDITAR PERFIL</span>' +
        '</button>' +
        '<button type="button" class="reset-btn' + (state.confirmReset ? ' is-confirm' : '') + '" id="reset-album-btn">' +
          resetLabel +
        '</button>' +
      '</footer>'
    );
  }

  function renderAlbumMedalsTab(data) {
    var medals = window.AppEngagement.getMedals(data.unlocked);
    var earnedCount = medals.filter(function (m) { return m.earned; }).length;
    var pct = Math.round((earnedCount / medals.length) * 100);

    var groupsHtml = window.AppEngagement.MEDAL_GROUPS.map(function (grp) {
      var items = medals.filter(function (m) { return m.group === grp.id; });
      var cards = items.map(function (m) {
        var cls = 'medal-card' + (m.earned ? ' is-earned' : ' is-locked');
        var statusLine = m.earned
          ? '<span class="medal-earned-tag">CONQUISTADA ✓</span>'
          : '<div class="medal-progress-wrap">' +
              '<div class="medal-progress-bar"><div class="medal-progress-fill" style="width:' + m.pct + '%; background:' + m.color + '"></div></div>' +
              '<span class="medal-progress-text">' + m.current + ' / ' + m.target + '</span>' +
            '</div>';
        return (
          '<button type="button" class="' + cls + '" data-medal-id="' + m.id + '" style="--medal-color:' + m.color + '; --medal-bg:' + m.bg + '">' +
            '<div class="medal-emblem">' + m.emojiOrIcon + '</div>' +
            '<div class="medal-info">' +
              '<div class="medal-title">' + escapeHtml(m.title) + '</div>' +
              '<div class="medal-desc">' + escapeHtml(m.description) + '</div>' +
              statusLine +
            '</div>' +
          '</button>'
        );
      }).join('');

      return (
        '<section class="medal-group">' +
          '<h3 class="medal-group-title">' + escapeHtml(grp.label) + '</h3>' +
          '<div class="medals-grid">' + cards + '</div>' +
        '</section>'
      );
    }).join('');

    return (
      '<div class="medals-summary">' +
        '<div class="medals-summary-icon">' + window.AppIcons.medal + '</div>' +
        '<div class="medals-summary-text">' +
          '<strong>' + earnedCount + ' de ' + medals.length + ' medalhas conquistadas (' + pct + '%)</strong>' +
          '<span>Cada figurinha e cada modo aproximam você de novas medalhas!</span>' +
        '</div>' +
      '</div>' +
      groupsHtml
    );
  }

  function renderAlbumCustomizeTab(data) {
    var prof = window.AppStorage.getActiveProfile() || { avatar: 'gato', theme: 'sol' };
    var unlockedCount = Object.keys(data.unlocked).length;
    var activeTheme = (data.settings && data.settings.theme) || 'sol';

    var themesHtml = window.AppEngagement.THEMES.map(function (th) {
      var unlocked = unlockedCount >= th.required;
      var isActive = activeTheme === th.id;
      var cls = 'theme-card' + (isActive ? ' is-active' : '') + (unlocked ? '' : ' is-locked');
      var remaining = Math.max(0, th.required - unlockedCount);
      var statusText = isActive
        ? 'EM USO ✓'
        : (unlocked ? 'TOCAR PARA USAR' : ('🔒 Faltam ' + remaining + ' figurinha' + (remaining === 1 ? '' : 's')));

      return (
        '<button type="button" class="' + cls + '" data-theme-id="' + th.id + '"' + (unlocked ? '' : ' disabled') + '>' +
          '<div class="theme-swatches">' +
            '<span class="theme-swatch" style="background:' + th.swatches[0] + '"></span>' +
            '<span class="theme-swatch" style="background:' + th.swatches[1] + '"></span>' +
            '<span class="theme-swatch" style="background:' + th.swatches[2] + '"></span>' +
          '</div>' +
          '<div class="theme-card-name">' + escapeHtml(th.label) + '</div>' +
          '<div class="theme-card-sub">' + escapeHtml(th.subtitle) + '</div>' +
          '<span class="theme-card-status">' + statusText + '</span>' +
        '</button>'
      );
    }).join('');

    var avatarsHtml = window.AppEngagement.ALL_AVATARS.map(function (av) {
      var unlocked = unlockedCount >= av.required;
      var isActive = prof.avatar === av.id;
      var cls = 'avatar-unlock-card' + (isActive ? ' is-active' : '') + (unlocked ? '' : ' is-locked');
      var tag = isActive
        ? '<span class="avatar-unlock-tag is-active">EM USO ✓</span>'
        : (unlocked
            ? '<span class="avatar-unlock-tag">LIBERADO</span>'
            : '<span class="avatar-unlock-tag is-locked">🔒 ' + av.required + ' ★</span>');

      return (
        '<button type="button" class="' + cls + '" data-customize-avatar="' + av.id + '"' + (unlocked ? '' : ' disabled') + '>' +
          '<div class="avatar-unlock-art">' + (window.AppIllustrations[av.id] || '') + '</div>' +
          '<div class="avatar-unlock-name">' + escapeHtml(av.label) + '</div>' +
          tag +
        '</button>'
      );
    }).join('');

    return (
      '<section class="customize-section">' +
        '<div class="customize-header">' +
          '<div>' +
            '<h3 class="customize-title">🎨 TEMAS VISUAIS DO PERFIL</h3>' +
            '<p class="customize-sub">Mude as cores do jogo desbloqueando novas figurinhas no álbum!</p>' +
          '</div>' +
        '</div>' +
        '<div class="themes-grid">' + themesHtml + '</div>' +
      '</section>' +
      '<section class="customize-section">' +
        '<div class="customize-header">' +
          '<div>' +
            '<h3 class="customize-title">🐾 BICHINHOS DESBLOQUEÁVEIS</h3>' +
            '<p class="customize-sub">Você já tem <strong>' + unlockedCount + '</strong> figurinhas. Colecione mais para liberar todos os 24 bichinhos!</p>' +
          '</div>' +
        '</div>' +
        '<div class="avatar-unlock-grid">' + avatarsHtml + '</div>' +
      '</section>' +
      '<footer class="album-footer">' +
        '<button type="button" class="edit-profile-btn" id="edit-profile-btn">' +
          window.AppIcons.edit +
          '<span>EDITAR NOME E PIN</span>' +
        '</button>' +
      '</footer>'
    );
  }

  function renderAlbum(data) {
    var total = window.AppWords.length;
    var unlockedCount = Object.keys(data.unlocked).length;
    var masteredCount = window.AppEngagement.getMasteredWordCount(data.unlocked);
    var medals = window.AppEngagement.getMedals(data.unlocked);
    var earnedMedalsCount = medals.filter(function (m) { return m.earned; }).length;
    var unlockedAvatarsCount = window.AppEngagement.ALL_AVATARS.filter(function (a) {
      return unlockedCount >= a.required;
    }).length;
    var pct = Math.round((unlockedCount / total) * 100);

    var tabContentHtml = '';
    if (state.albumTab === 'medals') {
      tabContentHtml = renderAlbumMedalsTab(data);
    } else if (state.albumTab === 'customize') {
      tabContentHtml = renderAlbumCustomizeTab(data);
    } else {
      tabContentHtml = renderAlbumStickersTab(data, unlockedCount);
    }

    appEl.innerHTML =
      '<div class="page-shell album-shell">' +
        '<header class="game-topbar">' +
          '<button type="button" class="nav-back-btn" id="album-back-btn">' +
            window.AppIcons.back +
            '<span>MENU</span>' +
          '</button>' +
          '<div class="topbar-center">' +
            '<span class="mode-pill mode-amber">MEU ÁLBUM DE FIGURINHAS</span>' +
          '</div>' +
          '<div class="sticker-pill">' +
            window.AppIcons.star +
            '<span><strong>' + unlockedCount + '</strong> / ' + total + '</span>' +
          '</div>' +
        '</header>' +

        '<div class="album-progress-wrap">' +
          '<div class="album-progress-bar"><div class="album-progress-fill" style="width:' + pct + '%"></div></div>' +
          '<div class="album-stats-pills">' +
            '<span class="album-progress-text">' + unlockedCount + ' de ' + total + ' figurinhas (' + pct + '%)</span>' +
            '<span class="album-stat-chip">🏆 ' + masteredCount + ' completas</span>' +
            '<span class="album-stat-chip">🏅 ' + earnedMedalsCount + '/' + medals.length + ' medalhas</span>' +
          '</div>' +
        '</div>' +

        '<nav class="album-tabs" aria-label="Seções do álbum">' +
          '<button type="button" class="album-tab' + (state.albumTab === 'stickers' ? ' is-active' : '') + '" data-album-tab="stickers">' +
            window.AppIcons.album +
            '<span>FIGURINHAS (' + unlockedCount + '/' + total + ')</span>' +
          '</button>' +
          '<button type="button" class="album-tab' + (state.albumTab === 'medals' ? ' is-active' : '') + '" data-album-tab="medals">' +
            window.AppIcons.medal +
            '<span>MEDALHAS (' + earnedMedalsCount + '/' + medals.length + ')</span>' +
          '</button>' +
          '<button type="button" class="album-tab' + (state.albumTab === 'customize' ? ' is-active' : '') + '" data-album-tab="customize">' +
            window.AppIcons.palette +
            '<span>VISUAL (' + unlockedAvatarsCount + '/' + window.AppEngagement.ALL_AVATARS.length + ')</span>' +
          '</button>' +
        '</nav>' +

        tabContentHtml +
        renderVersionFooterHtml() +
      '</div>';

    document.getElementById('album-back-btn').addEventListener('click', function () {
      window.AppAudio.stop();
      window.AppAudio.playEffect('tap');
      state.screen = 'menu';
      state.confirmReset = false;
      render();
    });

    var tabBtns = appEl.querySelectorAll('[data-album-tab]');
    for (var tb = 0; tb < tabBtns.length; tb++) {
      tabBtns[tb].addEventListener('click', function (e) {
        window.AppAudio.playEffect('tap');
        state.albumTab = e.currentTarget.getAttribute('data-album-tab');
        state.confirmReset = false;
        render();
      });
    }

    var filterBtns = appEl.querySelectorAll('[data-album-cat]');
    for (var i = 0; i < filterBtns.length; i++) {
      filterBtns[i].addEventListener('click', function (e) {
        window.AppAudio.playEffect('tap');
        state.albumCategory = e.currentTarget.getAttribute('data-album-cat');
        render();
      });
    }

    var albumLvlBtns = appEl.querySelectorAll('[data-album-level]');
    for (var lv = 0; lv < albumLvlBtns.length; lv++) {
      albumLvlBtns[lv].addEventListener('click', function (e) {
        window.AppAudio.playEffect('tap');
        state.albumLevel = e.currentTarget.getAttribute('data-album-level');
        render();
      });
    }

    var statusBtns = appEl.querySelectorAll('[data-album-status]');
    for (var sb = 0; sb < statusBtns.length; sb++) {
      statusBtns[sb].addEventListener('click', function (e) {
        window.AppAudio.playEffect('tap');
        state.albumStatus = e.currentTarget.getAttribute('data-album-status');
        render();
      });
    }

    var pendingBtns = appEl.querySelectorAll('[data-album-pending-mode]');
    for (var pb = 0; pb < pendingBtns.length; pb++) {
      pendingBtns[pb].addEventListener('click', function (e) {
        window.AppAudio.playEffect('tap');
        state.albumPendingMode = e.currentTarget.getAttribute('data-album-pending-mode');
        render();
      });
    }

    var practicePendingBtn = document.getElementById('practice-pending-mode-btn');
    if (practicePendingBtn) {
      practicePendingBtn.addEventListener('click', function () {
        window.AppAudio.playEffect('tap');
        startMode(state.albumPendingMode, {
          category: state.albumCategory,
          level: state.albumLevel
        });
      });
    }

    var clearFiltersBtn = document.getElementById('album-clear-filters-btn');
    if (clearFiltersBtn) {
      clearFiltersBtn.addEventListener('click', function () {
        window.AppAudio.playEffect('tap');
        state.albumCategory = 'todos';
        state.albumLevel = 'todos';
        state.albumStatus = 'todos';
        state.albumPendingMode = 'todos';
        render();
      });
    }

    var detailBtns = appEl.querySelectorAll('[data-detail-id]');
    for (var db = 0; db < detailBtns.length; db++) {
      detailBtns[db].addEventListener('click', function (e) {
        e.stopPropagation();
        var wid = e.currentTarget.getAttribute('data-detail-id');
        var found = window.AppEngagement.findWord(wid);
        if (!found) return;
        window.AppAudio.playEffect('tap');
        state.modal = { type: 'sticker-detail', wordObj: found };
        renderModalOverlay();
      });
    }

    var stickerBtns = appEl.querySelectorAll('.sticker-card.is-unlocked');
    for (var j = 0; j < stickerBtns.length; j++) {
      (function (card) {
        var playSticker = function () {
          var wid = card.getAttribute('data-sticker-id');
          var found = window.AppEngagement.findWord(wid);
          if (!found) return;
          card.classList.remove('celebrate-bounce');
          void card.offsetWidth;
          card.classList.add('celebrate-bounce');
          window.AppAudio.speakWordCelebration(found);
        };
        card.addEventListener('click', playSticker);
        card.addEventListener('keydown', function (e) {
          if (e.target !== card) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            playSticker();
          }
        });
      })(stickerBtns[j]);
    }

    var medalCards = appEl.querySelectorAll('.medal-card.is-earned');
    for (var mc = 0; mc < medalCards.length; mc++) {
      medalCards[mc].addEventListener('click', function (e) {
        var el = e.currentTarget;
        el.classList.remove('celebrate-bounce');
        void el.offsetWidth;
        el.classList.add('celebrate-bounce');
        window.AppAudio.playEffect('medal');
      });
    }

    var themeCards = appEl.querySelectorAll('[data-theme-id]:not(:disabled)');
    for (var tc = 0; tc < themeCards.length; tc++) {
      themeCards[tc].addEventListener('click', function (e) {
        var themeId = e.currentTarget.getAttribute('data-theme-id');
        window.AppStorage.updateSetting('theme', themeId);
        window.AppAudio.playEffect('medal');
        render();
      });
    }

    var avatarCards = appEl.querySelectorAll('[data-customize-avatar]:not(:disabled)');
    for (var ac = 0; ac < avatarCards.length; ac++) {
      avatarCards[ac].addEventListener('click', function (e) {
        var avId = e.currentTarget.getAttribute('data-customize-avatar');
        window.AppAudio.playEffect('medal');
        window.AppStorage.updateActiveProfile({ avatar: avId }).then(function () {
          render();
        }, function () {
          render();
        });
      });
    }

    var editProfileBtn = document.getElementById('edit-profile-btn');
    if (editProfileBtn) {
      editProfileBtn.addEventListener('click', function () {
        var prof = window.AppStorage.getActiveProfile();
        if (!prof) return;
        var curSettings = window.AppStorage.load().settings || {};
        window.AppAudio.playEffect('tap');
        state.modal = {
          type: 'edit-profile',
          name: prof.name,
          avatar: prof.avatar,
          theme: curSettings.theme || 'sol',
          hasPin: !!prof.hasPin,
          pinMode: 'keep',
          currentPin: '',
          newPin: '',
          deleteConfirm: false,
          deletePin: '',
          error: '',
          busy: false
        };
        renderModalOverlay();
      });
    }

    var resetAlbumBtn = document.getElementById('reset-album-btn');
    if (resetAlbumBtn) {
      resetAlbumBtn.addEventListener('click', function () {
        if (!state.confirmReset) {
          window.AppAudio.playEffect('tap');
          state.confirmReset = true;
          render();
        } else {
          window.AppAudio.stop();
          window.AppStorage.resetProgress();
          state.confirmReset = false;
          render();
        }
      });
    }
  }

  // ---------------- MODALS (PIN / CREATE / EDIT PROFILE) ----------------

  function closeModal() {
    state.modal = null;
    renderModalOverlay();
  }

  function renderAvatarPickerHtml(selectedAvatar, unlockedCount, starterOnly) {
    var list = starterOnly ? window.AppEngagement.STARTER_AVATARS : window.AppEngagement.ALL_AVATARS;
    return list.map(function (av) {
      var req = av.required || 0;
      var locked = !starterOnly && req > 0 && (unlockedCount || 0) < req && av.id !== selectedAvatar;
      var sel = av.id === selectedAvatar ? ' is-selected' : '';
      var cls = 'avatar-choice' + sel + (locked ? ' is-locked' : '');
      var title = locked
        ? (av.label + ' — desbloqueia com ' + req + ' figurinhas')
        : av.label;
      var lockTag = locked ? '<span class="avatar-lock-tag">🔒 ' + req + '★</span>' : '';
      return (
        '<button type="button" class="' + cls + '" data-avatar-id="' + av.id + '" title="' + escapeHtml(title) + '"' +
        (locked ? ' disabled' : '') + '>' +
          (window.AppIllustrations[av.id] || '') +
          lockTag +
        '</button>'
      );
    }).join('');
  }

  function renderThemePickerHtml(selectedTheme, unlockedCount) {
    return window.AppEngagement.THEMES.map(function (th) {
      var locked = th.required > 0 && (unlockedCount || 0) < th.required && th.id !== selectedTheme;
      var sel = th.id === selectedTheme ? ' is-selected' : '';
      var cls = 'theme-picker-chip' + sel + (locked ? ' is-locked' : '');
      var title = locked ? (th.label + ' — ' + th.required + ' figurinhas') : th.label;
      return (
        '<button type="button" class="' + cls + '" data-edit-theme="' + th.id + '" title="' + escapeHtml(title) + '"' +
        (locked ? ' disabled' : '') + '>' +
          '<span class="theme-picker-dot" style="background:' + th.swatches[1] + '"></span>' +
          '<span>' + escapeHtml(th.label) + '</span>' +
          (locked ? '<span class="theme-picker-lock">🔒 ' + th.required + '★</span>' : '') +
        '</button>'
      );
    }).join('');
  }

  function renderModalOverlay() {
    var existing = document.getElementById('profile-modal-backdrop');
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
    if (!state.modal) return;

    var backdrop = document.createElement('div');
    backdrop.id = 'profile-modal-backdrop';
    backdrop.className = 'modal-backdrop';

    if (state.modal.type === 'pin') {
      backdrop.innerHTML = buildPinModalHtml(state.modal);
      document.body.appendChild(backdrop);
      bindPinModalEvents(backdrop);
    } else if (state.modal.type === 'create-profile') {
      backdrop.innerHTML = buildCreateProfileModalHtml(state.modal);
      document.body.appendChild(backdrop);
      bindCreateProfileModalEvents(backdrop);
    } else if (state.modal.type === 'edit-profile') {
      backdrop.innerHTML = buildEditProfileModalHtml(state.modal);
      document.body.appendChild(backdrop);
      bindEditProfileModalEvents(backdrop);
    } else if (state.modal.type === 'sticker-detail') {
      backdrop.innerHTML = buildStickerDetailModalHtml(state.modal);
      document.body.appendChild(backdrop);
      bindStickerDetailModalEvents(backdrop);
    }
  }

  function buildStickerDetailModalHtml(m) {
    var w = m.wordObj;
    var data = window.AppStorage.load();
    var prog = window.AppEngagement.getWordModeProgress(w, data.unlocked);
    var catInfo = getCategoryInfo(w.category);
    var lvlInfo = getLevelInfo(w.level);
    var pct = prog.totalCount > 0 ? Math.round((prog.doneCount / prog.totalCount) * 100) : 0;

    var modesHtml = prog.eligibleModes.map(function (modeId) {
      var meta = window.AppEngagement.getModeMeta(modeId);
      var done = prog.doneModes.indexOf(modeId) !== -1;
      return (
        '<div class="mode-check-row' + (done ? ' is-done' : '') + '">' +
          '<span class="mode-check-icon">' + meta.icon + '</span>' +
          '<span class="mode-check-label">' + escapeHtml(meta.label) + '</span>' +
          (done
            ? '<span class="mode-check-done">' + window.AppIcons.check + '<span>Feito</span></span>'
            : '<button type="button" class="mode-check-play" data-practice-mode="' + modeId + '">PRATICAR →</button>') +
        '</div>'
      );
    }).join('');

    var masteredBanner = prog.isMastered
      ? '<div class="sticker-detail-mastered">' +
          '<span>🏆 PALAVRA COMPLETA EM TODOS OS MODOS!</span>' +
          '<button type="button" class="mastered-celebrate-btn" id="detail-celebrate-btn">✨ COMEMORAR DE NOVO!</button>' +
        '</div>'
      : '';

    return (
      '<div class="modal-card modal-sticker-detail" role="dialog" aria-modal="true" aria-label="Detalhes da figurinha">' +
        '<div class="sticker-detail-header">' +
          '<div class="sticker-detail-art" id="detail-art-box">' + window.AppIllustrations[w.id] + '</div>' +
          '<div class="sticker-detail-meta">' +
            '<div class="picture-badges">' +
              '<span class="cat-badge" style="color:' + catInfo.color + '; background:' + catInfo.bg + '">' + escapeHtml(catInfo.label) + '</span>' +
              '<span class="level-badge" style="color:' + lvlInfo.color + '; background:' + lvlInfo.bg + '">' + escapeHtml(lvlInfo.shortLabel) + '</span>' +
            '</div>' +
            '<h2 class="sticker-detail-word case-sensitive">' + escapeHtml(w.word) + '</h2>' +
            '<div class="sticker-detail-syl case-sensitive">' + escapeHtml(w.syllables.join(' • ')) + '</div>' +
            '<button type="button" class="speak-btn" id="detail-speak-btn">' + window.AppIcons.speaker + '<span>OUVIR PALAVRA</span></button>' +
          '</div>' +
        '</div>' +
        masteredBanner +
        '<div class="sticker-detail-progress">' +
          '<div class="album-progress-bar"><div class="album-progress-fill" style="width:' + pct + '%"></div></div>' +
          '<span><strong>' + prog.doneCount + '</strong> de <strong>' + prog.totalCount + '</strong> modos concluídos</span>' +
        '</div>' +
        '<div class="mode-checklist">' + modesHtml + '</div>' +
        '<div class="modal-actions">' +
          '<button type="button" class="secondary-big-btn" id="detail-close-btn">FECHAR</button>' +
        '</div>' +
      '</div>'
    );
  }

  function bindStickerDetailModalEvents(backdrop) {
    var m = state.modal;
    if (!m || !m.wordObj) return;
    var w = m.wordObj;

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal();
    });

    var closeBtn = document.getElementById('detail-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        window.AppAudio.playEffect('tap');
        closeModal();
      });
    }

    var speakBtn = document.getElementById('detail-speak-btn');
    if (speakBtn) {
      speakBtn.addEventListener('click', function () {
        window.AppAudio.speakWordCelebration(w);
      });
    }

    var celebrateBtn = document.getElementById('detail-celebrate-btn');
    if (celebrateBtn) {
      celebrateBtn.addEventListener('click', function () {
        var artBox = document.getElementById('detail-art-box');
        if (artBox) {
          artBox.classList.remove('celebrate-bounce');
          void artBox.offsetWidth;
          artBox.classList.add('celebrate-bounce');
        }
        window.AppAudio.playEffect('masterWord');
        window.AppConfetti.burst(artBox || celebrateBtn, {
          count: 42,
          colors: ['#FACC15', '#F59E0B', '#FDE047', '#FB7185', '#38BDF8', '#4ADE80'],
          starsOnly: true
        });
        window.setTimeout(function () {
          if (state.modal && state.modal.type === 'sticker-detail') {
            window.AppAudio.speakWordCelebration(w);
          }
        }, 280);
      });
    }

    var practiceBtns = backdrop.querySelectorAll('[data-practice-mode]');
    for (var i = 0; i < practiceBtns.length; i++) {
      practiceBtns[i].addEventListener('click', function (e) {
        var modeId = e.currentTarget.getAttribute('data-practice-mode');
        window.AppAudio.playEffect('tap');
        startMode(modeId, {
          category: w.category,
          level: String(w.level),
          focusWordId: w.id
        });
      });
    }
  }

  function buildPinModalHtml(m) {
    var p = m.profile;
    var avatarSvg = window.AppIllustrations[p.avatar] || window.AppIllustrations.gato;
    var dotsHtml = '';
    for (var i = 0; i < 4; i++) {
      dotsHtml += '<span class="pin-dot' + (i < m.pin.length ? ' is-filled' : '') + '"></span>';
    }
    var keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Limpar', '0', '⌫'];
    var keypadHtml = keys.map(function (k) {
      var act = k === 'Limpar' ? 'clear' : (k === '⌫' ? 'back' : 'digit');
      var extra = act !== 'digit' ? ' is-action' : '';
      return (
        '<button type="button" class="pin-key' + extra + '" data-pin-action="' + act + '" data-pin-val="' + k + '"' +
        (m.busy ? ' disabled' : '') + '>' + k + '</button>'
      );
    }).join('');

    return (
      '<div class="modal-card modal-pin" role="dialog" aria-modal="true" aria-label="Digitar PIN">' +
        '<div class="modal-pin-header">' +
          '<div class="modal-pin-avatar">' + avatarSvg + '</div>' +
          '<h2 class="modal-title">' + escapeHtml(p.name) + '</h2>' +
          '<p class="modal-sub">Digite o PIN de 4 números</p>' +
        '</div>' +
        '<div class="pin-dots' + (m.error ? ' gentle-shake' : '') + '" id="pin-dots">' + dotsHtml + '</div>' +
        (m.error ? '<div class="form-error">' + escapeHtml(m.error) + '</div>' : '<div class="form-error-spacer"></div>') +
        '<div class="pin-keypad">' + keypadHtml + '</div>' +
        '<div class="modal-actions">' +
          '<button type="button" class="secondary-big-btn" id="pin-cancel-btn">VOLTAR</button>' +
        '</div>' +
      '</div>'
    );
  }

  function submitPinEntry() {
    var m = state.modal;
    if (!m || m.type !== 'pin' || m.busy || m.pin.length !== 4) return;
    m.busy = true;
    m.error = '';
    renderModalOverlay();

    window.AppStorage.selectProfile(m.profile.id, m.pin).then(function () {
      enterProfileMenu();
    }, function (err) {
      if (!state.modal || state.modal.type !== 'pin') return;
      window.AppAudio.playEffect('mismatch');
      state.modal.busy = false;
      state.modal.pin = '';
      state.modal.error = (err && err.message) || 'PIN incorreto. Tente de novo!';
      renderModalOverlay();
    });
  }

  function bindPinModalEvents(backdrop) {
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop && !state.modal.busy) closeModal();
    });

    var cancelBtn = document.getElementById('pin-cancel-btn');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', function () {
        if (state.modal && !state.modal.busy) closeModal();
      });
    }

    var keys = backdrop.querySelectorAll('.pin-key');
    for (var i = 0; i < keys.length; i++) {
      keys[i].addEventListener('click', function (e) {
        var m = state.modal;
        if (!m || m.type !== 'pin' || m.busy) return;
        var act = e.currentTarget.getAttribute('data-pin-action');
        var val = e.currentTarget.getAttribute('data-pin-val');
        window.AppAudio.playEffect('tap');
        m.error = '';
        if (act === 'clear') {
          m.pin = '';
          renderModalOverlay();
        } else if (act === 'back') {
          m.pin = m.pin.slice(0, -1);
          renderModalOverlay();
        } else if (m.pin.length < 4) {
          m.pin += val;
          if (m.pin.length === 4) {
            submitPinEntry();
          } else {
            renderModalOverlay();
          }
        }
      });
    }
  }

  function buildCreateProfileModalHtml(m) {
    var legacyHtml = m.legacyCount > 0 && window.AppStorage.getMode() === 'server'
      ? '<label class="form-check">' +
          '<input type="checkbox" id="create-import-legacy"' + (m.importLegacy ? ' checked' : '') + '>' +
          '<span>Trazer <strong>' + m.legacyCount + '</strong> figurinhas já salvas neste aparelho</span>' +
        '</label>'
      : '';

    return (
      '<div class="modal-card" role="dialog" aria-modal="true" aria-label="Novo perfil">' +
        '<h2 class="modal-title">NOVO PERFIL</h2>' +
        '<p class="modal-sub">Escolha um nome e um bichinho!</p>' +
        '<div class="form-group">' +
          '<label class="form-label" for="create-profile-name">NOME</label>' +
          '<input type="text" id="create-profile-name" class="form-input" maxlength="24" placeholder="Ex: Maria, João..." value="' + escapeHtml(m.name) + '" autocomplete="off">' +
        '</div>' +
        '<div class="form-group">' +
          '<span class="form-label">BICHINHO</span>' +
          '<div class="avatar-picker-grid">' + renderAvatarPickerHtml(m.avatar, 0, true) + '</div>' +
          '<div class="avatar-unlock-hint">✨ Mais 12 bichinhos e 5 temas desbloqueiam conforme você completa o álbum!</div>' +
        '</div>' +
        '<label class="form-check">' +
          '<input type="checkbox" id="create-use-pin"' + (m.usePin ? ' checked' : '') + '>' +
          '<span>Proteger com PIN de 4 números (opcional)</span>' +
        '</label>' +
        (m.usePin
          ? '<div class="form-group">' +
              '<label class="form-label" for="create-pin-input">PIN (4 NÚMEROS)</label>' +
              '<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" id="create-pin-input" class="form-input form-input-pin" placeholder="••••" value="' + escapeHtml(m.pin) + '" autocomplete="off">' +
            '</div>'
          : '') +
        legacyHtml +
        (m.error ? '<div class="form-error">' + escapeHtml(m.error) + '</div>' : '') +
        '<div class="modal-actions">' +
          '<button type="button" class="secondary-big-btn" id="create-cancel-btn"' + (m.busy ? ' disabled' : '') + '>CANCELAR</button>' +
          '<button type="button" class="primary-big-btn" id="create-submit-btn"' + (m.busy ? ' disabled' : '') + '>' + (m.busy ? 'CRIANDO...' : 'CRIAR E JOGAR') + '</button>' +
        '</div>' +
      '</div>'
    );
  }

  function bindCreateProfileModalEvents(backdrop) {
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop && !state.modal.busy) closeModal();
    });

    var nameInput = document.getElementById('create-profile-name');
    if (nameInput) {
      nameInput.focus();
      nameInput.addEventListener('input', function (e) {
        if (state.modal) state.modal.name = e.target.value;
      });
    }

    var avatarBtns = backdrop.querySelectorAll('.avatar-choice:not(.is-locked)');
    for (var i = 0; i < avatarBtns.length; i++) {
      avatarBtns[i].addEventListener('click', function (e) {
        if (!state.modal || state.modal.busy) return;
        window.AppAudio.playEffect('tap');
        state.modal.avatar = e.currentTarget.getAttribute('data-avatar-id');
        renderModalOverlay();
      });
    }

    var usePinEl = document.getElementById('create-use-pin');
    if (usePinEl) {
      usePinEl.addEventListener('change', function (e) {
        if (!state.modal) return;
        state.modal.usePin = !!e.target.checked;
        if (!state.modal.usePin) state.modal.pin = '';
        renderModalOverlay();
      });
    }

    var pinInput = document.getElementById('create-pin-input');
    if (pinInput) {
      pinInput.addEventListener('input', function (e) {
        var digits = e.target.value.replace(/\D/g, '').slice(0, 4);
        e.target.value = digits;
        if (state.modal) state.modal.pin = digits;
      });
    }

    var legacyEl = document.getElementById('create-import-legacy');
    if (legacyEl) {
      legacyEl.addEventListener('change', function (e) {
        if (state.modal) state.modal.importLegacy = !!e.target.checked;
      });
    }

    document.getElementById('create-cancel-btn').addEventListener('click', function () {
      if (state.modal && !state.modal.busy) closeModal();
    });

    document.getElementById('create-submit-btn').addEventListener('click', function () {
      var m = state.modal;
      if (!m || m.busy) return;
      var trimmed = String(m.name || '').trim();
      if (!trimmed || trimmed.length > 24) {
        m.error = 'Digite um nome de 1 a 24 letras.';
        renderModalOverlay();
        return;
      }
      if (m.usePin && !/^\d{4}$/.test(m.pin)) {
        m.error = 'O PIN precisa ter exatamente 4 números.';
        renderModalOverlay();
        return;
      }

      m.busy = true;
      m.error = '';
      renderModalOverlay();

      window.AppStorage.createProfile({
        name: trimmed,
        avatar: m.avatar,
        pin: m.usePin ? m.pin : '',
        importLegacy: m.importLegacy
      }).then(function () {
        window.AppAudio.playEffect('celebrate');
        enterProfileMenu();
      }, function (err) {
        if (!state.modal || state.modal.type !== 'create-profile') return;
        state.modal.busy = false;
        state.modal.error = (err && err.message) || 'Erro ao criar perfil.';
        renderModalOverlay();
      });
    });
  }

  function buildEditProfileModalHtml(m) {
    var unlockedCount = window.AppStorage.getUnlockedCount();
    var pinSection = '';
    if (!m.hasPin) {
      pinSection =
        '<div class="form-group">' +
          '<label class="form-check">' +
            '<input type="checkbox" id="edit-add-pin"' + (m.pinMode === 'set' ? ' checked' : '') + '>' +
            '<span>Adicionar PIN de 4 números</span>' +
          '</label>' +
          (m.pinMode === 'set'
            ? '<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" id="edit-new-pin" class="form-input form-input-pin" placeholder="Novo PIN (4 números)" value="' + escapeHtml(m.newPin) + '" autocomplete="off">'
            : '') +
        '</div>';
    } else {
      pinSection =
        '<div class="form-group">' +
          '<span class="form-label">SEGURANÇA (PIN ATIVO)</span>' +
          '<div class="pin-mode-pills">' +
            '<button type="button" class="pin-mode-btn' + (m.pinMode === 'keep' ? ' is-active' : '') + '" data-pin-mode="keep">Manter PIN</button>' +
            '<button type="button" class="pin-mode-btn' + (m.pinMode === 'change' ? ' is-active' : '') + '" data-pin-mode="change">Trocar PIN</button>' +
            '<button type="button" class="pin-mode-btn' + (m.pinMode === 'remove' ? ' is-active' : '') + '" data-pin-mode="remove">Remover PIN</button>' +
          '</div>' +
          (m.pinMode !== 'keep'
            ? '<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" id="edit-current-pin" class="form-input form-input-pin" placeholder="PIN atual" value="' + escapeHtml(m.currentPin) + '" autocomplete="off">'
            : '') +
          (m.pinMode === 'change'
            ? '<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" id="edit-new-pin" class="form-input form-input-pin" style="margin-top:8px;" placeholder="Novo PIN (4 números)" value="' + escapeHtml(m.newPin) + '" autocomplete="off">'
            : '') +
        '</div>';
    }

    var deleteZoneHtml = !m.deleteConfirm
      ? '<button type="button" class="danger-link-btn" id="edit-delete-start">Excluir este perfil</button>'
      : '<div class="danger-confirm-box">' +
          '<p>Apagar este perfil e todas as figurinhas dele?</p>' +
          (m.hasPin
            ? '<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" id="edit-delete-pin" class="form-input form-input-pin" placeholder="Digite o PIN para excluir" value="' + escapeHtml(m.deletePin) + '" autocomplete="off">'
            : '') +
          '<div class="modal-actions">' +
            '<button type="button" class="secondary-big-btn" id="edit-delete-cancel">NÃO APAGAR</button>' +
            '<button type="button" class="danger-big-btn" id="edit-delete-confirm"' + (m.busy ? ' disabled' : '') + '>SIM, EXCLUIR</button>' +
          '</div>' +
        '</div>';

    return (
      '<div class="modal-card" role="dialog" aria-modal="true" aria-label="Editar perfil">' +
        '<h2 class="modal-title">EDITAR PERFIL</h2>' +
        '<div class="form-group">' +
          '<label class="form-label" for="edit-profile-name">NOME</label>' +
          '<input type="text" id="edit-profile-name" class="form-input" maxlength="24" value="' + escapeHtml(m.name) + '" autocomplete="off">' +
        '</div>' +
        '<div class="form-group">' +
          '<span class="form-label">BICHINHO (24 DISPONÍVEIS CONFORME O ÁLBUM)</span>' +
          '<div class="avatar-picker-grid">' + renderAvatarPickerHtml(m.avatar, unlockedCount, false) + '</div>' +
        '</div>' +
        '<div class="form-group">' +
          '<span class="form-label">TEMA VISUAL</span>' +
          '<div class="theme-picker-grid">' + renderThemePickerHtml(m.theme || 'sol', unlockedCount) + '</div>' +
        '</div>' +
        pinSection +
        (m.error ? '<div class="form-error">' + escapeHtml(m.error) + '</div>' : '') +
        '<div class="modal-actions">' +
          '<button type="button" class="secondary-big-btn" id="edit-cancel-btn"' + (m.busy ? ' disabled' : '') + '>CANCELAR</button>' +
          '<button type="button" class="primary-big-btn" id="edit-save-btn"' + (m.busy ? ' disabled' : '') + '>' + (m.busy ? 'SALVANDO...' : 'SALVAR') + '</button>' +
        '</div>' +
        '<div class="danger-zone">' + deleteZoneHtml + '</div>' +
      '</div>'
    );
  }

  function bindEditProfileModalEvents(backdrop) {
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop && !state.modal.busy) closeModal();
    });

    var nameInput = document.getElementById('edit-profile-name');
    if (nameInput) {
      nameInput.addEventListener('input', function (e) {
        if (state.modal) state.modal.name = e.target.value;
      });
    }

    var avatarBtns = backdrop.querySelectorAll('.avatar-choice:not(.is-locked)');
    for (var i = 0; i < avatarBtns.length; i++) {
      avatarBtns[i].addEventListener('click', function (e) {
        if (!state.modal || state.modal.busy) return;
        window.AppAudio.playEffect('tap');
        state.modal.avatar = e.currentTarget.getAttribute('data-avatar-id');
        renderModalOverlay();
      });
    }

    var themeBtns = backdrop.querySelectorAll('.theme-picker-chip:not(.is-locked)');
    for (var th = 0; th < themeBtns.length; th++) {
      themeBtns[th].addEventListener('click', function (e) {
        if (!state.modal || state.modal.busy) return;
        window.AppAudio.playEffect('tap');
        state.modal.theme = e.currentTarget.getAttribute('data-edit-theme');
        renderModalOverlay();
      });
    }

    var addPinEl = document.getElementById('edit-add-pin');
    if (addPinEl) {
      addPinEl.addEventListener('change', function (e) {
        if (!state.modal) return;
        state.modal.pinMode = e.target.checked ? 'set' : 'keep';
        state.modal.newPin = '';
        renderModalOverlay();
      });
    }

    var modeBtns = backdrop.querySelectorAll('[data-pin-mode]');
    for (var j = 0; j < modeBtns.length; j++) {
      modeBtns[j].addEventListener('click', function (e) {
        if (!state.modal || state.modal.busy) return;
        state.modal.pinMode = e.currentTarget.getAttribute('data-pin-mode');
        state.modal.currentPin = '';
        state.modal.newPin = '';
        state.modal.error = '';
        renderModalOverlay();
      });
    }

    var curPinEl = document.getElementById('edit-current-pin');
    if (curPinEl) {
      curPinEl.addEventListener('input', function (e) {
        var digits = e.target.value.replace(/\D/g, '').slice(0, 4);
        e.target.value = digits;
        if (state.modal) state.modal.currentPin = digits;
      });
    }

    var newPinEl = document.getElementById('edit-new-pin');
    if (newPinEl) {
      newPinEl.addEventListener('input', function (e) {
        var digits = e.target.value.replace(/\D/g, '').slice(0, 4);
        e.target.value = digits;
        if (state.modal) state.modal.newPin = digits;
      });
    }

    var delPinEl = document.getElementById('edit-delete-pin');
    if (delPinEl) {
      delPinEl.addEventListener('input', function (e) {
        var digits = e.target.value.replace(/\D/g, '').slice(0, 4);
        e.target.value = digits;
        if (state.modal) state.modal.deletePin = digits;
      });
    }

    document.getElementById('edit-cancel-btn').addEventListener('click', function () {
      if (state.modal && !state.modal.busy) closeModal();
    });

    document.getElementById('edit-save-btn').addEventListener('click', function () {
      var m = state.modal;
      if (!m || m.busy) return;
      var trimmed = String(m.name || '').trim();
      if (!trimmed || trimmed.length > 24) {
        m.error = 'Digite um nome de 1 a 24 letras.';
        renderModalOverlay();
        return;
      }

      var payload = { name: trimmed, avatar: m.avatar };
      if (m.pinMode === 'set' || m.pinMode === 'change') {
        if (!/^\d{4}$/.test(m.newPin)) {
          m.error = 'O novo PIN precisa ter 4 números.';
          renderModalOverlay();
          return;
        }
        payload.pin = m.newPin;
      }
      if (m.pinMode === 'remove') {
        payload.removePin = true;
      }
      if (m.hasPin && (m.pinMode === 'change' || m.pinMode === 'remove')) {
        if (!/^\d{4}$/.test(m.currentPin)) {
          m.error = 'Informe o PIN atual de 4 números.';
          renderModalOverlay();
          return;
        }
        payload.currentPin = m.currentPin;
      }

      m.busy = true;
      m.error = '';
      renderModalOverlay();

      window.AppStorage.updateActiveProfile(payload).then(function () {
        var curSettings = window.AppStorage.load().settings || {};
        if (m.theme && m.theme !== curSettings.theme) {
          window.AppStorage.updateSetting('theme', m.theme);
        }
        state.modal = null;
        render();
      }, function (err) {
        if (!state.modal || state.modal.type !== 'edit-profile') return;
        state.modal.busy = false;
        state.modal.error = (err && err.message) || 'Não foi possível salvar.';
        renderModalOverlay();
      });
    });

    var delStart = document.getElementById('edit-delete-start');
    if (delStart) {
      delStart.addEventListener('click', function () {
        if (!state.modal || state.modal.busy) return;
        state.modal.deleteConfirm = true;
        state.modal.error = '';
        renderModalOverlay();
      });
    }

    var delCancel = document.getElementById('edit-delete-cancel');
    if (delCancel) {
      delCancel.addEventListener('click', function () {
        if (!state.modal || state.modal.busy) return;
        state.modal.deleteConfirm = false;
        state.modal.deletePin = '';
        renderModalOverlay();
      });
    }

    var delConfirm = document.getElementById('edit-delete-confirm');
    if (delConfirm) {
      delConfirm.addEventListener('click', function () {
        var m = state.modal;
        if (!m || m.busy) return;
        if (m.hasPin && !/^\d{4}$/.test(m.deletePin)) {
          m.error = 'Digite o PIN de 4 números para excluir.';
          renderModalOverlay();
          return;
        }
        m.busy = true;
        m.error = '';
        renderModalOverlay();

        window.AppStorage.deleteActiveProfile(m.deletePin).then(function () {
          openProfilesScreen();
        }, function (err) {
          if (!state.modal || state.modal.type !== 'edit-profile') return;
          state.modal.busy = false;
          state.modal.error = (err && err.message) || 'Não foi possível excluir.';
          renderModalOverlay();
        });
      });
    }
  }

  function scheduleKeyBufferClear() {
    if (state.keyBufferTimer) window.clearTimeout(state.keyBufferTimer);
    state.keyBufferTimer = window.setTimeout(clearKeyBuffer, 1000);
  }

  function handleGameKeydown(e) {
    if (state.screen !== 'game') return;
    var activeTag = document.activeElement && document.activeElement.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || e.key === 'Dead') return;

    var wordObj = state.roundWords[state.currentIndex];
    if (!wordObj) return;

    if (state.wordSolved) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        goToNextWord();
      }
      return;
    }

    if (e.key === ' ') {
      e.preventDefault();
      speakCurrentTarget(wordObj);
      return;
    }

    if (state.mode === 'read-match' || state.mode === 'sound-hunt') {
      if (/^[1-3]$/.test(e.key)) {
        var cards = document.querySelectorAll('#choices-grid .choice-card');
        var idx = parseInt(e.key, 10) - 1;
        if (cards[idx] && !cards[idx].classList.contains('is-eliminated')) {
          e.preventDefault();
          cards[idx].click();
        }
      }
      return;
    }

    if (!state.activeTapTile) return;
    var firstEmpty = document.querySelector('#slots-row .word-slot:not(.slot-filled)');
    var tiles = document.querySelectorAll('#tray-row .tray-tile:not(.is-used)');
    if (!firstEmpty || tiles.length === 0) return;

    var expectedNorm = window.AppWordHelpers.normalizeForKeyboard(firstEmpty.getAttribute('data-expected'));

    // Em modos de sílabas ou frases, atalhos 1-9 selecionam diretamente a peça
    if ((state.mode === 'missing-syllable' || state.mode === 'build-syllables' || state.mode === 'mini-phrases') && /^[1-9]$/.test(e.key)) {
      var allTiles = document.querySelectorAll('#tray-row .tray-tile');
      var tIdx = parseInt(e.key, 10) - 1;
      if (allTiles[tIdx] && !allTiles[tIdx].classList.contains('is-used')) {
        e.preventDefault();
        clearKeyBuffer();
        state.activeTapTile(allTiles[tIdx]);
      }
      return;
    }

    if (e.key === 'Backspace' && state.keyBuffer) {
      e.preventDefault();
      state.keyBuffer = state.keyBuffer.slice(0, -1);
      scheduleKeyBufferClear();
      return;
    }

    if (e.key.length !== 1 || !/^[a-zA-ZçÇáàâãéêíóôõúÁÀÂÃÉÊÍÓÔÕÚ]$/.test(e.key)) return;
    e.preventDefault();

    var keyUpper = e.key.toUpperCase();
    var keyNorm = window.AppWordHelpers.normalizeForKeyboard(keyUpper);

    if (state.mode === 'missing-letter' || state.mode === 'build-word' || state.mode === 'dictation') {
      var exactTile = null;
      var normTile = null;
      for (var i = 0; i < tiles.length; i++) {
        var val = String(tiles[i].getAttribute('data-value') || '').toUpperCase();
        if (val === keyUpper) {
          exactTile = tiles[i];
          break;
        }
        if (!normTile && window.AppWordHelpers.normalizeForKeyboard(val) === keyNorm) {
          normTile = tiles[i];
        }
      }
      var chosen = exactTile || normTile;
      if (chosen) {
        state.activeTapTile(chosen);
      } else {
        window.AppAudio.playEffect('mismatch');
        triggerShake(firstEmpty);
        registerWrongAttempt();
      }
      return;
    }

    // Modos multi-caractere (sílabas e mini-frases): buffer incremental
    var nextBuf = state.keyBuffer + keyNorm;
    var matches = [];
    for (var j = 0; j < tiles.length; j++) {
      var tNorm = window.AppWordHelpers.normalizeForKeyboard(tiles[j].getAttribute('data-value'));
      if (tNorm.indexOf(nextBuf) === 0) {
        matches.push({ tile: tiles[j], norm: tNorm });
      }
    }

    if (matches.length === 0 && state.keyBuffer) {
      nextBuf = keyNorm;
      for (var k = 0; k < tiles.length; k++) {
        var tNorm2 = window.AppWordHelpers.normalizeForKeyboard(tiles[k].getAttribute('data-value'));
        if (tNorm2.indexOf(nextBuf) === 0) {
          matches.push({ tile: tiles[k], norm: tNorm2 });
        }
      }
    }

    if (matches.length === 0) {
      clearKeyBuffer();
      window.AppAudio.playEffect('mismatch');
      triggerShake(firstEmpty);
      registerWrongAttempt();
      return;
    }

    state.keyBuffer = nextBuf;
    scheduleKeyBufferClear();

    var exactMatch = null;
    for (var m = 0; m < matches.length; m++) {
      if (matches[m].norm === nextBuf && matches[m].norm === expectedNorm) {
        exactMatch = matches[m].tile;
        break;
      }
    }

    if (exactMatch) {
      clearKeyBuffer();
      state.activeTapTile(exactMatch);
    } else if (matches.length === 1 && matches[0].norm === nextBuf) {
      clearKeyBuffer();
      state.activeTapTile(matches[0].tile);
    }
  }

  document.addEventListener('keydown', function (e) {
    var m = state.modal;
    if (m) {
      if (e.key === 'Escape' && !m.busy) {
        closeModal();
        return;
      }
      if (m.type === 'pin' && !m.busy) {
        if (/^[0-9]$/.test(e.key)) {
          if (m.pin.length < 4) {
            m.error = '';
            m.pin += e.key;
            if (m.pin.length === 4) {
              submitPinEntry();
            } else {
              renderModalOverlay();
            }
          }
        } else if (e.key === 'Backspace') {
          m.error = '';
          m.pin = m.pin.slice(0, -1);
          renderModalOverlay();
        }
      }
      return;
    }

    handleGameKeydown(e);
  });

  document.addEventListener('DOMContentLoaded', function () {
    var unlockOnce = function () {
      window.AppAudio.unlock();
      document.removeEventListener('pointerdown', unlockOnce);
      document.removeEventListener('click', unlockOnce);
    };
    document.addEventListener('pointerdown', unlockOnce);
    document.addEventListener('click', unlockOnce);

    window.AppStorage.setSessionExpiredListener(function () {
      openProfilesScreen('Sua sessão expirou. Escolha o perfil novamente.');
    });

    window.AppStorage.setSyncErrorListener(function (msg) {
      if (state.syncWarning !== (msg || '')) {
        state.syncWarning = msg || '';
        renderSyncBanner();
      }
    });

    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && (state.screen === 'menu' || state.screen === 'album')) {
        window.AppStorage.refreshActiveProfile().then(function (res) {
          if (res && (state.screen === 'menu' || state.screen === 'album')) {
            render();
          }
        });
      }
    });

    render();
    window.AppStorage.init().then(function (res) {
      if (res && res.profile) {
        enterProfileMenu();
      } else {
        openProfilesScreen();
      }
    }, function () {
      openProfilesScreen();
    });
  });
})();
