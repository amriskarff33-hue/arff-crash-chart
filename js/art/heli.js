/* =========================================================================
   AM RISK AND TRAINING — ARFF Crash Chart
   Helicopter plan-view schematic (training aid)
   -------------------------------------------------------------------------
   A simple, honest keep-out diagram: rotor disc, fuselage, tail rotor,
   and the approach note. Drawn from the rotor diameter in the record.
   ========================================================================= */

window.HELI = (function () {
  'use strict';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function plane(h) {
    var R = h.rotor || 11;            // rotor diameter, m
    var half = R / 2;
    var scale = 8;                    // px per metre
    var cx = 120, cy = 110;           // disc centre
    var discR = half * scale;
    var fusW = 2.6 * scale;           // fuselage width ~2.6 m
    var fusL = 4.6 * scale;           // visible cabin/tail length
    var tailL = (0.55 * R) * scale;   // tail boom to tail rotor
    var tailR = Math.max(0.16 * R * scale, 14);
    var x0 = cx - fusW / 2;
    var yTop = cy - fusL / 2;
    var keep = Math.round(discR + 0.5 * scale);

    return '<svg class="heli-art" viewBox="0 0 240 200" role="img" ' +
      'aria-label="Plan-view keep-out diagram for the ' + esc(h.name) + '">' +

      /* keep-out ring: disc radius + 0.5 m buffer */
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (discR + 0.5 * scale) + '" ' +
      'fill="none" stroke="#0d5f2e" stroke-width="1" stroke-dasharray="5 4" opacity=".8"/>' +
      '<text x="' + (cx + discR) + '" y="' + (cy - 10) + '" class="heli-art__lab" ' +
      'text-anchor="end">keep-out \u2248 ' + keep + ' m</text>' +

      /* rotor disc */
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + discR + '" fill="#0a2440" ' +
      'stroke="#2bc8ff" stroke-width="1.5"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + discR * 0.86 + '" fill="none" ' +
      'stroke="#17395f" stroke-width="1"/>' +
      '<line x1="' + (cx - discR) + '" y1="' + cy + '" x2="' + (cx + discR) + '" y2="' + cy +
      '" stroke="#2bc8ff" stroke-width="1" opacity=".6"/>' +
      '<line x1="' + cx + '" y1="' + (cy - discR) + '" x2="' + cx + '" y2="' + (cy + discR) +
      '" stroke="#2bc8ff" stroke-width="1" opacity=".6"/>' +
      '<text x="' + cx + '" y="' + (cy - 4) + '" class="heli-art__rot" text-anchor="middle">' +
      (h.blades || 4) + '-blade · R ' + (h.rotor || '') + ' m</text>' +

      /* mast */
      '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#d9a05d"/>' +

      /* fuselage */
      '<rect x="' + x0 + '" y="' + yTop + '" width="' + fusW + '" height="' + fusL + '" ' +
      'rx="6" fill="#0e2f52" stroke="#eaf1fb" stroke-width="1.5"/>' +
      '<text x="' + cx + '" y="' + (cy + 5) + '" class="heli-art__cab" text-anchor="middle">CABIN</text>' +

      /* nose direction */
      '<path d="M ' + cx + ' ' + (yTop - 14) + ' l 6 10 h -12 Z" fill="#ff6a2b"/>' +

      /* tail boom + tail rotor */
      '<line x1="' + cx + '" y1="' + (cy + fusL / 2) + '" x2="' + cx + '" y2="' +
      (cy + fusL / 2 + tailL * 0.9) + '" stroke="#eaf1fb" stroke-width="3"/>' +
      '<circle cx="' + cx + '" cy="' + (cy + fusL / 2 + tailL) + '" r="' + tailR + '" ' +
      'fill="none" stroke="#ff6a2b" stroke-width="1.5"/>' +
      '<circle cx="' + cx + '" cy="' + (cy + fusL / 2 + tailL) + '" r="' + tailR * 0.45 + '" ' +
      'fill="#0a2440" stroke="#ff6a2b" stroke-width="1"/>' +
      '<text x="' + (cx + tailR + 8) + '" y="' + (cy + fusL / 2 + tailL + 4) + '" ' +
      'class="heli-art__lab">tail rotor zone</text>' +

      /* approach note */
      '<text x="10" y="190" class="heli-art__note">Approach downhill side · ' +
      'never the uphill side · keep tools below waist level</text>' +
      '</svg>';
  }

  return { plane: plane };
})();