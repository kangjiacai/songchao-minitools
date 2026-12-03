/* 宋朝姑娘·书信器物（精细版 v2）——No.24 写信篇。依赖 wine_motifs_v2.js（WINE.ctx / blossom / fall / disc）。
 * 每个 part(c, …) 返回局部坐标 SVG 片段。 */
(function () {
  var W = window.WINE, INK = '#3E4852', ROSE = '#C996A0', BLUSH = '#ECCECE', GOLD = '#D6AA78';
  var SERIF = 'Noto Serif CJK SC, Songti SC, serif';
  function shadow(cx, cy, rx, ry, op) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + INK + '" opacity="' + (op || 0.12) + '"/>'; }
  function celGrad(c) { return c.lg('cel', 0, 0, 1, 0, [[0, '#C3DAD5'], [0.35, '#F2F8F5'], [0.7, '#C9DED9'], [1, '#98B8B3']]); }
  /* 谢公十色笺（示意色） */
  var TEN = [
    ['深红', '#B9534C', '#8E3A35'], ['粉红', '#EDB9BC', '#C98B90'], ['杏红', '#EBAE8A', '#C07F5A'], ['明黄', '#EED48A', '#BF9E4E'],
    ['深青', '#4F7C88', '#36596A'], ['浅青', '#A9CCCB', '#77A3A2'], ['深绿', '#5E8A66', '#40664A'], ['浅绿', '#B5D1A4', '#81A372'],
    ['铜绿', '#5FA597', '#3F7D72'], ['浅云', '#DEE2E4', '#A9B1B6']
  ];
  function shade(hex, k) { // k>0 变亮
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    function f(v) { return Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); }
    return '#' + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
  }
  /* 竖排墨迹：从右往左若干列短笔画 */
  function inkCols(x0, y0, w, h, n, seed, col, op) {
    var s = '', r = seed || 7;
    function rnd() { r = (r * 9301 + 49297) % 233280; return r / 233280; }
    var gap = w / n;
    for (var i = 0; i < n; i++) {
      var x = x0 + w - gap * (i + 0.5), y = y0, len = h * (0.55 + rnd() * 0.45);
      if (i === 0) len = h * 0.3;
      var d = '';
      while (y < y0 + len) { var l = 1.6 + rnd() * 2.6; d += 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + ' l' + (rnd() * 0.6 - 0.3).toFixed(2) + ' ' + l.toFixed(1) + ' '; y += l + 1.2 + rnd() * 1.4; }
      s += '<path d="' + d + '" stroke="' + (col || '#4A4038') + '" stroke-opacity="' + (op || 0.72) + '" stroke-width="' + Math.min(1.9, Math.max(0.8, gap * 0.3)).toFixed(2) + '" stroke-linecap="round" fill="none"/>';
    }
    return s;
  }
  /* 一张笺：x,y 左上，w,h，颜色；opt.cols 列数, opt.rot 旋转, opt.pat 暗纹 */
  function sheet(c, x, y, w, h, base, edge, opt) {
    opt = opt || {};
    var id = 'sh' + base.slice(1);
    var gr = c.lg(id, 0, 0, 1, 1, [[0, shade(base, 0.28)], [0.55, base], [1, shade(base, -0.08)]]);
    var s = '<g transform="translate(' + x + ' ' + y + ') rotate(' + (opt.rot || 0) + ')">';
    if (opt.shadow !== false) s += '<rect x="1.4" y="1.8" width="' + w + '" height="' + h + '" rx="1" fill="' + INK + '" opacity="0.1"/>';
    s += '<rect x="0" y="0" width="' + w + '" height="' + h + '" rx="1" fill="' + gr + '" stroke="' + (edge || shade(base, -0.3)) + '" stroke-width="0.7"/>';
    if (opt.pat) s += opt.pat;
    s += '<path d="M1.5 1.5 L' + (w - 1.5) + ' 1.5" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="0.8"/>';
    if (opt.cols) s += inkCols(w * 0.1, h * 0.1, w * 0.8, h * 0.78, opt.cols, opt.seed, opt.ink, opt.inkOp);
    if (opt.fold) s += '<path d="M' + (w / 2) + ' 0.5 L' + (w / 2) + ' ' + (h - 0.5) + '" stroke="' + shade(base, -0.18) + '" stroke-opacity="0.5" stroke-width="0.6"/>';
    return s + '</g>';
  }
  /* 扇形摊开的十色笺，局部中心底部 0,0，宽约 150 */
  function fan(c, n, sc) {
    n = n || 10; var s = '<g transform="scale(' + (sc || 1) + ')">' + shadow(0, 4, 70, 4.4, 0.12);
    for (var i = 0; i < n; i++) {
      var t = TEN[i], a = -54 + i * (108 / (n - 1));
      s += '<g transform="rotate(' + a.toFixed(1) + ')">' + sheet(c, -11, -78, 22, 78, t[1], t[2], { shadow: false }) + '</g>';
    }
    s += '<circle r="3.2" fill="' + GOLD + '" stroke="#8A6E4E" stroke-width="0.8"/>';
    return s + '</g>';
  }
  /* 平铺在案上的一封信（透视薄片），局部 0..90 × 0..16 */
  function flatLetter(c, base) {
    base = base || '#F6E7D2';
    var gr = c.lg('flat' + base.slice(1), 0, 0, 1, 0, [[0, shade(base, 0.3)], [1, base]]);
    var s = shadow(45, 15, 46, 2.4, 0.1);
    s += '<path d="M8 2 L84 2 L90 13 L2 13 Z" fill="' + gr + '" stroke="' + shade(base, -0.3) + '" stroke-width="0.7" stroke-linejoin="round"/>';
    for (var i = 0; i < 9; i++) { var x = 76 - i * 8; s += '<path d="M' + x + ' 4 L' + (x + 0.6 - i * 0.05) + ' ' + (8 + (i * 37 % 4)) + '" stroke="#4A4038" stroke-opacity="0.55" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="1.2 0.8"/>'; }
    return s;
  }
  /* 抄手砚（宋代常见砚式）：局部 0..64 × 0..34 */
  function inkstone(c) {
    var top = c.lg('ysTop', 0, 0, 1, 1, [[0, '#6E727B'], [0.5, '#4E525B'], [1, '#3C4048']]);
    var side = c.lg('ysSide', 0, 0, 0, 1, [[0, '#3E4249'], [1, '#2C2F35']]);
    var s = shadow(32, 32, 32, 3, 0.16);
    s += '<path d="M4 10 L60 10 L62 24 C62 28 2 28 2 24 Z" fill="' + side + '" stroke="#24262B" stroke-width="0.9"/>';
    s += '<path d="M6 4 L58 4 L62 22 L2 22 Z" fill="' + top + '" stroke="#24262B" stroke-width="0.9" stroke-linejoin="round"/>';
    s += '<path d="M10 6 L54 6 L57 19 L7 19 Z" fill="#3A3D44" stroke="#5C6068" stroke-width="0.6"/>'; // 砚堂
    s += '<path d="M12 6.4 L52 6.4 L53 10 C40 11.6 24 11.6 11 10 Z" fill="#1E2025"/>'; // 墨池
    s += '<path d="M16 8.2 C24 9 34 9 44 8.2" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="0.8" fill="none"/>';
    s += '<path d="M9 17 L30 17" stroke="#FFFFFF" stroke-opacity="0.15" stroke-width="1.2"/>';
    s += '<path d="M7 5 L57 5" stroke="#8E929A" stroke-opacity="0.7" stroke-width="0.7"/>';
    return s;
  }
  /* 墨锭，局部 0..10 × 0..30 */
  function inkcake(c) {
    return '<rect x="0" y="0" width="9" height="28" rx="1.2" fill="#2E3036" stroke="#1C1E22" stroke-width="0.7"/><rect x="2" y="5" width="5" height="12" fill="none" stroke="' + GOLD + '" stroke-width="0.6"/><path d="M3 8 h3 M3 11 h3 M3 14 h3" stroke="' + GOLD + '" stroke-width="0.5"/>';
  }
  /* 山形笔架 + 横搁一支笔，局部 0..80 × 0..40 */
  function brushRest(c) {
    var br = c.lg('bjBr', 0, 0, 0, 1, [[0, '#D8C39A'], [1, '#A88A5E']]);
    var s = shadow(40, 38, 36, 2.6, 0.14);
    s += '<path d="M6 38 C10 30 14 22 20 24 C24 14 30 6 40 6 C50 6 56 14 60 24 C66 22 70 30 74 38 Z" fill="' + celGrad(c) + '" stroke="#5D7F7B" stroke-width="1" stroke-linejoin="round"/>';
    s += '<path d="M14 34 C18 28 22 26 26 28 M30 22 C34 14 38 12 44 12" stroke="#FFFFFF" stroke-opacity="0.75" stroke-width="1.3" fill="none" stroke-linecap="round"/>';
    s += '<path d="M24 32 C30 28 34 28 38 32 M44 30 C50 26 54 28 58 32" stroke="#7FA3A0" stroke-opacity="0.6" stroke-width="0.7" fill="none"/>';
    // 笔：笔杆搁在两峰之间凹处
    s += '<path d="M-8 22 L78 16" stroke="' + br + '" stroke-width="3.6" stroke-linecap="round"/>';
    s += '<path d="M-6 21.4 L76 15.6" stroke="#FFF4DC" stroke-opacity="0.5" stroke-width="0.9"/>';
    s += '<path d="M22 20 L23 23 M44 18.4 L45 21.4" stroke="#8A6E4E" stroke-width="0.7"/>';
    s += '<path d="M78 16 L84 15.4" stroke="#6B5A4A" stroke-width="3.8" stroke-linecap="round"/>';
    s += '<path d="M84 13.6 C90 14 96 15 99 15.4 C96 16 90 17 84 17.4 Z" fill="#3A3634" stroke="#2A2624" stroke-width="0.6"/>';
    s += '<path d="M-10 22.2 L-14 22.6" stroke="#8A6E4E" stroke-width="1" stroke-linecap="round"/>';
    return s;
  }
  /* 笔筒插笔，局部 0..34 × 0..70 */
  function brushPot(c) {
    var s = shadow(17, 68, 17, 2.4, 0.14);
    var bp = c.lg('bpot', 0, 0, 1, 0, [[0, '#B9925F'], [0.3, '#E6CB98'], [0.65, '#D8B47C'], [1, '#A47E4C']]);
    var sticks = [[8, -4, -8], [14, -12, -2], [20, -8, 4], [26, -2, 9]];
    sticks.forEach(function (k) {
      var x1 = k[0] + k[2], y1 = k[1], ang = Math.atan2(y1 - 30, x1 - k[0]) * 180 / Math.PI + 90;
      s += '<path d="M' + k[0] + ' 30 L' + x1 + ' ' + y1 + '" stroke="#C9A675" stroke-width="2.4" stroke-linecap="round"/>';
      s += '<path d="M' + (k[0] - 0.5) + ' 29 L' + (x1 - 0.5) + ' ' + (y1 + 1) + '" stroke="#FFF2D6" stroke-opacity="0.55" stroke-width="0.7"/>';
      s += '<g transform="translate(' + x1 + ' ' + y1 + ') rotate(' + ang.toFixed(1) + ')">';
      s += '<rect x="-1.7" y="-2.2" width="3.4" height="2.6" rx="0.6" fill="#6B5A4A"/>';
      s += '<path d="M-1.9 -2 C-2.6 -5 -2 -8 0 -11.5 C2 -8 2.6 -5 1.9 -2 Z" fill="#EFE6D6" stroke="#8A7A66" stroke-width="0.5"/>';
      s += '<path d="M-1.2 -6.4 C-0.8 -8.6 -0.4 -10 0 -11.5 C0.4 -10 0.8 -8.6 1.2 -6.4 Z" fill="#2E2A28"/>';
      s += '</g>';
    });
    s += '<path d="M2 28 L32 28 L31 66 C31 69 3 69 3 66 Z" fill="' + bp + '" stroke="#7A5C3A" stroke-width="1"/>';
    s += '<ellipse cx="17" cy="28" rx="15" ry="3" fill="#C9A675" stroke="#7A5C3A" stroke-width="0.9"/>';
    for (var i = 0; i < 4; i++) s += '<path d="M' + (8 + i * 6) + ' 32 L' + (8 + i * 6) + ' 64" stroke="#FFF2D6" stroke-opacity="0.3" stroke-width="0.8"/>';
    s += '<path d="M6 32 L6 64" stroke="#FFF6E2" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round"/>';
    return s;
  }
  /* 封皮（竖长信封，题字竖写），局部 0..30 × 0..96 ；text 题字 */
  function envelope(c, text, opt) {
    opt = opt || {};
    var base = opt.base || '#F3E6CF';
    var gr = c.lg('env' + base.slice(1), 0, 0, 1, 0, [[0, shade(base, -0.06)], [0.3, shade(base, 0.35)], [1, shade(base, -0.04)]]);
    var s = '<g transform="rotate(' + (opt.rot || 0) + ' 15 90)">';
    s += '<rect x="2" y="3" width="28" height="94" rx="1.2" fill="' + INK + '" opacity="0.1"/>';
    s += '<rect x="0" y="0" width="28" height="94" rx="1.2" fill="' + gr + '" stroke="#A88A63" stroke-width="0.8"/>';
    s += '<path d="M0 12 L28 12" stroke="#A88A63" stroke-width="0.6"/><path d="M0 12 L14 18 L28 12" fill="' + shade(base, -0.05) + '" stroke="#A88A63" stroke-width="0.6"/>';
    // 封口押记
    s += '<path d="M10 14 C12 11 16 11 18 14 C16 17 12 17 10 14 Z" fill="#B9534C" opacity="0.85"/>';
    s += '<path d="M3 2 L3 92" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="1.2"/>';
    if (text) {
      var chars = text.split(''), fs = opt.fs || 8.6, y = 30;
      chars.forEach(function (ch) { s += '<text x="14" y="' + y + '" text-anchor="middle" font-size="' + fs + '" font-family="' + SERIF + '" font-weight="700" fill="#4A4038">' + ch + '</text>'; y += fs * 1.15; });
    }
    if (opt.label !== false) s += '<rect x="9" y="78" width="10" height="10" rx="1" fill="none" stroke="#B9534C" stroke-width="0.9"/><path d="M11.5 81 h5 M11.5 83 h5 M11.5 85 h5" stroke="#B9534C" stroke-width="0.7"/>';
    return s + '</g>';
  }
  /* 印章 + 印泥盒，局部 0..56 × 0..32 */
  function sealSet(c) {
    var st = c.lg('sealSt', 0, 0, 1, 0, [[0, '#D9C6A6'], [0.5, '#F2E6D0'], [1, '#C7AF8A']]);
    var s = shadow(28, 30, 28, 2.4, 0.14);
    // 印泥盒（青瓷小圆盒）
    s += '<path d="M28 18 C28 28 54 28 54 18 L54 24 C54 31 28 31 28 24 Z" fill="' + celGrad(c) + '" stroke="#5D7F7B" stroke-width="0.9"/>';
    s += '<ellipse cx="41" cy="18" rx="13" ry="4" fill="#B9534C" stroke="#5D7F7B" stroke-width="0.9"/><ellipse cx="38" cy="17.2" rx="5" ry="1.2" fill="#E08A80" opacity="0.7"/>';
    // 印章（方柱 + 钮）
    s += '<path d="M6 12 L20 12 L20 28 L6 28 Z" fill="' + st + '" stroke="#8A6E4E" stroke-width="0.9"/>';
    s += '<path d="M5 28 L21 28 L21 30 L5 30 Z" fill="#B9534C" stroke="#8E3A35" stroke-width="0.6"/>';
    s += '<path d="M8 12 C8 4 18 4 18 12 Z" fill="' + st + '" stroke="#8A6E4E" stroke-width="0.9"/><circle cx="13" cy="8.6" r="1.4" fill="#A88A63"/>';
    s += '<path d="M8.6 14 L8.6 26" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="1.2"/>';
    return s;
  }
  /* 印文（朱文小方印），x,y 中心 */
  function stamp(x, y, sz, chars) {
    var s = '<g transform="translate(' + x + ' ' + y + ')"><rect x="' + (-sz / 2) + '" y="' + (-sz / 2) + '" width="' + sz + '" height="' + sz + '" rx="' + sz * 0.08 + '" fill="#C1574F" opacity="0.92"/>';
    s += '<rect x="' + (-sz / 2 + sz * 0.1) + '" y="' + (-sz / 2 + sz * 0.1) + '" width="' + sz * 0.8 + '" height="' + sz * 0.8 + '" fill="none" stroke="#FFF4EC" stroke-width="' + sz * 0.05 + '"/>';
    if (chars) { var fs = sz * 0.34; s += '<text x="' + (sz * 0.2) + '" y="' + (-sz * 0.04) + '" text-anchor="middle" font-size="' + fs + '" font-family="' + SERIF + '" font-weight="700" fill="#FFF4EC">' + chars[0] + '</text><text x="' + (sz * 0.2) + '" y="' + (sz * 0.32) + '" text-anchor="middle" font-size="' + fs + '" font-family="' + SERIF + '" font-weight="700" fill="#FFF4EC">' + chars[1] + '</text><text x="' + (-sz * 0.2) + '" y="' + (-sz * 0.04) + '" text-anchor="middle" font-size="' + fs + '" font-family="' + SERIF + '" font-weight="700" fill="#FFF4EC">' + chars[2] + '</text><text x="' + (-sz * 0.2) + '" y="' + (sz * 0.32) + '" text-anchor="middle" font-size="' + fs + '" font-family="' + SERIF + '" font-weight="700" fill="#FFF4EC">' + chars[3] + '</text>'; }
    return s + '</g>';
  }
  /* 书匣（朱漆长方匣，铜角），局部 0..92 × 0..44 */
  function letterBox(c) {
    var lq = c.lg('lqTop', 0, 0, 0, 1, [[0, '#C9776C'], [1, '#A5524A']]);
    var lf = c.lg('lqFr', 0, 0, 0, 1, [[0, '#9A4A43'], [1, '#7C3934']]);
    var s = shadow(46, 43, 46, 3, 0.16);
    s += '<path d="M2 18 L90 18 L90 40 C90 42 2 42 2 40 Z" fill="' + lf + '" stroke="#5E2A26" stroke-width="0.9"/>';
    s += '<path d="M8 8 L84 8 L92 18 L0 18 Z" fill="' + lq + '" stroke="#5E2A26" stroke-width="0.9" stroke-linejoin="round"/>';
    s += '<path d="M2 22 L90 22" stroke="#5E2A26" stroke-width="0.7"/>';
    s += '<path d="M12 10 L80 10" stroke="#F2C9B8" stroke-opacity="0.6" stroke-width="0.9"/>';
    // 描金缠枝
    s += '<path d="M20 31 C28 25 36 37 46 31 C56 25 64 37 72 31" fill="none" stroke="' + GOLD + '" stroke-width="0.9" stroke-opacity="0.9"/>';
    s += W.blossom(46, 31, 3.4, '#F2DDB4', '#B98F5C') + W.blossom(24, 29, 2.4, '#F2DDB4', '#B98F5C') + W.blossom(68, 29, 2.4, '#F2DDB4', '#B98F5C');
    // 铜角与锁扣
    s += '<path d="M2 34 L2 40 L8 41 M90 34 L90 40 L84 41" fill="none" stroke="' + GOLD + '" stroke-width="2"/>';
    s += '<rect x="42" y="17" width="8" height="9" rx="1.2" fill="' + GOLD + '" stroke="#8A6E4E" stroke-width="0.7"/><circle cx="46" cy="22" r="1.2" fill="#8A6E4E"/>';
    // 匣面上露出一角信笺
    s += '<path d="M60 8.4 L74 3 L80 8.4 Z" fill="#EDB9BC" stroke="#C98B90" stroke-width="0.6"/>';
    return s;
  }
  /* 雁阵：n 只，基点 x,y，朝左飞 */
  function geese(x, y, sc, n, spread) {
    n = n || 5; spread = spread || 1;
    var s = '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">';
    for (var i = 0; i < n; i++) {
      var k = Math.ceil(i / 2) * (i % 2 ? 1 : -1);
      var bx = Math.abs(k) * 18 * spread, by = k * 9 * spread;
      if (spread === 'line') { bx = i * 20; by = i * 2; }
      s += '<g transform="translate(' + bx + ' ' + by + ')"><path d="M-10 -1 C-6 -6 -2 -6 0 0 C2 -7 8 -9 13 -6 C8 -5 4 -2 1 2 Z" fill="#5A5A60" opacity="0.78"/><path d="M-2 0 C-5 1 -8 1 -11 0.4" stroke="#5A5A60" stroke-width="1.1" stroke-opacity="0.78" fill="none" stroke-linecap="round"/></g>';
    }
    return s + '</g>';
  }
  /* ---- 砑花暗纹（白色/淡色凹凸纹），在 0..w × 0..h 内平铺 ---- */
  function patButterfly(w, h, col) {
    col = col || '#FFFFFF'; var s = '<g opacity="0.75">';
    for (var y = 22; y < h; y += 46) for (var x = (y / 46 % 2 ? 44 : 20); x < w; x += 48) {
      s += '<g transform="translate(' + x + ' ' + y + ')">';
      s += '<circle r="15" fill="none" stroke="' + col + '" stroke-width="0.9"/>';
      for (var a = 0; a < 18; a++) { var t = a * 20 * Math.PI / 180; s += '<circle cx="' + (Math.cos(t) * 17.6).toFixed(1) + '" cy="' + (Math.sin(t) * 17.6).toFixed(1) + '" r="0.9" fill="' + col + '"/>'; }
      // 对飞蝶
      s += '<path d="M-1 -2 C-6 -10 -12 -9 -11 -3 C-10 1 -5 1 -1 -1 C-5 1 -9 5 -7 8 C-5 10 -2 6 -1 1 Z" fill="none" stroke="' + col + '" stroke-width="0.9"/>';
      s += '<path d="M1 2 C6 10 12 9 11 3 C10 -1 5 -1 1 1 C5 -1 9 -5 7 -8 C5 -10 2 -6 1 -1 Z" fill="none" stroke="' + col + '" stroke-width="0.9"/>';
      s += '</g>';
    }
    return s + '</g>';
  }
  function patTortoise(w, h, col) {
    col = col || '#FFFFFF'; var s = '<g opacity="0.75">', r = 11, dx = r * 1.732, dy = r * 1.5;
    for (var j = 0, y = 4; y < h + r; y += dy, j++) for (var x = (j % 2 ? dx / 2 : 0) - 4; x < w + r; x += dx) {
      var d = '';
      for (var k = 0; k < 6; k++) { var t = (60 * k - 30) * Math.PI / 180; d += (k ? 'L' : 'M') + (x + Math.cos(t) * r).toFixed(1) + ' ' + (y + Math.sin(t) * r).toFixed(1); }
      s += '<path d="' + d + 'Z" fill="none" stroke="' + col + '" stroke-width="0.85"/>';
      // 小龟
      s += '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"><ellipse rx="3.4" ry="4" fill="none" stroke="' + col + '" stroke-width="0.8"/><circle cy="-5.4" r="1.1" fill="' + col + '"/><path d="M-3 -2.6 l-2 -1.4 M3 -2.6 l2 -1.4 M-3 2.6 l-2 1.4 M3 2.6 l2 1.4 M0 4 l0 1.8" stroke="' + col + '" stroke-width="0.8"/></g>';
    }
    return s + '</g>';
  }
  function patFlower(w, h, col) {
    col = col || '#FFFFFF'; var s = '<g opacity="0.75" fill="none" stroke="' + col + '" stroke-width="0.9">';
    for (var y = 14; y < h + 20; y += 40) {
      s += '<path d="M-4 ' + y + ' C' + w * 0.2 + ' ' + (y - 14) + ' ' + w * 0.35 + ' ' + (y + 14) + ' ' + w * 0.55 + ' ' + y + ' C' + w * 0.72 + ' ' + (y - 12) + ' ' + w * 0.85 + ' ' + (y + 12) + ' ' + (w + 4) + ' ' + y + '"/>';
      [0.2, 0.55, 0.88].forEach(function (f, i) {
        var cx = w * f, cy = y + (i % 2 ? -7 : 7);
        for (var p = 0; p < 5; p++) s += '<ellipse cx="' + cx + '" cy="' + (cy - 4) + '" rx="2.4" ry="4" transform="rotate(' + p * 72 + ' ' + cx + ' ' + cy + ')"/>';
        s += '<path d="M' + (cx - 10) + ' ' + (cy + (i % 2 ? 8 : -8)) + ' c3 -3 6 -3 8 0 c-3 3 -6 3 -8 0" />';
      });
    }
    return s + '</g>';
  }
  /* 侧光下的砑花笺：w×h，带一道斜光 */
  function yahuaSheet(c, w, h, base, kind) {
    var id = 'yh' + kind;
    function P(col) { return kind === 'bf' ? patButterfly(w, h, col) : kind === 'tt' ? patTortoise(w, h, col) : patFlower(w, h, col); }
    var pat = '<g transform="translate(0.7 0.8)">' + P(shade(base, -0.16)) + '</g>' + P('#FFFFFF');
    var light = c.lg(id + 'L', 0, 0, 1, 1, [[0, '#FFFFFF', 0], [0.42, '#FFFFFF', 0.0], [0.5, '#FFFFFF', 0.45], [0.58, '#FFFFFF', 0.0], [1, '#FFFFFF', 0]]);
    c.raw(id + 'C', '<clipPath id="' + c.p + id + 'C"><rect x="0" y="0" width="' + w + '" height="' + h + '"/></clipPath>');
    var pp = '<g clip-path="url(#' + c.p + id + 'C)">' + pat + '<rect width="' + w + '" height="' + h + '" fill="' + light + '"/></g>';
    return sheet(c, 0, 0, w, h, base, shade(base, -0.25), { pat: pp, cols: 5, seed: kind.length * 13 + 3, inkOp: 0.42 });
  }

  /* ---- 圆章（disc 240×240） ---- */
  function discWrap(id, c1, c2, inner) {
    var c = W.ctx(id);
    var s = W.parts.disc(c, c1, c2);
    c.raw('cl', '<clipPath id="' + c.p + 'cl"><circle cx="120" cy="120" r="108"/></clipPath>');
    s += '<g clip-path="url(#' + c.p + 'cl)"><path d="M6 176 C46 156 90 182 140 168 C184 156 214 164 236 152 L236 240 L6 240 Z" fill="#FFFFFF" opacity="0.2"/></g>';
    s += '<g clip-path="url(#' + c.p + 'cl)">' + inner(c) + '</g>';
    return c.wrap('0 0 240 240', s);
  }
  function sprig(x, y, k) {
    return '<path d="M' + x + ' ' + y + ' C' + (x + 30 * k) + ' ' + (y + 6) + ' ' + (x + 58 * k) + ' ' + (y + 2) + ' ' + (x + 86 * k) + ' ' + (y - 12) + '" fill="none" stroke="#5A4A42" stroke-width="2.2" stroke-linecap="round"/>' +
      W.blossom(x, y, 8, '#F9E6E6', ROSE) + W.blossom(x + 44 * k, y + 4, 7, BLUSH, ROSE) + W.blossom(x + 86 * k, y - 12, 7.6, '#F9E6E6', ROSE) + W.blossom(x + 66 * k, y - 2, 4.6, BLUSH, ROSE);
  }
  function river(c, y) {
    var w = c.lg('river', 0, 0, 0, 1, [[0, '#CFE3DE'], [1, '#A9C9C2']]);
    return '<path d="M0 ' + y + ' C60 ' + (y - 8) + ' 140 ' + (y + 6) + ' 240 ' + (y - 4) + ' L240 240 L0 240 Z" fill="' + w + '"/>' +
      '<path d="M40 ' + (y + 16) + ' h30 M120 ' + (y + 24) + ' h40 M70 ' + (y + 38) + ' h24 M170 ' + (y + 12) + ' h22" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.4" stroke-linecap="round"/>';
  }
  function hillsD(c, y) {
    var h1 = c.lg('dh1', 0, 0, 0, 1, [[0, '#B5CDC7'], [1, '#D9E7E1']]);
    return '<path d="M0 ' + y + ' C30 ' + (y - 26) + ' 60 ' + (y - 30) + ' 90 ' + (y - 8) + ' C110 ' + (y - 30) + ' 150 ' + (y - 34) + ' 180 ' + (y - 10) + ' C200 ' + (y - 22) + ' 220 ' + (y - 20) + ' 240 ' + (y - 6) + ' L240 ' + (y + 20) + ' L0 ' + (y + 20) + ' Z" fill="' + h1 + '" opacity="0.85"/>';
  }
  /* 小船：局部中心 0,0 宽约 110 */
  function boat(c) {
    var hull = c.lg('hull', 0, 0, 0, 1, [[0, '#C9A675'], [1, '#8E6B42']]);
    var sail = c.lg('sail', 0, 0, 1, 0, [[0, '#F3E6CF'], [1, '#DCC7A2']]);
    var s = '<ellipse cx="0" cy="14" rx="56" ry="4" fill="#5E8584" opacity="0.18"/>';
    s += '<path d="M2 -58 L2 6" stroke="#6B5A4A" stroke-width="2.2"/>';
    s += '<path d="M4 -54 C24 -44 30 -22 32 0 L4 0 Z" fill="' + sail + '" stroke="#A88A63" stroke-width="1"/>';
    for (var i = 1; i < 5; i++) s += '<path d="M4 ' + (-54 + i * 11) + ' L' + (12 + i * 4.4) + ' ' + (-54 + i * 11) + '" stroke="#A88A63" stroke-width="0.7"/>';
    s += '<path d="M-26 -2 C-22 -12 -6 -14 -4 -2 Z" fill="#B5A07E" stroke="#7A5C3A" stroke-width="0.9"/>'; // 篷
    s += '<path d="M-24 -6 C-18 -10 -10 -10 -6 -6" stroke="#E6D3AE" stroke-width="0.8" fill="none"/>';
    s += '<path d="M-54 0 L54 0 C46 12 -46 12 -54 0 Z" fill="' + hull + '" stroke="#6B4E33" stroke-width="1"/>';
    s += '<path d="M-48 3 L48 3" stroke="#F2DDB4" stroke-opacity="0.6" stroke-width="0.8"/>';
    return s;
  }
  /* 递铺：小屋 + 铺牌 + 里程堠，局部 0..120 × 0..90 */
  function puhut(c) {
    var wall = c.lg('phw', 0, 0, 0, 1, [[0, '#F3E6CF'], [1, '#DCC7A2']]);
    var roof = c.lg('phr', 0, 0, 0, 1, [[0, '#6E7C82'], [1, '#4E5A60']]);
    var s = shadow(60, 88, 58, 3, 0.12);
    s += '<path d="M14 44 L90 44 L90 86 L14 86 Z" fill="' + wall + '" stroke="#8A6E4E" stroke-width="1"/>';
    s += '<path d="M4 46 C20 40 30 26 34 20 L70 20 C74 26 84 40 100 46 Z" fill="' + roof + '" stroke="#3A444A" stroke-width="1" stroke-linejoin="round"/>';
    s += '<path d="M34 20 L70 20" stroke="#8E9CA2" stroke-width="2"/>';
    for (var i = 0; i < 7; i++) s += '<path d="M' + (12 + i * 13) + ' 45 C' + (22 + i * 9) + ' 34 ' + (30 + i * 7) + ' 26 ' + (36 + i * 5) + ' 21" stroke="#8E9CA2" stroke-opacity="0.5" stroke-width="0.7" fill="none"/>';
    s += '<rect x="40" y="56" width="22" height="30" fill="#8A6E4E" stroke="#6B4E33" stroke-width="0.9"/><path d="M51 56 L51 86" stroke="#6B4E33" stroke-width="0.8"/>';
    s += '<rect x="20" y="54" width="14" height="12" fill="#E3EEEA" stroke="#8A6E4E" stroke-width="0.9"/><path d="M27 54 V66 M20 60 H34" stroke="#8A6E4E" stroke-width="0.7"/>';
    s += '<rect x="68" y="52" width="16" height="26" rx="1" fill="#F7EFE0" stroke="#8A6E4E" stroke-width="0.9"/><text x="76" y="69" text-anchor="middle" font-size="12" font-weight="700" font-family="' + SERIF + '" fill="#8C5A3C">铺</text>';
    // 里程堠
    s += '<path d="M104 86 L104 60 C104 56 114 56 114 60 L114 86 Z" fill="#D9D2C4" stroke="#8A8274" stroke-width="0.9"/><path d="M107 64 v16 M111 64 v16" stroke="#8A8274" stroke-width="0.6" stroke-dasharray="2 2"/>';
    return s;
  }
  var discs = {
    dJian: function () { return discWrap('dj', '#FBF3E4', '#E8C9A0', function (c) { return sprig(40, 56, 1) + '<g transform="translate(120 176)">' + fan(c, 10, 1.25) + '</g>' + W.fall(196, 74, 30, 0.32) + W.fall(52, 182, -20, 0.28, '#F8D6DA'); }); },
    dFeng: function () { return discWrap('df', '#E7F1EE', '#A4C3BE', function (c) { return sprig(196, 50, -1) + '<g transform="translate(70 70) scale(1.45)">' + envelope(c, '平安家书', { rot: -8, fs: 8.4 }) + '</g><g transform="translate(118 150) scale(1.5)">' + sealSet(c) + '</g>' + W.fall(50, 110, 40, 0.3, '#F8D6DA') + W.fall(196, 196, 80, 0.26); }); },
    dYan: function () {
      return discWrap('dy', '#FBEFEF', '#E6B9BF', function (c) {
        var moon = c.rg('mn', '50%', '45%', '60%', [[0, '#FFFFFF', 1], [0.7, '#FFF6F2', 0.9], [1, '#F7E1DE', 0.0]]);
        return '<circle cx="146" cy="96" r="50" fill="' + moon + '"/>' + hillsD(c, 186) + geese(70, 92, 1.3, 5, 1) + sprig(30, 40, 1) + W.fall(196, 186, -30, 0.3);
      });
    },
    dTuo: function () { return discWrap('dt', '#E7F1EE', '#A4C3BE', function (c) { return hillsD(c, 150) + river(c, 160) + '<g transform="translate(120 168) scale(1.05)">' + boat(c) + '</g>' + geese(60, 60, 0.9, 3, 1); }); },
    dZhuan: function () { return discWrap('dz', '#FBF3E4', '#E8C9A0', function (c) { return sprig(44, 54, 1) + '<g transform="translate(70 120) scale(1.1)">' + letterBox(c) + '</g><path d="M74 124 C98 110 140 110 166 124" stroke="#8A6E4E" stroke-width="1.4" fill="none"/>' + W.fall(190, 80, -30, 0.3) + W.fall(54, 186, 60, 0.26, '#F8D6DA'); }); },
    dDi: function () { return discWrap('dd', '#F1EEDF', '#D9CBA3', function (c) { return hillsD(c, 120) + '<path d="M0 196 C60 180 120 186 240 170 L240 240 L0 240 Z" fill="#E6D6B8"/><path d="M20 214 C80 196 150 196 230 184" stroke="#C9B48E" stroke-width="10" stroke-linecap="round" fill="none" opacity="0.6"/>' + '<g transform="translate(58 106)">' + puhut(c) + '</g>'; }); }
  };
  window.LETTER = { TEN: TEN, shade: shade, parts: { sheet: sheet, fan: fan, flatLetter: flatLetter, inkstone: inkstone, inkcake: inkcake, brushRest: brushRest, brushPot: brushPot, envelope: envelope, sealSet: sealSet, stamp: stamp, letterBox: letterBox, geese: geese, yahuaSheet: yahuaSheet, boat: boat, puhut: puhut, inkCols: inkCols }, discs: discs };
  for (var k in discs) window.LETTER[k] = discs[k];
})();
