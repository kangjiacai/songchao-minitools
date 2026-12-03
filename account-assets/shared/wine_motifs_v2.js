/* 宋朝酒事插画 v2：与小工具 motifs.js 同一套画法（内联 SVG、细线、渐变、暖米/藕粉/青碧/驼色） */
(function () {
  var INK = '#3E4852', ROSE = '#C996A0', BLUSH = '#ECCECE', CREAM = '#F7F2EA', SAND = '#D6BEA0', GOLD = '#D6AA78';
  var CEL = '#5D7F7B';
  function r1(n) { return Math.round(n * 100) / 100; }
  function stopsStr(stops) {
    var s = '';
    for (var i = 0; i < stops.length; i++) s += '<stop offset="' + stops[i][0] + '" stop-color="' + stops[i][1] + '"' + (stops[i][2] !== undefined ? ' stop-opacity="' + stops[i][2] + '"' : '') + '/>';
    return s;
  }
  function ctx(p) {
    var defs = [], seen = {};
    var c = {
      p: p,
      lg: function (n, x1, y1, x2, y2, stops) {
        if (!seen[n]) { seen[n] = 1; defs.push('<linearGradient id="' + p + n + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '">' + stopsStr(stops) + '</linearGradient>'); }
        return 'url(#' + p + n + ')';
      },
      rg: function (n, cx, cy, r, stops) {
        if (!seen[n]) { seen[n] = 1; defs.push('<radialGradient id="' + p + n + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '">' + stopsStr(stops) + '</radialGradient>'); }
        return 'url(#' + p + n + ')';
      },
      raw: function (n, str) { if (!seen[n]) { seen[n] = 1; defs.push(str); } return 'url(#' + p + n + ')'; },
      wrap: function (vb, body) {
        return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs>' + defs.join('') + '</defs>' + body + '</svg>';
      }
    };
    return c;
  }
  function petal(len, w) {
    return 'M0 0 C ' + r1(-w) + ' ' + r1(-len * 0.28) + ' ' + r1(-w * 1.1) + ' ' + r1(-len * 0.82) + ' 0 ' + r1(-len) +
      ' C ' + r1(w * 1.1) + ' ' + r1(-len * 0.82) + ' ' + r1(w) + ' ' + r1(-len * 0.28) + ' 0 0Z';
  }
  function blossom(x, y, r, fill, stroke, core) {
    var s = '<g transform="translate(' + x + ' ' + y + ')">';
    for (var i = 0; i < 5; i++) s += '<circle cx="0" cy="' + r1(-r * 0.62) + '" r="' + r1(r * 0.52) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + r1(Math.max(0.5, r * 0.07)) + '" transform="rotate(' + (i * 72) + ')"/>';
    s += '<circle r="' + r1(r * 0.24) + '" fill="' + (core || GOLD) + '"/>';
    s += '<circle r="' + r1(r * 0.34) + '" fill="none" stroke="' + (core || GOLD) + '" stroke-width="0.5" stroke-dasharray="0.8 1.4"/>';
    return s + '</g>';
  }
  function fall(x, y, rot, sc, fill) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + sc + ')"><path d="' + petal(28, 11) + '" fill="' + (fill || '#F3C2CA') + '" stroke="#C27E8B" stroke-width="1"/></g>';
  }
  function steam(x, y, h, w) {
    var d = 'M' + x + ' ' + y + ' C ' + (x - w) + ' ' + (y - h * 0.3) + ' ' + (x + w) + ' ' + (y - h * 0.6) + ' ' + x + ' ' + (y - h);
    return '<path d="' + d + '" fill="none" stroke="#5E8584" stroke-width="4.6" stroke-opacity="0.12" stroke-linecap="round"/>' +
      '<path d="' + d + '" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-opacity="0.9" stroke-linecap="round"/>';
  }
  function disc(c, c1, c2) {
    var p = c.p;
    c.rg('dbg', '50%', '36%', '78%', [[0, c1], [1, c2]]);
    return '<circle cx="120" cy="120" r="111" fill="' + SAND + '" opacity="0.55"/>' +
      '<circle cx="120" cy="120" r="108" fill="url(#' + p + 'dbg)"/>' +
      '<circle cx="120" cy="120" r="102" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="0.9"/>' +
      '<circle cx="120" cy="120" r="96" fill="none" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="0.6" stroke-dasharray="1 4"/>';
  }
  function celGrad(c) { return c.lg('cel', 0, 0, 1, 0, [[0, '#C3DAD5'], [0.35, '#F2F8F5'], [0.7, '#C9DED9'], [1, '#98B8B3']]); }

  /* ---- 台盏：盏托 + 小酒盏（盏中是淡琥珀色的酒） ---- 局部坐标 100x76 */
  function taiZhan(c) {
    var tray = c.lg('tray', 0, 0, 0, 1, [[0, '#EFE0C4'], [1, '#C7A87E']]);
    var bowl = c.lg('bowl', 0, 0, 0, 1, [[0, '#FBF8F1'], [0.55, '#EDEBDF'], [1, '#BFD3CF']]);
    var side = c.lg('bowlside', 0, 0, 1, 0, [[0, '#FFFFFF', 0.55], [0.35, '#FFFFFF', 0], [0.8, '#6E9694', 0], [1, '#6E9694', 0.28]]);
    var wine = c.lg('wine', 0, 0, 0, 1, [[0, '#EDD39A'], [1, '#D7AE66']]);
    var s = '';
    s += '<ellipse cx="50" cy="71" rx="42" ry="4" fill="' + INK + '" opacity="0.1"/>';
    s += '<path d="M8 58 C8 54 30 52 50 52 C70 52 92 54 92 58 L90 62 C88 67 70 70 50 70 C30 70 12 67 10 62 Z" fill="' + tray + '" stroke="#8A6E4E" stroke-width="0.9" stroke-linejoin="round"/>';
    s += '<ellipse cx="50" cy="58" rx="36" ry="5.6" fill="#F3E7CE" stroke="#B3946A" stroke-width="0.7"/>';
    s += '<ellipse cx="50" cy="58" rx="29" ry="3.8" fill="none" stroke="#C9AB7E" stroke-width="0.5" stroke-dasharray="1 1.8"/>';
    s += '<path d="M14 63 C26 68 74 68 86 63" fill="none" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="0.7"/>';
    s += '<ellipse cx="50" cy="56" rx="13" ry="2.4" fill="#D6CDB9" stroke="#8C8470" stroke-width="0.7"/>';
    var bp = 'M20 28 C22 46 38 57 50 57 C62 57 78 46 80 28 Z';
    s += '<path d="' + bp + '" fill="' + bowl + '" stroke="' + INK + '" stroke-width="1" stroke-linejoin="round"/>';
    s += '<path d="' + bp + '" fill="' + side + '"/>';
    for (var i = -3; i <= 3; i++) s += '<path d="M' + r1(50 + i * 8) + ' 34 Q' + r1(50 + i * 5.4) + ' 46 ' + r1(50 + i * 2.6) + ' 54" fill="none" stroke="#9FB5AE" stroke-opacity="0.5" stroke-width="0.5"/>';
    s += '<ellipse cx="50" cy="28" rx="30" ry="6.6" fill="#F4EFE4" stroke="' + INK + '" stroke-width="1"/>';
    s += '<ellipse cx="50" cy="28" rx="28.4" ry="5.8" fill="none" stroke="' + GOLD + '" stroke-width="0.8"/>';
    s += '<ellipse cx="50" cy="28.6" rx="25" ry="4.8" fill="' + wine + '" stroke="#B88F4A" stroke-width="0.5"/>';
    s += '<path d="M32 28 C40 26 48 30 58 27.6 C64 26.6 68 28 72 27" fill="none" stroke="#FFF3CF" stroke-width="0.9" stroke-linecap="round" stroke-opacity="0.8"/>';
    s += '<g transform="translate(60 29) scale(1 0.42)">' + blossom(0, 0, 4, '#F6D5DA', '#C27E8B') + '</g>';
    s += '<path d="M24 32 C27 44 34 52 42 55" fill="none" stroke="#FFFFFF" stroke-opacity="0.8" stroke-width="1.4" stroke-linecap="round"/>';
    return s;
  }

  /* ---- 玉壶春瓶：局部坐标 60x114 ---- */
  function yuhuchun(c) {
    var g = celGrad(c);
    var s = '';
    s += '<ellipse cx="30" cy="112" rx="26" ry="3.6" fill="' + INK + '" opacity="0.1"/>';
    s += '<path d="M18 104 L16 110 C16 113 44 113 44 110 L42 104 Z" fill="#E4EFEA" stroke="' + CEL + '" stroke-width="0.9" stroke-linejoin="round"/>';
    var b = 'M20 8 L40 8 C38 15 34 19 34 31 C34 45 54 53 54 77 C54 95 42 105 30 105 C18 105 6 95 6 77 C6 53 26 45 26 31 C26 19 22 15 20 8 Z';
    s += '<path d="' + b + '" fill="' + g + '" stroke="' + CEL + '" stroke-width="1" stroke-linejoin="round"/>';
    s += '<ellipse cx="30" cy="8" rx="10" ry="2.4" fill="#E3EFEA" stroke="' + CEL + '" stroke-width="0.8"/>';
    s += '<ellipse cx="30" cy="8" rx="6.2" ry="1.2" fill="#7FA09B"/>';
    s += '<path d="M26.4 36 C28 38 32 38 33.6 36" fill="none" stroke="#7FA3A0" stroke-width="0.7" stroke-opacity="0.7"/>';
    s += '<path d="M9 74 C18 82 42 82 51 74" fill="none" stroke="#7FA3A0" stroke-width="0.7" stroke-opacity="0.75"/>';
    s += '<path d="M8 90 C18 96 42 96 52 90" fill="none" stroke="#7FA3A0" stroke-width="0.6" stroke-opacity="0.6"/>';
    // 缠枝青花式小纹
    s += '<path d="M14 66 C20 58 26 62 30 60 C34 58 40 54 46 60" fill="none" stroke="#6E9694" stroke-width="0.7" stroke-opacity="0.8"/>';
    s += '<path d="M22 62 C20 58 22 56 25 57 M38 58 C40 54 43 54 44 57" fill="none" stroke="#6E9694" stroke-width="0.6" stroke-opacity="0.8"/>';
    s += blossom(30, 66, 5.2, '#F4CBD1', '#C27E8B');
    s += '<path d="M13 74 C12 86 15 96 20 101" fill="none" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="2" stroke-linecap="round"/>';
    return s;
  }

  /* ---- 注子 + 注碗（温酒套组）：局部坐标 240x232 ---- */
  function zhuziSet(c, opt) {
    opt = opt || {};
    var g = celGrad(c);
    var bowlG = c.lg('zbowl', 0, 0, 1, 0, [[0, '#B9D2CD'], [0.3, '#EEF5F1'], [0.62, '#D3E4DF'], [1, '#8FB1AC']]);
    var water = c.lg('zwater', 0, 0, 0, 1, [[0, '#C6DEDD'], [1, '#E3F0EE']]);
    var s = '';
    s += '<ellipse cx="120" cy="226" rx="94" ry="7" fill="' + INK + '" opacity="0.1"/>';
    // 圈足
    s += '<path d="M92 206 L88 220 C88 225 152 225 152 220 L148 206 Z" fill="#DCEAE5" stroke="' + CEL + '" stroke-width="1" stroke-linejoin="round"/>';
    // 碗内
    s += '<ellipse cx="120" cy="140" rx="80" ry="15" fill="#DDEAE6" stroke="' + CEL + '" stroke-width="1.1"/>';
    s += '<ellipse cx="120" cy="142" rx="72" ry="11.6" fill="' + water + '" stroke="#8DB0AE" stroke-width="0.7"/>';
    s += '<path d="M62 142 C70 139 78 145 88 142 M150 141 C160 138 168 144 178 141 M84 148 C94 150 104 147 112 149" fill="none" stroke="#FFFFFF" stroke-opacity="0.8" stroke-width="1.1" stroke-linecap="round"/>';
    // 注子：流 (后)
    s += '<path d="M146 116 C170 112 184 90 189 58 L196 56 C196 94 178 130 150 138 Z" fill="' + g + '" stroke="' + CEL + '" stroke-width="1.1" stroke-linejoin="round"/>';
    s += '<ellipse cx="192.4" cy="56.4" rx="4.4" ry="1.7" transform="rotate(-8 192.4 56.4)" fill="#E3EFEA" stroke="' + CEL + '" stroke-width="0.8"/>';
    s += '<path d="M152 118 C172 110 183 92 188 66" fill="none" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.2" stroke-linecap="round"/>';
    // 柄
    s += '<path d="M104 48 C62 36 50 94 82 116" fill="none" stroke="' + CEL + '" stroke-width="10" stroke-linecap="round"/>';
    s += '<path d="M104 48 C62 36 50 94 82 116" fill="none" stroke="#DCEBE6" stroke-width="7.6" stroke-linecap="round"/>';
    s += '<path d="M101 45 C70 38 58 80 76 106" fill="none" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="1.3" stroke-linecap="round"/>';
    s += '<circle cx="104" cy="48" r="3.4" fill="#E7C985" stroke="#A8793A" stroke-width="0.7"/>';
    // 注子身
    var b = 'M104 54 C104 63 90 69 82 88 C72 110 80 140 96 164 L98 180 L138 180 L140 164 C156 140 164 110 154 88 C146 69 132 63 132 54 Z';
    s += '<path d="' + b + '" fill="' + g + '" stroke="' + CEL + '" stroke-width="1.2" stroke-linejoin="round"/>';
    s += '<path d="M118 66 C96 88 96 140 112 176 M118 66 C118 96 118 140 118 176 M118 66 C140 88 140 140 124 176" fill="none" stroke="#7FA3A0" stroke-opacity="0.55" stroke-width="0.8"/>';
    s += '<path d="M103 59 C112 63 124 63 133 59 M101 64 C112 68 124 68 135 64" fill="none" stroke="#7FA3A0" stroke-opacity="0.7" stroke-width="0.8"/>';
    s += '<path d="M82 98 C100 108 136 108 154 98" fill="none" stroke="' + GOLD + '" stroke-width="1" stroke-opacity="0.9"/>';
    s += '<path d="M81 104 C100 114 136 114 155 104" fill="none" stroke="#7FA3A0" stroke-opacity="0.5" stroke-width="0.6"/>';
    s += blossom(118, 126, 8.4, '#F4CBD1', '#C27E8B');
    s += '<path d="M104 128 C100 128 97 132 98 136 M132 126 C137 126 140 130 139 135" fill="none" stroke="#7FA3A0" stroke-width="0.7" stroke-opacity="0.6"/>';
    s += '<path d="M92 96 C86 112 90 134 98 154" fill="none" stroke="#FFFFFF" stroke-opacity="0.9" stroke-width="2.6" stroke-linecap="round"/>';
    // 口与盖
    s += '<ellipse cx="118" cy="52" rx="18" ry="4.6" fill="#E3EFEA" stroke="' + CEL + '" stroke-width="1"/>';
    s += '<path d="M103 50 C103 38 111 31 118 31 C125 31 133 38 133 50 Z" fill="' + g + '" stroke="' + CEL + '" stroke-width="1" stroke-linejoin="round"/>';
    s += '<path d="M108 48 C108 40 112 35 116 34" fill="none" stroke="#FFFFFF" stroke-opacity="0.9" stroke-width="1.2" stroke-linecap="round"/>';
    s += '<circle cx="118" cy="27" r="4.4" fill="#F2E1B0" stroke="#A8793A" stroke-width="0.8"/><circle cx="118" cy="27" r="1.6" fill="#D6AA78"/>';
    // 注碗前沿
    s += '<path d="M40 140 A80 15 0 0 0 200 140 C200 180 156 210 120 210 C84 210 40 180 40 140 Z" fill="' + bowlG + '" stroke="' + CEL + '" stroke-width="1.3" stroke-linejoin="round"/>';
    s += '<clipPath id="' + c.p + 'zclip"><path d="M40 140 A80 15 0 0 0 200 140 C200 180 156 210 120 210 C84 210 40 180 40 140 Z"/></clipPath>';
    s += '<g clip-path="url(#' + c.p + 'zclip)">';
    for (var k = -3; k <= 3; k++) {
      var cx = 120 + k * 29;
      s += '<path d="M' + (cx - 14) + ' 224 C' + (cx - 15) + ' 198 ' + (cx - 6) + ' 172 ' + cx + ' 160 C' + (cx + 6) + ' 172 ' + (cx + 15) + ' 198 ' + (cx + 14) + ' 224" fill="#FFFFFF" fill-opacity="0.22" stroke="#7FA3A0" stroke-opacity="0.75" stroke-width="0.9"/>';
      s += '<path d="M' + (cx - 7) + ' 224 C' + (cx - 7) + ' 204 ' + (cx - 3) + ' 184 ' + cx + ' 174 C' + (cx + 3) + ' 184 ' + (cx + 7) + ' 204 ' + (cx + 7) + ' 224" fill="none" stroke="#7FA3A0" stroke-opacity="0.45" stroke-width="0.6"/>';
    }
    s += '<path d="M30 154 C70 172 170 172 210 154" fill="none" stroke="' + GOLD + '" stroke-width="0.9" stroke-opacity="0.9"/>';
    s += '</g>';
    s += '<path d="M40 140 A80 15 0 0 0 200 140" fill="none" stroke="' + CEL + '" stroke-width="1.5"/>';
    s += '<path d="M44 142 A76 12.4 0 0 0 196 142" fill="none" stroke="' + GOLD + '" stroke-width="1"/>';
    s += '<path d="M52 150 C56 172 70 192 88 202" fill="none" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="2.4" stroke-linecap="round"/>';
    if (!opt.nosteam) s += steam(64, 130, 36, 6) + steam(176, 128, 42, 7);
    s += fall(86, 146, 70, 0.28, '#F8D6DA') + fall(150, 148, -30, 0.24);
    return s;
  }

  /* ---- 注子单件（不带注碗），局部坐标 240x190，壶底在 y=186 ---- */
  function ewerSolo(c) {
    var g = celGrad(c);
    var s = '';
    s += '<path d="M146 120 C170 116 184 94 189 62 L196 60 C196 98 178 134 150 142 Z" fill="' + g + '" stroke="' + CEL + '" stroke-width="1.1" stroke-linejoin="round"/>';
    s += '<ellipse cx="192.4" cy="60.4" rx="4.4" ry="1.7" transform="rotate(-8 192.4 60.4)" fill="#E3EFEA" stroke="' + CEL + '" stroke-width="0.8"/>';
    s += '<path d="M152 122 C172 114 183 96 188 70" fill="none" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.2" stroke-linecap="round"/>';
    s += '<path d="M104 52 C62 40 50 98 82 120" fill="none" stroke="' + CEL + '" stroke-width="10" stroke-linecap="round"/>';
    s += '<path d="M104 52 C62 40 50 98 82 120" fill="none" stroke="#DCEBE6" stroke-width="7.6" stroke-linecap="round"/>';
    s += '<path d="M101 49 C70 42 58 84 76 110" fill="none" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="1.3" stroke-linecap="round"/>';
    s += '<circle cx="104" cy="52" r="3.4" fill="#E7C985" stroke="#A8793A" stroke-width="0.7"/>';
    s += '<path d="M100 184 L98 190 C98 193 138 193 138 190 L136 184 Z" fill="#DCEAE5" stroke="' + CEL + '" stroke-width="1" stroke-linejoin="round"/>';
    var b = 'M104 58 C104 67 90 73 82 92 C72 114 80 144 96 168 L98 186 L138 186 L140 168 C156 144 164 114 154 92 C146 73 132 67 132 58 Z';
    s += '<path d="' + b + '" fill="' + g + '" stroke="' + CEL + '" stroke-width="1.2" stroke-linejoin="round"/>';
    s += '<path d="M118 70 C96 92 96 144 112 182 M118 70 C118 100 118 144 118 182 M118 70 C140 92 140 144 124 182" fill="none" stroke="#7FA3A0" stroke-opacity="0.55" stroke-width="0.8"/>';
    s += '<path d="M103 63 C112 67 124 67 133 63 M101 68 C112 72 124 72 135 68" fill="none" stroke="#7FA3A0" stroke-opacity="0.7" stroke-width="0.8"/>';
    s += '<path d="M82 102 C100 112 136 112 154 102" fill="none" stroke="' + GOLD + '" stroke-width="1" stroke-opacity="0.9"/>';
    s += '<path d="M81 108 C100 118 136 118 155 108" fill="none" stroke="#7FA3A0" stroke-opacity="0.5" stroke-width="0.6"/>';
    s += blossom(118, 134, 8.4, '#F4CBD1', '#C27E8B');
    s += '<path d="M92 100 C86 116 90 138 98 158" fill="none" stroke="#FFFFFF" stroke-opacity="0.9" stroke-width="2.6" stroke-linecap="round"/>';
    s += '<ellipse cx="118" cy="56" rx="18" ry="4.6" fill="#E3EFEA" stroke="' + CEL + '" stroke-width="1"/>';
    s += '<path d="M103 54 C103 42 111 35 118 35 C125 35 133 42 133 54 Z" fill="' + g + '" stroke="' + CEL + '" stroke-width="1" stroke-linejoin="round"/>';
    s += '<path d="M108 52 C108 44 112 39 116 38" fill="none" stroke="#FFFFFF" stroke-opacity="0.9" stroke-width="1.2" stroke-linecap="round"/>';
    s += '<circle cx="118" cy="31" r="4.4" fill="#F2E1B0" stroke="#A8793A" stroke-width="0.8"/><circle cx="118" cy="31" r="1.6" fill="#D6AA78"/>';
    return s;
  }

  /* ---- 背景：月、远山、案（260x160 场景通用） ---- */
  function backdrop(c, moonX, moonY, moonR) {
    var moon = c.rg('moon', '50%', '45%', '60%', [[0, '#FFFFFF', 0.95], [0.7, '#EEF4F1', 0.7], [1, '#D6E6E2', 0.0]]);
    var h1 = c.lg('hill1', 0, 0, 0, 1, [[0, '#B5CDC7'], [1, '#D9E7E1']]);
    var h2 = c.lg('hill2', 0, 0, 0, 1, [[0, '#9DBBB4'], [1, '#CFE1DB']]);
    var tb = c.lg('table', 0, 0, 0, 1, [[0, '#E4C99C'], [1, '#C9A675']]);
    var fr = c.lg('front', 0, 0, 0, 1, [[0, '#B8966B'], [1, '#97774F']]);
    var s = '';
    s += '<circle cx="' + moonX + '" cy="' + moonY + '" r="' + moonR + '" fill="' + moon + '"/>';
    s += '<circle cx="' + moonX + '" cy="' + moonY + '" r="' + moonR + '" fill="none" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="0.8"/>';
    s += '<path d="M8 124 C36 96 60 92 86 112 C100 98 126 90 150 108 C170 94 200 92 252 122 L252 132 L8 132 Z" fill="' + h1 + '" opacity="0.8"/>';
    s += '<path d="M8 130 C44 112 76 112 104 124 C132 114 176 110 252 128 L252 134 L8 134 Z" fill="' + h2 + '" opacity="0.85"/>';
    s += '<ellipse cx="130" cy="146" rx="112" ry="5" fill="' + INK + '" opacity="0.1"/>';
    s += '<path d="M18 128 L242 128 L234 136 L26 136 Z" fill="' + tb + '" stroke="#8A6E4E" stroke-width="1" stroke-linejoin="round"/>';
    s += '<rect x="26" y="136" width="208" height="6" rx="1" fill="' + fr + '" stroke="#7A5C3A" stroke-width="0.9"/>';
    s += '<path d="M30 131 L230 131" stroke="#FFF2D6" stroke-opacity="0.5" stroke-width="0.8"/>';
    s += '<path d="M44 142 v6 M216 142 v6" stroke="#7A5C3A" stroke-width="2.4" stroke-linecap="round"/>';
    return s;
  }
  function meipingBranch(c) {
    var vg = celGrad(c);
    var s = '';
    s += '<path d="M62 62 C48 50 34 36 22 30 M62 62 C70 48 78 34 92 22 M52 52 C46 44 46 36 50 28 M70 50 C78 46 86 46 94 50" fill="none" stroke="#5A4A42" stroke-width="2" stroke-linecap="round"/>';
    s += blossom(22, 30, 7, '#F9E6E6', ROSE) + blossom(92, 22, 7.6, BLUSH, ROSE) + blossom(50, 28, 6, '#F9E6E6', ROSE) + blossom(94, 50, 5.4, BLUSH, ROSE) + blossom(36, 44, 4.4, BLUSH, ROSE) + blossom(78, 36, 4.2, '#F9E6E6', ROSE);
    s += '<circle cx="14" cy="42" r="2" fill="' + ROSE + '"/><circle cx="104" cy="34" r="1.8" fill="' + ROSE + '"/><circle cx="58" cy="18" r="1.8" fill="' + ROSE + '"/>';
    var vase = 'M54 60 C54 56 70 56 70 60 L69 66 C69 70 80 74 82 88 C84 104 74 114 72 128 L52 128 C50 114 40 104 42 88 C44 74 55 70 55 66 Z';
    s += '<path d="' + vase + '" fill="' + vg + '" stroke="#5D7F7B" stroke-width="1.1" stroke-linejoin="round"/>';
    s += '<ellipse cx="62" cy="59.6" rx="8.4" ry="2.4" fill="#E3EFEA" stroke="#5D7F7B" stroke-width="0.9"/><ellipse cx="62" cy="59.6" rx="5" ry="1.2" fill="#7FA09B"/>';
    s += '<path d="M43 90 C52 96 72 96 81 90 M44 100 C54 106 70 106 80 100" fill="none" stroke="#7FA3A0" stroke-opacity="0.7" stroke-width="0.8"/>';
    s += '<path d="M54 74 C58 80 64 80 68 76 M50 114 C56 118 68 118 74 114" fill="none" stroke="#7FA3A0" stroke-opacity="0.55" stroke-width="0.7"/>';
    s += blossom(62, 103, 5, '#F4CBD1', '#C27E8B');
    s += '<path d="M48 82 C47 96 50 110 54 124" fill="none" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="2.2" stroke-linecap="round"/>';
    return s;
  }
  function placeTZ(c, x, y, sc) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' + taiZhan(c) + '</g>'; }

  /* ===== 封面：梅瓶梅枝 + 注子注碗 + 台盏 ===== */
  function hero() {
    var c = ctx('he');
    var s = backdrop(c, 130, 68, 62);
    s += '<g transform="translate(-6 0)">' + meipingBranch(c) + '</g>';
    s += '<g transform="translate(70 22) scale(0.46)">' + zhuziSet(c) + '</g>';
    s += '<ellipse cx="210" cy="134" rx="40" ry="3" fill="' + INK + '" opacity="0.12"/>';
    s += placeTZ(c, 176, 96, 0.5) + placeTZ(c, 206, 100, 0.44);
    s += '<g transform="translate(200 78) scale(0.42)">' + yuhuchun(c) + '</g>';
    s += fall(124, 24, 30, 0.4) + fall(176, 40, -40, 0.36, '#F8D6DA') + fall(160, 18, 80, 0.3);
    s += fall(150, 126, 100, 0.22, '#F8D6DA') + fall(100, 132, 20, 0.2);
    return c.wrap('0 0 260 160', s);
  }

  /* ===== 第2页：残酒、雨疏风骤（玉壶春瓶 + 台盏 + 梅枝，右侧细雨） ===== */
  function mood() {
    var c = ctx('mo');
    var s = backdrop(c, 150, 66, 60);
    // 细雨
    for (var i = 0; i < 16; i++) {
      var x = 150 + (i * 37 % 100), y = 10 + (i * 53 % 86);
      s += '<path d="M' + x + ' ' + y + ' l-5 12" stroke="#7FA3A0" stroke-opacity="0.28" stroke-width="0.9" stroke-linecap="round"/>';
    }
    // 梅枝自右上垂入
    s += '<path d="M258 6 C230 14 204 22 184 40 C176 46 170 54 168 62 M214 20 C210 30 204 38 200 44 M194 32 C190 26 190 20 192 14" fill="none" stroke="#5A4A42" stroke-width="2.2" stroke-linecap="round"/>';
    s += blossom(184, 40, 7.6, BLUSH, ROSE) + blossom(168, 62, 6, '#F9E6E6', ROSE) + blossom(214, 20, 6.4, '#F9E6E6', ROSE) + blossom(200, 44, 4.8, BLUSH, ROSE) + blossom(192, 14, 5, BLUSH, ROSE) + blossom(238, 12, 5, '#F9E6E6', ROSE);
    s += '<circle cx="176" cy="28" r="1.8" fill="' + ROSE + '"/><circle cx="222" cy="36" r="1.8" fill="' + ROSE + '"/>';
    // 玉壶春瓶
    s += '<g transform="translate(34 22)">' + yuhuchun(c) + '</g>';
    // 台盏（大）
    s += '<g transform="translate(92 70) scale(1.0)">' + taiZhan(c) + '</g>';
    s += steam(128, 92, 28, 5);
    s += '<g transform="translate(176 84) scale(0.66)">' + taiZhan(c) + '</g>';
    s += fall(100, 110, 60, 0.3) + fall(170, 120, -20, 0.26, '#F8D6DA') + fall(66, 124, 120, 0.24) + fall(210, 106, 40, 0.28);
    s += fall(160, 70, 20, 0.34) + fall(130, 50, -60, 0.3, '#F8D6DA');
    return c.wrap('0 0 260 160', s);
  }

  /* ===== 第4页：注子与注碗大图（带标注） ===== */
  function zhuziBig() {
    var c = ctx('zb');
    var halo = c.rg('halo', '50%', '45%', '60%', [[0, '#FFFFFF', 0.95], [0.6, '#EEF4F1', 0.75], [1, '#D6E6E2', 0]]);
    var h1 = c.lg('hill1', 0, 0, 0, 1, [[0, '#B5CDC7'], [1, '#D9E7E1']]);
    var h2 = c.lg('hill2', 0, 0, 0, 1, [[0, '#9DBBB4'], [1, '#CFE1DB']]);
    var s = '';
    s += '<circle cx="220" cy="150" r="146" fill="' + halo + '"/>';
    s += '<circle cx="220" cy="150" r="146" fill="none" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1"/>';
    s += '<circle cx="220" cy="150" r="136" fill="none" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="0.8" stroke-dasharray="1 5"/>';
    s += '<path d="M10 270 C60 232 110 230 150 250 C190 232 250 228 300 244 C340 232 390 234 432 262 L432 292 L10 292 Z" fill="' + h1 + '" opacity="0.75"/>';
    s += '<path d="M10 284 C70 264 140 266 190 278 C250 262 340 262 432 280 L432 296 L10 296 Z" fill="' + h2 + '" opacity="0.8"/>';
    // 案
    s += '<ellipse cx="220" cy="300" rx="206" ry="8" fill="' + INK + '" opacity="0.09"/>';
    s += '<path d="M24 276 L416 276 L402 290 L38 290 Z" fill="' + c.lg('table', 0, 0, 0, 1, [[0, '#E4C99C'], [1, '#C9A675']]) + '" stroke="#8A6E4E" stroke-width="1.2" stroke-linejoin="round"/>';
    s += '<rect x="38" y="290" width="364" height="9" rx="1.5" fill="' + c.lg('front', 0, 0, 0, 1, [[0, '#B8966B'], [1, '#97774F']]) + '" stroke="#7A5C3A" stroke-width="1"/>';
    s += '<path d="M44 281 L396 281" stroke="#FFF2D6" stroke-opacity="0.5" stroke-width="1"/>';
    s += '<path d="M64 299 v10 M376 299 v10" stroke="#7A5C3A" stroke-width="3.4" stroke-linecap="round"/>';
    // 梅枝
    s += '<path d="M8 40 C40 56 70 70 96 94 M60 66 C56 54 60 44 68 36 M84 84 C100 78 112 80 124 88" fill="none" stroke="#5A4A42" stroke-width="2.4" stroke-linecap="round"/>';
    s += blossom(14, 42, 9, '#F9E6E6', ROSE) + blossom(68, 36, 8, BLUSH, ROSE) + blossom(124, 88, 6.6, '#F9E6E6', ROSE) + blossom(96, 94, 7, BLUSH, ROSE) + blossom(38, 60, 5.4, BLUSH, ROSE);
    s += '<circle cx="50" cy="48" r="2.2" fill="' + ROSE + '"/><circle cx="108" cy="72" r="2" fill="' + ROSE + '"/>';
    // 主体
    s += '<g transform="translate(70 48) scale(1.1)">' + zhuziSet(c) + '</g>';
    // 台盏
    s += '<g transform="translate(330 234) scale(0.8)">' + taiZhan(c) + '</g>';
    s += '<g transform="translate(24 236) scale(0.0)"></g>';
    s += fall(318, 60, 30, 0.5) + fall(372, 90, -30, 0.42, '#F8D6DA') + fall(352, 36, 80, 0.36) + fall(60, 240, 40, 0.34, '#F8D6DA') + fall(396, 130, 110, 0.34);
    // 标注
    function label(x, y, w, t, tx, ty) {
      var o = '<path d="M' + x + ' ' + y + ' L' + tx + ' ' + ty + '" stroke="#B3705A" stroke-width="1.1" stroke-opacity="0.8" fill="none"/>';
      o += '<circle cx="' + tx + '" cy="' + ty + '" r="3.4" fill="#FFF8F0" stroke="#B3705A" stroke-width="1.3"/>';
      o += '<rect x="' + (x - w / 2) + '" y="' + (y - 15) + '" width="' + w + '" height="30" rx="15" fill="#FFF8F0" stroke="#C99B86" stroke-width="1"/>';
      o += '<text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="16" font-weight="700" fill="#8C5A3C" font-family="Noto Serif CJK SC, serif">' + t + '</text>';
      return o;
    }
    s += label(66, 138, 110, '注子：盛酒', 160, 160);
    s += label(366, 196, 128, '注碗：盛热水', 306, 220);
    return c.wrap('0 0 440 310', s);
  }

  /* ===== 第8页：带走一句——冬日温酒 ===== */
  function winter() {
    var c = ctx('wi');
    var s = backdrop(c, 112, 66, 58);
    // 雪点
    var sp = [[20, 20], [52, 40], [88, 18], [170, 28], [214, 20], [236, 54], [196, 62], [30, 76], [244, 90], [150, 12], [70, 70], [226, 110]];
    for (var i = 0; i < sp.length; i++) s += '<circle cx="' + sp[i][0] + '" cy="' + sp[i][1] + '" r="' + (i % 3 ? 1.1 : 1.6) + '" fill="#FFFFFF" stroke="#C9D8D2" stroke-width="0.4"/>';
    // 梅枝自左上
    s += '<path d="M-2 14 C22 20 44 26 62 42 M30 24 C30 16 34 10 40 6 M52 36 C60 34 68 36 74 42" fill="none" stroke="#5A4A42" stroke-width="2.2" stroke-linecap="round"/>';
    s += blossom(12, 18, 7, '#F9E6E6', ROSE) + blossom(40, 6, 5.8, BLUSH, ROSE) + blossom(62, 42, 6.6, BLUSH, ROSE) + blossom(74, 42, 4.4, '#F9E6E6', ROSE) + blossom(28, 28, 4.4, BLUSH, ROSE);
    // 注子套组居中偏右、台盏居左
    s += '<g transform="translate(112 17) scale(0.52)">' + zhuziSet(c) + '</g>';
    s += placeTZ(c, 40, 92, 0.58) + placeTZ(c, 76, 98, 0.46);
    s += '<g transform="translate(206 62) scale(0.44)">' + yuhuchun(c) + '</g>';
    s += fall(100, 22, 30, 0.34) + fall(228, 40, -50, 0.3, '#F8D6DA') + fall(60, 126, 90, 0.22, '#F8D6DA') + fall(190, 128, 20, 0.22);
    return c.wrap('0 0 260 160', s);
  }

  function zhuziDisc() {
    var c = ctx('zd');
    var s = disc(c, '#E1EEEB', '#9BBDBA');
    c.raw('cl', '<clipPath id="' + c.p + 'cl"><circle cx="120" cy="120" r="108"/></clipPath>');
    s += '<g clip-path="url(#' + c.p + 'cl)"><path d="M6 176 C46 156 90 182 140 168 C184 156 214 164 236 152 L236 240 L6 240 Z" fill="#FFFFFF" opacity="0.18"/></g>';
    s += '<path d="M36 52 C60 58 86 54 108 40" fill="none" stroke="#5A4A42" stroke-width="2.2" stroke-linecap="round"/>';
    s += blossom(36, 52, 8, '#F9E6E6', ROSE) + blossom(72, 58, 6, BLUSH, ROSE) + blossom(108, 40, 7, '#F9E6E6', ROSE);
    s += '<g transform="translate(34 40) scale(0.86)">' + zhuziSet(c) + '</g>';
    s += fall(60, 190, 40, 0.3) + fall(190, 80, -30, 0.3, '#F8D6DA');
    return c.wrap('0 0 240 240', s);
  }

  /* ===== 第3页卡片：唐——酒旗与胡瓶 ===== */
  function tang() {
    var c = ctx('ta');
    var moon = c.rg('moon', '50%', '50%', '60%', [[0, '#FFFFFF', 0.9], [1, '#F4EBDD', 0]]);
    var h1 = c.lg('h1', 0, 0, 0, 1, [[0, '#CDBFA9'], [1, '#E7DCCB']]);
    var h2 = c.lg('h2', 0, 0, 0, 1, [[0, '#B7A98F'], [1, '#DDD0BB']]);
    var flag = c.lg('flag', 0, 0, 1, 0, [[0, '#E3B8A0'], [0.5, '#EDC9B2'], [1, '#D8A68C']]);
    var hp = c.lg('hp', 0, 0, 1, 0, [[0, '#B79A63'], [0.35, '#F0DCA6'], [0.7, '#CDAF72'], [1, '#9A7B45']]);
    var s = '';
    s += '<circle cx="104" cy="58" r="52" fill="' + moon + '"/>';
    s += '<path d="M0 100 C30 76 58 74 84 90 C104 76 132 74 160 92 C176 82 192 82 210 96 L210 120 L0 120 Z" fill="' + h1 + '"/>';
    s += '<path d="M0 108 C40 94 80 96 112 106 C140 98 176 98 210 108 L210 124 L0 124 Z" fill="' + h2 + '" opacity="0.85"/>';
    s += '<ellipse cx="104" cy="122" rx="94" ry="4" fill="' + INK + '" opacity="0.1"/>';
    // 酒旗杆
    s += '<path d="M36 124 L36 14" stroke="#6E4D2A" stroke-width="3.4" stroke-linecap="round"/>';
    s += '<path d="M35 124 L35 14" stroke="#C9A474" stroke-width="1" stroke-linecap="round"/>';
    s += '<circle cx="36" cy="12" r="3.6" fill="#E7C985" stroke="#A8793A" stroke-width="0.8"/>';
    s += '<path d="M36 22 L34 22 C60 20 70 28 86 22 L86 66 L76 58 L66 68 C56 62 46 70 36 64 Z" fill="' + flag + '" stroke="#A8785C" stroke-width="1" stroke-linejoin="round"/>';
    s += '<path d="M40 26 C60 25 68 31 84 27 M40 62 C50 66 60 62 68 66" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="0.8"/>';
    s += '<text x="60" y="52" text-anchor="middle" font-size="24" font-weight="700" fill="#7A3E32" font-family="Noto Serif CJK SC, serif">酒</text>';
    s += '<path d="M36 22 L60 21 L86 22" stroke="#A8785C" stroke-width="1.4" fill="none"/>';
    // 胡瓶：鸟首盖、长颈、鼓腹、把手
    s += '<g transform="translate(112 22)">';
    s += '<ellipse cx="30" cy="100" rx="30" ry="3.6" fill="' + INK + '" opacity="0.14"/>';
    s += '<path d="M12 98 L10 100 C10 102 50 102 50 100 L48 98 Z" fill="#B79A63" stroke="#7E6130" stroke-width="0.8"/>';
    s += '<path d="M44 26 C58 24 56 52 42 62" fill="none" stroke="#7E6130" stroke-width="5.6" stroke-linecap="round"/><path d="M44 26 C58 24 56 52 42 62" fill="none" stroke="#E6CF94" stroke-width="3.4" stroke-linecap="round"/>';
    s += '<path d="M23 30 C23 40 12 50 11 68 C10 86 20 98 30 98 C40 98 50 86 49 68 C48 50 37 40 37 30 L36 20 L24 20 Z" fill="' + hp + '" stroke="#7E6130" stroke-width="1" stroke-linejoin="round"/>';
    s += '<path d="M12 70 C22 76 38 76 48 70 M14 82 C24 88 36 88 46 82" fill="none" stroke="#7E6130" stroke-opacity="0.55" stroke-width="0.7"/>';
    s += '<path d="M23 44 C28 48 32 48 37 44" fill="none" stroke="#7E6130" stroke-opacity="0.6" stroke-width="0.7"/>';
    // 联珠纹
    for (var i = 0; i < 6; i++) s += '<circle cx="' + (16 + i * 5.6) + '" cy="' + (73 + Math.sin(i / 5 * 3.14) * 3) + '" r="1" fill="#FFF3CF" stroke="#7E6130" stroke-width="0.3"/>';
    s += blossom(30, 60, 5, '#F6D5DA', '#C27E8B');
    s += '<path d="M15 66 C14 80 17 90 22 95" fill="none" stroke="#FFFFFF" stroke-opacity="0.8" stroke-width="1.6" stroke-linecap="round"/>';
    // 鸟首盖
    s += '<path d="M24 20 C22 12 26 6 33 5 C39 4 43 8 47 7 C46 11 42 13 38 13 C36 16 37 18 36 20 Z" fill="#E6CF94" stroke="#7E6130" stroke-width="0.9" stroke-linejoin="round"/>';
    s += '<circle cx="34" cy="9" r="1.1" fill="#3E4852"/>';
    s += '</g>';
    // 葡萄与藤叶
    s += '<g transform="translate(170 84)">';
    s += '<path d="M10 0 C12 -8 20 -12 30 -10" fill="none" stroke="#6E5A3C" stroke-width="1.4" stroke-linecap="round"/>';
    var gp = [[10, 4], [18, 4], [26, 4], [14, 11], [22, 11], [18, 18], [10, 11], [26, 11]];
    for (var j = 0; j < gp.length; j++) s += '<circle cx="' + gp[j][0] + '" cy="' + (gp[j][1] + 4) + '" r="4.6" fill="#B49CB8" stroke="#7E6A88" stroke-width="0.7"/><circle cx="' + (gp[j][0] - 1.4) + '" cy="' + (gp[j][1] + 2.6) + '" r="1.3" fill="#FFFFFF" opacity="0.7"/>';
    s += '<path d="M12 0 C0 -6 -6 -2 -8 6 C0 8 8 6 12 0 Z" fill="#9DB89B" stroke="#5E7F62" stroke-width="0.8"/><path d="M12 0 L-4 4" stroke="#5E7F62" stroke-width="0.6"/>';
    s += '</g>';
    s += fall(150, 20, 40, 0.3, '#F8D6DA') + fall(176, 40, -30, 0.26);
    return c.wrap('0 0 210 130', s);
  }
  /* ===== 第3页卡片：宋——彩楼欢门 ===== */
  function songGate() {
    var c = ctx('sg');
    var moon = c.rg('moon', '50%', '50%', '60%', [[0, '#FFFFFF', 0.9], [1, '#FBEBD3', 0]]);
    var h1 = c.lg('h1', 0, 0, 0, 1, [[0, '#D8C2A0'], [1, '#EEDDC2']]);
    var roof = c.lg('roof', 0, 0, 0, 1, [[0, '#8FB0AA'], [1, '#6E948F']]);
    var wall = c.lg('wall', 0, 0, 0, 1, [[0, '#F2E4C8'], [1, '#E0CBA4']]);
    var s = '';
    s += '<circle cx="104" cy="56" r="52" fill="' + moon + '"/>';
    s += '<path d="M0 104 C30 84 60 82 84 94 C108 82 140 82 168 96 C184 88 198 90 210 100 L210 124 L0 124 Z" fill="' + h1 + '"/>';
    s += '<ellipse cx="105" cy="123" rx="96" ry="4" fill="' + INK + '" opacity="0.1"/>';
    // 后方楼：屋顶
    function roofAt(x0, x1, yb, h) {
      var o = '<path d="M' + (x0 - 12) + ' ' + (yb - 4) + ' C' + (x0 - 5) + ' ' + (yb + 2) + ' ' + x0 + ' ' + (yb + 3) + ' ' + (x0 + 6) + ' ' + (yb + 3) + ' L' + (x1 - 6) + ' ' + (yb + 3) + ' C' + x1 + ' ' + (yb + 3) + ' ' + (x1 + 5) + ' ' + (yb + 2) + ' ' + (x1 + 12) + ' ' + (yb - 4) +
        ' C' + (x1 + 2) + ' ' + (yb - 8) + ' ' + (x1 - 4) + ' ' + (yb - h * 0.6) + ' ' + (x1 - 10) + ' ' + (yb - h) + ' L' + (x0 + 10) + ' ' + (yb - h) + ' C' + (x0 + 4) + ' ' + (yb - h * 0.6) + ' ' + (x0 - 2) + ' ' + (yb - 8) + ' ' + (x0 - 12) + ' ' + (yb - 4) + ' Z" fill="' + roof + '" stroke="#4F716C" stroke-width="0.9" stroke-linejoin="round"/>';
      for (var k = 1; k < 4; k++) o += '<path d="M' + (x0 - 6 + k * 4) + ' ' + (yb - 2 - k * 1) + ' L' + (x0 + 8 + k * 6) + ' ' + (yb - h + 2) + ' M' + (x1 + 6 - k * 4) + ' ' + (yb - 2 - k * 1) + ' L' + (x1 - 8 - k * 6) + ' ' + (yb - h + 2) + '" stroke="#4F716C" stroke-opacity="0.3" stroke-width="0.6"/>';
      o += '<path d="M' + (x0 + 8) + ' ' + (yb - h) + ' L' + (x1 - 8) + ' ' + (yb - h) + '" stroke="#4F716C" stroke-width="1.6" stroke-linecap="round"/>';
      o += '<circle cx="' + (x0 + 8) + '" cy="' + (yb - h - 2) + '" r="2" fill="#D9B063" stroke="#A8793A" stroke-width="0.5"/><circle cx="' + (x1 - 8) + '" cy="' + (yb - h - 2) + '" r="2" fill="#D9B063" stroke="#A8793A" stroke-width="0.5"/>';
      return o;
    }
    s += '<rect x="46" y="52" width="118" height="36" fill="' + wall + '" stroke="#A58B62" stroke-width="0.9"/>';
    s += roofAt(46, 164, 52, 20);
    // 二层窗（暖光）
    for (var i = 0; i < 4; i++) s += '<rect x="' + (56 + i * 26) + '" y="58" width="18" height="24" fill="#F6DFA6" stroke="#A8793A" stroke-width="0.8"/><path d="M' + (65 + i * 26) + ' 58 v24 M' + (56 + i * 26) + ' 70 h18" stroke="#A8793A" stroke-width="0.5"/>';
    s += '<rect x="42" y="86" width="126" height="4" fill="#B8966B" stroke="#7A5C3A" stroke-width="0.7"/>';
    // 一层墙
    s += '<rect x="46" y="90" width="118" height="32" fill="' + wall + '" stroke="#A58B62" stroke-width="0.9"/>';
    s += '<path d="M46 92 L164 92" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="0.8"/>';
    // 彩楼欢门：双柱 + 弧形彩帛 + 灯笼
    s += '<rect x="60" y="92" width="4.4" height="30" fill="#A0705A" stroke="#6E4A38" stroke-width="0.7"/><rect x="146" y="92" width="4.4" height="30" fill="#A0705A" stroke="#6E4A38" stroke-width="0.7"/>';
    s += '<path d="M56 96 C70 76 140 76 154 96" fill="none" stroke="#A0705A" stroke-width="3.2" stroke-linecap="round"/>';
    var cols = ['#E8B4BC', '#F6E7D0', '#9CC0BC', '#E8B4BC', '#F6E7D0', '#9CC0BC'];
    for (var k = 0; k < 6; k++) {
      var x0 = 58 + k * 15.4, x1 = x0 + 15.4;
      var yy = 96 - Math.sin((k + 0.5) / 6 * Math.PI) * 13;
      s += '<path d="M' + x0 + ' ' + (yy - 2) + ' L' + x1 + ' ' + (yy - 2) + ' L' + x1 + ' ' + (yy + 10) + ' C' + (x1 - 4) + ' ' + (yy + 18) + ' ' + (x0 + 4) + ' ' + (yy + 18) + ' ' + x0 + ' ' + (yy + 10) + ' Z" fill="' + cols[k] + '" stroke="#A8785C" stroke-width="0.7" stroke-linejoin="round"/>';
      s += '<path d="M' + (x0 + 4) + ' ' + (yy + 2) + ' C' + (x0 + 6) + ' ' + (yy + 8) + ' ' + (x0 + 8) + ' ' + (yy + 10) + ' ' + (x0 + 10) + ' ' + (yy + 12) + '" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="0.6"/>';
    }
    // 酒字旗
    s += '<rect x="90" y="106" width="30" height="14" rx="2" fill="#FFF8F0" stroke="#C99B86" stroke-width="0.8"/><text x="105" y="116.6" text-anchor="middle" font-size="11" font-weight="700" fill="#8C5A3C" font-family="Noto Serif CJK SC, serif">正店</text>';
    s += '<path d="M105 96 L105 106" stroke="#A0705A" stroke-width="1"/>';
    // 灯笼
    function lantern(x, y, r) {
      return '<path d="M' + x + ' ' + (y - r * 1.4) + ' L' + x + ' ' + (y - r) + '" stroke="#8A6E4E" stroke-width="0.8"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + (r * 1.2) + '" fill="#E9A9A6" stroke="#B3705A" stroke-width="0.8"/><path d="M' + (x - r * 0.4) + ' ' + (y - r * 1.1) + ' C' + (x - r * 0.7) + ' ' + y + ' ' + (x - r * 0.4) + ' ' + (y + r * 1.1) + ' ' + (x - r * 0.3) + ' ' + (y + r * 1.15) + ' M' + (x + r * 0.4) + ' ' + (y - r * 1.1) + ' C' + (x + r * 0.7) + ' ' + y + ' ' + (x + r * 0.4) + ' ' + (y + r * 1.1) + ' ' + (x + r * 0.3) + ' ' + (y + r * 1.15) + '" fill="none" stroke="#B3705A" stroke-width="0.5"/><rect x="' + (x - r * 0.5) + '" y="' + (y + r * 1.15) + '" width="' + r + '" height="1.6" fill="#D9B063"/><path d="M' + x + ' ' + (y + r * 1.3) + ' v6" stroke="#D9B063" stroke-width="0.7"/>';
    }
    s += lantern(74, 108, 4.2) + lantern(136, 108, 4.2) + lantern(52, 66, 3.4) + lantern(158, 66, 3.4);
    s += blossom(176, 36, 6, '#F9E6E6', ROSE) + '<path d="M210 20 C190 26 180 34 176 36" fill="none" stroke="#5A4A42" stroke-width="1.6" stroke-linecap="round"/>' + blossom(192, 28, 4, BLUSH, ROSE);
    s += fall(184, 60, 40, 0.28, '#F8D6DA') + fall(26, 40, -30, 0.26);
    return c.wrap('0 0 210 130', s);
  }

  /* ===== 第5页：小酒 / 大酒 圆盘插画（240x240） ===== */
  function xiaojiu() {
    var c = ctx('xj');
    var s = disc(c, '#FBF3E4', '#E8C9A0');
    c.raw('cl', '<clipPath id="' + c.p + 'cl"><circle cx="120" cy="120" r="108"/></clipPath>');
    s += '<g clip-path="url(#' + c.p + 'cl)"><path d="M6 176 C46 156 90 182 140 168 C184 156 214 164 236 152 L236 240 L6 240 Z" fill="#FFFFFF" opacity="0.18"/></g>';
    // 春枝
    s += '<path d="M40 54 C70 62 100 60 132 44 M92 60 C96 70 104 74 112 74" fill="none" stroke="#5A4A42" stroke-width="2.4" stroke-linecap="round"/>';
    s += blossom(40, 54, 9, '#F9E6E6', ROSE) + blossom(96, 62, 8, BLUSH, ROSE) + blossom(132, 44, 8.6, '#F9E6E6', ROSE) + blossom(112, 74, 5, BLUSH, ROSE) + blossom(66, 62, 5.6, BLUSH, ROSE);
    s += '<circle cx="152" cy="36" r="2" fill="' + ROSE + '"/><circle cx="60" cy="40" r="1.8" fill="' + ROSE + '"/>';
    s += '<g transform="translate(40 76) scale(1.6)">' + taiZhan(c) + '</g>';
    s += steam(100, 124, 26, 5) + steam(120, 120, 34, 6);
    s += fall(60, 156, 40, 0.34) + fall(176, 150, -20, 0.3, '#F8D6DA') + fall(190, 100, 60, 0.3) + fall(46, 118, 100, 0.26, '#F8D6DA');
    return c.wrap('0 0 240 240', s);
  }
  function dajiu() {
    var c = ctx('dj');
    var s = disc(c, '#E7F1EE', '#A4C3BE');
    var jar = c.lg('jar', 0, 0, 1, 0, [[0, '#9A7C58'], [0.3, '#D9BE92'], [0.62, '#C4A271'], [1, '#85673F']]);
    var cloth = c.lg('cloth', 0, 0, 0, 1, [[0, '#FBF0D6'], [1, '#E7D1A4']]);
    s += '<g clip-path="url(#' + c.p + 'cl)">';
    c.raw('cl', '<clipPath id="' + c.p + 'cl"><circle cx="120" cy="120" r="108"/></clipPath>');
    s += '<path d="M6 176 C46 156 90 182 140 168 C184 156 214 164 236 152 L236 240 L6 240 Z" fill="#FFFFFF" opacity="0.2"/>';
    s += '</g>';
    // 雪花
    function flake(x, y, r) {
      var o = '<g transform="translate(' + x + ' ' + y + ')" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" fill="none">';
      for (var k = 0; k < 3; k++) o += '<path d="M' + (-r) + ' 0 L' + r + ' 0" transform="rotate(' + (k * 60) + ')"/>';
      for (k = 0; k < 6; k++) o += '<path d="M' + r * 0.55 + ' 0 l' + r * 0.22 + ' ' + (-r * 0.2) + ' M' + r * 0.55 + ' 0 l' + r * 0.22 + ' ' + r * 0.2 + '" transform="rotate(' + (k * 60) + ')"/>';
      return o + '<circle r="1.4" fill="#FFFFFF"/></g>';
    }
    s += flake(48, 56, 9) + flake(186, 46, 7) + flake(204, 98, 5) + flake(36, 112, 5) + flake(150, 30, 4.4) + flake(86, 38, 3.6);
    s += '<ellipse cx="120" cy="196" rx="62" ry="6" fill="' + INK + '" opacity="0.14"/>';
    // 酒瓮
    var body = 'M76 88 C60 96 52 116 54 144 C56 176 78 192 120 192 C162 192 184 176 186 144 C188 116 180 96 164 88 Z';
    s += '<path d="' + body + '" fill="' + jar + '" stroke="#6E4D2A" stroke-width="1.3" stroke-linejoin="round"/>';
    s += '<path d="M56 130 C80 142 160 142 184 130 M55 150 C80 162 160 162 185 150" fill="none" stroke="#6E4D2A" stroke-opacity="0.35" stroke-width="1"/>';
    s += '<path d="M66 106 C58 130 62 158 76 176" fill="none" stroke="#FFF2D6" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>';
    // 封口：布封 + 草绳
    s += '<path d="M82 90 C80 70 160 70 158 90 L172 100 C150 110 90 110 68 100 Z" fill="' + cloth + '" stroke="#A58B62" stroke-width="1.1" stroke-linejoin="round"/>';
    s += '<path d="M92 82 C100 88 110 90 118 84 M122 84 C132 90 142 88 150 82" fill="none" stroke="#C9AE7C" stroke-width="0.8"/>';
    s += '<path d="M72 102 C100 112 140 112 168 102" fill="none" stroke="#C996A0" stroke-width="3.6" stroke-linecap="round"/><path d="M72 102 C100 112 140 112 168 102" fill="none" stroke="#E6BCC3" stroke-width="1.2" stroke-linecap="round"/>';
    s += '<path d="M120 112 C114 122 112 126 108 134 M120 112 C126 122 128 126 132 134" fill="none" stroke="#C996A0" stroke-width="1.6" stroke-linecap="round"/>';
    // 红签
    s += '<rect x="104" y="140" width="32" height="30" rx="2.4" fill="#F6EBDC" stroke="#B3705A" stroke-width="1"/><rect x="107" y="143" width="26" height="24" rx="1.6" fill="none" stroke="#C99B86" stroke-width="0.7"/>';
    s += '<text x="120" y="162" text-anchor="middle" font-size="19" font-weight="700" fill="#A8473F" font-family="Noto Serif CJK SC, serif">酒</text>';
    s += fall(178, 176, 60, 0.28, '#F8D6DA') + fall(60, 186, -40, 0.24);
    return c.wrap('0 0 240 240', s);
  }

  /* ===== 第6页：四个酒名的小图（100x100，无底盘）===== */
  function nmRose() {
    var c = ctx('nr');
    var s = '';
    function leaf(len, w, rot, x, y) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"><path d="M0 0 C ' + r1(len * 0.25) + ' ' + r1(-w) + ' ' + r1(len * 0.7) + ' ' + r1(-w * 0.9) + ' ' + len + ' 0 C ' + r1(len * 0.7) + ' ' + r1(w * 0.9) + ' ' + r1(len * 0.25) + ' ' + r1(w) + ' 0 0Z" fill="#9DBB9B" stroke="#4F7566" stroke-width="0.8"/><path d="M2 0 L' + r1(len * 0.9) + ' 0" stroke="#4F7566" stroke-width="0.6"/></g>';
    }
    s += leaf(34, 9, 140, 50, 56) + leaf(34, 9, 40, 50, 56) + leaf(28, 8, 90, 50, 62);
    function layer(n, len, w, off, fill, stroke) {
      var o = '';
      for (var k = 0; k < n; k++) o += '<g transform="translate(50 50) rotate(' + r1(off + k * 360 / n) + ')"><path d="' + petal(len, w) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="0.8"/><path d="M0 -4 C -2 ' + (-len * 0.4) + ' 1 ' + (-len * 0.6) + ' 0 ' + (-len * 0.8) + '" fill="none" stroke="' + stroke + '" stroke-opacity="0.5" stroke-width="0.5"/></g>';
      return o;
    }
    s += layer(6, 38, 15, 0, '#F9E1E3', '#D98898') + layer(6, 30, 12, 30, '#F3C2CA', '#D98898') + layer(5, 21, 9, 10, '#EEA9B6', '#C27E8B');
    s += '<circle cx="50" cy="50" r="6" fill="#E88EA0" stroke="#C27E8B" stroke-width="0.8"/><circle cx="50" cy="50" r="3" fill="' + GOLD + '"/>';
    s += '<path d="M44 44 C46 40 54 40 56 44" fill="none" stroke="#FFFFFF" stroke-opacity="0.8" stroke-width="1"/>';
    return c.wrap('0 0 100 100', s);
  }
  function nmFlow() {
    var c = ctx('nf');
    var s = '';
    s += '<g transform="translate(18 8) scale(0.78)">' + yuhuchun(c) + '</g>';
    s += '<path d="M70 70 C84 62 62 52 76 42 C88 34 72 26 82 16" fill="none" stroke="#C996A0" stroke-width="2.6" stroke-linecap="round" stroke-opacity="0.35"/>';
    s += '<path d="M70 70 C84 62 62 52 76 42 C88 34 72 26 82 16" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" stroke-opacity="0.9"/>';
    s += blossom(84, 30, 6, '#F9E6E6', ROSE) + blossom(12, 24, 4.4, BLUSH, ROSE) + fall(86, 64, 50, 0.3);
    return c.wrap('0 0 100 100', s);
  }
  function nmBi() {
    var c = ctx('nb');
    var jade = c.lg('jade', 0, 0, 1, 1, [[0, '#DCEFE3'], [0.5, '#9CC9B4'], [1, '#6FA690']]);
    var s = '';
    s += '<path d="M50 90 C44 78 42 70 36 62 M50 90 C56 78 58 70 64 62" fill="none" stroke="#C996A0" stroke-width="2" stroke-linecap="round"/>';
    s += '<path d="M50 74 C42 86 40 94 44 98 M50 74 C58 86 60 94 56 98" fill="none" stroke="#E6BCC3" stroke-width="2.6" stroke-linecap="round"/>';
    s += '<circle cx="50" cy="42" r="34" fill="' + jade + '" stroke="#4F8570" stroke-width="1.2"/>';
    s += '<circle cx="50" cy="42" r="10" fill="#F7F2EA" stroke="#4F8570" stroke-width="1.2"/>';
    s += '<circle cx="50" cy="42" r="26" fill="none" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="0.8" stroke-dasharray="1.2 2.6"/>';
    s += '<circle cx="50" cy="42" r="19" fill="none" stroke="#4F8570" stroke-opacity="0.4" stroke-width="0.7"/>';
    for (var k = 0; k < 8; k++) s += '<circle cx="' + r1(50 + Math.cos(k * 0.785) * 22.6) + '" cy="' + r1(42 + Math.sin(k * 0.785) * 22.6) + '" r="1.5" fill="#F2F8F5" opacity="0.9"/>';
    s += '<path d="M28 24 C34 16 44 12 54 12" fill="none" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="2" stroke-linecap="round"/>';
    s += '<path d="M46 8 L54 8 L54 4 L46 4 Z" fill="#E7C985" stroke="#A8793A" stroke-width="0.8"/><path d="M50 4 C46 -2 54 -2 50 4" fill="none" stroke="#A8793A" stroke-width="0.8"/>';
    s += '<path d="M44 76 L56 76" stroke="#E7C985" stroke-width="3" stroke-linecap="round"/>';
    return c.wrap('0 0 100 100', s);
  }
  function nmHall() {
    var c = ctx('nh');
    var roof = c.lg('roof', 0, 0, 0, 1, [[0, '#8FB0AA'], [1, '#6E948F']]);
    var s = '';
    s += '<path d="M2 90 C30 80 70 80 98 90 L98 100 L2 100 Z" fill="#D9E7E1"/>';
    s += '<rect x="22" y="56" width="56" height="30" fill="#F2E4C8" stroke="#A58B62" stroke-width="1"/>';
    s += '<rect x="36" y="62" width="28" height="24" fill="#F6DFA6" stroke="#A8793A" stroke-width="0.9"/><path d="M50 62 v24 M36 74 h28" stroke="#A8793A" stroke-width="0.6"/>';
    s += '<rect x="22" y="56" width="4" height="30" fill="#A0705A"/><rect x="74" y="56" width="4" height="30" fill="#A0705A"/>';
    s += '<path d="M8 56 C14 62 18 62 24 62 L76 62 C82 62 86 62 92 56 C84 54 76 46 72 32 L28 32 C24 46 16 54 8 56 Z" fill="' + roof + '" stroke="#4F716C" stroke-width="1" stroke-linejoin="round"/>';
    s += '<path d="M28 32 L72 32" stroke="#4F716C" stroke-width="2" stroke-linecap="round"/><circle cx="28" cy="30" r="2.2" fill="#D9B063" stroke="#A8793A" stroke-width="0.6"/><circle cx="72" cy="30" r="2.2" fill="#D9B063" stroke="#A8793A" stroke-width="0.6"/>';
    s += '<path d="M26 40 L14 55 M34 40 L28 58 M66 40 L72 58 M74 40 L86 55" stroke="#4F716C" stroke-opacity="0.3" stroke-width="0.7"/>';
    s += '<path d="M4 10 C14 16 22 16 30 24" fill="none" stroke="#5A4A42" stroke-width="1.8" stroke-linecap="round"/>';
    s += blossom(6, 10, 5, '#F9E6E6', ROSE) + blossom(20, 18, 4, BLUSH, ROSE) + blossom(32, 24, 3.6, '#F9E6E6', ROSE) + blossom(88, 20, 4, BLUSH, ROSE) + fall(76, 74, 40, 0.22, '#F8D6DA');
    return c.wrap('0 0 100 100', s);
  }

  /* ===== 第7页：白矾楼夜景（五楼相向、飞桥栏槛、彩楼欢门）440x260 ===== */
  function baifan(opt) {
    opt = opt || {};
    var FR = opt.frame !== false;
    var c = ctx('bf' + (opt.pfx || ''));
    var moon = c.rg('moon', '50%', '45%', '60%', [[0, '#FFFFFF', 0.95], [0.7, '#EEF4F1', 0.7], [1, '#D6E6E2', 0.0]]);
    var h1 = c.lg('h1', 0, 0, 0, 1, [[0, '#B5CDC7'], [1, '#D9E7E1']]);
    var h2 = c.lg('h2', 0, 0, 0, 1, [[0, '#9DBBB4'], [1, '#CFE1DB']]);
    var roof = c.lg('roof', 0, 0, 0, 1, [[0, '#8FB0AA'], [1, '#6A908B']]);
    var wall = c.lg('wall', 0, 0, 0, 1, [[0, '#F4E8CE'], [1, '#E2CDA6']]);
    var ground = c.lg('ground', 0, 0, 0, 1, [[0, '#E8D6B4'], [1, '#D6BEA0']]);
    var glow = c.rg('glow', '50%', '50%', '60%', [[0, '#FFE8B0', 0.9], [1, '#FFE8B0', 0]]);
    var s = '';
    if (FR) { c.raw('rc', '<clipPath id="' + c.p + 'rc"><rect x="0" y="0" width="440" height="260" rx="22"/></clipPath>'); s += '<g clip-path="url(#' + c.p + 'rc)">'; }
    s += '<circle cx="332" cy="62" r="52" fill="' + moon + '"/><circle cx="332" cy="62" r="52" fill="none" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="0.9"/>';
    s += '<path d="M0 150 C50 120 90 118 130 138 C170 118 230 114 280 134 C330 116 390 120 440 146 L440 220 L0 220 Z" fill="' + h1 + '" opacity="0.85"/>';
    s += '<path d="M0 170 C70 146 150 150 210 164 C280 148 360 150 440 168 L440 230 L0 230 Z" fill="' + h2 + '" opacity="0.8"/>';
    // 云
    s += '<path d="M30 40 C40 32 56 34 62 40 C72 34 88 38 90 46 L26 46 Z" fill="#FFFFFF" opacity="0.7"/><path d="M370 108 C378 102 390 104 394 108 C402 104 414 108 414 114 L366 114 Z" fill="#FFFFFF" opacity="0.6"/>';
    // 星点
    var st = [[16, 20], [120, 14], [168, 30], [250, 16], [400, 24], [420, 70], [60, 80], [200, 8]];
    for (var q = 0; q < st.length; q++) s += '<circle cx="' + st[q][0] + '" cy="' + st[q][1] + '" r="1.1" fill="#FFFFFF" stroke="#C9D8D2" stroke-width="0.4"/>';
    // 地
    s += '<path d="M0 214 C100 206 340 206 440 214 L440 260 L0 260 Z" fill="' + ground + '"/>';
    s += '<path d="M0 222 C100 214 340 214 440 222" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="1"/>';
    var BASE = 214;
    function roofAt(x0, x1, yb, h, k) {
      var o = '<path d="M' + (x0 - 16) + ' ' + (yb - 5) + ' C' + (x0 - 7) + ' ' + (yb + 2) + ' ' + (x0 - 1) + ' ' + (yb + 4) + ' ' + (x0 + 7) + ' ' + (yb + 4) + ' L' + (x1 - 7) + ' ' + (yb + 4) + ' C' + (x1 + 1) + ' ' + (yb + 4) + ' ' + (x1 + 7) + ' ' + (yb + 2) + ' ' + (x1 + 16) + ' ' + (yb - 5) +
        ' C' + (x1 + 4) + ' ' + (yb - 9) + ' ' + (x1 - 4) + ' ' + (yb - h * 0.6) + ' ' + (x1 - 11) + ' ' + (yb - h) + ' L' + (x0 + 11) + ' ' + (yb - h) + ' C' + (x0 + 4) + ' ' + (yb - h * 0.6) + ' ' + (x0 - 4) + ' ' + (yb - 9) + ' ' + (x0 - 16) + ' ' + (yb - 5) + ' Z" fill="' + roof + '" stroke="#4F716C" stroke-width="1" stroke-linejoin="round"/>';
      var n = Math.max(3, Math.round((x1 - x0) / 14));
      for (var i = 1; i < n; i++) { var t = i / n; o += '<path d="M' + r1(x0 + 11 + (x1 - x0 - 22) * t) + ' ' + (yb - h) + ' L' + r1(x0 - 6 + (x1 - x0 + 12) * t) + ' ' + (yb + 1) + '" stroke="#4F716C" stroke-opacity="0.28" stroke-width="0.6"/>'; }
      o += '<path d="M' + (x0 + 11) + ' ' + (yb - h) + ' L' + (x1 - 11) + ' ' + (yb - h) + '" stroke="#4F716C" stroke-width="2" stroke-linecap="round"/>';
      o += '<path d="M' + (x0 - 12) + ' ' + (yb - 1) + ' L' + (x1 + 12) + ' ' + (yb - 1) + '" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="0.8"/>';
      o += '<path d="M' + (x0 - 4) + ' ' + (yb + 4) + ' L' + (x1 + 4) + ' ' + (yb + 4) + ' L' + (x1 + 4) + ' ' + (yb + 7) + ' L' + (x0 - 4) + ' ' + (yb + 7) + ' Z" fill="#8A5E48" stroke="#5E3F30" stroke-width="0.6"/>';
      o += '<circle cx="' + (x0 + 11) + '" cy="' + (yb - h - 2.4) + '" r="2.4" fill="#D9B063" stroke="#A8793A" stroke-width="0.6"/><circle cx="' + (x1 - 11) + '" cy="' + (yb - h - 2.4) + '" r="2.4" fill="#D9B063" stroke="#A8793A" stroke-width="0.6"/>';
      return o;
    }
    function lantern(x, y, r) {
      return '<circle cx="' + x + '" cy="' + y + '" r="' + r * 2.6 + '" fill="' + glow + '"/><path d="M' + x + ' ' + (y - r * 1.6) + ' L' + x + ' ' + (y - r) + '" stroke="#8A6E4E" stroke-width="0.8"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + r * 1.2 + '" fill="#E9A9A6" stroke="#B3705A" stroke-width="0.8"/><path d="M' + (x - r * 0.4) + ' ' + (y - r * 1.1) + ' C' + (x - r * 0.75) + ' ' + y + ' ' + (x - r * 0.4) + ' ' + (y + r * 1.1) + ' ' + (x - r * 0.3) + ' ' + (y + r * 1.15) + ' M' + (x + r * 0.4) + ' ' + (y - r * 1.1) + ' C' + (x + r * 0.75) + ' ' + y + ' ' + (x + r * 0.4) + ' ' + (y + r * 1.1) + ' ' + (x + r * 0.3) + ' ' + (y + r * 1.15) + '" fill="none" stroke="#B3705A" stroke-width="0.5"/><rect x="' + (x - r * 0.5) + '" y="' + (y + r * 1.15) + '" width="' + r + '" height="1.6" fill="#D9B063"/><path d="M' + x + ' ' + (y + r * 1.3) + ' v6" stroke="#D9B063" stroke-width="0.7"/>';
    }
    // 一座楼：floors 层，每层高 fh，宽 w，左 x
    function tower(x, w, floors, fh, scale) {
      var o = '';
      for (var f = 0; f < floors; f++) {
        var yb = BASE - f * fh; var yt = yb - fh + 6;
        o += '<rect x="' + x + '" y="' + yt + '" width="' + w + '" height="' + (yb - yt) + '" fill="' + wall + '" stroke="#A58B62" stroke-width="0.9"/>';
        var nw = Math.max(2, Math.floor(w / 22));
        var pw = w / nw;
        for (var k = 0; k < nw; k++) {
          var wx = x + k * pw + pw * 0.18, ww = pw * 0.64;
          o += '<rect x="' + r1(wx) + '" y="' + (yt + 8) + '" width="' + r1(ww) + '" height="' + (fh - 20) + '" fill="#F6DFA6" stroke="#A8793A" stroke-width="0.7"/>';
          o += '<path d="M' + r1(wx + ww / 2) + ' ' + (yt + 8) + ' v' + (fh - 20) + ' M' + r1(wx) + ' ' + r1(yt + 8 + (fh - 20) / 2) + ' h' + r1(ww) + '" stroke="#A8793A" stroke-width="0.45"/>';
        }
        for (k = 0; k <= nw; k++) o += '<rect x="' + r1(x + k * pw - 1.3) + '" y="' + (yt) + '" width="2.6" height="' + (yb - yt) + '" fill="#A0705A" stroke="#6E4A38" stroke-width="0.4"/>';
        // 栏槛
        o += '<rect x="' + (x - 3) + '" y="' + (yb - 6) + '" width="' + (w + 6) + '" height="3" fill="#B8966B" stroke="#7A5C3A" stroke-width="0.5"/>';
        o += '<path d="M' + (x - 3) + ' ' + (yb - 11) + ' L' + (x + w + 3) + ' ' + (yb - 11) + '" stroke="#A0705A" stroke-width="1"/>';
        for (k = 0; k < w / 6; k++) o += '<path d="M' + r1(x + 2 + k * 6) + ' ' + (yb - 11) + ' v5" stroke="#A0705A" stroke-width="0.6"/>';
        o += roofAt(x, x + w, yt, Math.min(18, fh * 0.46), scale);
      }
      return o;
    }
    // 五楼相向：外侧两座、内侧两座、中央一座，皆三层，飞桥相连
    var out = '';
    out += tower(22, 44, 3, 30, 1) + tower(374, 44, 3, 30, 1);
    function bridge(xa, xb, y) {
      var o = '';
      var mid = (xb - xa);
      o += '<path d="M' + xa + ' ' + (y + 2) + ' C' + (xa + mid * 0.3) + ' ' + (y - 8) + ' ' + (xa + mid * 0.7) + ' ' + (y - 8) + ' ' + xb + ' ' + (y + 2) + ' L' + xb + ' ' + (y + 7) + ' C' + (xb - mid * 0.3) + ' ' + (y - 3) + ' ' + (xa + mid * 0.3) + ' ' + (y - 3) + ' ' + xa + ' ' + (y + 7) + ' Z" fill="#C9A675" stroke="#7A5C3A" stroke-width="0.8"/>';
      o += '<path d="M' + xa + ' ' + (y - 5) + ' C' + (xa + mid * 0.3) + ' ' + (y - 14) + ' ' + (xa + mid * 0.7) + ' ' + (y - 14) + ' ' + xb + ' ' + (y - 5) + '" fill="none" stroke="#A0705A" stroke-width="1.4"/>';
      for (var i = 0; i <= 6; i++) { var t = i / 6; var k = 3 * t * (1 - t); o += '<path d="M' + r1(xa + mid * t) + ' ' + r1(y - 5 - 9 * k * 1.0) + ' L' + r1(xa + mid * t) + ' ' + r1(y + 2 - 10 * k) + '" stroke="#A0705A" stroke-width="0.7"/>'; }
      return o;
    }
    out += bridge(66, 98, 160) + bridge(342, 374, 160);
    out += tower(98, 56, 3, 36, 1) + tower(286, 56, 3, 36, 1);
    out += bridge(154, 184, 142) + bridge(256, 286, 142);
    out += tower(184, 72, 3, 44, 1);
    s += out;
    // 彩楼欢门（正门）
    var gx = 192, gw = 56, gy = BASE;
    s += '<rect x="' + gx + '" y="' + (gy - 36) + '" width="4" height="36" fill="#A0705A" stroke="#6E4A38" stroke-width="0.6"/><rect x="' + (gx + gw - 4) + '" y="' + (gy - 36) + '" width="4" height="36" fill="#A0705A" stroke="#6E4A38" stroke-width="0.6"/>';
    s += '<path d="M' + (gx - 4) + ' ' + (gy - 32) + ' C' + (gx + 8) + ' ' + (gy - 56) + ' ' + (gx + gw - 8) + ' ' + (gy - 56) + ' ' + (gx + gw + 4) + ' ' + (gy - 32) + '" fill="none" stroke="#A0705A" stroke-width="3" stroke-linecap="round"/>';
    var cols = ['#E8B4BC', '#F6E7D0', '#9CC0BC', '#E8B4BC', '#F6E7D0', '#9CC0BC'];
    for (var k2 = 0; k2 < 6; k2++) {
      var x0 = gx - 2 + k2 * ((gw + 4) / 6), x1 = x0 + (gw + 4) / 6;
      var yy2 = (gy - 32) - Math.sin((k2 + 0.5) / 6 * Math.PI) * 17;
      s += '<path d="M' + r1(x0) + ' ' + r1(yy2 - 1) + ' L' + r1(x1) + ' ' + r1(yy2 - 1) + ' L' + r1(x1) + ' ' + r1(yy2 + 9) + ' C' + r1(x1 - 3) + ' ' + r1(yy2 + 16) + ' ' + r1(x0 + 3) + ' ' + r1(yy2 + 16) + ' ' + r1(x0) + ' ' + r1(yy2 + 9) + ' Z" fill="' + cols[k2] + '" stroke="#A8785C" stroke-width="0.6" stroke-linejoin="round"/>';
    }
    s += '<rect x="' + (gx + 14) + '" y="' + (gy - 20) + '" width="28" height="14" rx="2" fill="#FFF8F0" stroke="#C99B86" stroke-width="0.8"/><text x="' + (gx + 28) + '" y="' + (gy - 9.6) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#8C5A3C" font-family="Noto Serif CJK SC, serif">白矾楼</text>';
    s += '<path d="M' + (gx + 28) + ' ' + (gy - 32) + ' L' + (gx + 28) + ' ' + (gy - 20) + '" stroke="#A0705A" stroke-width="0.9"/>';
    // 灯笼
    s += lantern(206, 160, 4.6) + lantern(234, 160, 4.6) + lantern(150, 176, 4) + lantern(290, 176, 4) + lantern(112, 150, 3.6) + lantern(330, 150, 3.6);
    s += lantern(86, 188, 3.4) + lantern(356, 188, 3.4);
    // 梅枝入景
    s += '<g transform="translate(0 -62)"><path d="M-2 120 C20 122 40 128 56 140 M24 126 C22 118 26 112 32 108" fill="none" stroke="#5A4A42" stroke-width="2.2" stroke-linecap="round"/>';
    s += blossom(10, 120, 7, '#F9E6E6', ROSE) + blossom(32, 108, 5.4, BLUSH, ROSE) + blossom(56, 140, 6, BLUSH, ROSE) + blossom(24, 128, 4.4, '#F9E6E6', ROSE) + '</g>';
    s += '<path d="M442 30 C418 36 404 46 396 60" fill="none" stroke="#5A4A42" stroke-width="2" stroke-linecap="round"/>' + blossom(420, 36, 6, '#F9E6E6', ROSE) + blossom(398, 58, 5, BLUSH, ROSE);
    s += fall(150, 80, 40, 0.36) + fall(100, 60, -30, 0.3, '#F8D6DA') + fall(300, 196, 100, 0.28) + fall(70, 232, 20, 0.26, '#F8D6DA') + fall(380, 232, -50, 0.26);
    if (FR) s += '</g><rect x="0.8" y="0.8" width="438.4" height="258.4" rx="21.4" fill="none" stroke="#D6BEA0" stroke-opacity="0.8" stroke-width="1.6"/>';
    return c.wrap('0 0 440 260', s);
  }

  window.WINE = { baifanRaw: baifan, parts: { taiZhan: taiZhan, zhuziSet: zhuziSet, yuhuchun: yuhuchun, ewerSolo: ewerSolo, backdrop: backdrop, meipingBranch: meipingBranch, steam: steam, celGrad: celGrad, disc: disc }, hero: hero, mood: mood, zhuziBig: zhuziBig, winter: winter, tang: tang, songGate: songGate, xiaojiu: xiaojiu, zhuziDisc: zhuziDisc, dajiu: dajiu, nmRose: nmRose, nmFlow: nmFlow, nmBi: nmBi, nmHall: nmHall, baifan: baifan, blossom: blossom, petal: petal, fall: fall, ctx: ctx };
})();
