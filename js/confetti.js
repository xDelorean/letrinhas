(function () {
  'use strict';

  var COLORS = ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#FF9F1C', '#C77DFF', '#FF5D8F'];

  window.AppConfetti = {
    burst: function (originEl, opts) {
      var layer = document.getElementById('confetti-layer');
      if (!layer) return;

      var options = opts || {};
      var palette = Array.isArray(options.colors) && options.colors.length > 0 ? options.colors : COLORS;
      var starsOnly = !!options.starsOnly;
      var count = typeof options.count === 'number' && options.count > 0 ? options.count : 36;

      var cx = window.innerWidth / 2;
      var cy = window.innerHeight * 0.38;

      if (originEl && originEl.getBoundingClientRect) {
        var rect = originEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          cx = rect.left + rect.width / 2;
          cy = rect.top + rect.height / 2;
        }
      }

      for (var i = 0; i < count; i++) {
        var piece = document.createElement('div');
        var shape = starsOnly ? 'star' : (i % 3 === 0 ? 'circle' : (i % 3 === 1 ? 'star' : 'rect'));
        piece.className = 'confetti-piece confetti-' + shape;

        var angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        var dist = 90 + Math.random() * 190;
        var dx = Math.cos(angle) * dist;
        var dy = Math.sin(angle) * dist - 40;
        var rot = Math.round((Math.random() - 0.5) * 720) + 'deg';
        var size = (starsOnly ? 12 : 10) + Math.round(Math.random() * 8);

        piece.style.left = cx + 'px';
        piece.style.top = cy + 'px';
        piece.style.width = size + 'px';
        piece.style.height = (shape === 'rect' ? Math.round(size * 0.65) : size) + 'px';
        piece.style.backgroundColor = palette[i % palette.length];
        piece.style.setProperty('--dx', Math.round(dx) + 'px');
        piece.style.setProperty('--dy', Math.round(dy) + 'px');
        piece.style.setProperty('--rot', rot);
        piece.style.animationDelay = Math.round(Math.random() * 90) + 'ms';

        layer.appendChild(piece);

        (function (el) {
          window.setTimeout(function () {
            if (el.parentNode) el.parentNode.removeChild(el);
          }, 1450);
        })(piece);
      }
    }
  };
})();
