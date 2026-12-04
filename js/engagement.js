(function () {
  'use strict';

  var MODE_DEFS = [
    { id: 'missing-letter', label: 'Qual Letra Falta?', shortLabel: 'Letra Falta', medalTitle: 'Olho de Águia', icon: '🔤', color: '#0369A1', bg: '#F0F9FF' },
    { id: 'missing-syllable', label: 'Qual Sílaba Falta?', shortLabel: 'Sílaba Falta', medalTitle: 'Caça-Sílabas', icon: '🧩', color: '#0F766E', bg: '#F0FDFA' },
    { id: 'build-word', label: 'Monte a Palavra', shortLabel: 'Montar Palavra', medalTitle: 'Construtor de Palavras', icon: '🧱', color: '#B45309', bg: '#FFFBEB' },
    { id: 'build-syllables', label: 'Monte com Sílabas', shortLabel: 'Montar Sílabas', medalTitle: 'Mestre das Sílabas', icon: '✨', color: '#047857', bg: '#ECFDF5' },
    { id: 'read-match', label: 'Leia e Encontre', shortLabel: 'Ler e Achar', medalTitle: 'Leitor Veloz', icon: '👀', color: '#BE185D', bg: '#FDF2F8' },
    { id: 'sound-hunt', label: 'Caça-Som e Rima', shortLabel: 'Sons e Rimas', medalTitle: 'Ouvido Musical', icon: '🎵', color: '#BE123C', bg: '#FFF1F2' },
    { id: 'dictation', label: 'Ditado Mágico', shortLabel: 'Ditado Mágico', medalTitle: 'Mago do Ditado', icon: '🪄', color: '#5B21B6', bg: '#F5F3FF' },
    { id: 'mini-phrases', label: 'Mini-Frases', shortLabel: 'Mini-Frases', medalTitle: 'Contador de Histórias', icon: '📖', color: '#3730A3', bg: '#EEF2FF' }
  ];

  var MODE_IDS = MODE_DEFS.map(function (m) { return m.id; });

  var STARTER_AVATARS = [
    { id: 'gato', label: 'Gato' },
    { id: 'pato', label: 'Pato' },
    { id: 'sapo', label: 'Sapo' },
    { id: 'coruja', label: 'Coruja' },
    { id: 'tucano', label: 'Tucano' },
    { id: 'zebra', label: 'Zebra' },
    { id: 'macaco', label: 'Macaco' },
    { id: 'peixe', label: 'Peixe' },
    { id: 'urso', label: 'Urso' },
    { id: 'lobo', label: 'Lobo' },
    { id: 'foca', label: 'Foca' },
    { id: 'vaca', label: 'Vaca' }
  ];

  var STARTER_AVATAR_IDS = STARTER_AVATARS.map(function (a) { return a.id; });

  var UNLOCKABLE_AVATARS = [
    { id: 'coelho', label: 'Coelho', required: 5 },
    { id: 'abelha', label: 'Abelha', required: 10 },
    { id: 'girafa', label: 'Girafa', required: 15 },
    { id: 'baleia', label: 'Baleia', required: 20 },
    { id: 'leao', label: 'Leão', required: 30 },
    { id: 'tigre', label: 'Tigre', required: 40 },
    { id: 'jacare', label: 'Jacaré', required: 50 },
    { id: 'tubarao', label: 'Tubarão', required: 60 },
    { id: 'foguete', label: 'Foguete', required: 70 },
    { id: 'raposa', label: 'Raposa', required: 80 },
    { id: 'panda', label: 'Panda', required: 90 },
    { id: 'unicornio', label: 'Unicórnio', required: 100 }
  ];

  var ALL_AVATARS = STARTER_AVATARS.map(function (a) {
    return { id: a.id, label: a.label, required: 0 };
  }).concat(UNLOCKABLE_AVATARS.slice());

  var THEMES = [
    {
      id: 'sol',
      label: 'Ensolarado',
      subtitle: 'Creme quentinho e alegre',
      required: 0,
      swatches: ['#FFF9EC', '#FDE047', '#F59E0B']
    },
    {
      id: 'floresta',
      label: 'Floresta Encantada',
      subtitle: 'Folhinhas verdes e frescor',
      required: 8,
      swatches: ['#ECFDF5', '#86EFAC', '#16A34A']
    },
    {
      id: 'oceano',
      label: 'Fundo do Mar',
      subtitle: 'Ondas azuis e tranquilidade',
      required: 18,
      swatches: ['#EFF6FF', '#7DD3FC', '#0284C7']
    },
    {
      id: 'doces',
      label: 'Algodão Doce',
      subtitle: 'Rosa suave e aconchegante',
      required: 32,
      swatches: ['#FDF2F8', '#F9A8D4', '#DB2777']
    },
    {
      id: 'espaco',
      label: 'Noite Estrelada',
      subtitle: 'Céu lilás cheio de estrelas',
      required: 50,
      swatches: ['#F5F3FF', '#C4B5FD', '#7C3AED']
    },
    {
      id: 'arco-iris',
      label: 'Arco-Íris Mágico',
      subtitle: 'Cores vibrantes para celebrar',
      required: 75,
      swatches: ['#FFF7ED', '#FDA4AF', '#6366F1']
    }
  ];

  var phraseWordSetCache = null;

  function getPhraseWordSet() {
    if (phraseWordSetCache) return phraseWordSetCache;
    var map = {};
    var phrases = window.AppPhrases || [];
    for (var i = 0; i < phrases.length; i++) {
      if (phrases[i] && phrases[i].wordId) {
        map[phrases[i].wordId] = true;
      }
    }
    if (phrases.length > 0) {
      phraseWordSetCache = map;
    }
    return map;
  }

  function findCanonicalWord(wordOrId) {
    var id = typeof wordOrId === 'string' ? wordOrId : (wordOrId && wordOrId.id);
    if (!id) return null;
    var words = window.AppWords || [];
    for (var i = 0; i < words.length; i++) {
      if (words[i].id === id) return words[i];
    }
    return typeof wordOrId === 'object' ? wordOrId : null;
  }

  function getEligibleModesForWord(wordObj) {
    var canonical = findCanonicalWord(wordObj);
    if (!canonical) return [];
    var sylCount = Array.isArray(canonical.syllables) ? canonical.syllables.length : 0;
    var soundOk = window.AppWordHelpers && window.AppWordHelpers.isSoundHuntEligible
      ? window.AppWordHelpers.isSoundHuntEligible(canonical)
      : false;
    var phraseSet = getPhraseWordSet();
    var phraseOk = !!phraseSet[canonical.id];

    var eligible = [];
    for (var i = 0; i < MODE_IDS.length; i++) {
      var modeId = MODE_IDS[i];
      if ((modeId === 'missing-syllable' || modeId === 'build-syllables') && sylCount < 2) {
        continue;
      }
      if (modeId === 'sound-hunt' && !soundOk) {
        continue;
      }
      if (modeId === 'mini-phrases' && !phraseOk) {
        continue;
      }
      eligible.push(modeId);
    }
    return eligible;
  }

  function getEligibleWordsForMode(modeId) {
    var words = window.AppWords || [];
    var out = [];
    for (var i = 0; i < words.length; i++) {
      var eligible = getEligibleModesForWord(words[i]);
      if (eligible.indexOf(modeId) !== -1) {
        out.push(words[i]);
      }
    }
    return out;
  }

  function getWordModeProgress(wordObj, unlockedMap) {
    var eligibleModes = getEligibleModesForWord(wordObj);
    var entry = unlockedMap && wordObj ? unlockedMap[wordObj.id] : null;
    var isUnlocked = !!entry;
    var recordedModes = entry && Array.isArray(entry.modes) ? entry.modes : [];
    var doneModes = [];
    var pendingModes = [];

    for (var i = 0; i < eligibleModes.length; i++) {
      var m = eligibleModes[i];
      if (recordedModes.indexOf(m) !== -1) {
        doneModes.push(m);
      } else {
        pendingModes.push(m);
      }
    }

    var isMastered = isUnlocked && eligibleModes.length > 0 && pendingModes.length === 0;
    return {
      eligibleModes: eligibleModes,
      doneModes: doneModes,
      pendingModes: pendingModes,
      doneCount: doneModes.length,
      totalCount: eligibleModes.length,
      isUnlocked: isUnlocked,
      isMastered: isMastered
    };
  }

  function isWordMastered(wordObj, unlockedMap) {
    return getWordModeProgress(wordObj, unlockedMap).isMastered;
  }

  function getMasteredWordCount(unlockedMap) {
    var words = window.AppWords || [];
    var count = 0;
    for (var i = 0; i < words.length; i++) {
      if (isWordMastered(words[i], unlockedMap)) {
        count += 1;
      }
    }
    return count;
  }

  function getModeMeta(modeId) {
    for (var i = 0; i < MODE_DEFS.length; i++) {
      if (MODE_DEFS[i].id === modeId) return MODE_DEFS[i];
    }
    return MODE_DEFS[0];
  }

  function makeMedal(def) {
    var target = Math.max(1, def.target);
    var current = Math.max(0, Math.min(target, def.current));
    var earned = current >= target;
    return {
      id: def.id,
      group: def.group,
      title: def.title,
      description: def.description,
      emojiOrIcon: def.emojiOrIcon,
      color: def.color,
      bg: def.bg,
      current: current,
      target: target,
      earned: earned,
      pct: Math.round((current / target) * 100)
    };
  }

  function getMedals(unlockedMap) {
    var safeUnlocked = unlockedMap || {};
    var words = window.AppWords || [];
    var unlockedCount = Object.keys(safeUnlocked).length;
    var masteredCount = getMasteredWordCount(safeUnlocked);

    // Modos já experimentados ao menos 1 vez
    var triedModesMap = {};
    var unlockedKeys = Object.keys(safeUnlocked);
    for (var u = 0; u < unlockedKeys.length; u++) {
      var entry = safeUnlocked[unlockedKeys[u]];
      if (entry && Array.isArray(entry.modes)) {
        for (var em = 0; em < entry.modes.length; em++) {
          if (MODE_IDS.indexOf(entry.modes[em]) !== -1) {
            triedModesMap[entry.modes[em]] = true;
          }
        }
      }
    }
    var triedModesCount = Object.keys(triedModesMap).length;

    var medals = [];

    // Grupo 1: Primeiros Passos e Marcos (9)
    medals.push(makeMedal({
      id: 'first-sticker',
      group: 'marcos',
      title: 'Primeira Figurinha',
      description: 'Desbloqueie sua primeira figurinha no álbum',
      emojiOrIcon: '⭐',
      color: '#B45309',
      bg: '#FEF9C3',
      current: unlockedCount,
      target: 1
    }));
    medals.push(makeMedal({
      id: 'explorer-10',
      group: 'marcos',
      title: 'Explorador de Palavras',
      description: 'Colecione 10 figurinhas no álbum',
      emojiOrIcon: '🧭',
      color: '#0369A1',
      bg: '#E0F2FE',
      current: unlockedCount,
      target: 10
    }));
    medals.push(makeMedal({
      id: 'collector-25',
      group: 'marcos',
      title: 'Colecionador Curioso',
      description: 'Colecione 25 figurinhas no álbum',
      emojiOrIcon: '🎒',
      color: '#047857',
      bg: '#DCFCE7',
      current: unlockedCount,
      target: 25
    }));
    medals.push(makeMedal({
      id: 'reader-50',
      group: 'marcos',
      title: 'Leitor Brilhante',
      description: 'Colecione 50 figurinhas no álbum',
      emojiOrIcon: '🌟',
      color: '#7C3AED',
      bg: '#F3E8FF',
      current: unlockedCount,
      target: 50
    }));
    medals.push(makeMedal({
      id: 'album-100',
      group: 'marcos',
      title: 'Álbum Completo',
      description: 'Desbloqueie todas as ' + (words.length || 150) + ' figurinhas!',
      emojiOrIcon: '👑',
      color: '#B45309',
      bg: '#FEF3C7',
      current: unlockedCount,
      target: words.length || 150
    }));
    medals.push(makeMedal({
      id: 'first-master',
      group: 'marcos',
      title: 'Estrela Completa',
      description: 'Complete todos os modos de 1 palavra',
      emojiOrIcon: '🏆',
      color: '#D97706',
      bg: '#FEF3C7',
      current: masteredCount,
      target: 1
    }));
    medals.push(makeMedal({
      id: 'five-masters',
      group: 'marcos',
      title: 'Constelação de Letras',
      description: 'Complete todos os modos de 5 palavras',
      emojiOrIcon: '🌠',
      color: '#BE185D',
      bg: '#FCE7F3',
      current: masteredCount,
      target: 5
    }));
    medals.push(makeMedal({
      id: 'twenty-masters',
      group: 'marcos',
      title: 'Guardião das Palavras',
      description: 'Complete todos os modos de 20 palavras',
      emojiOrIcon: '🛡️',
      color: '#4338CA',
      bg: '#E0E7FF',
      current: masteredCount,
      target: 20
    }));
    medals.push(makeMedal({
      id: 'all-modes-tried',
      group: 'marcos',
      title: 'Curioso dos Modos',
      description: 'Jogue ao menos 1 palavra em cada um dos 8 modos',
      emojiOrIcon: '🎨',
      color: '#0F766E',
      bg: '#CCFBF1',
      current: triedModesCount,
      target: MODE_IDS.length
    }));

    // Grupo 2: Temas e Níveis (7)
    var categoryMedals = [
      { id: 'cat-animais', cat: 'animais', title: 'Amigo dos Animais', desc: 'Desbloqueie todas as figurinhas de Animais', icon: '🐾', color: '#C2410C', bg: '#FFEDD5' },
      { id: 'cat-comidas', cat: 'comidas', title: 'Chef das Letras', desc: 'Desbloqueie todas as figurinhas de Comidas', icon: '🍓', color: '#BE185D', bg: '#FCE7F3' },
      { id: 'cat-objetos', cat: 'objetos', title: 'Detetive de Objetos', desc: 'Desbloqueie todas as figurinhas de Objetos', icon: '🔍', color: '#0369A1', bg: '#E0F2FE' },
      { id: 'cat-natureza', cat: 'natureza', title: 'Guardião da Natureza', desc: 'Desbloqueie todas as figurinhas da Natureza', icon: '🌿', color: '#15803D', bg: '#DCFCE7' }
    ];

    for (var c = 0; c < categoryMedals.length; c++) {
      var cm = categoryMedals[c];
      var catTotal = 0;
      var catDone = 0;
      for (var w1 = 0; w1 < words.length; w1++) {
        if (words[w1].category === cm.cat) {
          catTotal += 1;
          if (safeUnlocked[words[w1].id]) catDone += 1;
        }
      }
      medals.push(makeMedal({
        id: cm.id,
        group: 'temas',
        title: cm.title,
        description: cm.desc,
        emojiOrIcon: cm.icon,
        color: cm.color,
        bg: cm.bg,
        current: catDone,
        target: catTotal || 1
      }));
    }

    var levelMedals = [
      { id: 'lvl-1', level: 1, title: 'Campeão do Nível 1', desc: 'Complete todas as palavras do Nível 1 (Fácil)', icon: '🌱', color: '#16A34A', bg: '#DCFCE7' },
      { id: 'lvl-2', level: 2, title: 'Aventureiro do Nível 2', desc: 'Complete todas as palavras do Nível 2 (Médio)', icon: '🚀', color: '#D97706', bg: '#FEF3C7' },
      { id: 'lvl-3', level: 3, title: 'Mestre dos Desafios', desc: 'Complete todas as palavras do Nível 3 (Desafio)', icon: '💎', color: '#7E22CE', bg: '#F3E8FF' }
    ];

    for (var lv = 0; lv < levelMedals.length; lv++) {
      var lm = levelMedals[lv];
      var lvlTotal = 0;
      var lvlDone = 0;
      for (var w2 = 0; w2 < words.length; w2++) {
        if (words[w2].level === lm.level) {
          lvlTotal += 1;
          if (safeUnlocked[words[w2].id]) lvlDone += 1;
        }
      }
      medals.push(makeMedal({
        id: lm.id,
        group: 'temas',
        title: lm.title,
        description: lm.desc,
        emojiOrIcon: lm.icon,
        color: lm.color,
        bg: lm.bg,
        current: lvlDone,
        target: lvlTotal || 1
      }));
    }

    // Grupo 3: Mestre dos Modos (8)
    for (var mIdx = 0; mIdx < MODE_DEFS.length; mIdx++) {
      var modeDef = MODE_DEFS[mIdx];
      var eligWords = getEligibleWordsForMode(modeDef.id);
      var modeDone = 0;
      for (var ew = 0; ew < eligWords.length; ew++) {
        var wEntry = safeUnlocked[eligWords[ew].id];
        if (wEntry && Array.isArray(wEntry.modes) && wEntry.modes.indexOf(modeDef.id) !== -1) {
          modeDone += 1;
        }
      }
      medals.push(makeMedal({
        id: 'mode-' + modeDef.id,
        group: 'modos',
        title: modeDef.medalTitle,
        description: 'Conclua todas as palavras em ' + modeDef.label,
        emojiOrIcon: modeDef.icon,
        color: modeDef.color,
        bg: modeDef.bg,
        current: modeDone,
        target: eligWords.length || 1
      }));
    }

    return medals;
  }

  function getEarnedMedals(unlockedMap) {
    return getMedals(unlockedMap).filter(function (m) { return m.earned; });
  }

  function getEarnedMedalIds(unlockedMap) {
    return getEarnedMedals(unlockedMap).map(function (m) { return m.id; });
  }

  function getAvatarInfo(avatarId) {
    for (var i = 0; i < ALL_AVATARS.length; i++) {
      if (ALL_AVATARS[i].id === avatarId) return ALL_AVATARS[i];
    }
    return ALL_AVATARS[0];
  }

  function isAvatarUnlocked(avatarId, unlockedCount) {
    var info = getAvatarInfo(avatarId);
    if (!info) return false;
    return (unlockedCount || 0) >= info.required;
  }

  function getThemeInfo(themeId) {
    for (var i = 0; i < THEMES.length; i++) {
      if (THEMES[i].id === themeId) return THEMES[i];
    }
    return THEMES[0];
  }

  function isThemeUnlocked(themeId, unlockedCount) {
    var info = getThemeInfo(themeId);
    if (!info) return false;
    return (unlockedCount || 0) >= info.required;
  }

  function snapshotProgress(unlockedMap, wordObj) {
    var safeUnlocked = unlockedMap || {};
    var count = Object.keys(safeUnlocked).length;
    var earnedMedalIds = {};
    var earned = getEarnedMedalIds(safeUnlocked);
    for (var i = 0; i < earned.length; i++) {
      earnedMedalIds[earned[i]] = true;
    }
    var unlockedAvatars = {};
    for (var a = 0; a < ALL_AVATARS.length; a++) {
      if (count >= ALL_AVATARS[a].required) {
        unlockedAvatars[ALL_AVATARS[a].id] = true;
      }
    }
    var unlockedThemes = {};
    for (var t = 0; t < THEMES.length; t++) {
      if (count >= THEMES[t].required) {
        unlockedThemes[THEMES[t].id] = true;
      }
    }
    return {
      wasMastered: wordObj ? isWordMastered(wordObj, safeUnlocked) : false,
      earnedMedalIds: earnedMedalIds,
      unlockedAvatars: unlockedAvatars,
      unlockedThemes: unlockedThemes
    };
  }

  function diffAfterUnlock(snapshot, nextUnlockedMap, wordObj) {
    var safeUnlocked = nextUnlockedMap || {};
    var nextCount = Object.keys(safeUnlocked).length;
    var isMasteredNow = wordObj ? isWordMastered(wordObj, safeUnlocked) : false;
    var wordJustMastered = !!(wordObj && isMasteredNow && !(snapshot && snapshot.wasMastered));

    var medals = getMedals(safeUnlocked);
    var newMedals = [];
    for (var i = 0; i < medals.length; i++) {
      if (medals[i].earned && !(snapshot && snapshot.earnedMedalIds && snapshot.earnedMedalIds[medals[i].id])) {
        newMedals.push(medals[i]);
      }
    }

    var newAvatars = [];
    for (var a = 0; a < UNLOCKABLE_AVATARS.length; a++) {
      var av = UNLOCKABLE_AVATARS[a];
      if (nextCount >= av.required && !(snapshot && snapshot.unlockedAvatars && snapshot.unlockedAvatars[av.id])) {
        newAvatars.push(av);
      }
    }

    var newThemes = [];
    for (var t = 0; t < THEMES.length; t++) {
      var th = THEMES[t];
      if (th.required > 0 && nextCount >= th.required && !(snapshot && snapshot.unlockedThemes && snapshot.unlockedThemes[th.id])) {
        newThemes.push(th);
      }
    }

    return {
      wordJustMastered: wordJustMastered,
      newMedals: newMedals,
      newAvatars: newAvatars,
      newThemes: newThemes
    };
  }

  window.AppEngagement = {
    MODE_DEFS: MODE_DEFS,
    MODE_IDS: MODE_IDS,
    STARTER_AVATARS: STARTER_AVATARS,
    STARTER_AVATAR_IDS: STARTER_AVATAR_IDS,
    UNLOCKABLE_AVATARS: UNLOCKABLE_AVATARS,
    ALL_AVATARS: ALL_AVATARS,
    THEMES: THEMES,
    MEDAL_GROUPS: [
      { id: 'marcos', label: 'Primeiros Passos e Marcos' },
      { id: 'temas', label: 'Temas e Níveis' },
      { id: 'modos', label: 'Mestre dos Modos' }
    ],
    getModeMeta: getModeMeta,
    findWord: findCanonicalWord,
    getEligibleModesForWord: getEligibleModesForWord,
    getEligibleWordsForMode: getEligibleWordsForMode,
    getWordModeProgress: getWordModeProgress,
    isWordMastered: isWordMastered,
    getMasteredWordCount: getMasteredWordCount,
    getMedals: getMedals,
    getEarnedMedals: getEarnedMedals,
    getEarnedMedalIds: getEarnedMedalIds,
    getAvatarInfo: getAvatarInfo,
    isAvatarUnlocked: isAvatarUnlocked,
    getThemeInfo: getThemeInfo,
    isThemeUnlocked: isThemeUnlocked,
    snapshotProgress: snapshotProgress,
    diffAfterUnlock: diffAfterUnlock
  };
})();
