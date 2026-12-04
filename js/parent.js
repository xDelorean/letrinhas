(function () {
  'use strict';

  // Área de Pais / Professor: PIN único do responsável + painel de acompanhamento.
  // O token dos pais vive só em memória (some ao recarregar a página).

  var parentToken = null;
  var ui = null;

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function api(path, options) {
    var opts = options || {};
    var headers = { 'Accept': 'application/json' };
    if (opts.body !== undefined) headers['Content-Type'] = 'application/json';
    if (opts.auth && parentToken) headers['Authorization'] = 'Bearer ' + parentToken;
    return window.fetch(path, {
      method: opts.method || 'GET',
      headers: headers,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
      cache: 'no-store'
    }).then(function (res) {
      return res.text().then(function (text) {
        var json = {};
        try { json = text ? JSON.parse(text) : {}; } catch (e) { json = {}; }
        if (!res.ok) {
          var err = new Error(json.error || json.message || 'Erro ao falar com o servidor.');
          err.status = res.status;
          throw err;
        }
        return json;
      });
    });
  }

  // ---------------- Overlay ----------------

  function getBackdrop() {
    var el = document.getElementById('parent-backdrop');
    if (!el) {
      el = document.createElement('div');
      el.id = 'parent-backdrop';
      el.className = 'modal-backdrop';
      el.addEventListener('click', function (e) {
        if (e.target === el && ui && !ui.busy) close();
      });
      document.body.appendChild(el);
    }
    return el;
  }

  function close() {
    parentToken = null;
    ui = null;
    var el = document.getElementById('parent-backdrop');
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function lockAndClose() {
    close();
  }

  function render() {
    if (!ui) return;
    var el = getBackdrop();
    var html;
    if (ui.step === 'loading') {
      html = cardHtml('<p class="modal-sub">Carregando...</p>', true);
    } else if (ui.step === 'offline') {
      html = cardHtml(
        '<h2 class="modal-title">Área dos Pais</h2>' +
        '<p class="modal-sub">Disponível apenas com o servidor ativo. No modo offline os dados ficam só neste navegador.</p>',
        true
      );
    } else if (ui.step === 'error') {
      html = cardHtml(
        '<h2 class="modal-title">Área dos Pais</h2>' +
        '<div class="form-error">' + esc(ui.error) + '</div>',
        true
      );
    } else if (ui.step === 'dashboard') {
      html = dashboardHtml();
    } else {
      html = pinHtml();
    }
    el.innerHTML = html;
    bind(el);
  }

  function cardHtml(inner, withClose) {
    return (
      '<div class="modal-card" role="dialog" aria-modal="true" aria-label="Área dos Pais">' +
        inner +
        (withClose
          ? '<div class="modal-actions"><button type="button" class="secondary-big-btn" data-parent-close>FECHAR</button></div>'
          : '') +
      '</div>'
    );
  }

  // ---------------- PIN ----------------

  function pinTitle() {
    if (ui.step === 'setup') return 'Crie o PIN dos pais';
    if (ui.step === 'setup-confirm') return 'Repita o PIN';
    return 'Área dos Pais';
  }

  function pinSub() {
    if (ui.step === 'setup') return 'Escolha 4 números. Só você vai usar para ver o painel.';
    if (ui.step === 'setup-confirm') return 'Digite o mesmo PIN mais uma vez.';
    return 'Digite o PIN dos pais';
  }

  function pinHtml() {
    var dots = '';
    for (var i = 0; i < 4; i++) {
      dots += '<span class="pin-dot' + (i < ui.pin.length ? ' is-filled' : '') + '"></span>';
    }
    var keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Limpar', '0', '⌫'];
    var keypad = keys.map(function (k) {
      var act = k === 'Limpar' ? 'clear' : (k === '⌫' ? 'back' : 'digit');
      return (
        '<button type="button" class="pin-key' + (act !== 'digit' ? ' is-action' : '') + '" ' +
        'data-parent-pin-action="' + act + '" data-parent-pin-val="' + k + '"' +
        (ui.busy ? ' disabled' : '') + '>' + k + '</button>'
      );
    }).join('');
    return cardHtml(
      '<div class="modal-pin-header">' +
        '<h2 class="modal-title">' + esc(pinTitle()) + '</h2>' +
        '<p class="modal-sub">' + esc(pinSub()) + '</p>' +
      '</div>' +
      '<div class="pin-dots' + (ui.error ? ' gentle-shake' : '') + '">' + dots + '</div>' +
      (ui.error
        ? '<div class="form-error">' + esc(ui.error) + '</div>'
        : '<div class="form-error-spacer"></div>') +
      '<div class="pin-keypad">' + keypad + '</div>',
      true
    );
  }

  function pressDigit(d) {
    if (!ui || ui.busy || ui.pin.length >= 4) return;
    ui.error = '';
    ui.pin += d;
    if (ui.pin.length === 4) {
      submitPin();
    } else {
      render();
    }
  }

  function submitPin() {
    if (ui.step === 'setup') {
      ui.firstPin = ui.pin;
      ui.pin = '';
      ui.step = 'setup-confirm';
      render();
      return;
    }
    if (ui.step === 'setup-confirm') {
      if (ui.pin !== ui.firstPin) {
        ui.pin = '';
        ui.firstPin = '';
        ui.step = 'setup';
        ui.error = 'Os PINs não são iguais. Comece de novo.';
        render();
        return;
      }
      ui.busy = true;
      render();
      api('/api/parent/setup', { method: 'POST', body: { pin: ui.pin } }).then(function (res) {
        parentToken = res.token;
        loadDashboard();
      }, function (err) {
        failPin(err);
      });
      return;
    }
    ui.busy = true;
    render();
    api('/api/parent/unlock', { method: 'POST', body: { pin: ui.pin } }).then(function (res) {
      parentToken = res.token;
      loadDashboard();
    }, function (err) {
      failPin(err);
    });
  }

  function failPin(err) {
    if (!ui) return;
    if (window.AppAudio) window.AppAudio.playEffect('mismatch');
    ui.busy = false;
    ui.pin = '';
    ui.error = (err && err.message) || 'PIN incorreto.';
    if (ui.step === 'setup-confirm') ui.step = 'setup';
    render();
  }

  // ---------------- Dashboard ----------------

  function loadDashboard() {
    if (!ui) return;
    ui.step = 'loading';
    ui.busy = false;
    render();
    api('/api/parent/dashboard', { auth: true }).then(function (data) {
      if (!ui) return;
      ui.data = data;
      ui.step = 'dashboard';
      render();
    }, function (err) {
      if (!ui) return;
      if (err && err.status === 401) {
        parentToken = null;
        ui.step = 'pin';
        ui.pin = '';
        ui.error = '';
        render();
        return;
      }
      ui.step = 'error';
      ui.error = (err && err.message) || 'Não foi possível carregar o painel.';
      render();
    });
  }

  function findWord(wordId) {
    var words = window.AppWords || [];
    for (var i = 0; i < words.length; i++) {
      if (words[i].id === wordId) return words[i];
    }
    return null;
  }

  function modeTotal(modeId) {
    if (window.AppEngagement && window.AppEngagement.getEligibleWordsForMode) {
      return window.AppEngagement.getEligibleWordsForMode(modeId).length || 1;
    }
    if (modeId === 'mini-phrases') return (window.AppPhrases || []).length || 1;
    return (window.AppWords || []).length || 1;
  }

  function plural(n, one, many) {
    return n + ' ' + (n === 1 ? one : many);
  }

  function formatDay(iso) {
    var parts = String(iso || '').split('-');
    return parts.length === 3 ? parts[2] + '/' + parts[1] : '';
  }

  function formatDate(iso) {
    if (!iso) return 'nunca';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return 'nunca';
    return d.toLocaleDateString('pt-BR') + ' ' +
      d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  function profileHtml(p) {
    var totalWords = (window.AppWords || []).length;
    var avatar = (window.AppIllustrations && (window.AppIllustrations[p.avatar] || window.AppIllustrations.gato)) || '';

    var modesHtml = (window.AppEngagement ? window.AppEngagement.MODE_DEFS : []).map(function (m) {
      var count = (p.modes && p.modes[m.id]) || 0;
      var total = modeTotal(m.id);
      var pct = Math.min(100, Math.round((count / total) * 100));
      return (
        '<div class="parent-mode-row">' +
          '<span class="parent-mode-label">' + esc(m.icon) + ' ' + esc(m.shortLabel) + '</span>' +
          '<span class="parent-bar"><span class="parent-bar-fill" style="width:' + pct + '%;background:' + esc(m.color) + '"></span></span>' +
          '<span class="parent-mode-count">' + count + '/' + total + '</span>' +
        '</div>'
      );
    }).join('');

    var hardestHtml;
    if (p.hardest && p.hardest.length > 0) {
      hardestHtml = '<div class="parent-chips">' + p.hardest.map(function (h) {
        var w = findWord(h.wordId);
        var label = w ? w.word : h.wordId.toUpperCase();
        var detail = [];
        if (h.errors > 0) detail.push(plural(h.errors, 'erro', 'erros'));
        if (h.hints > 0) detail.push(plural(h.hints, 'dica', 'dicas'));
        return (
          '<span class="parent-chip"><strong class="case-sensitive">' + esc(label) + '</strong>' +
          '<small>' + esc(detail.join(' · ')) + '</small></span>'
        );
      }).join('') + '</div>';
    } else {
      hardestHtml = '<p class="parent-empty">Nenhuma dificuldade registrada ainda.</p>';
    }

    var weekly = p.weekly || [];
    var maxMastered = 1;
    for (var i = 0; i < weekly.length; i++) {
      if (weekly[i].mastered > maxMastered) maxMastered = weekly[i].mastered;
    }
    var weeklyHtml = weekly.map(function (w) {
      var pct = Math.round((w.mastered / maxMastered) * 100);
      return (
        '<div class="parent-week-col" title="Semana de ' + esc(formatDay(w.weekStart)) + '">' +
          '<span class="parent-week-num">' + w.mastered + '</span>' +
          '<span class="parent-week-bar"><span class="parent-week-fill" style="height:' + pct + '%"></span></span>' +
          '<span class="parent-week-label">' + esc(formatDay(w.weekStart)) + '</span>' +
          '<span class="parent-week-miss" title="Erros e dicas">' + (w.errors + w.hints) + '</span>' +
        '</div>'
      );
    }).join('');

    return (
      '<section class="parent-profile">' +
        '<header class="parent-profile-head">' +
          '<span class="parent-avatar">' + avatar + '</span>' +
          '<div>' +
            '<h3 class="parent-name">' + esc(p.name) + '</h3>' +
            '<p class="parent-meta">' + p.unlockedCount + ' de ' + totalWords + ' palavras · última atividade: ' + esc(formatDate(p.lastActive)) + '</p>' +
          '</div>' +
        '</header>' +
        '<h4 class="parent-h4">Palavras dominadas por modo</h4>' +
        '<div class="parent-modes">' + modesHtml + '</div>' +
        '<h4 class="parent-h4">Palavras com mais dificuldade</h4>' +
        hardestHtml +
        '<h4 class="parent-h4">Evolução semanal</h4>' +
        '<div class="parent-weekly">' + weeklyHtml + '</div>' +
        '<p class="parent-legend">Número no alto: novas conquistas na semana (palavra + modo). Número embaixo: erros e dicas. O histórico começa a ser contado a partir desta versão.</p>' +
      '</section>'
    );
  }

  function dashboardHtml() {
    var profiles = (ui.data && ui.data.profiles) || [];
    var body = profiles.length === 0
      ? '<p class="parent-empty">Nenhum perfil criado ainda.</p>'
      : profiles.map(profileHtml).join('');
    return (
      '<div class="modal-card parent-panel" role="dialog" aria-modal="true" aria-label="Painel de acompanhamento">' +
        '<h2 class="modal-title">Painel de acompanhamento</h2>' +
        body +
        '<div class="modal-actions">' +
          '<button type="button" class="secondary-big-btn" data-parent-lock>BLOQUEAR E SAIR</button>' +
        '</div>' +
      '</div>'
    );
  }

  // ---------------- Eventos ----------------

  function bind(root) {
    var closers = root.querySelectorAll('[data-parent-close]');
    for (var i = 0; i < closers.length; i++) {
      closers[i].addEventListener('click', function () {
        if (!ui || ui.busy) return;
        close();
      });
    }
    var lockBtn = root.querySelector('[data-parent-lock]');
    if (lockBtn) lockBtn.addEventListener('click', lockAndClose);

    var keys = root.querySelectorAll('[data-parent-pin-action]');
    for (var k = 0; k < keys.length; k++) {
      keys[k].addEventListener('click', function (e) {
        if (!ui || ui.busy) return;
        var act = e.currentTarget.getAttribute('data-parent-pin-action');
        if (act === 'digit') {
          pressDigit(e.currentTarget.getAttribute('data-parent-pin-val'));
        } else if (act === 'back') {
          ui.error = '';
          ui.pin = ui.pin.slice(0, -1);
          render();
        } else {
          ui.error = '';
          ui.pin = '';
          render();
        }
      });
    }
  }

  // Captura o teclado enquanto o painel está aberto (antes dos atalhos do jogo).
  document.addEventListener('keydown', function (e) {
    if (!ui) return;
    e.stopPropagation();
    if (e.key === 'Escape') {
      if (!ui.busy) close();
      return;
    }
    if (ui.step !== 'pin' && ui.step !== 'setup' && ui.step !== 'setup-confirm') return;
    if (/^[0-9]$/.test(e.key)) {
      pressDigit(e.key);
    } else if (e.key === 'Backspace' && !ui.busy) {
      ui.error = '';
      ui.pin = ui.pin.slice(0, -1);
      render();
    }
  }, true);

  function open() {
    if (!window.AppStorage || window.AppStorage.getMode() !== 'server') {
      ui = { step: 'offline', pin: '', error: '', busy: false };
      render();
      return;
    }
    ui = { step: 'loading', pin: '', firstPin: '', error: '', busy: false, data: null };
    render();

    if (parentToken) {
      loadDashboard();
      return;
    }
    api('/api/parent/status').then(function (res) {
      if (!ui) return;
      ui.step = res.configured ? 'pin' : 'setup';
      render();
    }, function (err) {
      if (!ui) return;
      ui.step = 'error';
      ui.error = (err && err.message) || 'Não foi possível falar com o servidor.';
      render();
    });
  }

  window.AppParent = { open: open, close: lockAndClose };
})();
