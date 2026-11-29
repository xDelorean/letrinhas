(function () {
  'use strict';

  var DRAG_THRESHOLD_PX = 6;
  var SNAP_MARGIN_PX = 28;

  window.AppDrag = {
    attach: function (opts) {
      var container = opts.container;
      var tileSelector = opts.tileSelector || '.tray-tile';
      var slotSelector = opts.slotSelector || '.word-slot:not(.slot-filled)';
      var onAttemptPlace = opts.onAttemptPlace;
      var onTapTile = opts.onTapTile;
      var onDragStart = opts.onDragStart;

      var activeState = null;

      function clearSlotHighlights() {
        var highlighted = container.querySelectorAll('.is-drag-over');
        for (var i = 0; i < highlighted.length; i++) {
          highlighted[i].classList.remove('is-drag-over');
        }
      }

      function findNearestEmptySlot(clientX, clientY) {
        var slots = container.querySelectorAll(slotSelector);
        var bestSlot = null;
        var bestDist = Infinity;

        for (var i = 0; i < slots.length; i++) {
          var slot = slots[i];
          if (slot.classList.contains('slot-filled')) continue;
          var rect = slot.getBoundingClientRect();
          if (
            clientX >= rect.left - SNAP_MARGIN_PX &&
            clientX <= rect.right + SNAP_MARGIN_PX &&
            clientY >= rect.top - SNAP_MARGIN_PX &&
            clientY <= rect.bottom + SNAP_MARGIN_PX
          ) {
            var cx = rect.left + rect.width / 2;
            var cy = rect.top + rect.height / 2;
            var dist = Math.hypot(clientX - cx, clientY - cy);
            if (dist < bestDist) {
              bestDist = dist;
              bestSlot = slot;
            }
          }
        }
        return bestSlot;
      }

      function cleanupDrag() {
        if (!activeState) return;
        if (activeState.ghost && activeState.ghost.parentNode) {
          activeState.ghost.parentNode.removeChild(activeState.ghost);
        }
        if (activeState.tile) {
          activeState.tile.classList.remove('is-dragging');
        }
        clearSlotHighlights();
        activeState = null;
      }

      function positionGhost(ghost, clientX, clientY) {
        ghost.style.left = clientX + 'px';
        ghost.style.top = clientY + 'px';
      }

      function createGhost(tile, clientX, clientY) {
        var rect = tile.getBoundingClientRect();
        var ghost = tile.cloneNode(true);
        ghost.classList.remove('is-dragging', 'hint-pulse', 'gentle-shake');
        ghost.classList.add('drag-ghost');
        ghost.style.width = rect.width + 'px';
        ghost.style.height = rect.height + 'px';
        positionGhost(ghost, clientX, clientY);
        document.body.appendChild(ghost);
        return ghost;
      }

      function handlePointerDown(e) {
        if (e.button !== undefined && e.button !== 0) return;
        var tile = e.target.closest ? e.target.closest(tileSelector) : null;
        if (!tile || !container.contains(tile)) return;
        if (tile.classList.contains('is-used') || tile.disabled) return;

        e.preventDefault();
        cleanupDrag();

        activeState = {
          pointerId: e.pointerId,
          tile: tile,
          startX: e.clientX,
          startY: e.clientY,
          dragging: false,
          ghost: null
        };

        if (tile.setPointerCapture) {
          try {
            tile.setPointerCapture(e.pointerId);
          } catch (err) {
            // Ignore if pointer capture isn't available
          }
        }
      }

      function handlePointerMove(e) {
        if (!activeState || e.pointerId !== activeState.pointerId) return;

        var dx = e.clientX - activeState.startX;
        var dy = e.clientY - activeState.startY;

        if (!activeState.dragging) {
          if (Math.hypot(dx, dy) <= DRAG_THRESHOLD_PX) return;
          activeState.dragging = true;
          activeState.tile.classList.add('is-dragging');
          activeState.ghost = createGhost(activeState.tile, e.clientX, e.clientY);
          if (typeof onDragStart === 'function') {
            onDragStart(activeState.tile);
          }
        }

        if (activeState.ghost) {
          positionGhost(activeState.ghost, e.clientX, e.clientY);
        }

        clearSlotHighlights();
        var hovered = findNearestEmptySlot(e.clientX, e.clientY);
        if (hovered) {
          hovered.classList.add('is-drag-over');
        }
      }

      function handlePointerUp(e) {
        if (!activeState || e.pointerId !== activeState.pointerId) return;

        var tile = activeState.tile;
        var wasDragging = activeState.dragging;
        var targetSlot = wasDragging ? findNearestEmptySlot(e.clientX, e.clientY) : null;

        if (tile.releasePointerCapture) {
          try {
            if (tile.hasPointerCapture && tile.hasPointerCapture(e.pointerId)) {
              tile.releasePointerCapture(e.pointerId);
            }
          } catch (err) {
            // Ignore
          }
        }

        cleanupDrag();

        if (e.preventDefault) e.preventDefault();

        if (!wasDragging) {
          if (typeof onTapTile === 'function') {
            onTapTile(tile);
          }
        } else if (targetSlot && typeof onAttemptPlace === 'function') {
          onAttemptPlace(tile, targetSlot);
        }
      }

      function handlePointerCancel(e) {
        if (!activeState || e.pointerId !== activeState.pointerId) return;
        cleanupDrag();
      }

      container.addEventListener('pointerdown', handlePointerDown);
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
      window.addEventListener('pointercancel', handlePointerCancel);

      return function destroy() {
        cleanupDrag();
        container.removeEventListener('pointerdown', handlePointerDown);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerup', handlePointerUp);
        window.removeEventListener('pointercancel', handlePointerCancel);
      };
    }
  };
})();
