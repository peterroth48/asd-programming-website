/* Character or Setting: simple drawn scenes for the settings that have no clear emoji.
   Plain SVG strings, drawn in code, so nothing is downloaded. Some scenes place one emoji. */
(function () {
  "use strict";
  var ASD = window.ASD = window.ASD || {};
  function svg(body) { return '<svg viewBox="0 0 140 96" aria-hidden="true">' + body + "</svg>"; }

  var S = {};
  S.pool = svg(
    '<rect x="6" y="10" width="128" height="50" rx="6" fill="#8FD3F0"/>' +
    '<path d="M10 30 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t8 0" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".7"/>' +
    '<text x="62" y="56" font-size="50" text-anchor="middle">🏊</text>' +
    '<rect x="2" y="52" width="136" height="42" rx="4" fill="#E9EEF2"/>' +
    '<rect x="2" y="52" width="136" height="7" rx="3" fill="#C9D3DA"/>' +
    '<g stroke="#B5C3CC" stroke-width="1"><path d="M2 72 H138 M2 84 H138"/><path d="M20 59 V94 M40 59 V94 M60 59 V94 M80 59 V94 M100 59 V94 M120 59 V94"/></g>' +
    '<g fill="none" stroke="#8A99A3" stroke-width="3" stroke-linecap="round"><path d="M108 76 V50 q0 -8 7 -8 q7 0 7 8"/><path d="M118 76 V50 q0 -8 7 -8 q7 0 7 8"/></g>');
  S.bedroom = svg(
    '<rect x="0" y="0" width="140" height="72" rx="6" fill="#F1E4D2"/><rect x="0" y="70" width="140" height="26" rx="4" fill="#C99B6B"/>' +
    '<rect x="12" y="12" width="32" height="32" rx="2" fill="#9ED4F2" stroke="#FFFFFF" stroke-width="3"/><path d="M28 12 V44 M12 28 H44" stroke="#FFFFFF" stroke-width="3"/>' +
    '<rect x="8" y="9" width="8" height="38" rx="2" fill="#E58C8C"/><rect x="40" y="9" width="8" height="38" rx="2" fill="#E58C8C"/>' +
    '<path d="M58 66 V36 q0 -8 8 -8 h44 q8 0 8 8 V66 Z" fill="#8A6240"/>' +
    '<rect x="52" y="54" width="72" height="14" rx="4" fill="#FFFFFF"/><ellipse cx="72" cy="52" rx="12" ry="6" fill="#FFFFFF" stroke="#D9D2C6"/>' +
    '<rect x="52" y="58" width="72" height="20" rx="4" fill="#5E8FD6"/>' +
    '<rect x="54" y="78" width="5" height="7" fill="#6B4A30"/><rect x="117" y="78" width="5" height="7" fill="#6B4A30"/>' +
    '<rect x="126" y="60" width="12" height="22" rx="2" fill="#A77B52"/><path d="M127 50 h10 l-2 -10 h-6 Z" fill="#F5C85A"/><rect x="131" y="50" width="2" height="10" fill="#6B4A30"/>');
  S.kitchen = svg(
    '<rect x="0" y="0" width="140" height="90" rx="6" fill="#E6EFE6"/><rect x="0" y="86" width="140" height="10" rx="3" fill="#B98B5E"/>' +
    '<rect x="6" y="8" width="90" height="24" rx="3" fill="#D2AD82"/><path d="M36 8 V32 M66 8 V32" stroke="#B48C62" stroke-width="2"/>' +
    '<rect x="6" y="56" width="90" height="30" rx="2" fill="#D2AD82"/><rect x="4" y="52" width="94" height="6" rx="2" fill="#8F9AA3"/>' +
    '<rect x="36" y="56" width="30" height="30" fill="#3E444A"/><rect x="40" y="64" width="22" height="16" rx="2" fill="#5C646B"/><rect x="42" y="60" width="18" height="2" fill="#AAB3BA"/>' +
    '<rect x="40" y="40" width="18" height="12" rx="2" fill="#C0453A"/><rect x="37" y="40" width="24" height="3" rx="1" fill="#9E352C"/>' +
    '<path d="M14 52 V42 q0 -5 6 -5 q5 0 5 5" fill="none" stroke="#8F9AA3" stroke-width="3"/>' +
    '<path d="M20 66 V76 M80 66 V76" stroke="#8F6A44" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="104" y="12" width="30" height="74" rx="4" fill="#FFFFFF" stroke="#C7CFD5" stroke-width="2"/><path d="M104 40 H134" stroke="#C7CFD5" stroke-width="2"/>' +
    '<path d="M128 22 V32 M128 48 V62" stroke="#8F9AA3" stroke-width="3" stroke-linecap="round"/>');
  S.library = (function () {
    var cols = ["#C0453A", "#2F6FDE", "#2E9E44", "#E0A030", "#7B5BB5", "#E07A5F", "#3A8F9A"];
    var books = "", shelves = "", n = 0;
    [6, 50, 94].forEach(function (x0) {
      [14, 36, 58].forEach(function (y) {
        var x = x0 + 3;
        while (x < x0 + 37) {
          var w = 3 + ((n * 7) % 3), h = 14 + ((n * 5) % 5);
          if (x + w > x0 + 37) break;
          books += '<rect x="' + x + '" y="' + (y + 18 - h) + '" width="' + w + '" height="' + h + '" fill="' + cols[n % cols.length] + '"/>';
          x += w + 1; n++;
        }
      });
    });
    [6, 50, 94].forEach(function (x0) {
      shelves += '<rect x="' + x0 + '" y="8" width="40" height="72" rx="2" fill="#8A6240"/><rect x="' + (x0 + 3) + '" y="11" width="34" height="66" fill="#5E4029"/>';
      [32, 54, 76].forEach(function (y) { shelves += '<rect x="' + x0 + '" y="' + y + '" width="40" height="3" fill="#8A6240"/>'; });
    });
    return svg('<rect x="0" y="0" width="140" height="84" rx="6" fill="#EFE7DA"/><rect x="0" y="80" width="140" height="16" rx="4" fill="#A9C3A0"/>' + shelves + books);
  })();
  S.campsite = svg(
    '<ellipse cx="70" cy="76" rx="68" ry="18" fill="#7BC96F"/>' +
    '<g stroke="#4E9A46" stroke-width="2" stroke-linecap="round"><path d="M14 78 l-2 -6 M16 78 l1 -7 M18 78 l3 -5"/><path d="M122 80 l-2 -6 M124 80 l1 -7 M126 80 l3 -5"/><path d="M60 88 l-2 -5 M62 88 l1 -6 M64 88 l3 -4"/></g>' +
    '<text x="52" y="78" font-size="54" text-anchor="middle">⛺</text>' +
    '<g transform="translate(106 72)"><path d="M-12 6 L12 -1 M-12 -1 L12 6" stroke="#7A5230" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M0 -24 C8 -14 10 -6 6 0 C4 3 -4 3 -6 0 C-10 -6 -6 -12 0 -24 Z" fill="#F28A2E"/>' +
    '<path d="M0 -12 C4 -7 4 -3 2 0 C1 1 -1 1 -2 0 C-4 -3 -3 -6 0 -12 Z" fill="#FFD24A"/></g>');
  S.farm = svg(
    '<rect x="0" y="0" width="140" height="70" rx="6" fill="#BFE3F5"/><circle cx="122" cy="16" r="9" fill="#F7CF4A"/>' +
    '<rect x="0" y="62" width="140" height="34" rx="4" fill="#86C76E"/><path d="M0 74 Q35 66 70 72 T140 70" fill="none" stroke="#6FB257" stroke-width="3"/>' +
    '<rect x="86" y="26" width="16" height="44" fill="#C9CDD1"/><path d="M86 26 q8 -12 16 0 Z" fill="#9EA6AD"/><path d="M86 38 H102 M86 50 H102" stroke="#AEB5BB" stroke-width="1.5"/>' +
    '<path d="M28 70 V38 L54 20 L80 38 V70 Z" fill="#C0392B"/><path d="M24 40 L54 18 L84 40" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/>' +
    '<rect x="42" y="46" width="24" height="24" fill="#8E2A20" stroke="#FFFFFF" stroke-width="2.5"/><path d="M42 46 L66 70 M66 46 L42 70 M54 46 V70" stroke="#FFFFFF" stroke-width="2"/>' +
    '<rect x="48" y="28" width="12" height="9" fill="#FFFFFF"/>' +
    '<g stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"><path d="M2 84 H26 M2 78 H26 M114 84 H138 M114 78 H138"/><path d="M6 74 V90 M16 74 V90 M26 74 V90 M118 74 V90 M128 74 V90 M138 74 V90"/></g>');
  S["living room"] = svg(
    '<rect width="140" height="70" rx="6" fill="#EADFF0"/><rect y="68" width="140" height="28" rx="4" fill="#B88A5E"/>' +
    '<rect x="96" y="10" width="34" height="28" rx="2" fill="#9ED4F2" stroke="#fff" stroke-width="3"/><path d="M113 10 V38" stroke="#fff" stroke-width="3"/>' +
    '<rect x="14" y="14" width="22" height="16" rx="1" fill="#F2C14E" stroke="#8A6240" stroke-width="2"/>' +
    '<ellipse cx="62" cy="84" rx="44" ry="7" fill="#D86F5A"/>' +
    '<rect x="26" y="44" width="72" height="18" rx="6" fill="#4F7FC9"/><rect x="22" y="52" width="80" height="18" rx="6" fill="#5E8FD6"/>' +
    '<rect x="18" y="48" width="10" height="22" rx="4" fill="#4F7FC9"/><rect x="96" y="48" width="10" height="22" rx="4" fill="#4F7FC9"/>' +
    '<rect x="26" y="70" width="4" height="6" fill="#5B3F28"/><rect x="94" y="70" width="4" height="6" fill="#5B3F28"/>' +
    '<rect x="118" y="46" width="3" height="28" fill="#6B4A30"/><path d="M112 46 h15 l-3 -10 h-9 Z" fill="#F5C85A"/><rect x="112" y="74" width="15" height="3" rx="1" fill="#6B4A30"/>');
  var table = function (x) {
    return '<g transform="translate(' + x + ' 0)">' +
      '<rect x="10" y="50" width="44" height="6" rx="2" fill="#fff"/><path d="M10 56 h44 l-4 12 h-36 Z" fill="#E0605A"/><rect x="30" y="56" width="4" height="26" fill="#5B3F28"/>' +
      '<ellipse cx="24" cy="49" rx="6" ry="2" fill="#E6E6E6"/><ellipse cx="42" cy="49" rx="6" ry="2" fill="#E6E6E6"/>' +
      '<path d="M4 82 V58 M4 70 h8 v12" stroke="#5B3F28" stroke-width="3" fill="none"/><path d="M60 82 V58 M60 70 h-8 v12" stroke="#5B3F28" stroke-width="3" fill="none"/></g>';
  };
  S.restaurant = svg(
    '<rect width="140" height="66" rx="6" fill="#F4E3C8"/><rect y="64" width="140" height="32" rx="4" fill="#A9774E"/>' +
    '<path d="M0 64 H140" stroke="#8A6240" stroke-width="2"/>' +
    '<rect x="50" y="8" width="40" height="22" rx="3" fill="#9ED4F2" stroke="#fff" stroke-width="3"/>' +
    '<g fill="#F7CF4A"><circle cx="20" cy="14" r="5"/><circle cx="120" cy="14" r="5"/></g><path d="M20 0 V9 M120 0 V9" stroke="#6B4A30" stroke-width="1.5"/>' +
    table(0) + table(76));
  S["amusement park"] = svg(
    '<rect width="140" height="72" rx="6" fill="#BFE3F5"/><rect y="68" width="140" height="28" rx="4" fill="#86C76E"/>' +
    '<circle cx="20" cy="14" r="6" fill="#fff" opacity=".9"/><circle cx="28" cy="13" r="7" fill="#fff" opacity=".9"/>' +
    '<g transform="translate(46 40)"><circle r="28" fill="none" stroke="#C0453A" stroke-width="3"/>' +
    '<g stroke="#C0453A" stroke-width="1.5"><path d="M-28 0 H28 M0 -28 V28 M-20 -20 L20 20 M20 -20 L-20 20"/></g>' +
    '<g fill="#F7CF4A"><circle cx="0" cy="-28" r="4"/><circle cx="28" cy="0" r="4"/><circle cx="0" cy="28" r="4"/><circle cx="-28" cy="0" r="4"/><circle cx="20" cy="20" r="4" fill="#2F6FDE"/><circle cx="-20" cy="-20" r="4" fill="#2F6FDE"/><circle cx="20" cy="-20" r="4" fill="#2E9E44"/><circle cx="-20" cy="20" r="4" fill="#2E9E44"/></g>' +
    '<path d="M-12 40 L0 0 L12 40" fill="none" stroke="#7A5230" stroke-width="3"/></g>' +
    '<path d="M80 70 C88 20 100 20 106 46 C112 66 120 30 136 24" fill="none" stroke="#7B5BB5" stroke-width="3"/>' +
    '<g stroke="#7B5BB5" stroke-width="1.5"><path d="M86 70 V44 M96 70 V28 M106 70 V46 M116 70 V44 M126 70 V30"/></g>' +
    '<path d="M100 84 l10 -14 l10 14 Z" fill="#E0A030"/><path d="M110 70 V64" stroke="#C0453A" stroke-width="2"/><path d="M110 64 l6 2 l-6 2" fill="#C0453A"/>');
  S["construction site"] = svg(
    '<rect width="140" height="70" rx="6" fill="#BFE3F5"/><rect y="66" width="140" height="30" rx="4" fill="#C79B6A"/>' +
    '<ellipse cx="30" cy="80" rx="18" ry="6" fill="#A97E52"/>' +
    '<g stroke="#E0A030" stroke-width="3" fill="none"><rect x="58" y="30" width="44" height="38"/><path d="M58 49 H102 M80 30 V68 M58 30 L80 49 L102 30 M58 49 L80 68 L102 49"/></g>' +
    '<g stroke="#E0A030" stroke-width="3"><path d="M18 68 V10"/><path d="M10 10 H120"/><path d="M18 22 L30 10 M18 34 L42 10"/></g>' +
    '<path d="M110 10 V30" stroke="#555" stroke-width="1.5"/><rect x="104" y="30" width="12" height="6" fill="#8F9AA3"/>' +
    '<rect x="12" y="62" width="12" height="6" fill="#8F9AA3"/>' +
    '<g fill="#F28A2E"><path d="M116 84 l5 -14 l5 14 Z"/><path d="M128 86 l5 -14 l5 14 Z"/></g><g fill="#fff"><rect x="118" y="78" width="6" height="2"/><rect x="130" y="80" width="6" height="2"/></g>');
  S.airport = svg(
    '<rect width="140" height="70" rx="6" fill="#BFE3F5"/><rect y="62" width="140" height="34" rx="4" fill="#9AA5AD"/>' +
    '<path d="M0 84 H140" stroke="#fff" stroke-width="2" stroke-dasharray="8 6"/>' +
    '<rect x="104" y="14" width="10" height="48" fill="#C9CDD1"/><path d="M98 14 h22 l-3 -10 h-16 Z" fill="#5C8FB8"/>' +
    '<path d="M10 62 V38 Q50 22 92 38 V62 Z" fill="#E9EEF2" stroke="#B5C3CC" stroke-width="2"/>' +
    '<g fill="#7FB8E0"><rect x="18" y="42" width="10" height="16"/><rect x="32" y="38" width="10" height="20"/><rect x="46" y="36" width="10" height="22"/><rect x="60" y="38" width="10" height="20"/><rect x="74" y="42" width="10" height="16"/></g>' +
    '<text x="122" y="30" font-size="16" text-anchor="middle">✈️</text>');
  S.zoo = svg(
    '<rect width="140" height="70" rx="6" fill="#BFE3F5"/><rect y="60" width="140" height="36" rx="4" fill="#86C76E"/>' +
    '<path d="M58 96 Q66 74 70 60 L76 60 Q80 74 90 96 Z" fill="#E3CFA4"/>' +
    '<g fill="#4E9A46"><circle cx="14" cy="40" r="12"/><circle cx="126" cy="38" r="13"/></g><g fill="#7A5230"><rect x="12" y="50" width="4" height="14"/><rect x="124" y="50" width="4" height="14"/></g>' +
    '<g stroke="#8A6240" stroke-width="2"><path d="M4 70 H54 M4 78 H54 M94 70 H136 M94 78 H136"/><path d="M8 66 V84 M18 66 V84 M28 66 V84 M38 66 V84 M48 66 V84 M98 66 V84 M108 66 V84 M118 66 V84 M128 66 V84"/></g>' +
    '<path d="M50 60 V24 M98 60 V24" stroke="#7A5230" stroke-width="5"/>' +
    '<path d="M46 26 Q74 6 102 26" fill="none" stroke="#7A5230" stroke-width="6"/>' +
    '<text x="74" y="28" font-size="11" font-weight="700" fill="#7A5230" text-anchor="middle" font-family="sans-serif">ZOO</text>' +
    '<text x="30" y="64" font-size="18" text-anchor="middle">🦒</text><text x="112" y="72" font-size="14" text-anchor="middle">🐘</text>');
  S.classroom = svg(
    '<rect width="140" height="64" rx="6" fill="#F1EBDD"/><rect y="62" width="140" height="34" rx="4" fill="#CFB28A"/>' +
    '<rect x="24" y="8" width="70" height="34" rx="2" fill="#2F5D4A" stroke="#8A6240" stroke-width="3"/>' +
    '<text x="44" y="30" font-size="12" fill="#fff" font-family="sans-serif">A B C</text><text x="72" y="36" font-size="9" fill="#fff" font-family="sans-serif">1+1</text>' +
    '<circle cx="114" cy="16" r="8" fill="#fff" stroke="#555" stroke-width="2"/><path d="M114 16 V11 M114 16 H118" stroke="#555" stroke-width="1.5"/>' +
    '<rect x="104" y="30" width="22" height="16" fill="#F2C14E"/><rect x="104" y="30" width="22" height="4" fill="#2F6FDE"/>' +
    '<g fill="#E0A030"><rect x="8" y="66" width="30" height="5" rx="1"/><rect x="55" y="66" width="30" height="5" rx="1"/><rect x="102" y="66" width="30" height="5" rx="1"/>' +
    '<rect x="0" y="80" width="34" height="6" rx="1"/><rect x="53" y="80" width="34" height="6" rx="1"/><rect x="106" y="80" width="34" height="6" rx="1"/></g>' +
    '<g stroke="#6B6F76" stroke-width="2"><path d="M12 71 V78 M34 71 V78 M59 71 V78 M81 71 V78 M106 71 V78 M128 71 V78 M4 86 V94 M30 86 V94 M57 86 V94 M83 86 V94 M110 86 V94 M136 86 V94"/></g>');
  S.field = svg(
    '<rect width="140" height="60" rx="6" fill="#BFE3F5"/><circle cx="118" cy="16" r="9" fill="#F7CF4A"/>' +
    '<path d="M0 52 Q30 38 60 48 T140 44 V60 H0 Z" fill="#8CBF6A"/>' +
    '<g fill="#4E9A46"><circle cx="30" cy="38" r="7"/></g><rect x="29" y="42" width="2" height="8" fill="#7A5230"/>' +
    '<rect y="56" width="140" height="40" rx="4" fill="#E6C25A"/>' +
    '<g stroke="#C9A23A" stroke-width="2"><path d="M0 64 Q70 58 140 64 M0 74 Q70 68 140 74 M0 86 Q70 80 140 86"/></g>' +
    '<g stroke="#B88A2E" stroke-width="1.5" stroke-linecap="round"><path d="M10 96 V82 M18 96 V80 M26 96 V83 M118 96 V82 M126 96 V80 M134 96 V83"/></g>' +
    '<g stroke="#fff" stroke-width="2"><path d="M70 60 H104 M70 66 H104 M74 56 V70 M86 56 V70 M98 56 V70"/></g>');
  S.playground = svg(
    '<rect width="140" height="70" rx="6" fill="#BFE3F5"/><circle cx="124" cy="14" r="8" fill="#F7CF4A"/>' +
    '<rect y="64" width="140" height="32" rx="4" fill="#86C76E"/><ellipse cx="70" cy="82" rx="62" ry="10" fill="#D9B27C"/>' +
    '<g fill="#4E9A46"><circle cx="128" cy="40" r="12"/></g><rect x="126" y="48" width="4" height="18" fill="#7A5230"/>' +
    '<g stroke="#C0453A" stroke-width="3" stroke-linecap="round"><path d="M8 82 L20 24 L32 82 M56 82 L68 24 L80 82 M20 24 H68"/></g>' +
    '<g stroke="#555" stroke-width="1.5"><path d="M34 24 V60 M42 24 V60 M48 24 V58 M56 24 V58"/></g>' +
    '<rect x="32" y="60" width="12" height="3" rx="1" fill="#2F6FDE"/><rect x="46" y="58" width="12" height="3" rx="1" fill="#2F6FDE"/>' +
    '<g stroke="#8F9AA3" stroke-width="2.5"><path d="M92 84 V36 M100 84 V36 M92 48 H100 M92 60 H100 M92 72 H100"/></g>' +
    '<rect x="88" y="34" width="16" height="4" rx="1" fill="#E0A030"/>' +
    '<path d="M102 36 Q110 40 114 60 Q118 80 128 84" fill="none" stroke="#E0A030" stroke-width="6" stroke-linecap="round"/>');

  ASD.characterSettingScenes = S;
})();
