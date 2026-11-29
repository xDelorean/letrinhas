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

  var PENTATONIC_FREQS = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];

  var LETTER_MAP = {
    A: 'a',
    B: 'bê',
    C: 'cê',
    D: 'dê',
    E: 'é',
    F: 'f',
    G: 'gê',
    H: 'agá',
    I: 'i',
    J: 'jota',
    K: 'ka',
    L: 'l',
    M: 'eme',
    N: 'ene',
    O: 'ó',
    P: 'pê',
    Q: 'quê',
    R: 'r',
    S: 's',
    T: 'tê',
    U: 'u',
    V: 'vê',
    W: 'dáblio',
    X: 'xis',
    Y: 'ípsilon',
    Z: 'zê'
  };

  var SYLLABLE_MAP = {
    A: 'a',
    BA: 'ba',
    BAR: 'bar',
    BO: 'bo',
    BRA: 'bra',
    CA: 'ca',
    CAC: 'cac',
    CAR: 'car',
    CE: 'ce',
    CO: 'co',
    DA: 'da',
    DO: 'do',
    DRA: 'drá',
    ES: 'es',
    FLOR: 'flor',
    FO: 'fo',
    GA: 'ga',
    GO: 'go',
    I: 'i',
    JA: 'ja',
    JO: 'jo',
    LA: 'la',
    LHA: 'lha',
    LI: 'li',
    LO: 'lo',
    LU: 'lu',
    MA: 'ma',
    MO: 'mo',
    NA: 'na',
    NE: 'ne',
    NO: 'no',
    NOU: 'nou',
    NU: 'nu',
    O: 'o',
    ON: 'on',
    PA: 'pa',
    PE: 'pe',
    PEI: 'pei',
    PI: 'pi',
    PIZ: 'pit',
    PO: 'po',
    QUEI: 'quei',
    RA: 'ra',
    RAI: 'rai',
    RAN: 'ran',
    RO: 'ro',
    RU: 'ru',
    SA: 'sa',
    SO: 'so',
    SOL: 'sol',
    SU: 'su',
    TA: 'ta',
    TE: 'te',
    TO: 'to',
    TRE: 'trê',
    TU: 'tu',
    U: 'u',
    UR: 'ur',
    VA: 'va',
    VE: 've',
    VEM: 'vem',
    VO: 'vo',
    VRO: 'vro',
    XE: 'che',
    ZA: 'za',
    ZE: 'ze'
  };

  var WORD_SYLLABLE_SPEECH = {
    // Animais
    gato: ['ga', 'to'],
    pato: ['pa', 'to'],
    sapo: ['sa', 'po'],
    vaca: ['va', 'ca'],
    foca: ['fo', 'ca'],
    rato: ['ra', 'to'],
    lobo: ['lo', 'bo'],
    urso: ['ur', 'so'],
    tucano: ['tu', 'ca', 'no'],
    zebra: ['ze', 'bra'],
    coruja: ['co', 'ru', 'ja'],
    macaco: ['ma', 'ca', 'co'],
    peixe: ['pei', 'che'],

    // Comidas
    uva: ['u', 'va'],
    bolo: ['bo', 'lo'],
    pera: ['pe', 'ra'],
    banana: ['ba', 'na', 'na'],
    ovo: ['o', 'vo'],
    sopa: ['so', 'pa'],
    suco: ['su', 'co'],
    pipoca: ['pi', 'po', 'ca'],
    tomate: ['to', 'ma', 'te'],
    pizza: ['pit', 'sa'],
    queijo: ['quei', 'jo'],
    morango: ['mo', 'ran', 'go'],
    cenoura: ['ce', 'nou', 'ra'],

    // Objetos
    bola: ['bo', 'la'],
    casa: ['ca', 'za'],
    dado: ['da', 'do'],
    mala: ['ma', 'la'],
    cama: ['ca', 'ma'],
    vela: ['ve', 'la'],
    pipa: ['pi', 'pa'],
    bota: ['bo', 'ta'],
    boneca: ['bo', 'ne', 'ca'],
    carro: ['car', 'ro'],
    barco: ['bar', 'co'],
    livro: ['li', 'vro'],
    coroa: ['co', 'ro', 'a'],

    // Natureza
    lua: ['lu', 'a'],
    nuvem: ['nu', 'vem'],
    sol: ['sol'],
    flor: ['flor'],
    fogo: ['fo', 'go'],
    gota: ['go', 'ta'],
    raio: ['rai', 'o'],
    pedra: ['pe', 'drá'],
    estrela: ['es', 'trê', 'la'],
    folha: ['fo', 'lha'],
    onda: ['on', 'da'],
    ilha: ['i', 'lha'],
    cacto: ['cac', 'to']
  };

  function isSoundEnabled() {
    if (!window.AppStorage) return true;
    var data = window.AppStorage.load();
    return data && data.settings ? data.settings.soundEnabled !== false : true;
  }

  function getAudioContext() {
    if (!isSoundEnabled()) return null;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      try {
        audioCtx = new Ctx();
      } catch (e) {
        return null;
      }
    }
    if (audioCtx.state === 'suspended' && audioCtx.resume) {
      audioCtx.resume().catch(function () {});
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

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function notifySpeaking(active) {
    if (typeof speakingListener === 'function') {
      speakingListener(!!active);
    }
  }

  function clearTimers() {
    for (var i = 0; i < pendingTimers.length; i++) {
      window.clearTimeout(pendingTimers[i]);
    }
    pendingTimers = [];
  }

  function scheduleTimer(fn, delayMs) {
    var id = window.setTimeout(fn, delayMs);
    pendingTimers.push(id);
    return id;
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

  if (window.speechSynthesis && window.speechSynthesis.addEventListener) {
    window.speechSynthesis.addEventListener('voiceschanged', function () {
      pickPtBrVoice();
    });
  }

  function stopSpeechAndAudio() {
    speechToken += 1;
    clearTimers();
    activeUtterance = null;
    if (currentAudioEl) {
      try {
        currentAudioEl.pause();
        currentAudioEl.currentTime = 0;
      } catch (e) {
        // Ignore
      }
      currentAudioEl = null;
    }
    var synth = window.speechSynthesis;
    if (synth && synth.cancel && (synth.speaking || synth.pending)) {
      try {
        synth.cancel();
        lastCancelTime = Date.now();
      } catch (e) {
        // Ignore
      }
    }
    notifySpeaking(false);
  }

  function speakUtterance(text, rate, token, onDone) {
    if (!isSoundEnabled() || token !== speechToken) {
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
    function finishOnce() {
      if (finished) return;
      finished = true;
      if (activeUtterance === utter) activeUtterance = null;
      if (onDone && token === speechToken) onDone();
    }

    utter.onend = finishOnce;
    utter.onerror = finishOnce;
    activeUtterance = utter;

    // Fallback guard in case a browser forgets to fire onend
    scheduleTimer(finishOnce, 3200);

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

    // Chromium can drop speak() if called immediately after cancel()
    var elapsedSinceCancel = Date.now() - lastCancelTime;
    if (elapsedSinceCancel < 45) {
      scheduleTimer(startSpeak, 45 - elapsedSinceCancel);
    } else {
      startSpeak();
    }
  }

  function playRecordedOrTtsWord(wordObj, token, onDone) {
    if (!isSoundEnabled() || token !== speechToken || !wordObj) {
      if (onDone) onDone();
      return;
    }

    if (wordObj.audio && typeof wordObj.audio === 'string') {
      try {
        var el = new window.Audio(wordObj.audio);
        currentAudioEl = el;
        el.onended = function () {
          if (currentAudioEl === el) currentAudioEl = null;
          if (onDone && token === speechToken) onDone();
        };
        el.onerror = function () {
          if (currentAudioEl === el) currentAudioEl = null;
          speakUtterance(wordObj.word.toLowerCase(), 0.88, token, onDone);
        };
        var p = el.play();
        if (p && p.catch) {
          p.catch(function () {
            if (currentAudioEl === el) currentAudioEl = null;
            speakUtterance(wordObj.word.toLowerCase(), 0.88, token, onDone);
          });
        }
        return;
      } catch (e) {
        currentAudioEl = null;
      }
    }

    speakUtterance(wordObj.word.toLowerCase(), 0.88, token, onDone);
  }

  window.AppAudio = {
    unlock: function () {
      getAudioContext();
      pickPtBrVoice();
    },

    stop: stopSpeechAndAudio,

    setSpeakingListener: function (fn) {
      speakingListener = typeof fn === 'function' ? fn : null;
    },

    playEffect: function (name, stepIndex) {
      var ctx = getAudioContext();
      if (!ctx) return;

      function runTones() {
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

      if (ctx.state === 'suspended' && ctx.resume) {
        ctx.resume().then(runTones).catch(function () {});
      } else {
        runTones();
      }
    },

    speakLetter: function (ch) {
      if (!isSoundEnabled()) return;
      stopSpeechAndAudio();
      var token = speechToken;
      var key = String(ch || '').toUpperCase();
      var spoken = LETTER_MAP[key] || key.toLowerCase();
      speakUtterance(spoken, 0.90, token);
    },

    speakSyllable: function (syl) {
      if (!isSoundEnabled()) return;
      stopSpeechAndAudio();
      var token = speechToken;
      var key = String(syl || '').toUpperCase();
      var spoken = SYLLABLE_MAP[key] || key.toLowerCase();
      speakUtterance(spoken, 0.90, token);
    },

    speakWord: function (wordObj, onDone) {
      if (!isSoundEnabled() || !wordObj) {
        if (onDone) onDone();
        return;
      }
      stopSpeechAndAudio();
      var token = speechToken;
      notifySpeaking(true);
      playRecordedOrTtsWord(wordObj, token, function () {
        if (token === speechToken) notifySpeaking(false);
        if (onDone) onDone();
      });
    },

    speakWordSlow: function (wordObj, onDone) {
      if (!isSoundEnabled() || !wordObj) {
        if (onDone) onDone();
        return;
      }
      stopSpeechAndAudio();
      var token = speechToken;
      notifySpeaking(true);

      var speechSyllables = WORD_SYLLABLE_SPEECH[wordObj.id];
      if (!speechSyllables && Array.isArray(wordObj.syllables)) {
        speechSyllables = [];
        for (var i = 0; i < wordObj.syllables.length; i++) {
          var s = String(wordObj.syllables[i]).toUpperCase();
          speechSyllables.push(SYLLABLE_MAP[s] || s.toLowerCase());
        }
      }

      if (!speechSyllables || speechSyllables.length <= 1) {
        speakUtterance(wordObj.word.toLowerCase(), 0.72, token, function () {
          if (token === speechToken) notifySpeaking(false);
          if (onDone) onDone();
        });
        return;
      }

      var idx = 0;
      function speakNextSlow() {
        if (token !== speechToken) return;
        if (idx < speechSyllables.length) {
          var currentSyl = speechSyllables[idx];
          idx += 1;
          speakUtterance(currentSyl, 0.78, token, function () {
            if (token !== speechToken) return;
            if (idx < speechSyllables.length) {
              scheduleTimer(speakNextSlow, 320);
            } else {
              if (token === speechToken) notifySpeaking(false);
              if (onDone) onDone();
            }
          });
        }
      }

      speakNextSlow();
    },

    speakWordCelebration: function (wordObj, onDone) {
      if (!isSoundEnabled() || !wordObj) {
        if (onDone) onDone();
        return;
      }
      stopSpeechAndAudio();
      var token = speechToken;
      notifySpeaking(true);

      var speechSyllables = WORD_SYLLABLE_SPEECH[wordObj.id];
      if (!speechSyllables && Array.isArray(wordObj.syllables)) {
        speechSyllables = [];
        for (var i = 0; i < wordObj.syllables.length; i++) {
          var s = String(wordObj.syllables[i]).toUpperCase();
          speechSyllables.push(SYLLABLE_MAP[s] || s.toLowerCase());
        }
      }

      if (!speechSyllables || speechSyllables.length <= 1) {
        playRecordedOrTtsWord(wordObj, token, function () {
          if (token === speechToken) notifySpeaking(false);
          if (onDone) onDone();
        });
        return;
      }

      var idx = 0;
      function speakNextSyllable() {
        if (token !== speechToken) return;
        if (idx < speechSyllables.length) {
          var currentSyl = speechSyllables[idx];
          idx += 1;
          speakUtterance(currentSyl, 0.84, token, function () {
            if (token !== speechToken) return;
            var pause = idx < speechSyllables.length ? 260 : 340;
            scheduleTimer(speakNextSyllable, pause);
          });
        } else {
          playRecordedOrTtsWord(wordObj, token, function () {
            if (token === speechToken) notifySpeaking(false);
            if (onDone) onDone();
          });
        }
      }

      speakNextSyllable();
    }
  };
})();
