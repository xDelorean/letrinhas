(function () {
  'use strict';

  window.AppCategories = [
    { id: 'todos', label: 'TODOS', color: '#5C6BC0', bg: '#EEF0FF' },
    { id: 'animais', label: 'ANIMAIS', color: '#E67E22', bg: '#FFF2E2' },
    { id: 'comidas', label: 'COMIDAS', color: '#E84393', bg: '#FFEAF4' },
    { id: 'objetos', label: 'OBJETOS', color: '#0984E3', bg: '#E6F4FF' },
    { id: 'natureza', label: 'NATUREZA', color: '#27AE60', bg: '#E8F9EF' }
  ];

  window.AppLevels = [
    { id: 'todos', label: 'TODOS', shortLabel: 'TODOS', title: 'Progressão automática do nível 1 ao 3', color: '#5C6BC0', bg: '#EEF0FF' },
    { id: '1', label: 'NÍVEL 1 · FÁCIL', shortLabel: 'NÍVEL 1', title: 'Sílabas simples', color: '#16A34A', bg: '#DCFCE7' },
    { id: '2', label: 'NÍVEL 2 · MÉDIO', shortLabel: 'NÍVEL 2', title: 'Palavras maiores e encontros consonantais', color: '#D97706', bg: '#FEF3C7' },
    { id: '3', label: 'NÍVEL 3 · DESAFIO', shortLabel: 'NÍVEL 3', title: 'Dígrafos (CH, NH, LH, RR, SS) e acentos (ã, é, ó, ç)', color: '#9333EA', bg: '#F3E8FF' }
  ];

  window.AppWords = [
    // Animais (13)
    { id: 'gato', word: 'GATO', syllables: ['GA', 'TO'], category: 'animais', level: 1, audio: null },
    { id: 'pato', word: 'PATO', syllables: ['PA', 'TO'], category: 'animais', level: 1, audio: null },
    { id: 'sapo', word: 'SAPO', syllables: ['SA', 'PO'], category: 'animais', level: 1, audio: null },
    { id: 'vaca', word: 'VACA', syllables: ['VA', 'CA'], category: 'animais', level: 1, audio: null },
    { id: 'foca', word: 'FOCA', syllables: ['FO', 'CA'], category: 'animais', level: 1, audio: null },
    { id: 'rato', word: 'RATO', syllables: ['RA', 'TO'], category: 'animais', level: 1, audio: null },
    { id: 'lobo', word: 'LOBO', syllables: ['LO', 'BO'], category: 'animais', level: 1, audio: null },
    { id: 'urso', word: 'URSO', syllables: ['UR', 'SO'], category: 'animais', level: 1, audio: null },
    { id: 'tucano', word: 'TUCANO', syllables: ['TU', 'CA', 'NO'], category: 'animais', level: 2, audio: null },
    { id: 'zebra', word: 'ZEBRA', syllables: ['ZE', 'BRA'], category: 'animais', level: 2, audio: null },
    { id: 'coruja', word: 'CORUJA', syllables: ['CO', 'RU', 'JA'], category: 'animais', level: 2, audio: null },
    { id: 'macaco', word: 'MACACO', syllables: ['MA', 'CA', 'CO'], category: 'animais', level: 2, audio: null },
    { id: 'peixe', word: 'PEIXE', syllables: ['PEI', 'XE'], category: 'animais', level: 2, audio: null },

    // Comidas (13)
    { id: 'uva', word: 'UVA', syllables: ['U', 'VA'], category: 'comidas', level: 1, audio: null },
    { id: 'bolo', word: 'BOLO', syllables: ['BO', 'LO'], category: 'comidas', level: 1, audio: null },
    { id: 'pera', word: 'PERA', syllables: ['PE', 'RA'], category: 'comidas', level: 1, audio: null },
    { id: 'banana', word: 'BANANA', syllables: ['BA', 'NA', 'NA'], category: 'comidas', level: 2, audio: null },
    { id: 'ovo', word: 'OVO', syllables: ['O', 'VO'], category: 'comidas', level: 1, audio: null },
    { id: 'sopa', word: 'SOPA', syllables: ['SO', 'PA'], category: 'comidas', level: 1, audio: null },
    { id: 'suco', word: 'SUCO', syllables: ['SU', 'CO'], category: 'comidas', level: 1, audio: null },
    { id: 'pipoca', word: 'PIPOCA', syllables: ['PI', 'PO', 'CA'], category: 'comidas', level: 2, audio: null },
    { id: 'tomate', word: 'TOMATE', syllables: ['TO', 'MA', 'TE'], category: 'comidas', level: 2, audio: null },
    { id: 'pizza', word: 'PIZZA', syllables: ['PIZ', 'ZA'], category: 'comidas', level: 1, audio: null },
    { id: 'queijo', word: 'QUEIJO', syllables: ['QUEI', 'JO'], category: 'comidas', level: 2, audio: null },
    { id: 'morango', word: 'MORANGO', syllables: ['MO', 'RAN', 'GO'], category: 'comidas', level: 2, audio: null },
    { id: 'cenoura', word: 'CENOURA', syllables: ['CE', 'NOU', 'RA'], category: 'comidas', level: 2, audio: null },

    // Objetos (13)
    { id: 'bola', word: 'BOLA', syllables: ['BO', 'LA'], category: 'objetos', level: 1, audio: null },
    { id: 'casa', word: 'CASA', syllables: ['CA', 'SA'], category: 'objetos', level: 1, audio: null },
    { id: 'dado', word: 'DADO', syllables: ['DA', 'DO'], category: 'objetos', level: 1, audio: null },
    { id: 'mala', word: 'MALA', syllables: ['MA', 'LA'], category: 'objetos', level: 1, audio: null },
    { id: 'cama', word: 'CAMA', syllables: ['CA', 'MA'], category: 'objetos', level: 1, audio: null },
    { id: 'vela', word: 'VELA', syllables: ['VE', 'LA'], category: 'objetos', level: 1, audio: null },
    { id: 'pipa', word: 'PIPA', syllables: ['PI', 'PA'], category: 'objetos', level: 1, audio: null },
    { id: 'bota', word: 'BOTA', syllables: ['BO', 'TA'], category: 'objetos', level: 1, audio: null },
    { id: 'boneca', word: 'BONECA', syllables: ['BO', 'NE', 'CA'], category: 'objetos', level: 2, audio: null },
    { id: 'carro', word: 'CARRO', syllables: ['CAR', 'RO'], category: 'objetos', level: 1, audio: null },
    { id: 'barco', word: 'BARCO', syllables: ['BAR', 'CO'], category: 'objetos', level: 1, audio: null },
    { id: 'livro', word: 'LIVRO', syllables: ['LI', 'VRO'], category: 'objetos', level: 2, audio: null },
    { id: 'coroa', word: 'COROA', syllables: ['CO', 'RO', 'A'], category: 'objetos', level: 2, audio: null },

    // Natureza (17)
    { id: 'lua', word: 'LUA', syllables: ['LU', 'A'], category: 'natureza', level: 1, audio: null },
    { id: 'nuvem', word: 'NUVEM', syllables: ['NU', 'VEM'], category: 'natureza', level: 2, audio: null },
    { id: 'sol', word: 'SOL', syllables: ['SOL'], category: 'natureza', level: 1, audio: null },
    { id: 'flor', word: 'FLOR', syllables: ['FLOR'], category: 'natureza', level: 2, audio: null },
    { id: 'fogo', word: 'FOGO', syllables: ['FO', 'GO'], category: 'natureza', level: 1, audio: null },
    { id: 'gota', word: 'GOTA', syllables: ['GO', 'TA'], category: 'natureza', level: 1, audio: null },
    { id: 'raio', word: 'RAIO', syllables: ['RAI', 'O'], category: 'natureza', level: 1, audio: null },
    { id: 'pedra', word: 'PEDRA', syllables: ['PE', 'DRA'], category: 'natureza', level: 2, audio: null },
    { id: 'estrela', word: 'ESTRELA', syllables: ['ES', 'TRE', 'LA'], category: 'natureza', level: 2, audio: null },
    { id: 'folha', word: 'FOLHA', syllables: ['FO', 'LHA'], category: 'natureza', level: 2, audio: null },
    { id: 'onda', word: 'ONDA', syllables: ['ON', 'DA'], category: 'natureza', level: 1, audio: null },
    { id: 'ilha', word: 'ILHA', syllables: ['I', 'LHA'], category: 'natureza', level: 2, audio: null },
    { id: 'cacto', word: 'CACTO', syllables: ['CAC', 'TO'], category: 'natureza', level: 2, audio: null },

    // Nível 3 — Dígrafos e acentos (16)
    { id: 'leao', word: 'LEÃO', syllables: ['LE', 'ÃO'], category: 'animais', level: 3, audio: null },
    { id: 'coelho', word: 'COELHO', syllables: ['CO', 'E', 'LHO'], category: 'animais', level: 3, audio: null },
    { id: 'galinha', word: 'GALINHA', syllables: ['GA', 'LI', 'NHA'], category: 'animais', level: 3, audio: null },
    { id: 'passaro', word: 'PÁSSARO', syllables: ['PÁS', 'SA', 'RO'], category: 'animais', level: 3, audio: null },

    { id: 'maca', word: 'MAÇÃ', syllables: ['MA', 'ÇÃ'], category: 'comidas', level: 3, audio: null },
    { id: 'cafe', word: 'CAFÉ', syllables: ['CA', 'FÉ'], category: 'comidas', level: 3, audio: null },
    { id: 'pessego', word: 'PÊSSEGO', syllables: ['PÊS', 'SE', 'GO'], category: 'comidas', level: 3, audio: null },
    { id: 'milho', word: 'MILHO', syllables: ['MI', 'LHO'], category: 'comidas', level: 3, audio: null },

    { id: 'chave', word: 'CHAVE', syllables: ['CHA', 'VE'], category: 'objetos', level: 3, audio: null },
    { id: 'chapeu', word: 'CHAPÉU', syllables: ['CHA', 'PÉU'], category: 'objetos', level: 3, audio: null },
    { id: 'oculos', word: 'ÓCULOS', syllables: ['Ó', 'CU', 'LOS'], category: 'objetos', level: 3, audio: null },
    { id: 'torre', word: 'TORRE', syllables: ['TOR', 'RE'], category: 'objetos', level: 3, audio: null },

    { id: 'chuva', word: 'CHUVA', syllables: ['CHU', 'VA'], category: 'natureza', level: 3, audio: null },
    { id: 'arvore', word: 'ÁRVORE', syllables: ['ÁR', 'VO', 'RE'], category: 'natureza', level: 3, audio: null },
    { id: 'ninho', word: 'NINHO', syllables: ['NI', 'NHO'], category: 'natureza', level: 3, audio: null },
    { id: 'terra', word: 'TERRA', syllables: ['TER', 'RA'], category: 'natureza', level: 3, audio: null },

    // Expansão para 100 palavras (+32: 8 por categoria)
    // Animais (+8)
    { id: 'tatu', word: 'TATU', syllables: ['TA', 'TU'], category: 'animais', level: 1, audio: null },
    { id: 'girafa', word: 'GIRAFA', syllables: ['GI', 'RA', 'FA'], category: 'animais', level: 2, audio: null },
    { id: 'baleia', word: 'BALEIA', syllables: ['BA', 'LEI', 'A'], category: 'animais', level: 2, audio: null },
    { id: 'tigre', word: 'TIGRE', syllables: ['TI', 'GRE'], category: 'animais', level: 2, audio: null },
    { id: 'abelha', word: 'ABELHA', syllables: ['A', 'BE', 'LHA'], category: 'animais', level: 3, audio: null },
    { id: 'aranha', word: 'ARANHA', syllables: ['A', 'RA', 'NHA'], category: 'animais', level: 3, audio: null },
    { id: 'jacare', word: 'JACARÉ', syllables: ['JA', 'CA', 'RÉ'], category: 'animais', level: 3, audio: null },
    { id: 'tubarao', word: 'TUBARÃO', syllables: ['TU', 'BA', 'RÃO'], category: 'animais', level: 3, audio: null },

    // Comidas (+8)
    { id: 'coco', word: 'COCO', syllables: ['CO', 'CO'], category: 'comidas', level: 1, audio: null },
    { id: 'caju', word: 'CAJU', syllables: ['CA', 'JU'], category: 'comidas', level: 1, audio: null },
    { id: 'abacate', word: 'ABACATE', syllables: ['A', 'BA', 'CA', 'TE'], category: 'comidas', level: 2, audio: null },
    { id: 'manga', word: 'MANGA', syllables: ['MAN', 'GA'], category: 'comidas', level: 2, audio: null },
    { id: 'limao', word: 'LIMÃO', syllables: ['LI', 'MÃO'], category: 'comidas', level: 3, audio: null },
    { id: 'picole', word: 'PICOLÉ', syllables: ['PI', 'CO', 'LÉ'], category: 'comidas', level: 3, audio: null },
    { id: 'bolacha', word: 'BOLACHA', syllables: ['BO', 'LA', 'CHA'], category: 'comidas', level: 3, audio: null },
    { id: 'acai', word: 'AÇAÍ', syllables: ['A', 'ÇA', 'Í'], category: 'comidas', level: 3, audio: null },

    // Objetos (+8)
    { id: 'caneta', word: 'CANETA', syllables: ['CA', 'NE', 'TA'], category: 'objetos', level: 2, audio: null },
    { id: 'sapato', word: 'SAPATO', syllables: ['SA', 'PA', 'TO'], category: 'objetos', level: 2, audio: null },
    { id: 'panela', word: 'PANELA', syllables: ['PA', 'NE', 'LA'], category: 'objetos', level: 2, audio: null },
    { id: 'foguete', word: 'FOGUETE', syllables: ['FO', 'GUE', 'TE'], category: 'objetos', level: 2, audio: null },
    { id: 'lapis', word: 'LÁPIS', syllables: ['LÁ', 'PIS'], category: 'objetos', level: 3, audio: null },
    { id: 'relogio', word: 'RELÓGIO', syllables: ['RE', 'LÓ', 'GIO'], category: 'objetos', level: 3, audio: null },
    { id: 'balao', word: 'BALÃO', syllables: ['BA', 'LÃO'], category: 'objetos', level: 3, audio: null },
    { id: 'laco', word: 'LAÇO', syllables: ['LA', 'ÇO'], category: 'objetos', level: 3, audio: null },

    // Natureza (+8)
    { id: 'rio', word: 'RIO', syllables: ['RI', 'O'], category: 'natureza', level: 1, audio: null },
    { id: 'neve', word: 'NEVE', syllables: ['NE', 'VE'], category: 'natureza', level: 1, audio: null },
    { id: 'lago', word: 'LAGO', syllables: ['LA', 'GO'], category: 'natureza', level: 1, audio: null },
    { id: 'praia', word: 'PRAIA', syllables: ['PRAI', 'A'], category: 'natureza', level: 2, audio: null },
    { id: 'vulcao', word: 'VULCÃO', syllables: ['VUL', 'CÃO'], category: 'natureza', level: 3, audio: null },
    { id: 'concha', word: 'CONCHA', syllables: ['CON', 'CHA'], category: 'natureza', level: 3, audio: null },
    { id: 'pinha', word: 'PINHA', syllables: ['PI', 'NHA'], category: 'natureza', level: 3, audio: null },
    { id: 'poco', word: 'POÇO', syllables: ['PO', 'ÇO'], category: 'natureza', level: 3, audio: null }
  ];

  var VOWELS = {
    A: true, Á: true, À: true, Â: true, Ã: true,
    E: true, É: true, Ê: true,
    I: true, Í: true,
    O: true, Ó: true, Ô: true, Õ: true,
    U: true, Ú: true
  };
  var COMMON_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'I', 'J', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'X', 'Z'];

  function shuffle(array) {
    var copy = array.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  window.AppWordHelpers = {
    isVowel: function (ch) {
      return !!VOWELS[String(ch || '').toUpperCase()];
    },

    shuffle: shuffle,

    shuffleNotEqual: function (items) {
      if (items.length <= 1) return items.slice();
      var original = items.join('|');
      var candidate = shuffle(items);
      var attempts = 0;
      while (candidate.join('|') === original && attempts < 10) {
        candidate = shuffle(items);
        attempts++;
      }
      if (candidate.join('|') === original) {
        var first = candidate.shift();
        candidate.push(first);
      }
      return candidate;
    },

    getDistractorLetters: function (excludeChars, count) {
      var excluded = {};
      for (var i = 0; i < excludeChars.length; i++) {
        excluded[String(excludeChars[i]).toUpperCase()] = true;
      }
      var pool = [];
      for (var j = 0; j < COMMON_LETTERS.length; j++) {
        if (!excluded[COMMON_LETTERS[j]]) {
          pool.push(COMMON_LETTERS[j]);
        }
      }
      return shuffle(pool).slice(0, count);
    },

    getDistractorSyllables: function (excludeSyllables, count) {
      var excluded = {};
      for (var i = 0; i < excludeSyllables.length; i++) {
        excluded[String(excludeSyllables[i]).toUpperCase()] = true;
      }
      var seen = {};
      var pool = [];
      for (var j = 0; j < window.AppWords.length; j++) {
        var syls = window.AppWords[j].syllables;
        for (var k = 0; k < syls.length; k++) {
          var s = syls[k];
          if (!excluded[s] && !seen[s] && s.length >= 2 && s.length <= 3) {
            seen[s] = true;
            pool.push(s);
          }
        }
      }
      return shuffle(pool).slice(0, count);
    }
  };
})();
