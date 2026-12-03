/* 宋朝姑娘·寝具器物（精细版 v2）——No.26 睡觉篇。依赖 wine_motifs_v2.js（WINE.ctx / blossom / fall）。
 * 每个 part(c, …) 返回局部坐标 SVG 片段；枕类以底面中心为原点 (0,0)，向上为负 y。 */
(function () {
  var W = window.WINE, INK = '#3E4852', ROSE = '#C996A0', GOLD = '#D6AA78';
  function r1(n) { return Math.round(n * 100) / 100; }
  function shadow(cx, cy, rx, ry, op) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + INK + '" opacity="' + (op || 0.12) + '"/>'; }
  var uid = 0;
  /* 枕面轮廓点：shape = yao(腰圆，前沿内凹) / octa(八方) / ingot(银锭，中腰收) / box(长方) */
  function outline(shape, a, b, sag) {
    var pts = [], N = 72;
    for (var i = 0; i < N; i++) {
      var t = i / N * Math.PI * 2, x = a * Math.cos(t), y = b * Math.sin(t);
      var u = x / a;
      if (shape === 'octa') {
        // 切角矩形：用超椭圆近似后再取八边
      }
      if (shape === 'yao') { if (y > 0) y -= b * 0.32 * (1 - u * u); else y += b * 0.18 * (1 - u * u); }
      if (shape === 'ingot') { y *= 1 - 0.34 * (1 - u * u); x *= 1.0; }
      if (shape === 'box') { var p = 6, ct = Math.cos(t), st = Math.sin(t); x = a * Math.sign(ct) * Math.pow(Math.abs(ct), 2 / p); y = b * Math.sign(st) * Math.pow(Math.abs(st), 2 / p); }
      y -= sag * (1 - Math.min(1, (x / a) * (x / a)));
      pts.push([x, y]);
    }
    if (shape === 'octa') {
      var k = 0.3; pts = [[-a, -b * (1 - k * 1.4)], [-a * (1 - k), -b], [a * (1 - k), -b], [a, -b * (1 - k * 1.4)], [a, b * (1 - k * 1.4)], [a * (1 - k), b], [-a * (1 - k), b], [-a, b * (1 - k * 1.4)]];
      // 枕面下凹
      pts = pts.map(function (p) { return [p[0], p[1] - sag * (1 - Math.min(1, (p[0] / a) * (p[0] / a)))]; });
    }
    return pts;
  }
  function pathOf(pts, close) { return pts.map(function (p, i) { return (i ? 'L' : 'M') + r1(p[0]) + ' ' + r1(p[1]); }).join(' ') + (close ? ' Z' : ''); }
  /* 瓷枕。opt: shape, w(宽), d(枕面纵深), h(侧面高), glaze: cizhou / qingbai / ding / sancai / stone */
  var GL = {
    cizhou: { top: ['#FBF6EA', '#EFE5D0'], side: ['#F3EAD6', '#D9CAAA'], edge: '#9C8460', ink: '#3A2A22' },
    qingbai: { top: ['#EEF6F2', '#C6DDD6'], side: ['#D5E7E1', '#9FC0B8'], edge: '#6E948C', ink: '#7FA79E' },
    ding: { top: ['#FBF5E6', '#EADDC0'], side: ['#F1E6CC', '#D3C29C'], edge: '#A48E66', ink: '#C9B48A' },
    cel: { top: ['#E2EEE6', '#A9C6B8'], side: ['#B9D2C5', '#7FA595'], edge: '#5D7F72', ink: '#5E8676' },
    stone: { top: ['#EAE7E0', '#BEBAB0'], side: ['#CFCBC2', '#9C988E'], edge: '#77736A', ink: '#9A958A' },
    sancai: { top: ['#F3E7C8', '#E2C98E'], side: ['#E8CF96', '#C49A55'], edge: '#8E6A35', ink: '#5E8E5E' }
  };
  function ciPillow(c, opt) {
    opt = opt || {}; uid++;
    var shape = opt.shape || 'yao', w = opt.w || 100, dp = opt.d || 34, h = opt.h || 26, sag = opt.sag === undefined ? 5 : opt.sag;
    var g = GL[opt.glaze || 'cizhou'], a = w / 2, b = dp / 2;
    var id = 'cp' + uid;
    var topG = c.lg(id + 't', 0, 0, 0.3, 1, [[0, g.top[0]], [1, g.top[1]]]);
    var sideG = c.lg(id + 's', 0, 0, 1, 0, [[0, g.side[1]], [0.25, g.side[0]], [0.6, g.side[0]], [1, g.side[1]]]);
    var pts = outline(shape, a, b, sag);
    var oy = -h - b; // 枕面中心
    var top = pts.map(function (p) { return [p[0], p[1] + oy]; });
    // 前半（y 大于中心那侧）的外缘：取 x 极值之间、在前的点
    var iL = 0, iR = 0;
    top.forEach(function (p, i) { if (p[0] < top[iL][0]) iL = i; if (p[0] > top[iR][0]) iR = i; });
    var front = [];
    // 前沿：从右端沿 y 增大方向走到左端
    var n = top.length, i0 = iR;
    for (var k = 0; k <= n; k++) { var idx = (i0 + k) % n; front.push(top[idx]); if (idx === iL) break; }
    var taper = opt.taper === undefined ? 0.93 : opt.taper;
    var side = front.concat(front.slice().reverse().map(function (p) { return [p[0] * taper, p[1] + h - (p[1] - oy) * 0.15]; }));
    var fm = front.reduce(function (m, p) { return Math.abs(p[0]) < Math.abs(m[0]) ? p : m; }, front[0]);
    var off = fm[1] + h - (fm[1] - oy) * 0.15; // 前壁中点底边
    var s = '';
    s += '<path d="' + pathOf(side, true) + '" fill="' + sideG + '" stroke="' + g.edge + '" stroke-width="0.9" stroke-linejoin="round"/>';
    // 侧面纹饰
    var clipS = c.raw(id + 'cs', '<clipPath id="' + c.p + id + 'cs"><path d="' + pathOf(side, true) + '"/></clipPath>');
    var deco = '';
    if (opt.glaze === 'cizhou') {
      // 开光：前壁一个圆角框，内画几笔草叶
      deco += '<rect x="' + (-a * 0.62) + '" y="' + (-h * 0.82) + '" width="' + (a * 1.24) + '" height="' + (h * 0.6) + '" rx="' + (h * 0.22) + '" fill="none" stroke="' + g.ink + '" stroke-width="0.9" opacity="0.75"/>';
      for (var j = -a * 0.5; j < a * 0.5; j += 9) deco += '<path d="M' + r1(j) + ' ' + r1(-h * 0.3) + ' q2 -5 6 -7" fill="none" stroke="' + g.ink + '" stroke-width="1.1" stroke-linecap="round" opacity="0.7"/>';
      deco += '<path d="M' + (-a) + ' ' + (-h * 0.1) + ' H' + a + '" stroke="' + g.ink + '" stroke-width="0.7" opacity="0.5"/>';
    } else if (opt.glaze === 'sancai') {
      for (var j2 = -a; j2 < a; j2 += 9) deco += '<path d="M' + j2 + ' ' + (-h) + ' q3 ' + h * 0.5 + ' 0 ' + h + '" stroke="#6E9A62" stroke-width="3" opacity="0.45" fill="none"/>';
    } else {
      deco += '<path d="M' + (-a) + ' ' + (-h * 0.2) + ' H' + a + '" stroke="' + g.edge + '" stroke-width="0.7" opacity="0.5"/>';
      for (var j3 = -a + 8; j3 < a - 4; j3 += 12) deco += '<path d="M' + j3 + ' ' + (-h * 0.62) + ' q4 -5 8 0" fill="none" stroke="' + g.ink + '" stroke-width="0.9" opacity="0.7"/>';
    }
    s += '<g clip-path="' + clipS + '"><g transform="translate(0 ' + r1(off) + ')">' + deco + '</g>' + '<path d="M' + (-a) + ' ' + (-h) + ' L' + (-a * 0.6) + ' 0" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="6"/></g>';
    // 枕面
    s += '<path d="' + pathOf(top, true) + '" fill="' + topG + '" stroke="' + g.edge + '" stroke-width="0.9" stroke-linejoin="round"/>';
    var clipT = c.raw(id + 'ct', '<clipPath id="' + c.p + id + 'ct"><path d="' + pathOf(top, true) + '"/></clipPath>');
    var inner = pts.map(function (p) { return [p[0] * 0.8, p[1] * 0.74 + oy]; });
    var pat = '';
    var fs = b / a; // 透视压扁
    if (opt.glaze === 'cizhou') {
      pat += '<path d="' + pathOf(inner, true) + '" fill="none" stroke="' + g.ink + '" stroke-width="1.1" opacity="0.85"/>';
      pat += '<path d="' + pathOf(pts.map(function (p) { return [p[0] * 0.86, p[1] * 0.82 + oy]; }), true) + '" fill="none" stroke="' + g.ink + '" stroke-width="0.6" opacity="0.6"/>';
      // 折枝花：黑花
      pat += '<g transform="translate(0 ' + (oy - sag * 0.6) + ') scale(1 ' + r1(fs * 1.5) + ')">';
      pat += '<path d="M-26 6 C-14 2 -4 -2 6 -8 C14 -12 20 -12 26 -10" fill="none" stroke="' + g.ink + '" stroke-width="1.6" stroke-linecap="round"/>';
      var lv = [[-18, 3, -30], [-8, -1, 30], [4, -7, -40], [14, -11, 26], [-22, 5, 60]];
      lv.forEach(function (l) { pat += '<path d="M0 0 C3 -4 9 -5 13 -2 C9 1 4 2 0 0Z" fill="' + g.ink + '" transform="translate(' + l[0] + ' ' + l[1] + ') rotate(' + l[2] + ')"/>'; });
      pat += '<g transform="translate(8 -4)"><circle r="7" fill="' + g.ink + '"/>';
      for (var q = 0; q < 8; q++) pat += '<path d="M0 0 L0 -6.5" stroke="#FBF6EA" stroke-width="0.7" transform="rotate(' + (q * 45) + ')"/>';
      pat += '<circle r="2" fill="#FBF6EA"/></g></g>';
    } else if (opt.glaze === 'qingbai' || opt.glaze === 'cel') {
      pat += '<path d="' + pathOf(inner, true) + '" fill="none" stroke="' + g.ink + '" stroke-width="0.9" opacity="0.8"/>';
      pat += '<g transform="translate(0 ' + (oy - sag * 0.6) + ') scale(1 ' + r1(fs * 1.6) + ')" fill="none" stroke="' + g.ink + '" stroke-width="1" opacity="0.85">';
      // 刻花：缠枝莲叶
      pat += '<path d="M-24 4 C-16 -8 -6 -8 0 0 C6 8 16 8 24 -4"/><path d="M-12 -4 C-14 -10 -8 -14 -4 -10 M10 4 C12 10 6 14 2 10"/>';
      pat += '<path d="M0 0 C-3 -5 -2 -9 0 -12 C2 -9 3 -5 0 0Z M0 0 C-5 -3 -9 -3 -11 -1 M0 0 C5 -3 9 -3 11 -1"/></g>';
    } else if (opt.glaze === 'ding') {
      pat += '<path d="' + pathOf(inner, true) + '" fill="none" stroke="' + g.ink + '" stroke-width="0.8" opacity="0.8"/>';
      pat += '<g transform="translate(0 ' + (oy - sag * 0.6) + ') scale(1 ' + r1(fs * 1.6) + ')" fill="none" stroke="' + g.ink + '" stroke-width="0.9">';
      pat += '<path d="M-20 2 C-10 -10 10 -10 20 2 M-14 2 C-8 -4 8 -4 14 2 M0 -10 L0 4"/></g>';
    } else if (opt.glaze === 'sancai') {
      pat += '<g opacity="0.55"><ellipse cx="-14" cy="' + oy + '" rx="12" ry="5" fill="#6E9A62"/><ellipse cx="14" cy="' + (oy - 2) + '" rx="10" ry="4" fill="#B07A3A"/><ellipse cx="2" cy="' + (oy + 4) + '" rx="8" ry="3" fill="#FFFFFF"/></g>';
    }
    s += '<g clip-path="' + clipT + '">' + pat + '<ellipse cx="' + (-a * 0.35) + '" cy="' + (oy - b * 0.35) + '" rx="' + a * 0.4 + '" ry="' + b * 0.28 + '" fill="#FFFFFF" opacity="0.38"/></g>';
    // 通气孔（侧面小孔）
    if (opt.hole !== false) s += '<circle cx="' + (a * 0.8) + '" cy="' + (off - h * 0.5) + '" r="1.6" fill="' + g.edge + '" opacity="0.7"/>';
    return shadow(0, 2, a * 1.02, 4.5, 0.14) + '<g transform="translate(0 ' + r1(-off) + ')">' + s + '</g>';
  }
  /* 菊花：x,y,r，col 花瓣色 */
  function mum(x, y, r, col, core) {
    col = col || '#EFC75E';
    var s = '<g transform="translate(' + x + ' ' + y + ')">';
    for (var ring = 0; ring < 2; ring++) {
      var n = ring ? 12 : 16, rr = ring ? r * 0.66 : r;
      for (var i = 0; i < n; i++) {
        var ang = i * 360 / n + ring * 11;
        s += '<path d="M0 0 C' + r1(-rr * 0.16) + ' ' + r1(-rr * 0.4) + ' ' + r1(-rr * 0.12) + ' ' + r1(-rr * 0.9) + ' 0 ' + r1(-rr) + ' C' + r1(rr * 0.12) + ' ' + r1(-rr * 0.9) + ' ' + r1(rr * 0.16) + ' ' + r1(-rr * 0.4) + ' 0 0Z" fill="' + (ring ? shadeC(col, 0.18) : col) + '" stroke="#B88B2E" stroke-width="' + r1(Math.max(0.3, r * 0.04)) + '" transform="rotate(' + ang + ')"/>';
      }
    }
    s += '<circle r="' + r1(r * 0.24) + '" fill="' + (core || '#C98F2E') + '"/>';
    return s + '</g>';
  }
  function shadeC(hex, k) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    function f(v) { return Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); }
    return '#' + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
  }
  /* 菊枕：布面软枕（长约 96），两端扎口；底中心 (0,0) */
  function juPillow(c, opt) {
    opt = opt || {}; uid++;
    var id = 'jp' + uid, base = opt.base || '#F1DFB2';
    var gr = c.lg(id, 0, 0, 0, 1, [[0, shadeC(base, 0.45)], [0.5, base], [1, shadeC(base, -0.16)]]);
    var s = shadow(0, 2, 52, 4.5, 0.14);
    var body = 'M-44 -2 C-50 -8 -50 -30 -44 -36 C-24 -42 24 -42 44 -36 C50 -30 50 -8 44 -2 C24 3 -24 3 -44 -2Z';
    s += '<path d="' + body + '" fill="' + gr + '" stroke="#A88A52" stroke-width="0.9"/>';
    var clip = c.raw(id + 'c', '<clipPath id="' + c.p + id + 'c"><path d="' + body + '"/></clipPath>');
    var pat = '';
    // 缠枝小菊绣纹
    for (var i = 0; i < 4; i++) {
      var x = -33 + i * 22, y = -19 + (i % 2 ? -4 : 4);
      pat += mum(x, y, 5.2, '#E7B54A');
      pat += '<path d="M' + (x - 9) + ' ' + (y + 6) + ' C' + (x - 4) + ' ' + (y + 2) + ' ' + (x + 4) + ' ' + (y + 10) + ' ' + (x + 12) + ' ' + (y + 4) + '" fill="none" stroke="#7E9A6E" stroke-width="0.9"/>';
      pat += '<path d="M0 0 C2 -3 6 -3 8 -1 C6 1 2 1 0 0Z" fill="#8EAA7C" transform="translate(' + (x + 4) + ' ' + (y + 7) + ') rotate(-20)"/>';
    }
    pat += '<path d="M-46 -30 C-20 -36 20 -36 46 -30" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="2.4" fill="none"/>';
    pat += '<path d="M-46 -6 C-20 0 20 0 46 -6" stroke="#8C6E3A" stroke-opacity="0.18" stroke-width="5" fill="none"/>';
    s += '<g clip-path="' + clip + '">' + pat + '</g>';
    // 扎口与流苏
    [-1, 1].forEach(function (sd) {
      var x = sd * 46;
      s += '<path d="M' + x + ' -34 C' + (x + sd * 4) + ' -26 ' + (x + sd * 4) + ' -12 ' + x + ' -4" stroke="' + ROSE + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
      s += '<path d="M' + (x + sd * 2) + ' -20 C' + (x + sd * 8) + ' -18 ' + (x + sd * 10) + ' -12 ' + (x + sd * 9) + ' -6" stroke="' + ROSE + '" stroke-width="1.2" fill="none"/>';
    });
    return s;
  }
  /* 纸被：叠起的楮纸被（宽约 110），皱纹纸理；底中心 (0,0) */
  function paperQuilt(c, opt) {
    opt = opt || {}; uid++;
    var id = 'pq' + uid;
    var top = c.lg(id + 't', 0, 0, 1, 1, [[0, '#FFFFFF'], [1, '#EEE9DE']]);
    var side = c.lg(id + 's', 0, 0, 0, 1, [[0, '#F4F0E6'], [1, '#D9D1C0']]);
    var s = shadow(0, 2, 60, 5, 0.14);
    var layers = opt.layers || 3, lh = 11;
    for (var i = 0; i < layers; i++) {
      var y = -i * lh, inset = i * 2.5;
      s += '<path d="M' + (-56 + inset) + ' ' + (y - 2) + ' C' + (-58 + inset) + ' ' + (y - 8) + ' ' + (-58 + inset) + ' ' + (y - lh + 2) + ' ' + (-54 + inset) + ' ' + (y - lh) + ' L' + (54 - inset) + ' ' + (y - lh) + ' C' + (58 - inset) + ' ' + (y - lh + 2) + ' ' + (58 - inset) + ' ' + (y - 8) + ' ' + (56 - inset) + ' ' + (y - 2) + ' C30 ' + (y + 1) + ' -30 ' + (y + 1) + ' ' + (-56 + inset) + ' ' + (y - 2) + 'Z" fill="' + side + '" stroke="#B9AE98" stroke-width="0.8"/>';
      s += '<path d="M' + (-50 + inset) + ' ' + (y - lh * 0.5) + ' C-20 ' + (y - lh * 0.5 + 2) + ' 20 ' + (y - lh * 0.5 - 2) + ' ' + (50 - inset) + ' ' + (y - lh * 0.5) + '" stroke="#C9BFAA" stroke-width="0.6" fill="none"/>';
    }
    var ty = -layers * lh;
    var tp = 'M' + (-54 + layers * 2.5) + ' ' + ty + ' L' + (-40) + ' ' + (ty - 22) + ' L' + 40 + ' ' + (ty - 22) + ' L' + (54 - layers * 2.5) + ' ' + ty + ' Z';
    s += '<path d="' + tp + '" fill="' + top + '" stroke="#B9AE98" stroke-width="0.8" stroke-linejoin="round"/>';
    var clip = c.raw(id + 'c', '<clipPath id="' + c.p + id + 'c"><path d="' + tp + '"/></clipPath>');
    var cr = '', r = 11;
    function rnd() { r = (r * 9301 + 49297) % 233280; return r / 233280; }
    for (var k = 0; k < 26; k++) {
      var x = -50 + rnd() * 100, yy = ty - 2 - rnd() * 18, l = 6 + rnd() * 10;
      cr += '<path d="M' + r1(x) + ' ' + r1(yy) + ' l' + r1(l * 0.5) + ' ' + r1(-1.5 + rnd() * 3) + ' l' + r1(l * 0.5) + ' ' + r1(-1.5 + rnd() * 3) + '" stroke="#CFC5B0" stroke-width="0.55" fill="none"/>';
    }
    // 角上一枝淡梅印纹
    cr += '<g opacity="0.55">' + W.blossom(28, ty - 12, 4.2, '#FBE7E7', '#E2AEB4') + W.blossom(36, ty - 7, 3, '#FBE7E7', '#E2AEB4') + '<path d="M18 ' + (ty - 5) + ' C24 ' + (ty - 9) + ' 30 ' + (ty - 12) + ' 40 ' + (ty - 15) + '" stroke="#C9A79A" stroke-width="0.8" fill="none"/></g>';
    s += '<g clip-path="' + clip + '">' + cr + '</g>';
    // 系带
    s += '<path d="M-6 ' + (ty - 22) + ' L-6 0 M6 ' + (ty - 22) + ' L6 0" stroke="' + ROSE + '" stroke-width="1.3" opacity="0.75"/>';
    return s;
  }
  /* 三扇纸屏：宽约 120 高 h；底中心 (0,0)；画淡墨远山 */
  function paperScreen(c, opt) {
    opt = opt || {}; uid++;
    var id = 'ps' + uid, h = opt.h || 110;
    var paper = c.lg(id, 0, 0, 0, 1, [[0, '#FFFDF8'], [1, '#F1EADC']]);
    var s = shadow(0, 2, 66, 4, 0.12);
    var panels = [[-62, -22, 6], [-20, 20, 0], [22, 62, -6]];
    panels.forEach(function (p, i) {
      var x0 = p[0], x1 = p[1], sk = p[2];
      var d = 'M' + x0 + ' 0 L' + x0 + ' ' + (-h + sk) + ' L' + x1 + ' ' + (-h - sk * 0.2) + ' L' + x1 + ' 0 Z';
      s += '<path d="' + d + '" fill="#9C7A54" stroke="#6E5236" stroke-width="0.9"/>';
      var pi = 'M' + (x0 + 4) + ' -6 L' + (x0 + 4) + ' ' + (-h + sk + 6) + ' L' + (x1 - 4) + ' ' + (-h - sk * 0.2 + 6) + ' L' + (x1 - 4) + ' -6 Z';
      s += '<path d="' + pi + '" fill="' + paper + '"/>';
      var cl = c.raw(id + 'c' + i, '<clipPath id="' + c.p + id + 'c' + i + '"><path d="' + pi + '"/></clipPath>');
      var m = '<g clip-path="' + cl + '" opacity="0.75">';
      var by = -h * 0.42 + i * 4;
      m += '<path d="M' + (x0 - 4) + ' ' + by + ' C' + (x0 + 8) + ' ' + (by - 16) + ' ' + (x0 + 18) + ' ' + (by - 20) + ' ' + (x0 + 26) + ' ' + (by - 8) + ' C' + (x0 + 32) + ' ' + (by - 14) + ' ' + (x1 - 2) + ' ' + (by - 12) + ' ' + (x1 + 6) + ' ' + (by + 2) + ' L' + (x1 + 6) + ' ' + (by + 30) + ' L' + (x0 - 4) + ' ' + (by + 30) + 'Z" fill="#B9CCC6"/>';
      m += '<path d="M' + (x0 - 4) + ' ' + (by + 10) + ' C' + (x0 + 14) + ' ' + (by) + ' ' + (x1 - 10) + ' ' + (by + 2) + ' ' + (x1 + 6) + ' ' + (by + 12) + ' L' + (x1 + 6) + ' ' + (by + 40) + ' L' + (x0 - 4) + ' ' + (by + 40) + 'Z" fill="#94B3AB"/>';
      if (i === 2) m += '<circle cx="' + (x0 + 26) + '" cy="' + (-h * 0.72) + '" r="7" fill="#F6E3C6"/>';
      if (i === 0) m += '<path d="M' + (x0 + 8) + ' ' + (-h * 0.7) + ' l3 -2 l3 2 M' + (x0 + 16) + ' ' + (-h * 0.76) + ' l2.4 -1.6 l2.4 1.6" stroke="#6A6A6A" stroke-width="0.7" fill="none"/>';
      m += '</g>';
      s += m;
      s += '<path d="' + pi + '" fill="none" stroke="#C9B394" stroke-width="0.6"/>';
      s += '<rect x="' + (x0 + 2) + '" y="-3" width="' + (x1 - x0 - 4) + '" height="3" fill="#7A5C3A"/>';
    });
    return s;
  }
  /* 竹席卷：长约 70，底中心 */
  function matRoll(c) {
    uid++; var id = 'mr' + uid;
    var g = c.lg(id, 0, 0, 0, 1, [[0, '#EBD9A4'], [0.5, '#D9BF7C'], [1, '#B59650']]);
    var s = shadow(0, 2, 38, 3.4, 0.14);
    s += '<rect x="-34" y="-16" width="68" height="16" rx="8" fill="' + g + '" stroke="#8E7440" stroke-width="0.8"/>';
    for (var x = -30; x < 32; x += 4) s += '<path d="M' + x + ' -15 L' + x + ' -1" stroke="#9E8448" stroke-width="0.5" opacity="0.7"/>';
    s += '<ellipse cx="34" cy="-8" rx="4" ry="8" fill="#E8D49A" stroke="#8E7440" stroke-width="0.8"/>';
    s += '<path d="M34 -8 m-2.4 0 a2.4 5 0 1 0 4.8 0 a2.4 5 0 1 0 -4.8 0 M34 -8 m-1 0 a1 2.4 0 1 0 2 0" stroke="#8E7440" stroke-width="0.5" fill="none"/>';
    s += '<path d="M-14 -16 L-14 0 M14 -16 L14 0" stroke="' + ROSE + '" stroke-width="1.6"/>';
    return s;
  }
  /* 一册线装书（随手放在一边），底中心 */
  function book(c, opt) {
    opt = opt || {};
    var s = shadow(0, 1.5, 24, 2.6, 0.12);
    s += '<g transform="rotate(' + (opt.rot || -6) + ')">';
    s += '<path d="M-22 0 L22 0 L22 -4 L-22 -4 Z" fill="#F4EEDF" stroke="#A8957A" stroke-width="0.6"/>';
    s += '<path d="M-21 -1.4 H21 M-21 -2.6 H21" stroke="#D8CDB6" stroke-width="0.4"/>';
    s += '<path d="M-22 -4 L-14 -14 L28 -14 L22 -4 Z" fill="' + (opt.cover || '#5E7F86') + '" stroke="#3E5A60" stroke-width="0.7" stroke-linejoin="round"/>';
    s += '<path d="M-6 -6 L-1 -12.4 L5 -12.4 L0 -6 Z" fill="#F4EEDF" opacity="0.92"/>';
    s += '<path d="M17 -5 L23 -13 M19.4 -5 L25.4 -13" stroke="#E9E0CC" stroke-width="0.5"/>';
    for (var k = 0; k < 4; k++) { var t = k / 3; s += '<path d="M' + r1(22 + 6 * t - 3.2) + ' ' + r1(-4 - 10 * t) + ' h3.4" stroke="#F4EEDF" stroke-width="0.8"/>'; }
    return s + '</g>';
  }
  /* 纱厨：四柱带顶的纱帐框，宽 w 高 h；底中心；纱半透明，两侧束起 */
  function gauze(c, opt) {
    opt = opt || {}; uid++;
    var id = 'gz' + uid, w = opt.w || 220, h = opt.h || 170, a = w / 2;
    var gz = c.lg(id, 0, 0, 0, 1, [[0, '#E6F0EC', 0.85], [1, '#D4E4DE', 0.5]]);
    var s = '';
    s += '<path d="M' + (-a) + ' ' + (-h) + ' L' + a + ' ' + (-h) + '" stroke="#8C6E4C" stroke-width="3.2" stroke-linecap="round"/>';
    s += '<path d="M' + (-a + 8) + ' ' + (-h + 6) + ' L' + (a - 8) + ' ' + (-h + 6) + '" stroke="#B49270" stroke-width="1.2"/>';
    // 顶上垂帘
    var fr = 'M' + (-a + 4) + ' ' + (-h + 2);
    for (var x = -a + 4; x < a - 4; x += 16) fr += ' Q' + (x + 8) + ' ' + (-h + 14) + ' ' + (x + 16) + ' ' + (-h + 2);
    s += '<path d="' + fr + ' L' + (a - 4) + ' ' + (-h + 2) + ' Z" fill="#F2E3D8" stroke="#C9A79A" stroke-width="0.8"/>';
    // 两侧纱幔（上宽下束）
    [-1, 1].forEach(function (sd) {
      var x0 = sd * (a - 4), x1 = sd * (a - 34), bx = sd * (a - 6);
      var d = 'M' + x0 + ' ' + (-h + 4) + ' L' + x1 + ' ' + (-h + 4) + ' C' + (sd * (a - 30)) + ' ' + (-h * 0.62) + ' ' + (sd * (a - 10)) + ' ' + (-h * 0.5) + ' ' + bx + ' ' + (-h * 0.46) + ' C' + (sd * (a - 18)) + ' ' + (-h * 0.3) + ' ' + (sd * (a - 22)) + ' ' + (-h * 0.12) + ' ' + (sd * (a - 20)) + ' 0 L' + x0 + ' 0 Z';
      s += '<path d="' + d + '" fill="' + gz + '" stroke="#A9C3BA" stroke-width="0.8"/>';
      for (var k = 1; k < 4; k++) s += '<path d="M' + (x0 + (x1 - x0) * k / 4) + ' ' + (-h + 6) + ' C' + (sd * (a - 14)) + ' ' + (-h * 0.6) + ' ' + bx + ' ' + (-h * 0.5) + ' ' + bx + ' ' + (-h * 0.47) + '" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="0.7" fill="none"/>';
      s += '<ellipse cx="' + bx + '" cy="' + (-h * 0.46) + '" rx="4.6" ry="3" fill="' + ROSE + '"/>';
      s += '<path d="M' + bx + ' ' + (-h * 0.44) + ' l' + (sd * 2) + ' 14 M' + bx + ' ' + (-h * 0.44) + ' l' + (-sd * 2) + ' 12" stroke="' + ROSE + '" stroke-width="1.2"/>';
      // 柱
      s += '<path d="M' + (sd * a) + ' ' + (-h) + ' L' + (sd * a) + ' 0" stroke="#8C6E4C" stroke-width="3" stroke-linecap="round"/>';
    });
    return s;
  }
  window.SLEEP = { parts: { ciPillow: ciPillow, juPillow: juPillow, paperQuilt: paperQuilt, paperScreen: paperScreen, matRoll: matRoll, book: book, gauze: gauze, mum: mum } };
})();
