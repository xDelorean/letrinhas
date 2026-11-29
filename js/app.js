(function () {
  'use strict';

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
      id: 'dictation',
      title: 'DITADO MÁGICO',
      subtitle: 'Ouça a palavra, monte as letras e descubra a figura!',
      badge: 'ÁUDIO',
      color: 'mode-violet',
      iconKey: 'modeDictation',
      featured: true
    }
  ];

  var state = {
    screen: 'menu',
    mode: null,
    roundWords: [],
    currentIndex: 0,
    roundScore: 0,
    wordSolved: false,
    solvedAt: 0,
    newlyUnlockedInWord: false,
    hintLevel: 0,
    activeDragCleanup: null,
    albumCategory: 'todos',
    confirmReset: false,
    roundPuzzle: null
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
  }

  function clearDrag() {
    if (state.activeDragCleanup) {
      state.activeDragCleanup();
      state.activeDragCleanup = null;
    }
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

  function getPoolForMode(modeId, categoryId) {
    var pool = window.AppWords.filter(function (w) {
      var catOk = categoryId === 'todos' || w.category === categoryId;
      var sylOk = modeId !== 'build-syllables' || w.syllables.length >= 2;
      return catOk && sylOk;
    });
    return pool;
  }

  function pickRoundWords(modeId, categoryId) {
    var data = window.AppStorage.load();
    var pool = getPoolForMode(modeId, categoryId);

    var unlearned = [];
    var learned = [];
    for (var i = 0; i < pool.length; i++) {
      var w = pool[i];
      var entry = data.unlocked[w.id];
      if (!entry || entry.modes.indexOf(modeId) === -1) {
        unlearned.push(w);
      } else {
        learned.push(w);
      }
    }

    var combined = window.AppWordHelpers.shuffle(unlearned).concat(window.AppWordHelpers.shuffle(learned));
    return combined.slice(0, Math.min(5, combined.length));
  }

  function startMode(modeId) {
    var data = window.AppStorage.load();
    var words = pickRoundWords(modeId, data.settings.selectedCategory);
    if (words.length === 0) return;

    state.screen = 'game';
    state.mode = modeId;
    state.roundWords = words;
    state.currentIndex = 0;
    state.roundScore = 0;
    state.confirmReset = false;
    prepareCurrentWord();
    render();
  }

  function prepareCurrentWord() {
    var wordObj = state.roundWords[state.currentIndex];
    var data = window.AppStorage.load();
    state.wordSolved = false;
    state.newlyUnlockedInWord = false;
    state.hintLevel = 0;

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
    }
  }

  function tileClassForText(text) {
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

    if (state.screen === 'menu') {
      renderMenu(data);
    } else if (state.screen === 'game') {
      renderGame(data);
    } else if (state.screen === 'round-complete') {
      renderRoundComplete();
    } else if (state.screen === 'album') {
      renderAlbum(data);
    }
  }

  function renderMenu(data) {
    var totalWords = window.AppWords.length;
    var unlockedCount = Object.keys(data.unlocked).length;
    var selectedCat = data.settings.selectedCategory || 'todos';

    var catChipsHtml = window.AppCategories.map(function (cat) {
      var active = cat.id === selectedCat ? ' is-active' : '';
      return (
        '<button type="button" class="cat-chip' + active + '" data-cat="' + cat.id + '" ' +
        'style="--chip-color:' + cat.color + '; --chip-bg:' + cat.bg + '">' +
        escapeHtml(cat.label) +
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
            '<div class="sticker-pill" title="Figurinhas conquistadas">' +
              window.AppIcons.star +
              '<span><strong>' + unlockedCount + '</strong> / ' + totalWords + ' FIGURINHAS</span>' +
            '</div>' +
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
      '</div>';

    document.getElementById('open-album-btn').addEventListener('click', function () {
      window.AppAudio.stop();
      window.AppAudio.playEffect('tap');
      state.screen = 'album';
      state.confirmReset = false;
      render();
    });

    var catButtons = appEl.querySelectorAll('.cat-chip');
    for (var i = 0; i < catButtons.length; i++) {
      catButtons[i].addEventListener('click', function (e) {
        window.AppAudio.playEffect('tap');
        var catId = e.currentTarget.getAttribute('data-cat');
        window.AppStorage.updateSetting('selectedCategory', catId);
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
    if (value.length === 1) {
      window.AppAudio.speakLetter(value);
    } else {
      window.AppAudio.speakSyllable(value);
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
    } else if (state.mode === 'build-word') {
      bodyHtml = buildWordHtml(wordObj, catInfo);
    } else if (state.mode === 'build-syllables') {
      bodyHtml = buildSyllablesHtml(wordObj, catInfo);
    } else if (state.mode === 'read-match') {
      bodyHtml = buildReadMatchHtml(wordObj, catInfo);
    } else if (state.mode === 'dictation') {
      bodyHtml = buildDictationHtml(wordObj, catInfo);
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
        window.AppAudio.speakWord(wordObj);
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
        window.AppAudio.speakWord(wordObj);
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
          window.AppAudio.speakWord(wordObj);
        }
      }, 240);
    }
  }

  function renderPictureCard(wordObj, catInfo) {
    return (
      '<div class="picture-card" id="picture-card">' +
        '<div class="picture-card-top">' +
          '<span class="cat-badge" style="color:' + catInfo.color + '; background:' + catInfo.bg + '">' +
            escapeHtml(catInfo.label) +
          '</span>' +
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
        '<span class="cat-badge" style="color:' + catInfo.color + '; background:' + catInfo.bg + '">' +
          escapeHtml(catInfo.label) +
        '</span>' +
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
      if (state.mode === 'read-match') {
        instr = 'Leia a palavra e clique na figura certa!';
      } else if (state.mode === 'dictation') {
        instr = 'Ouça a palavra e monte as letras para revelar a figura!';
      }
      return '<div class="helper-instruction" id="helper-instruction">' + instr + '</div>';
    }
    var isLast = state.currentIndex >= state.roundWords.length - 1;
    var nextLabel = isLast ? 'VER RESULTADO →' : 'PRÓXIMA PALAVRA →';
    var badge = state.newlyUnlockedInWord
      ? '<span class="new-sticker-badge">⭐ NOVA FIGURINHA NO ÁLBUM!</span>'
      : '';

    return (
      '<div class="celebration-bar">' +
        '<div class="celebration-text">' +
          '<span class="muito-bem">MUITO BEM!</span>' +
          badge +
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

  function bindSlotGameEvents(wordObj) {
    var stage = document.getElementById('game-stage');
    if (!stage) return;

    function placeTileInSlot(tileEl, slotEl, fromDrag) {
      if (state.wordSolved) return;
      var value = tileEl.getAttribute('data-value');
      var expected = slotEl.getAttribute('data-expected');

      if (value === expected) {
        tileEl.classList.add('is-used');
        tileEl.classList.remove('hint-pulse');
        tileEl.disabled = true;

        slotEl.classList.add('slot-filled', 'snap-pop');
        if (value.length === 1) {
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
      }
    }

    function tapTile(tileEl) {
      if (state.wordSolved) return;
      var firstEmpty = stage.querySelector('.word-slot:not(.slot-filled)');
      if (!firstEmpty) return;
      placeTileInSlot(tileEl, firstEmpty, false);
    }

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
        }
      });
    }
  }

  function onWordSolved(wordObj, burstOriginEl) {
    state.wordSolved = true;
    state.solvedAt = Date.now();
    state.roundScore += 1;
    state.newlyUnlockedInWord = window.AppStorage.unlockWord(wordObj.id, state.mode);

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
      var allChoices = choices.querySelectorAll('.choice-card');
      for (var k = 0; k < allChoices.length; k++) {
        allChoices[k].classList.remove('hint-pulse');
        if (allChoices[k].getAttribute('data-choice-id') !== wordObj.id) {
          allChoices[k].classList.add('is-eliminated');
        }
      }
    }

    window.AppConfetti.burst(burstOriginEl);
    window.AppAudio.stop();
    window.AppAudio.playEffect('celebrate');
    window.setTimeout(function () {
      if (state.screen === 'game' && state.wordSolved && state.roundWords[state.currentIndex] === wordObj) {
        window.AppAudio.speakWordCelebration(wordObj);
      }
    }, 380);
  }

  function handleHint() {
    if (state.wordSolved) return;
    state.hintLevel += 1;
    window.AppAudio.playEffect('hint');

    if (state.mode === 'read-match') {
      var wordObj = state.roundWords[state.currentIndex];
      var cards = document.querySelectorAll('#choices-grid .choice-card');
      var wrongCards = [];
      var rightCard = null;
      for (var i = 0; i < cards.length; i++) {
        var cid = cards[i].getAttribute('data-choice-id');
        if (cid === wordObj.id) {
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
      window.AppAudio.speakWord(wordObj);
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

    speakTileValue(expected);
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

    appEl.innerHTML =
      '<div class="page-shell complete-shell">' +
        '<div class="complete-card">' +
          '<div class="trophy-box celebrate-bounce">' + window.AppIcons.trophy + '</div>' +
          '<h2 class="complete-title">PARABÉNS!</h2>' +
          '<p class="complete-sub">Você completou <strong>' + state.roundWords.length + '</strong> palavras no modo <strong>' + escapeHtml(modeInfo.title) + '</strong>!</p>' +
          '<div class="summary-gallery">' + galleryHtml + '</div>' +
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
      render();
    });
  }

  function renderAlbum(data) {
    var total = window.AppWords.length;
    var unlockedCount = Object.keys(data.unlocked).length;
    var pct = Math.round((unlockedCount / total) * 100);

    var catChipsHtml = window.AppCategories.map(function (cat) {
      var active = cat.id === state.albumCategory ? ' is-active' : '';
      return (
        '<button type="button" class="cat-chip' + active + '" data-album-cat="' + cat.id + '" ' +
        'style="--chip-color:' + cat.color + '; --chip-bg:' + cat.bg + '">' +
        escapeHtml(cat.label) +
        '</button>'
      );
    }).join('');

    var filteredWords = window.AppWords.filter(function (w) {
      return state.albumCategory === 'todos' || w.category === state.albumCategory;
    });

    var cardsHtml = filteredWords.map(function (w) {
      var entry = data.unlocked[w.id];
      var unlocked = !!entry;
      var syllablesLabel = w.syllables.join(' • ');
      var starsCount = unlocked ? entry.modes.length : 0;
      var starsHtml = '';
      if (unlocked) {
        for (var s = 0; s < starsCount; s++) {
          starsHtml += '<span class="mini-star" title="Modo concluído">★</span>';
        }
      }

      if (unlocked) {
        return (
          '<button type="button" class="sticker-card is-unlocked" data-sticker-id="' + w.id + '" title="Clique para ouvir">' +
            '<span class="sticker-audio-badge" aria-hidden="true">' + window.AppIcons.speaker + '</span>' +
            '<div class="sticker-art">' + window.AppIllustrations[w.id] + '</div>' +
            '<div class="sticker-word case-sensitive">' + escapeHtml(w.word) + '</div>' +
            '<div class="sticker-syllables case-sensitive">' + escapeHtml(syllablesLabel) + '</div>' +
            '<div class="sticker-stars">' + starsHtml + '</div>' +
          '</button>'
        );
      }

      return (
        '<div class="sticker-card is-locked">' +
          '<div class="sticker-art">' + window.AppIllustrations[w.id] + '</div>' +
          '<div class="sticker-word case-sensitive">???</div>' +
          '<div class="sticker-syllables case-sensitive">BLOQUEADA</div>' +
        '</div>'
      );
    }).join('');

    var resetLabel = state.confirmReset
      ? 'CLIQUE DE NOVO PARA CONFIRMAR'
      : 'RECOMEÇAR ÁLBUM';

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
          '<span class="album-progress-text">' + unlockedCount + ' de ' + total + ' figurinhas (' + pct + '%)</span>' +
        '</div>' +

        '<section class="category-bar">' +
          '<span class="bar-label">FILTRO:</span>' +
          '<div class="cat-chips">' + catChipsHtml + '</div>' +
        '</section>' +

        '<main class="album-grid">' + cardsHtml + '</main>' +

        '<footer class="album-footer">' +
          '<button type="button" class="reset-btn' + (state.confirmReset ? ' is-confirm' : '') + '" id="reset-album-btn">' +
            resetLabel +
          '</button>' +
        '</footer>' +
      '</div>';

    document.getElementById('album-back-btn').addEventListener('click', function () {
      window.AppAudio.stop();
      window.AppAudio.playEffect('tap');
      state.screen = 'menu';
      state.confirmReset = false;
      render();
    });

    var filterBtns = appEl.querySelectorAll('[data-album-cat]');
    for (var i = 0; i < filterBtns.length; i++) {
      filterBtns[i].addEventListener('click', function (e) {
        window.AppAudio.playEffect('tap');
        state.albumCategory = e.currentTarget.getAttribute('data-album-cat');
        render();
      });
    }

    var stickerBtns = appEl.querySelectorAll('.sticker-card.is-unlocked');
    for (var j = 0; j < stickerBtns.length; j++) {
      stickerBtns[j].addEventListener('click', function (e) {
        var card = e.currentTarget;
        var wid = card.getAttribute('data-sticker-id');
        var found = null;
        for (var m = 0; m < window.AppWords.length; m++) {
          if (window.AppWords[m].id === wid) {
            found = window.AppWords[m];
            break;
          }
        }
        if (!found) return;
        card.classList.remove('celebrate-bounce');
        void card.offsetWidth;
        card.classList.add('celebrate-bounce');
        window.AppAudio.speakWordCelebration(found);
      });
    }

    document.getElementById('reset-album-btn').addEventListener('click', function () {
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

  document.addEventListener('DOMContentLoaded', function () {
    var unlockOnce = function () {
      window.AppAudio.unlock();
      document.removeEventListener('pointerdown', unlockOnce);
      document.removeEventListener('click', unlockOnce);
    };
    document.addEventListener('pointerdown', unlockOnce);
    document.addEventListener('click', unlockOnce);
    render();
  });
})();
