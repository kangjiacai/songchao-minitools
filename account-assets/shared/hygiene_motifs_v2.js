/* 宋朝姑娘·洁齿器物（精细版 v2）——No.27 刷牙篇。依赖 wine_motifs_v2.js（WINE.ctx / blossom / fall）。
 * 每个 part(c, …) 返回局部坐标 SVG 片段；多数以着案点 (0,0) 为原点，向上为负 y。
 * 形制为文献意绘，非文物复原。 */
(function () {
  var W = window.WINE, INK = '#3E4852', ROSE = '#C996A0', GOLD = '#D6AA78', CEL = '#5D7F7B';
  function r1(n) { return Math.round(n * 100) / 100; }
  function shadow(cx, cy, rx, ry, op) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + INK + '" opacity="' + (op || 0.12) + '"/>'; }
  var uid = 0;

  /* 刷牙子：簪式骨/角柄 + 扁平刷头 + 两排短而齐的马尾鬃。切勿画成毛笔（不要尖锋、不要粗杆圆头）。origin 在柄尾着案。 */
  function brush(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'br' + uid;
    var L = opt.len || 86;
    var lay = !!opt.lay;
    var handle = c.lg(id + 'h', 0, 0, 1, 0, [[0, '#F3E6C8'], [0.5, '#E4C99A'], [1, '#C4A06A']]);
    var headG = c.lg(id + 'd', 0, 0, 1, 0, [[0, '#EFE0C0'], [0.5, '#DCC8A0'], [1, '#B89462']]);
    var hair = ['#3E342C', '#5A4A40', '#6E5C50', '#4A3E36', '#7A6A5C'];
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2, lay ? L * 0.42 : 8, lay ? 4.5 : 3, 0.1);
    var hw = opt.hw || 3.6;          // 柄细
    var hh = opt.hh || 11;           // 刷头宽、扁
    var neck = L * 0.78;             // 柄到头的分界
    var headH = L * 0.08;            // 头本身很短
    var bris = opt.bris || 11;       // 短鬃，齐平
    var body = '';
    /* 柄尾：小小圆头 + 簪孔，不要画成毛笔的粗圆砣 */
    body += '<ellipse cx="0" cy="0" rx="' + (hw * 0.95) + '" ry="' + (hw * 0.8) + '" fill="' + handle + '" stroke="#8A6E4E" stroke-width="0.8"/>';
    body += '<circle cx="0" cy="0" r="' + (hw * 0.32) + '" fill="none" stroke="#8A6E4E" stroke-width="0.7"/>';
    /* 细长柄 */
    body += '<path d="M' + (-hw) + ' ' + (-hw * 0.4) + ' L' + (-hw * 0.85) + ' ' + (-neck) + ' L' + (hw * 0.85) + ' ' + (-neck) + ' L' + hw + ' ' + (-hw * 0.4) + ' Z" fill="' + handle + '" stroke="#8A6E4E" stroke-width="0.85" stroke-linejoin="round"/>';
    body += '<path d="M' + (-hw * 0.35) + ' ' + (-hw * 0.8) + ' L' + (-hw * 0.25) + ' ' + (-neck + 2) + '" fill="none" stroke="#FFF6E0" stroke-opacity="0.6" stroke-width="0.9" stroke-linecap="round"/>';
    /* 颈箍（丝线捆扎） */
    var by = -neck;
    body += '<rect x="' + (-hw * 1.15) + '" y="' + (by - 1.4) + '" width="' + (hw * 2.3) + '" height="3.4" rx="0.7" fill="#8C5A3C" stroke="#6A4030" stroke-width="0.5"/>';
    body += '<path d="M' + (-hw) + ' ' + (by + 0.3) + ' H' + hw + '" stroke="#D9A078" stroke-width="0.5" opacity="0.85"/>';
    /* 扁平刷头：比柄略宽的小铲形，不是圆锥 */
    var hy0 = by - 1.4, hy1 = by - 1.4 - headH;
    body += '<path d="M' + (-hh / 2) + ' ' + hy0 + ' L' + (-hh / 2 + 0.4) + ' ' + hy1 + ' L' + (hh / 2 - 0.4) + ' ' + hy1 + ' L' + (hh / 2) + ' ' + hy0 + ' Z" fill="' + headG + '" stroke="#8A6E4E" stroke-width="0.8" stroke-linejoin="round"/>';
    /* 植毛小孔示意（两排） */
    var cols = 8, rows = 2;
    for (var r = 0; r < rows; r++) {
      for (var i = 0; i < cols; i++) {
        var x = -hh * 0.38 + (i / (cols - 1)) * hh * 0.76;
        var y = hy1 + 1.2 + r * 1.6;
        body += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="0.55" fill="#6A5038"/>';
      }
    }
    /* 短而齐的马尾鬃：两排，顶端几乎齐平，两侧只微微外翻，绝不成尖锋 */
    var bristles = '';
    for (var r2 = 0; r2 < rows; r2++) {
      for (var i2 = 0; i2 < cols; i2++) {
        var x2 = -hh * 0.38 + (i2 / (cols - 1)) * hh * 0.76 + (r2 ? 0.25 : -0.25);
        var y0 = hy1 - 0.2;
        var len = bris + (r2 ? 0.6 : 0) - Math.abs(i2 - (cols - 1) / 2) * 0.15;
        var lean = (i2 - (cols - 1) / 2) * 0.28;
        var col = hair[(i2 + r2 * 3) % hair.length];
        bristles += '<path d="M' + x2.toFixed(1) + ' ' + y0.toFixed(1) + ' C' + (x2 + lean * 0.25).toFixed(1) + ' ' + (y0 - len * 0.5).toFixed(1) + ' ' + (x2 + lean * 0.7).toFixed(1) + ' ' + (y0 - len * 0.85).toFixed(1) + ' ' + (x2 + lean).toFixed(1) + ' ' + (y0 - len).toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="1.25" stroke-linecap="round"/>';
      }
    }
    body += bristles;
    /* 再加一层稍淡的短毛，让刷头显得密 */
    for (var j = 0; j < 7; j++) {
      var x3 = -hh * 0.34 + j * (hh * 0.68 / 6);
      body += '<path d="M' + x3.toFixed(1) + ' ' + (hy1 - 0.2).toFixed(1) + ' L' + (x3 + (j - 3) * 0.15).toFixed(1) + ' ' + (hy1 - bris * 0.72).toFixed(1) + '" fill="none" stroke="#8A7A6C" stroke-width="0.7" stroke-linecap="round" opacity="0.7"/>';
    }
    if (lay) {
      s += '<g transform="rotate(-78) translate(0 3)">' + body + '</g>';
    } else {
      var rot = opt.rot !== undefined ? opt.rot : -16;
      s += '<g transform="rotate(' + rot + ')">' + body + '</g>';
    }
    return s;
  }

  /* 杨枝：细柳枝，一头被咬散成纤维。origin 着案。 */
  function yangzhi(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'yz' + uid;
    var wood = c.lg(id + 'w', 0, 1, 0, 0, [[0, '#7A5A38'], [0.5, '#C4A06A'], [1, '#8A6A42']]);
    var s = shadow(0, 2, 8, 3, 0.1);
    var L = opt.len || 78;
    s += '<path d="M0 0 C-2 ' + (-L * 0.3) + ' 2 ' + (-L * 0.55) + ' -0.5 ' + (-L * 0.78) + '" fill="none" stroke="' + wood + '" stroke-width="3.4" stroke-linecap="round"/>';
    s += '<path d="M-0.6 ' + (-L * 0.1) + ' C-1.4 ' + (-L * 0.35) + ' 0.6 ' + (-L * 0.55) + ' -0.2 ' + (-L * 0.74) + '" fill="none" stroke="#E8D5A8" stroke-width="0.8" stroke-linecap="round" opacity="0.55"/>';
    /* 嫩芽小叶 */
    s += '<path d="M-1 ' + (-L * 0.42) + ' C-8 ' + (-L * 0.46) + ' -10 ' + (-L * 0.38) + ' -3 ' + (-L * 0.36) + ' Z" fill="#7E9A6E" stroke="#5A7A52" stroke-width="0.5"/>';
    s += '<path d="M1 ' + (-L * 0.56) + ' C8 ' + (-L * 0.6) + ' 10 ' + (-L * 0.5) + ' 3 ' + (-L * 0.5) + ' Z" fill="#8AA87A" stroke="#5A7A52" stroke-width="0.5"/>';
    /* 咬散的枝头纤维 */
    var fibers = ['#D9CBA8', '#C8B894', '#E8DCC0', '#B8A47C', '#D0C09A', '#EFE6D0'];
    var top = -L * 0.78;
    for (var i = 0; i < 11; i++) {
      var x = (i - 5) * 1.15;
      var len = 10 + (i % 4) * 2.2;
      var lean = (i - 5) * 0.7;
      s += '<path d="M' + r1(x * 0.2) + ' ' + r1(top) + ' C' + r1(x * 0.5) + ' ' + r1(top - len * 0.4) + ' ' + r1(x + lean * 0.4) + ' ' + r1(top - len * 0.75) + ' ' + r1(x + lean) + ' ' + r1(top - len) + '" fill="none" stroke="' + fibers[i % fibers.length] + '" stroke-width="1.05" stroke-linecap="round"/>';
    }
    return s;
  }

  /* 铜盆：浅腹阔口，水面反光。origin 盆底中心着案。 */
  function basin(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'bn' + uid;
    var w = opt.w || 110;
    var metal = c.lg(id + 'm', 0, 0, 0, 1, [[0, '#F3E2B0'], [0.45, '#D7B46A'], [1, '#A07840']]);
    var side = c.lg(id + 's', 0, 0, 1, 0, [[0, '#C49A50'], [0.3, '#F0D89A'], [0.7, '#C49A50'], [1, '#8A6230']]);
    var water = c.lg(id + 'w', 0, 0, 0, 1, [[0, '#E7F3F0'], [0.55, '#B7D4CE'], [1, '#7FA8A0']]);
    var a = w / 2, h = opt.h || 22;
    var s = shadow(0, 4, a * 0.92, 6, 0.12);
    /* 外腹 */
    s += '<path d="M' + (-a * 0.82) + ' ' + (-h) + ' C' + (-a * 0.86) + ' ' + (-h * 0.3) + ' ' + (-a * 0.8) + ' 0 ' + (-a * 0.7) + ' 0 L' + (a * 0.7) + ' 0 C' + (a * 0.8) + ' 0 ' + (a * 0.86) + ' ' + (-h * 0.3) + ' ' + (a * 0.82) + ' ' + (-h) + ' Z" fill="' + side + '" stroke="#8A6230" stroke-width="1" stroke-linejoin="round"/>';
    s += '<path d="M' + (-a * 0.78) + ' ' + (-h * 0.55) + ' C' + (-a * 0.4) + ' ' + (-h * 0.35) + ' ' + (a * 0.2) + ' ' + (-h * 0.35) + ' ' + (a * 0.55) + ' ' + (-h * 0.6) + '" fill="none" stroke="#FFF3C8" stroke-opacity="0.45" stroke-width="1.2"/>';
    /* 宽沿 */
    s += '<ellipse cx="0" cy="' + (-h) + '" rx="' + a + '" ry="' + (a * 0.28) + '" fill="' + metal + '" stroke="#8A6230" stroke-width="1.05"/>';
    s += '<ellipse cx="0" cy="' + (-h) + '" rx="' + (a * 0.82) + '" ry="' + (a * 0.22) + '" fill="' + water + '" stroke="#6E8E86" stroke-width="0.7"/>';
    /* 水面高光与一圈涟漪 */
    s += '<ellipse cx="' + (-a * 0.22) + '" cy="' + (-h - a * 0.04) + '" rx="' + (a * 0.28) + '" ry="' + (a * 0.07) + '" fill="#FFFFFF" opacity="0.55"/>';
    s += '<ellipse cx="0" cy="' + (-h) + '" rx="' + (a * 0.55) + '" ry="' + (a * 0.12) + '" fill="none" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="0.6"/>';
    /* 沿面一道细金边 */
    s += '<ellipse cx="0" cy="' + (-h - 0.6) + '" rx="' + (a * 0.96) + '" ry="' + (a * 0.26) + '" fill="none" stroke="#FFF3C8" stroke-opacity="0.5" stroke-width="0.7"/>';
    return s;
  }

  /* 牙药盒：定窑一路白瓷小圆盒，盖斜倚，盒内可见浅色药末。origin 盒底着案。 */
  function medBox(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'mb' + uid;
    var open = opt.open !== false;
    var bodyG = c.lg(id + 'b', 0, 0, 0, 1, [[0, '#FBF8F0'], [1, '#D8D0C0']]);
    var lidG = c.lg(id + 'l', 0, 0, 0, 1, [[0, '#FFFFFF'], [1, '#E4DCC8']]);
    var sideG = c.lg(id + 's', 0, 0, 1, 0, [[0, '#D8D0C0'], [0.4, '#F7F1E6'], [1, '#C8C0B0']]);
    var powder = c.rg(id + 'p', '50%', '45%', '70%', [[0, '#FBF6E6'], [0.55, '#E8D9B0'], [1, '#C9B888']]);
    var w = opt.w || 48, h = 15;
    var s = shadow(0, 3, w * 0.55, 4, 0.1);
    /* 盒身 */
    s += '<path d="M' + (-w / 2) + ' ' + (-h) + ' C' + (-w / 2) + ' ' + (-h * 0.2) + ' ' + (-w / 2 + 2) + ' 0 ' + (-w / 2 + 4) + ' 0 L' + (w / 2 - 4) + ' 0 C' + (w / 2 - 2) + ' 0 ' + (w / 2) + ' ' + (-h * 0.2) + ' ' + (w / 2) + ' ' + (-h) + ' Z" fill="' + sideG + '" stroke="#8A7A62" stroke-width="0.9"/>';
    s += '<ellipse cx="0" cy="' + (-h) + '" rx="' + (w / 2) + '" ry="7" fill="#EFE8DA" stroke="#8A7A62" stroke-width="0.8"/>';
    if (open) {
      s += '<ellipse cx="0" cy="' + (-h) + '" rx="' + (w / 2 - 4) + '" ry="4.8" fill="' + powder + '" stroke="#C4B898" stroke-width="0.5"/>';
      /* 药末小丘 */
      s += '<path d="M' + (-w * 0.22) + ' ' + (-h + 1) + ' C' + (-w * 0.12) + ' ' + (-h - 2.4) + ' ' + (w * 0.08) + ' ' + (-h - 2.6) + ' ' + (w * 0.2) + ' ' + (-h + 1) + ' Z" fill="#F3E6C0" opacity="0.9"/>';
      s += '<ellipse cx="' + (-w * 0.08) + '" cy="' + (-h - 0.8) + '" rx="5" ry="1.4" fill="#FFFFFF" opacity="0.5"/>';
      /* 斜倚的盖：带厚度的椭圆，背面可见子口 */
      s += '<g transform="translate(' + (w * 0.22) + ' ' + (-h - 11) + ') rotate(-32)">';
      s += '<ellipse cx="0" cy="3.2" rx="' + (w / 2 - 1) + '" ry="6.4" fill="#D0C6B4" stroke="#8A7A62" stroke-width="0.7"/>';
      s += '<ellipse cx="0" cy="0" rx="' + (w / 2 - 1) + '" ry="7" fill="' + lidG + '" stroke="#8A7A62" stroke-width="0.9"/>';
      s += '<ellipse cx="0" cy="0" rx="' + (w / 2 - 7) + '" ry="3.6" fill="none" stroke="#C996A0" stroke-width="0.7"/>';
      s += W.blossom(0, 0, 4.2, '#F9E6E6', ROSE);
      s += '<ellipse cx="-8" cy="-1.6" rx="5" ry="1.3" fill="#FFFFFF" opacity="0.5"/>';
      s += '</g>';
    } else {
      s += '<ellipse cx="0" cy="' + (-h - 5) + '" rx="' + (w / 2) + '" ry="7" fill="' + lidG + '" stroke="#8A7A62" stroke-width="0.9"/>';
      s += '<ellipse cx="0" cy="' + (-h - 5) + '" rx="' + (w / 2 - 6) + '" ry="3.8" fill="none" stroke="#C996A0" stroke-width="0.7"/>';
      s += W.blossom(0, -h - 5, 4.2, '#F9E6E6', ROSE);
      s += '<ellipse cx="' + (-w * 0.15) + '" cy="' + (-h - 6.4) + '" rx="7" ry="1.6" fill="#FFFFFF" opacity="0.45"/>';
    }
    return s;
  }

  /* 青瓷茶盏（盏托 + 茶汤 + 热气）。origin 托底着案。 */
  function teaBowl(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'tb' + uid;
    var bowl = c.lg(id + 'b', 0, 0, 1, 0, [[0, '#C3DAD5'], [0.4, '#F4F9F6'], [1, '#9FBDB7']]);
    var tray = c.lg(id + 'r', 0, 0, 0, 1, [[0, '#EFE0C4'], [1, '#C7A87E']]);
    var tea = c.lg(id + 't', 0, 0, 0, 1, [[0, '#E8D7A0'], [1, '#B88A48']]);
    var w = opt.w || 48, h = 18;
    var s = shadow(0, 3, w * 0.7, 3.8, 0.1);
    /* 盏托 */
    if (opt.tray !== false) {
      s += '<path d="M' + (-w * 0.62) + ' 2 C' + (-w * 0.62) + ' -2 ' + (-w * 0.4) + ' -4 0 -4 C' + (w * 0.4) + ' -4 ' + (w * 0.62) + ' -2 ' + (w * 0.62) + ' 2 L' + (w * 0.52) + ' 5 C' + (w * 0.4) + ' 7 ' + (-w * 0.4) + ' 7 ' + (-w * 0.52) + ' 5 Z" fill="' + tray + '" stroke="#8A6E4E" stroke-width="0.8" stroke-linejoin="round"/>';
      s += '<ellipse cx="0" cy="-2" rx="' + (w * 0.42) + '" ry="3" fill="#F3E7CE" stroke="#B3946A" stroke-width="0.5"/>';
    }
    /* 盏 */
    var yb = opt.tray !== false ? -5 : 0;
    s += '<path d="M' + (-w * 0.38) + ' ' + yb + ' C' + (-w * 0.42) + ' ' + (yb - h * 0.55) + ' ' + (-w * 0.46) + ' ' + (yb - h) + ' ' + (-w * 0.48) + ' ' + (yb - h) +
      ' L' + (w * 0.48) + ' ' + (yb - h) + ' C' + (w * 0.46) + ' ' + (yb - h) + ' ' + (w * 0.42) + ' ' + (yb - h * 0.55) + ' ' + (w * 0.38) + ' ' + yb + ' Z" fill="' + bowl + '" stroke="#5D7F7B" stroke-width="1" stroke-linejoin="round"/>';
    s += '<ellipse cx="0" cy="' + (yb - h) + '" rx="' + (w * 0.48) + '" ry="6.4" fill="#D5E7E1" stroke="#5D7F7B" stroke-width="0.9"/>';
    s += '<ellipse cx="0" cy="' + (yb - h) + '" rx="' + (w * 0.36) + '" ry="4.4" fill="' + tea + '" stroke="#8A6230" stroke-width="0.45"/>';
    s += '<ellipse cx="' + (-w * 0.1) + '" cy="' + (yb - h - 1) + '" rx="' + (w * 0.14) + '" ry="1.5" fill="#FFF6D8" opacity="0.55"/>';
    s += '<path d="M' + (-w * 0.32) + ' ' + (yb - h * 0.4) + ' C' + (-w * 0.16) + ' ' + (yb - h * 0.2) + ' ' + (w * 0.06) + ' ' + (yb - h * 0.2) + ' ' + (w * 0.18) + ' ' + (yb - h * 0.45) + '" fill="none" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="0.9"/>';
    /* 热气 */
    if (opt.steam !== false) {
      var sy = yb - h - 8;
      for (var i = 0, xs = [-6, 0, 7]; i < 3; i++) {
        s += '<path d="M' + xs[i] + ' ' + sy + ' C' + (xs[i] - 3) + ' ' + (sy - 7) + ' ' + (xs[i] + 3) + ' ' + (sy - 12) + ' ' + xs[i] + ' ' + (sy - 18) + '" fill="none" stroke="#C9D8D4" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>';
      }
    }
    return s;
  }

  /* 小瓷瓶/笔插，可插刷牙子。origin 底。 */
  function holder(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'hd' + uid;
    var g = c.lg(id + 'g', 0, 0, 1, 0, [[0, '#C3DAD5'], [0.4, '#F4F9F6'], [1, '#9FBDB7']]);
    var s = shadow(0, 2, 10, 3, 0.1);
    s += '<path d="M-10 0 C-11 -8 -10 -18 -7 -26 L-5 -30 L5 -30 L7 -26 C10 -18 11 -8 10 0 Z" fill="' + g + '" stroke="#5D7F7B" stroke-width="0.9"/>';
    s += '<ellipse cx="0" cy="-30" rx="6" ry="2.2" fill="#E8F2EE" stroke="#5D7F7B" stroke-width="0.7"/>';
    s += '<path d="M-6 -14 C-2 -12 2 -12 6 -16" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="0.8"/>';
    return s;
  }

  /* 揩齿布：叠好的一小方细布，带柔和褶。origin 着案中心。 */
  function cloth(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'cl' + uid;
    var g = c.lg(id + 'g', 0, 0, 0, 1, [[0, '#FBF8F2'], [1, '#E6D5B8']]);
    var g2 = c.lg(id + 'g2', 0, 0, 1, 0, [[0, '#FFFDF8'], [1, '#E8D8C0']]);
    var s = shadow(2, 6, 24, 6, 0.1);
    s += '<path d="M-26 4 C-28 -2 -20 -10 -8 -12 L22 -16 C28 -16 30 -10 28 -2 L22 10 C18 14 4 14 -10 12 Z" fill="' + g + '" stroke="#B89A72" stroke-width="0.9" stroke-linejoin="round"/>';
    s += '<path d="M-18 2 C-16 -4 -8 -8 4 -9 L18 -11 C22 -8 20 -2 16 4 L6 10 C-2 11 -14 8 -18 2 Z" fill="' + g2 + '" stroke="#C4A882" stroke-width="0.6"/>';
    s += '<path d="M-8 0 C0 -2 10 -3 16 -2" fill="none" stroke="#D8C4A0" stroke-width="0.7"/>';
    s += '<path d="M-4 5 C4 3 12 3 18 5" fill="none" stroke="#EFE4D0" stroke-width="0.8"/>';
    s += W.blossom(16, -8, 3.6, '#F9E6E6', ROSE);
    return s;
  }

  /* 刷牙铺店面背景：人字瓦顶、木柱、挂匾、半卷布帘、格子窗。柜台由场景另画。origin 在店面前沿中心，底边约 y=0。 */
  function shop(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'sh' + uid;
    var wood = c.lg(id + 'w', 0, 0, 0, 1, [[0, '#E4C99C'], [1, '#C9A675']]);
    var dark = c.lg(id + 'd', 0, 0, 0, 1, [[0, '#B8966B'], [1, '#8A6A42']]);
    var wall = c.lg(id + 'l', 0, 0, 0, 1, [[0, '#F7EEDA'], [1, '#E8D5B8']]);
    var tile = c.lg(id + 't', 0, 0, 0, 1, [[0, '#C9B08A'], [1, '#8E7350']]);
    var s = '';
    /* 后墙 */
    s += '<path d="M-100 0 L-100 -112 L100 -112 L100 0 Z" fill="' + wall + '" stroke="#B89A72" stroke-width="1"/>';
    /* 格子窗 */
    s += '<rect x="-86" y="-100" width="52" height="46" rx="2" fill="#F3EADF" stroke="#8A6E4E" stroke-width="1"/>';
    for (var gx = -86 + 13; gx < -34; gx += 13) s += '<path d="M' + gx + ' -100 V-54" stroke="#C4A882" stroke-width="0.7"/>';
    for (var gy = -100 + 15.3; gy < -54; gy += 15.3) s += '<path d="M-86 ' + gy + ' H-34" stroke="#C4A882" stroke-width="0.7"/>';
    /* 半卷布帘 */
    s += '<path d="M-20 -100 H90 V-70 H-20 Z" fill="#C996A0" opacity="0.55"/>';
    s += '<path d="M-20 -100 H90" stroke="#B98490" stroke-width="1.4"/>';
    s += '<path d="M-20 -70 C-10 -62 0 -74 10 -68 C20 -62 30 -74 40 -68 C50 -62 60 -74 70 -68 C80 -62 88 -70 90 -70" fill="#C996A0" opacity="0.7" stroke="#B98490" stroke-width="0.8"/>';
    /* 木柱 */
    s += '<rect x="-100" y="-112" width="8" height="112" fill="' + dark + '" stroke="#7A5C3A" stroke-width="0.6"/>';
    s += '<rect x="92" y="-112" width="8" height="112" fill="' + dark + '" stroke="#7A5C3A" stroke-width="0.6"/>';
    /* 瓦顶：平缓的两坡，不是尖帐篷 */
    s += '<path d="M-118 -100 L0 -148 L118 -100 L108 -100 L0 -140 L-108 -100 Z" fill="' + tile + '" stroke="#7A5C3A" stroke-width="1.1" stroke-linejoin="round"/>';
    s += '<path d="M-108 -100 L0 -140 L108 -100 L104 -96 L0 -134 L-104 -96 Z" fill="' + wood + '" stroke="#8A6E4E" stroke-width="0.7"/>';
    /* 瓦陇：沿坡平行短线，不要放射线穿出屋顶 */
    for (var i = -5; i <= 5; i++) {
      if (i === 0) continue;
      var x0 = i * 18;
      s += '<path d="M' + x0 + ' -100 L' + (x0 * 0.12) + ' -138" stroke="#7A5C3A" stroke-width="0.7" opacity="0.4"/>';
    }
    /* 脊 */
    s += '<path d="M-8 -146 L0 -154 L8 -146 L0 -148 Z" fill="#8A6A42" stroke="#7A5C3A" stroke-width="0.7"/>';
    /* 挂匾 */
    s += '<rect x="-42" y="-96" width="84" height="26" rx="2" fill="#8C4A44" stroke="#6A3030" stroke-width="1"/>';
    s += '<rect x="-38" y="-92" width="76" height="18" rx="1.5" fill="none" stroke="#E8C090" stroke-width="0.7"/>';
    s += '<text x="0" y="-78.5" text-anchor="middle" font-size="12.5" font-weight="700" fill="#F7E6C8" font-family="Noto Serif CJK SC, serif" letter-spacing="2">刷牙铺</text>';
    /* 墙边木架上横躺三把小刷（在匾下、帘内） */
    s += '<path d="M-28 -58 H86" stroke="#8A6E4E" stroke-width="2" stroke-linecap="round"/>';
    s += '<g transform="translate(-8 -58) rotate(-86) scale(0.38)">' + brush(c, { noShadow: true, rot: 0, len: 78 }) + '</g>';
    s += '<g transform="translate(28 -58) rotate(-86) scale(0.38)">' + brush(c, { noShadow: true, rot: 0, len: 78 }) + '</g>';
    s += '<g transform="translate(64 -58) rotate(-86) scale(0.38)">' + brush(c, { noShadow: true, rot: 0, len: 78 }) + '</g>';
    return s;
  }

  window.HYGIENE = { parts: { brush: brush, yangzhi: yangzhi, basin: basin, medBox: medBox, teaBowl: teaBowl, holder: holder, cloth: cloth, shop: shop } };
})();
