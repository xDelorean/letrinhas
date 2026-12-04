(function () {
  'use strict';

  var audioCtx = null;
  var currentAudioEl = null;
  var activeUtterance = null;
  var lastCancelTime = 0;
  var speechToken = 0;
  var pendingTimers = [];
  var cachedVoice = null;
  var speakingListener = null;
  var speechPrimed = false;

  // Chromium pode descartar speak() chamado logo após cancel().
  var CANCEL_SETTLE_MS = 45;
  // Tempo máximo aguardando o TTS começar (vozes remotas podem demorar a carregar).
  var START_GUARD_MS = 4000;
  // Efeitos que só conseguiram tocar muito depois do pedido são descartados,
  // para não "despejar" vários sons acumulados quando o AudioContext destravar.
  var MAX_EFFECT_DELAY_MS = 400;

  var PENTATONIC_FREQS = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];

  var LETTER_MAP = {
    A: 'a',
    B: 'bê',
    C: 'cê',
    D: 'dê',
    E: 'é',
    F: 'éfe',
    G: 'gê',
    H: 'agá',
    I: 'i',
    J: 'jota',
    K: 'ka',
    L: 'éle',
    M: 'eme',
    N: 'ene',
    O: 'ó',
    P: 'pê',
    Q: 'quê',
    R: 'érre',
    S: 'ésse',
    T: 'tê',
    U: 'u',
    V: 'vê',
    W: 'dáblio',
    X: 'xis',
    Y: 'ípsilon',
    Z: 'zê',
    'Á': 'á',
    'À': 'á',
    'Â': 'â',
    'Ã': 'ã',
    'É': 'é',
    'Ê': 'ê',
    'Í': 'í',
    'Ó': 'ó',
    'Ô': 'ô',
    'Õ': 'õ',
    'Ú': 'ú',
    'Ç': 'cê cedilha'
  };

  var SYLLABLE_MAP = {
    A: 'a',
    'ÁR': 'ar',
    'ÃO': 'ão',
    BA: 'bá',
    BAM: 'bã',
    BAR: 'bar',
    BE: 'bê',
    BO: 'bô',
    BOR: 'bor',
    BRA: 'brá',
    BU: 'bu',
    BUS: 'bus',
    CA: 'cá',
    CAC: 'cac',
    'CÃO': 'cão',
    CAR: 'car',
    CAS: 'cas',
    'ÇA': 'sá',
    'ÇÃ': 'sã',
    'ÇO': 'sô',
    CE: 'cê',
    CHA: 'chá',
    CHI: 'chi',
    CHU: 'chu',
    CI: 'si',
    CO: 'cô',
    CON: 'com',
    CU: 'cu',
    DA: 'dá',
    DE: 'dê',
    DIM: 'dim',
    DO: 'dô',
    DRA: 'drá',
    E: 'ê',
    ER: 'er',
    ES: 'és',
    FA: 'fá',
    'FÉ': 'fé',
    FI: 'fi',
    FLOR: 'flor',
    FO: 'fô',
    'FÓS': 'fós',
    FU: 'fu',
    GA: 'gá',
    GE: 'jê',
    GI: 'gi',
    GIO: 'jio',
    GO: 'gô',
    GOI: 'goi',
    GRE: 'grê',
    GUE: 'guê',
    I: 'i',
    'Í': 'í',
    JA: 'já',
    JO: 'jô',
    JU: 'ju',
    LA: 'lá',
    'LÁ': 'lá',
    'LÃO': 'lão',
    LE: 'lê',
    'LÉ': 'lé',
    LEI: 'lei',
    LHA: 'lha',
    LHO: 'lho',
    LI: 'li',
    LO: 'lô',
    'LÓ': 'ló',
    LOS: 'los',
    LU: 'lu',
    MA: 'má',
    MAN: 'mã',
    'MÃO': 'mão',
    MAR: 'mar',
    ME: 'mê',
    MI: 'mi',
    MO: 'mô',
    NA: 'ná',
    NE: 'nê',
    NHA: 'nhá',
    NHO: 'nhô',
    NI: 'ni',
    NO: 'nô',
    NOU: 'nôu',
    NU: 'nu',
    O: 'ô',
    'Ô': 'ô',
    'Ó': 'ó',
    ON: 'om',
    PA: 'pá',
    'PÁS': 'pás',
    PE: 'pê',
    PEI: 'pêi',
    'PÊS': 'pês',
    'PÉU': 'pell',
    PI: 'pi',
    PIS: 'pis',
    PIZ: 'pit',
    PLA: 'plá',
    PO: 'pô',
    'PÓ': 'pó',
    POL: 'pol',
    POR: 'por',
    PRAI: 'prai',
    PU: 'pu',
    QUEI: 'quêi',
    RA: 'rá',
    RAI: 'rai',
    RAN: 'rã',
    'RÃO': 'rão',
    RE: 'rê',
    'RÉ': 'ré',
    RI: 'ri',
    RO: 'rô',
    RU: 'ru',
    SA: 'sá',
    SE: 'sê',
    SER: 'sér',
    SI: 'si',
    SIL: 'sil',
    SO: 'sô',
    SOL: 'sol',
    SOR: 'sor',
    SU: 'su',
    TA: 'tá',
    TAM: 'tã',
    TE: 'tê',
    TER: 'ter',
    TI: 'ti',
    TO: 'tô',
    TOR: 'tor',
    TRE: 'trê',
    TRI: 'tri',
    TU: 'tu',
    U: 'u',
    UR: 'ur',
    VA: 'vá',
    'VÃO': 'vão',
    VE: 'vê',
    VEM: 'vem',
    VEN: 'vem',
    VI: 'vi',
    VO: 'vô',
    VRO: 'vrô',
    VUL: 'vul',
    XE: 'chê',
    XI: 'chi',
    ZA: 'zá',
    ZE: 'zê'
  };

  var WORD_SYLLABLE_SPEECH = {
    // Animais
    gato: ['gá', 'tô'],
    pato: ['pá', 'tô'],
    sapo: ['sá', 'pô'],
    vaca: ['vá', 'cá'],
    foca: ['fó', 'cá'],
    rato: ['rá', 'tô'],
    lobo: ['lô', 'bô'],
    urso: ['ur', 'sô'],
    tucano: ['tu', 'cá', 'nô'],
    zebra: ['zê', 'brá'],
    coruja: ['cô', 'ru', 'já'],
    macaco: ['má', 'cá', 'cô'],
    peixe: ['pêi', 'chê'],

    // Comidas
    uva: ['u', 'vá'],
    bolo: ['bô', 'lô'],
    pera: ['pê', 'rá'],
    banana: ['bá', 'ná', 'ná'],
    ovo: ['ô', 'vô'],
    sopa: ['sô', 'pá'],
    suco: ['su', 'cô'],
    pipoca: ['pi', 'pó', 'cá'],
    tomate: ['tô', 'má', 'tê'],
    pizza: ['pit', 'sá'],
    queijo: ['quêi', 'jô'],
    morango: ['mô', 'rã', 'gô'],
    cenoura: ['cê', 'nôu', 'rá'],

    // Objetos
    bola: ['bó', 'lá'],
    casa: ['cá', 'zá'],
    dado: ['dá', 'dô'],
    mala: ['má', 'lá'],
    cama: ['cá', 'má'],
    vela: ['vé', 'lá'],
    pipa: ['pi', 'pá'],
    bota: ['bó', 'tá'],
    boneca: ['bô', 'né', 'cá'],
    carro: ['car', 'rô'],
    barco: ['bar', 'cô'],
    livro: ['li', 'vrô'],
    coroa: ['cô', 'rô', 'a'],

    // Natureza
    lua: ['lu', 'a'],
    nuvem: ['nu', 'vem'],
    sol: ['sol'],
    flor: ['flor'],
    fogo: ['fô', 'gô'],
    gota: ['gô', 'tá'],
    raio: ['rai', 'ô'],
    pedra: ['pé', 'drá'],
    estrela: ['és', 'trê', 'lá'],
    folha: ['fô', 'lha'],
    onda: ['om', 'dá'],
    ilha: ['i', 'lha'],
    cacto: ['cac', 'tô'],

    // Nível 3
    leao: ['lê', 'ão'],
    coelho: ['cô', 'ê', 'lho'],
    galinha: ['gá', 'li', 'nhá'],
    passaro: ['pás', 'sá', 'rô'],
    maca: ['má', 'sã'],
    cafe: ['cá', 'fé'],
    pessego: ['pês', 'sê', 'gô'],
    milho: ['mi', 'lho'],
    chave: ['chá', 'vê'],
    chapeu: ['chá', 'pell'],
    oculos: ['ó', 'cu', 'los'],
    torre: ['tor', 'rê'],
    chuva: ['chu', 'vá'],
    arvore: ['ar', 'vô', 'rê'],
    ninho: ['ni', 'nhô'],
    terra: ['ter', 'rá'],

    // Expansão 100 palavras
    tatu: ['tá', 'tu'],
    girafa: ['gi', 'rá', 'fá'],
    baleia: ['bá', 'lei', 'a'],
    tigre: ['ti', 'grê'],
    abelha: ['a', 'bê', 'lha'],
    aranha: ['a', 'rá', 'nhá'],
    jacare: ['já', 'cá', 'ré'],
    tubarao: ['tu', 'bá', 'rão'],

    coco: ['cô', 'cô'],
    caju: ['cá', 'ju'],
    abacate: ['a', 'bá', 'cá', 'tê'],
    manga: ['mã', 'gá'],
    limao: ['li', 'mão'],
    picole: ['pi', 'cô', 'lé'],
    bolacha: ['bô', 'lá', 'chá'],
    acai: ['a', 'sá', 'í'],

    caneta: ['cá', 'nê', 'tá'],
    sapato: ['sá', 'pá', 'tô'],
    panela: ['pá', 'né', 'lá'],
    foguete: ['fô', 'guê', 'tê'],
    lapis: ['lá', 'pis'],
    relogio: ['rê', 'ló', 'jio'],
    balao: ['bá', 'lão'],
    laco: ['lá', 'sô'],

    rio: ['ri', 'ô'],
    neve: ['né', 'vê'],
    lago: ['lá', 'gô'],
    praia: ['prai', 'a'],
    vulcao: ['vul', 'cão'],
    concha: ['com', 'chá'],
    pinha: ['pi', 'nhá'],
    poco: ['pô', 'sô'],

    // Expansão 150 palavras
    galo: ['gá', 'lô'],
    bode: ['bó', 'dê'],
    peru: ['pê', 'ru'],
    siri: ['si', 'ri'],
    cavalo: ['cá', 'vá', 'lô'],
    porco: ['pôr', 'cô'],
    cobra: ['có', 'brá'],
    polvo: ['pôl', 'vô'],
    camelo: ['cá', 'mê', 'lô'],
    ovelha: ['ô', 'vê', 'lha'],
    minhoca: ['mi', 'nhó', 'cá'],
    onca: ['om', 'sá'],
    pavao: ['pá', 'vão'],

    bala: ['bá', 'lá'],
    jaca: ['já', 'cá'],
    figo: ['fi', 'gô'],
    batata: ['bá', 'tá', 'tá'],
    pudim: ['pu', 'dim'],
    torta: ['tór', 'tá'],
    goiaba: ['goi', 'á', 'bá'],
    sorvete: ['sor', 'vê', 'tê'],
    mamao: ['má', 'mão'],
    coxinha: ['cô', 'chi', 'nhá'],
    pacoca: ['pá', 'só', 'cá'],
    torrada: ['tor', 'rá', 'dá'],
    ervilha: ['er', 'vi', 'lha'],

    luva: ['lu', 'vá'],
    mesa: ['mê', 'zá'],
    sino: ['si', 'nô'],
    porta: ['pór', 'tá'],
    tapete: ['tá', 'pê', 'tê'],
    castelo: ['cas', 'té', 'lô'],
    martelo: ['mar', 'té', 'lô'],
    tambor: ['tã', 'bôr'],
    aviao: ['a', 'vi', 'ão'],
    espelho: ['és', 'pê', 'lho'],
    mochila: ['mô', 'chi', 'lá'],
    onibus: ['ô', 'ni', 'bus'],

    gelo: ['jê', 'lô'],
    lama: ['lá', 'má'],
    mata: ['má', 'tá'],
    vento: ['vem', 'tô'],
    trigo: ['tri', 'gô'],
    bambu: ['bã', 'bu'],
    planeta: ['plá', 'nê', 'tá'],
    galho: ['gá', 'lho'],
    serra: ['sér', 'rá'],
    cipo: ['si', 'pó'],
    fumaca: ['fu', 'má', 'sá'],
    fossil: ['fós', 'sil']
  };

  // Ajustes fonéticos para palavras inteiras (evita ambiguidades do TTS sem alterar a grafia na UI).
  var WORD_SPEECH_MAP = {
    pera: 'peira',
    peixe: 'pêixe',
    queijo: 'quêijo',
    gelo: 'gêlo'
  };

  function noop() {}

  function isSoundEnabled() {
    if (!window.AppStorage) return true;
    var data = window.AppStorage.load();
    return data && data.settings ? data.settings.soundEnabled !== false : true;
  }

  // ---------------------------------------------------------------------------
  // Timers (todos cancelados em stop())
  // ---------------------------------------------------------------------------

  function removeTimerId(id) {
    var i = pendingTimers.indexOf(id);
    if (i !== -1) pendingTimers.splice(i, 1);
  }

  function scheduleTimer(fn, delayMs) {
    var id = window.setTimeout(function () {
      removeTimerId(id);
      fn();
    }, delayMs);
    pendingTimers.push(id);
    return id;
  }

  function cancelTimer(id) {
    if (id === null || id === undefined) return;
    window.clearTimeout(id);
    removeTimerId(id);
  }

  function clearTimers() {
    for (var i = 0; i < pendingTimers.length; i++) {
      window.clearTimeout(pendingTimers[i]);
    }
    pendingTimers = [];
  }

  // ---------------------------------------------------------------------------
  // Efeitos sonoros (Web Audio)
  // ---------------------------------------------------------------------------

  function getAudioContext() {
    if (!isSoundEnabled()) return null;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (audioCtx && audioCtx.state === 'closed') audioCtx = null;
    if (!audioCtx) {
      try {
        audioCtx = new Ctx();
      } catch (e) {
        return null;
      }
    }
    // 'suspended' (autoplay) ou 'interrupted' (iOS após ligação/segundo plano)
    if (audioCtx.state !== 'running' && audioCtx.resume) {
      var p = audioCtx.resume();
      if (p && p.catch) p.catch(noop);
    }
    return audioCtx;
  }

  function playTone(ctx, freq, startOffset, duration, type, peakGain, endFreq) {
    var now = ctx.currentTime + (startOffset || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();

    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain || 0.14, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.onended = function () {
      try {
        osc.disconnect();
        gain.disconnect();
      } catch (e) {
        // Ignore
      }
    };

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function runEffectTones(ctx, name, stepIndex) {
    if (name === 'tap') {
      playTone(ctx, 440, 0, 0.06, 'sine', 0.14, 520);
    } else if (name === 'snap') {
      var idx = Math.max(0, Math.min(PENTATONIC_FREQS.length - 1, stepIndex || 0));
      var freq = PENTATONIC_FREQS[idx];
      playTone(ctx, freq, 0, 0.16, 'triangle', 0.24);
      playTone(ctx, freq * 2, 0.02, 0.12, 'sine', 0.08);
    } else if (name === 'mismatch') {
      playTone(ctx, 220, 0, 0.14, 'triangle', 0.16, 175);
    } else if (name === 'hint') {
      playTone(ctx, 659.25, 0, 0.11, 'sine', 0.18);
      playTone(ctx, 880.0, 0.09, 0.16, 'sine', 0.18);
    } else if (name === 'celebrate') {
      playTone(ctx, 523.25, 0, 0.12, 'triangle', 0.22);
      playTone(ctx, 659.25, 0.09, 0.12, 'triangle', 0.22);
      playTone(ctx, 783.99, 0.18, 0.13, 'triangle', 0.24);
      playTone(ctx, 1046.5, 0.27, 0.30, 'sine', 0.24);
    } else if (name === 'masterWord') {
      playTone(ctx, 523.25, 0, 0.11, 'triangle', 0.22);
      playTone(ctx, 659.25, 0.08, 0.11, 'triangle', 0.22);
      playTone(ctx, 783.99, 0.16, 0.11, 'triangle', 0.24);
      playTone(ctx, 1046.5, 0.24, 0.16, 'triangle', 0.25);
      playTone(ctx, 1318.51, 0.36, 0.18, 'sine', 0.20);
      playTone(ctx, 1567.98, 0.46, 0.36, 'sine', 0.22);
      playTone(ctx, 1046.5, 0.46, 0.36, 'triangle', 0.12);
    } else if (name === 'medal') {
      playTone(ctx, 880.0, 0, 0.10, 'sine', 0.18);
      playTone(ctx, 1174.66, 0.08, 0.14, 'sine', 0.18);
      playTone(ctx, 1567.98, 0.16, 0.24, 'sine', 0.16);
    } else if (name === 'roundComplete') {
      playTone(ctx, 523.25, 0, 0.11, 'triangle', 0.22);
      playTone(ctx, 659.25, 0.09, 0.11, 'triangle', 0.22);
      playTone(ctx, 783.99, 0.18, 0.11, 'triangle', 0.22);
      playTone(ctx, 1046.5, 0.27, 0.18, 'triangle', 0.24);
      playTone(ctx, 880.0, 0.42, 0.12, 'triangle', 0.20);
      playTone(ctx, 1046.5, 0.54, 0.40, 'sine', 0.24);
      playTone(ctx, 523.25, 0.54, 0.40, 'sine', 0.12);
    }
  }

  // ---------------------------------------------------------------------------
  // Voz (speechSynthesis)
  // ---------------------------------------------------------------------------

  function notifySpeaking(active) {
    if (typeof speakingListener === 'function') {
      speakingListener(!!active);
    }
  }

  function pickPtBrVoice() {
    if (!window.speechSynthesis || !window.speechSynthesis.getVoices) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    if (voices.length === 0) return cachedVoice;

    var best = null;
    var bestScore = -1;

    for (var i = 0; i < voices.length; i++) {
      var v = voices[i];
      var lang = String(v.lang || '').toLowerCase().replace('_', '-');
      var name = String(v.name || '').toLowerCase();
      var score = 0;

      if (lang === 'pt-br') score += 100;
      else if (lang.indexOf('pt-br') === 0) score += 90;
      else if (lang.indexOf('pt') === 0) score += 40;
      else continue;

      if (name.indexOf('google') !== -1) score += 30;
      if (name.indexOf('luciana') !== -1 || name.indexOf('francisca') !== -1 || name.indexOf('maria') !== -1) score += 20;
      if (name.indexOf('brasil') !== -1 || name.indexOf('brazil') !== -1) score += 15;
      if (v.localService) score += 5;

      if (score > bestScore) {
        bestScore = score;
        best = v;
      }
    }

    if (best) cachedVoice = best;
    return cachedVoice;
  }

  (function watchVoices() {
    var synth = window.speechSynthesis;
    if (!synth) return;
    var handler = function () {
      pickPtBrVoice();
    };
    if (synth.addEventListener) {
      synth.addEventListener('voiceschanged', handler);
    } else {
      synth.onvoiceschanged = handler;
    }
  })();

  // iOS Safari só libera speechSynthesis após um speak() dentro de um gesto do
  // usuário. Sem isso, a fala automática (Ditado Mágico / "Falar ao abrir"),
  // disparada via setTimeout, pode ficar muda na primeira palavra.
  function primeSpeech() {
    if (speechPrimed) return;
    var synth = window.speechSynthesis;
    if (!synth || typeof window.SpeechSynthesisUtterance !== 'function') return;
    speechPrimed = true;
    try {
      var u = new window.SpeechSynthesisUtterance(' ');
      u.lang = 'pt-BR';
      u.volume = 0;
      synth.speak(u);
    } catch (e) {
      // Ignore
    }
  }

  function stopSpeechAndAudio() {
    speechToken += 1;
    clearTimers();
    activeUtterance = null;
    if (currentAudioEl) {
      var el = currentAudioEl;
      currentAudioEl = null;
      el.onended = null;
      el.onerror = null;
      try {
        el.pause();
        el.currentTime = 0;
      } catch (e) {
        // Ignore
      }
    }
    var synth = window.speechSynthesis;
    if (synth && synth.cancel) {
      // Cancela sempre: alguns navegadores (Safari) reportam speaking/pending
      // como false logo após speak(), o que deixava a fala anterior "vazar".
      try {
        synth.cancel();
        lastCancelTime = Date.now();
      } catch (e) {
        // Ignore
      }
    }
    notifySpeaking(false);
  }

  // Estimativa folgada da duração de uma fala curta, usada só como rede de
  // segurança para navegadores que não disparam onend.
  function estimateSpeechMs(text, rate) {
    return Math.round(1800 + (String(text).length * 180) / (rate || 1));
  }

  /**
   * Fala um texto curto. Contrato de onDone:
   *  - chamado quando a fala termina (ou é pulada porque o som está mudo);
   *  - NUNCA chamado se a fala for interrompida por stop() / nova fala.
   */
  function speakUtterance(text, rate, token, onDone) {
    if (token !== speechToken) return;
    if (!isSoundEnabled()) {
      if (onDone) onDone();
      return;
    }

    var synth = window.speechSynthesis;
    if (!synth || typeof window.SpeechSynthesisUtterance !== 'function') {
      if (onDone) onDone();
      return;
    }

    var utter = new window.SpeechSynthesisUtterance(text);
    utter.lang = 'pt-BR';
    utter.rate = rate || 0.88;
    utter.pitch = 1.05;
    utter.volume = 1.0;

    var voice = pickPtBrVoice();
    if (voice) {
      utter.voice = voice;
    }

    var finished = false;
    var guardId = null;

    function finishOnce() {
      if (finished) return;
      finished = true;
      cancelTimer(guardId);
      if (activeUtterance === utter) activeUtterance = null;
      if (onDone && token === speechToken) onDone();
    }

    utter.onstart = function () {
      if (finished) return;
      // A fala começou: troca a espera de "início" por uma baseada no tamanho.
      cancelTimer(guardId);
      guardId = scheduleTimer(finishOnce, estimateSpeechMs(text, utter.rate));
    };
    utter.onend = finishOnce;
    utter.onerror = finishOnce;
    // Mantém referência viva: no Chrome, utterances coletadas pelo GC podem
    // nunca disparar onend.
    activeUtterance = utter;

    // Rede de segurança caso o navegador não dispare onstart/onend.
    guardId = scheduleTimer(finishOnce, START_GUARD_MS);

    function startSpeak() {
      if (token !== speechToken) {
        finishOnce();
        return;
      }
      try {
        if (synth.paused && synth.resume) synth.resume();
        synth.speak(utter);
      } catch (e) {
        finishOnce();
      }
    }

    var elapsedSinceCancel = Date.now() - lastCancelTime;
    if (elapsedSinceCancel < CANCEL_SETTLE_MS) {
      scheduleTimer(startSpeak, CANCEL_SETTLE_MS - elapsedSinceCancel);
    } else {
      startSpeak();
    }
  }

  function wordToSpeech(wordObj) {
    if (wordObj && wordObj.id && WORD_SPEECH_MAP[wordObj.id]) {
      return WORD_SPEECH_MAP[wordObj.id];
    }
    return String(wordObj.word || wordObj.id || '').toLowerCase();
  }

  function applyWordSpeechMap(text) {
    var result = String(text || '').toLowerCase();
    var keys = Object.keys(WORD_SPEECH_MAP);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      result = result.replace(new RegExp('\\b' + k + '\\b', 'g'), WORD_SPEECH_MAP[k]);
    }
    return result;
  }

  function syllableToSpeech(syl) {
    var key = String(syl || '').toUpperCase();
    return SYLLABLE_MAP[key] || key.toLowerCase();
  }

  function getSpeechSyllables(wordObj) {
    var list = WORD_SYLLABLE_SPEECH[wordObj.id];
    if (list) return list;
    if (!Array.isArray(wordObj.syllables)) return null;
    var out = [];
    for (var i = 0; i < wordObj.syllables.length; i++) {
      out.push(syllableToSpeech(wordObj.syllables[i]));
    }
    return out;
  }

  function playRecordedOrTtsWord(wordObj, token, onDone) {
    if (token !== speechToken || !wordObj) return;
    if (!isSoundEnabled()) {
      if (onDone) onDone();
      return;
    }

    var text = wordToSpeech(wordObj);

    if (wordObj.audio && typeof wordObj.audio === 'string') {
      var el;
      var settled = false;

      // onerror e a rejeição de play() costumam disparar JUNTOS numa falha de
      // carregamento; sem esta trava a palavra seria falada duas vezes.
      var fallbackToTts = function () {
        if (settled) return;
        settled = true;
        if (el) {
          el.onended = null;
          el.onerror = null;
        }
        if (currentAudioEl === el) currentAudioEl = null;
        if (token !== speechToken) return;
        speakUtterance(text, 0.88, token, onDone);
      };

      try {
        el = new window.Audio(wordObj.audio);
        currentAudioEl = el;
        el.onended = function () {
          if (settled) return;
          settled = true;
          if (currentAudioEl === el) currentAudioEl = null;
          if (onDone && token === speechToken) onDone();
        };
        el.onerror = fallbackToTts;
        var p = el.play();
        if (p && p.catch) p.catch(fallbackToTts);
        return;
      } catch (e) {
        if (currentAudioEl === el) currentAudioEl = null;
        settled = true;
      }
    }

    speakUtterance(text, 0.88, token, onDone);
  }

  // Fala sílabas em sequência, com pausa entre elas.
  function speakSyllableSequence(syllables, rate, pauseMs, token, onDone) {
    var idx = 0;
    function next() {
      if (token !== speechToken) return;
      if (idx >= syllables.length) {
        onDone();
        return;
      }
      var syl = syllables[idx];
      idx += 1;
      speakUtterance(syl, rate, token, function () {
        if (token !== speechToken) return;
        if (idx < syllables.length) {
          scheduleTimer(next, pauseMs);
        } else {
          onDone();
        }
      });
    }
    next();
  }

  // Prepara uma fala de palavra: interrompe o que estiver tocando, acende o
  // indicador "falando" e devolve o token + um finalizador idempotente.
  function beginWordSpeech(wordObj, onDone) {
    if (!isSoundEnabled() || !wordObj) {
      if (onDone) onDone();
      return null;
    }
    stopSpeechAndAudio();
    var token = speechToken;
    var done = false;
    notifySpeaking(true);
    return {
      token: token,
      finish: function () {
        if (done || token !== speechToken) return;
        done = true;
        notifySpeaking(false);
        if (onDone) onDone();
      }
    };
  }

  if (document && document.addEventListener) {
    // Evita que a fala continue com o app em segundo plano (troca de aba/app).
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopSpeechAndAudio();
    });
  }

  window.AppAudio = {
    unlock: function () {
      getAudioContext();
      primeSpeech();
      pickPtBrVoice();
    },

    stop: stopSpeechAndAudio,

    setSpeakingListener: function (fn) {
      speakingListener = typeof fn === 'function' ? fn : null;
    },

    playEffect: function (name, stepIndex) {
      var ctx = getAudioContext();
      if (!ctx) return;

      if (ctx.state === 'running') {
        runEffectTones(ctx, name, stepIndex);
        return;
      }

      if (!ctx.resume) return;
      var requestedAt = Date.now();
      var p = ctx.resume();
      if (p && p.then) {
        p.then(function () {
          if (Date.now() - requestedAt <= MAX_EFFECT_DELAY_MS && isSoundEnabled()) {
            runEffectTones(ctx, name, stepIndex);
          }
        }).catch(noop);
      }
    },

    speakLetter: function (ch) {
      if (!isSoundEnabled()) return;
      stopSpeechAndAudio();
      var key = String(ch || '').toUpperCase();
      speakUtterance(LETTER_MAP[key] || key.toLowerCase(), 0.90, speechToken);
    },

    speakSyllable: function (syl) {
      if (!isSoundEnabled()) return;
      stopSpeechAndAudio();
      speakUtterance(syllableToSpeech(syl), 0.90, speechToken);
    },

    // Palavra inteira (áudio gravado, se houver; senão TTS).
    speakWord: function (wordObj, onDone) {
      var s = beginWordSpeech(wordObj, onDone);
      if (!s) return;
      playRecordedOrTtsWord(wordObj, s.token, s.finish);
    },

    // Texto livre curto (usado em mini-frases e leitura combinada).
    speakText: function (text, onDone) {
      var clean = String(text || '').trim();
      if (!isSoundEnabled() || !clean) {
        if (onDone) onDone();
        return;
      }
      var speechText = applyWordSpeechMap(clean);
      stopSpeechAndAudio();
      var token = speechToken;
      var done = false;
      notifySpeaking(true);
      speakUtterance(speechText, 0.88, token, function () {
        if (done || token !== speechToken) return;
        done = true;
        notifySpeaking(false);
        if (onDone) onDone();
      });
    },

    // Sílaba por sílaba, devagar (botão "devagar" / tartaruga).
    speakWordSlow: function (wordObj, onDone) {
      var s = beginWordSpeech(wordObj, onDone);
      if (!s) return;
      var syllables = getSpeechSyllables(wordObj);
      if (!syllables || syllables.length <= 1) {
        speakUtterance(wordToSpeech(wordObj), 0.72, s.token, s.finish);
        return;
      }
      speakSyllableSequence(syllables, 0.78, 320, s.token, s.finish);
    },

    // Comemoração: sílabas e depois a palavra inteira.
    speakWordCelebration: function (wordObj, onDone) {
      var s = beginWordSpeech(wordObj, onDone);
      if (!s) return;
      var syllables = getSpeechSyllables(wordObj);
      if (!syllables || syllables.length <= 1) {
        playRecordedOrTtsWord(wordObj, s.token, s.finish);
        return;
      }
      speakSyllableSequence(syllables, 0.84, 260, s.token, function () {
        scheduleTimer(function () {
          playRecordedOrTtsWord(wordObj, s.token, s.finish);
        }, 340);
      });
    }
  };
})();
