/* 宋朝姑娘·夏日避暑器物（精细版 v2）——No.30 避暑篇。依赖 wine_motifs_v2.js。
 * 每个 part(c, …) 返回局部坐标 SVG 片段；着地点多为 (0,0)，向上为负 y。
 * 形制为文献与宋画意绘，非文物复原。
 * 席、床据「竹方床」「蕲簟」意绘；船为小型画船，非龙舟；纱厨为薄纱帐，非现代蚊帐。 */
(function () {
  var W = window.WINE, INK = '#3E4852', ROSE = '#C996A0', GOLD = '#D6AA78', CEL = '#5D7F7B';
  var BAMBOO = '#C5B06A', BAMBOO_D = '#8A6E3A', LEAF = '#7FA084', WATER = '#8AAD8E';
  function r1(n) { return Math.round(n * 100) / 100; }
  function shadow(cx, cy, rx, ry, op) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + INK + '" opacity="' + (op || 0.12) + '"/>';
  }
  var uid = 0;

  /* 竹编凉席（簟）。opt.rolled 则一端半卷。origin 在席前沿中央。 */
  function bambooMat(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'bm' + uid;
    var face = c.lg(id + 'f', 0, 0, 0, 1, [[0, '#E8DCB0'], [0.5, '#D4C078'], [1, '#B89A58']]);
    var bind = c.lg(id + 'b', 0, 0, 1, 0, [[0, '#C996A0'], [0.5, '#E8C8C4'], [1, '#C996A0']]);
    var roll = c.lg(id + 'r', 0.2, 0, 0.9, 1, [[0, '#E8DCB0'], [0.45, '#D4B878'], [1, '#A88848']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 3, 48, 4.5, 0.1);
    var w = opt.w || 92, d = opt.d || 34;
    var hw = w / 2;
    var fl = -hw, fr = hw, bl = -hw + 10, br = hw - 10;
    var back = -d;
    var cutR = opt.rolled ? 12 : 0;
    s += '<path d="M' + fl + ' 0 L' + (fr - cutR) + ' 0 L' + (br - cutR * 0.7) + ' ' + back + ' L' + bl + ' ' + back + ' Z" fill="' + face + '" stroke="#8A6E3A" stroke-width="0.85" stroke-linejoin="round"/>';
    var i, t, x0, x1, y;
    for (i = 1; i < 14; i++) {
      t = i / 14;
      y = back * t;
      x0 = fl + (bl - fl) * t;
      x1 = (fr - cutR) + ((br - cutR * 0.7) - (fr - cutR)) * t;
      s += '<path d="M' + r1(x0 + 1) + ' ' + r1(y) + ' L' + r1(x1 - 1) + ' ' + r1(y) + '" stroke="#A88848" stroke-width="0.45" opacity="' + (0.35 + t * 0.25) + '"/>';
    }
    for (i = 1; i < 16; i++) {
      t = i / 16;
      x0 = fl + ((fr - cutR) - fl) * t;
      x1 = bl + ((br - cutR * 0.7) - bl) * t;
      s += '<path d="M' + r1(x0) + ' 0 L' + r1(x1) + ' ' + back + '" stroke="#9A7840" stroke-width="0.4" opacity="0.45"/>';
    }
    s += '<path d="M' + fl + ' 0 L' + (fr - cutR) + ' 0 L' + (fr - cutR - 1.4) + ' -3 L' + (fl + 1.6) + ' -3.2 Z" fill="' + bind + '" stroke="#B8848A" stroke-width="0.45"/>';
    s += '<path d="M' + fl + ' 0 L' + bl + ' ' + back + '" fill="none" stroke="#B8848A" stroke-width="0.7"/>';
    s += '<path d="M' + bl + ' ' + back + ' L' + (br - cutR * 0.7) + ' ' + back + '" stroke="#B8848A" stroke-width="0.8"/>';
    s += '<path d="M' + (fl + 8) + ' -1.4 L' + (fr - cutR - 6) + ' -1.4" stroke="#FFF6D6" stroke-width="0.55" opacity="0.55"/>';
    if (opt.rolled) {
      /* 右端卷成圆筒：近端螺旋，筒身向远处收，不要画成扁硬币 */
      var ncx = fr - 6, ncy = -d * 0.22, nrx = 7.2, nry = 10.5;
      var fcx = br - 8, fcy = back + d * 0.12, frx = 4.6, fry = 6.6;
      s += '<path d="M' + (ncx) + ' ' + (ncy - nry) + ' L' + (fcx) + ' ' + (fcy - fry) + ' A' + frx + ' ' + fry + ' 0 0 1 ' + (fcx) + ' ' + (fcy + fry) + ' L' + ncx + ' ' + (ncy + nry) + ' A' + nrx + ' ' + nry + ' 0 0 1 ' + ncx + ' ' + (ncy - nry) + ' Z" fill="' + roll + '" stroke="#8A6E3A" stroke-width="0.8"/>';
      s += '<path d="M' + ncx + ' ' + (ncy - nry + 1) + ' L' + fcx + ' ' + (fcy - fry + 0.8) + '" stroke="#FFF6D6" stroke-width="0.7" opacity="0.5"/>';
      s += '<ellipse cx="' + ncx + '" cy="' + ncy + '" rx="' + nrx + '" ry="' + nry + '" fill="#E4D49A" stroke="#8A6E3A" stroke-width="0.75"/>';
      s += '<ellipse cx="' + ncx + '" cy="' + ncy + '" rx="' + (nrx * 0.68) + '" ry="' + (nry * 0.68) + '" fill="none" stroke="#8A6E3A" stroke-width="0.55"/>';
      s += '<ellipse cx="' + ncx + '" cy="' + ncy + '" rx="' + (nrx * 0.38) + '" ry="' + (nry * 0.38) + '" fill="none" stroke="#8A6E3A" stroke-width="0.5"/>';
      s += '<ellipse cx="' + ncx + '" cy="' + ncy + '" rx="' + (nrx * 0.14) + '" ry="' + (nry * 0.14) + '" fill="#C4A86A" stroke="#8A6E3A" stroke-width="0.4"/>';
      s += '<path d="M' + (ncx - nrx * 0.55) + ' ' + (ncy - nry * 0.2) + ' Q' + ncx + ' ' + (ncy - nry * 0.7) + ' ' + (ncx + nrx * 0.35) + ' ' + (ncy - nry * 0.15) + '" fill="none" stroke="#FFF6D6" stroke-width="0.55" opacity="0.7"/>';
      s += '<path d="M' + (fr - cutR) + ' 0 Q' + (ncx - 2) + ' ' + (ncy + 2) + ' ' + ncx + ' ' + (ncy + nry) + '" fill="none" stroke="#8A6E3A" stroke-width="0.6"/>';
    }
    return s;
  }

  function bambooBed(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'bb' + uid;
    var top = c.lg(id + 't', 0, 0, 0, 1, [[0, '#E8DCB0'], [1, '#C4A86A']]);
    var rail = c.lg(id + 'r', 0, 0, 1, 0, [[0, '#D4B878'], [0.5, '#E8D49A'], [1, '#B89658']]);
    var dark = '#7A5C3A';
    var s = '';
    var w = opt.w || 112, d = opt.d || 40, legH = opt.legH || 16;
    if (!opt.noShadow) s += shadow(0, 5, w * 0.48, 5, 0.1);
    var hw = w / 2;
    var fl = -hw + 6, fr = hw - 6, bl = -hw + 16, br = hw - 16;
    var back = -d;
    var ft = -legH, bt = -legH - d * 0.12;
    function leg(x, yTop, yBot) {
      var r = '';
      r += '<path d="M' + x + ' ' + yTop + ' L' + x + ' ' + yBot + '" stroke="' + dark + '" stroke-width="2.6" stroke-linecap="round"/>';
      r += '<path d="M' + (x - 0.7) + ' ' + (yTop + 1) + ' L' + (x - 0.7) + ' ' + (yBot - 1) + '" stroke="#E8D4A0" stroke-width="0.5" opacity="0.55"/>';
      r += '<ellipse cx="' + x + '" cy="' + ((yTop + yBot) * 0.55) + '" rx="1.7" ry="1.15" fill="#8A6E3A"/>';
      r += '<ellipse cx="' + x + '" cy="' + yBot + '" rx="2.2" ry="1.1" fill="#6A4E30" opacity="0.7"/>';
      return r;
    }
    s += leg(fl + 7, ft, 4);
    s += leg(fr - 7, ft, 4);
    s += leg(bl + 4, bt, back * 0.12 + 2);
    s += leg(br - 4, bt, back * 0.12 + 2);
    /* 下枨，显出矮床而非托盘 */
    s += '<path d="M' + (fl + 7) + ' ' + (ft * 0.45) + ' L' + (fr - 7) + ' ' + (ft * 0.45) + '" stroke="' + dark + '" stroke-width="1.5" stroke-linecap="round"/>';
    s += '<path d="M' + (fl + 7) + ' ' + (ft * 0.45) + ' L' + (bl + 4) + ' ' + (bt + 6) + '" stroke="' + dark + '" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>';
    /* 细边框，不要厚箱板 */
    s += '<path d="M' + fl + ' ' + ft + ' L' + fr + ' ' + ft + ' L' + fr + ' ' + (ft + 4.5) + ' L' + fl + ' ' + (ft + 4.5) + ' Z" fill="' + rail + '" stroke="' + dark + '" stroke-width="0.8"/>';
    s += '<path d="M' + fl + ' ' + ft + ' L' + bl + ' ' + bt + ' L' + bl + ' ' + (bt + 4) + ' L' + fl + ' ' + (ft + 4.5) + ' Z" fill="#C4A86A" stroke="' + dark + '" stroke-width="0.7"/>';
    /* 床面 */
    s += '<path d="M' + (fl - 0.5) + ' ' + ft + ' L' + (fr + 0.5) + ' ' + ft + ' L' + (br + 0.5) + ' ' + bt + ' L' + (bl - 0.5) + ' ' + bt + ' Z" fill="' + top + '" stroke="' + dark + '" stroke-width="0.9" stroke-linejoin="round"/>';
    for (var i = 1; i < 11; i++) {
      var t = i / 11;
      var y = ft * (1 - t) + bt * t;
      var x0 = (fl - 0.5) * (1 - t) + (bl - 0.5) * t;
      var x1 = (fr + 0.5) * (1 - t) + (br + 0.5) * t;
      s += '<path d="M' + r1(x0 + 2) + ' ' + r1(y) + ' L' + r1(x1 - 2) + ' ' + r1(y) + '" stroke="#A88848" stroke-width="0.4" opacity="0.55"/>';
    }
    for (i = 1; i < 14; i++) {
      t = i / 14;
      s += '<path d="M' + r1(fl + (fr - fl) * t) + ' ' + ft + ' L' + r1(bl + (br - bl) * t) + ' ' + bt + '" stroke="#9A7840" stroke-width="0.3" opacity="0.35"/>';
    }
    s += '<path d="M' + (fl + 8) + ' ' + (ft - 1.2) + ' L' + (fr - 8) + ' ' + (ft - 1.2) + '" stroke="#FFF6D6" stroke-width="0.55" opacity="0.5"/>';
    s += '<circle cx="' + (fl + 3) + '" cy="' + ft + '" r="1.5" fill="#8A6E3A"/>';
    s += '<circle cx="' + (fr - 3) + '" cy="' + ft + '" r="1.5" fill="#8A6E3A"/>';
    if (opt.withMat) {
      s += '<g transform="translate(0 ' + ft + ')">' + bambooMat(c, { noShadow: true, w: w - 24, d: d - 12 }) + '</g>';
    }
    return s;
  }

  function lakeBoat(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'lb' + uid;
    var hull = c.lg(id + 'h', 0, 0, 0, 1, [[0, '#E8D0A4'], [0.45, '#C4A06A'], [1, '#8A6A42']]);
    var gun = c.lg(id + 'g', 0, 0, 0, 1, [[0, '#F0E0B8'], [1, '#C9A675']]);
    var roof = c.lg(id + 'c', 0, 0, 0, 1, [[0, '#F7EFE4'], [0.55, '#E4CDB6'], [1, '#C9A888']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 6, 48, 4, 0.1);
    if (!opt.noReflection) s += '<ellipse cx="0" cy="7" rx="50" ry="4.2" fill="#7A9A94" opacity="0.18"/>';
    /* 船体 */
    s += '<path d="M-58 -2 C-50 8 -28 12 0 12 C28 12 50 8 58 -2 C48 2 20 3 0 3 C-20 3 -48 2 -58 -2 Z" fill="#8A6A42" opacity="0.35"/>';
    s += '<path d="M-64 -10 C-50 4 -24 9 0 9 C24 9 50 4 64 -10 C54 -3 24 0 0 0 C-24 0 -54 -3 -64 -10 Z" fill="' + hull + '" stroke="#7A5C3A" stroke-width="0.9" stroke-linejoin="round"/>';
    s += '<path d="M-64 -10 C-42 -16 -18 -18 0 -18 C18 -18 42 -16 64 -10" fill="none" stroke="#7A5C3A" stroke-width="1.6" stroke-linecap="round"/>';
    s += '<path d="M-60 -11 C-42 -16.8 -18 -18.8 0 -18.8 C18 -18.8 42 -16.8 60 -11" fill="none" stroke="#FFF2D6" stroke-width="0.5" opacity="0.55"/>';
    s += '<path d="M-52 -11 C-32 -16 32 -16 52 -11 L48 -5 C22 -9 -22 -9 -48 -5 Z" fill="' + gun + '" opacity="0.95"/>';
    /* 船篷：先画舱内暗部，再盖弧顶，避免看起来像提梁 */
    s += '<path d="M-24 -12 L-24 -20 Q0 -36 24 -20 L24 -12 Q0 -6 -24 -12 Z" fill="#C9B08A" stroke="#8A6E4E" stroke-width="0.6"/>';
    s += '<path d="M-16 -14 Q0 -20 16 -14 Q0 -10 -16 -14 Z" fill="#6A5040" opacity="0.35"/>';
    s += '<path d="M-28 -20 Q0 -54 28 -20 L24 -16 Q0 -42 -24 -16 Z" fill="' + roof + '" stroke="#8A6E4E" stroke-width="0.9" stroke-linejoin="round"/>';
    s += '<path d="M-26 -21 Q0 -50 26 -21" fill="none" stroke="#8A6E4E" stroke-width="1.15"/>';
    s += '<path d="M-18 -28 Q0 -46 18 -28" fill="none" stroke="#B89268" stroke-width="0.55"/>';
    s += '<path d="M-10 -34 Q0 -44 10 -34" fill="none" stroke="#B89268" stroke-width="0.45"/>';
    s += '<path d="M-22 -24 Q0 -46 22 -24" fill="none" stroke="#FFF6E8" stroke-width="0.6" opacity="0.65"/>';
    s += '<path d="M-28 -20 L-24 -16 M28 -20 L24 -16" stroke="#8A6E4E" stroke-width="1.05"/>';
    s += '<path d="M-24 -16 L-24 -11 M24 -16 L24 -11" stroke="#7A5C3A" stroke-width="1.25" stroke-linecap="round"/>';
    s += '<path d="M-28 -22 C-34 -16 -34 -8 -28 -5" fill="none" stroke="#C996A0" stroke-width="1.7" stroke-linecap="round"/>';
    s += '<path d="M28 -22 C34 -16 34 -8 28 -5" fill="none" stroke="#C996A0" stroke-width="1.7" stroke-linecap="round"/>';
    /* 尾桨 */
    s += '<path d="M50 -12 L80 6" stroke="#7A5C3A" stroke-width="1.5" stroke-linecap="round"/>';
    s += '<path d="M52 -11 L78 5" stroke="#E8D2AA" stroke-width="0.45" opacity="0.5"/>';
    s += '<path d="M76 2 C82 4 86 10 82 16 C78 12 74 8 76 2 Z" fill="#C4A06A" stroke="#7A5C3A" stroke-width="0.7"/>';
    /* 船头饰，非龙首 */
    s += '<path d="M-64 -10 L-71 -17 L-62 -13 Z" fill="#C996A0" stroke="#B8848A" stroke-width="0.5"/>';
    s += '<circle cx="-64" cy="-14" r="1.3" fill="#E8C090"/>';
    return s;
  }

  function lotus(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'lt' + uid;
    var leafG = c.lg(id + 'lf', 0, 0, 0, 1, [[0, '#C5D9B8'], [0.55, '#8AAD8E'], [1, '#5E8A6A']]);
    var leaf2 = c.lg(id + 'l2', 0, 0, 0, 1, [[0, '#D4E5D0'], [1, '#7FA084']]);
    var petalG = c.lg(id + 'p', 0, 0, 0, 1, [[0, '#FFF4F4'], [0.45, '#F6D5DA'], [1, '#E8B4C0']]);
    var petalD = c.lg(id + 'pd', 0, 0, 0, 1, [[0, '#F9E6E6'], [1, '#C996A0']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 3, 16, 3, 0.08);

    function oneLeaf(x, y, rx, ry, rot, grad) {
      var o = '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">';
      o += '<path d="M0 ' + (-ry) + ' C' + (-rx * 0.2) + ' ' + (-ry * 0.5) + ' ' + (-rx) + ' ' + (-ry * 0.15) + ' ' + (-rx) + ' ' + (ry * 0.15) + ' C' + (-rx * 0.7) + ' ' + ry + ' ' + (-rx * 0.12) + ' ' + (ry * 0.55) + ' 0 ' + (ry * 0.2) + ' C' + (rx * 0.12) + ' ' + (ry * 0.55) + ' ' + (rx * 0.7) + ' ' + ry + ' ' + rx + ' ' + (ry * 0.15) + ' C' + rx + ' ' + (-ry * 0.15) + ' ' + (rx * 0.2) + ' ' + (-ry * 0.5) + ' 0 ' + (-ry) + ' Z" fill="' + grad + '" stroke="#5E8A6A" stroke-width="0.6"/>';
      o += '<path d="M0 ' + (ry * 0.18) + ' L0 ' + (-ry * 0.72) + '" stroke="#5E8A6A" stroke-width="0.45" opacity="0.7"/>';
      o += '<path d="M0 ' + (ry * 0.1) + ' Q' + (-rx * 0.45) + ' ' + (-ry * 0.1) + ' ' + (-rx * 0.7) + ' ' + (-ry * 0.2) + '" fill="none" stroke="#5E8A6A" stroke-width="0.35" opacity="0.55"/>';
      o += '<path d="M0 ' + (ry * 0.1) + ' Q' + (rx * 0.45) + ' ' + (-ry * 0.1) + ' ' + (rx * 0.7) + ' ' + (-ry * 0.2) + '" fill="none" stroke="#5E8A6A" stroke-width="0.35" opacity="0.55"/>';
      o += '<path d="M' + (-rx * 0.35) + ' ' + (-ry * 0.35) + ' Q0 ' + (-ry * 0.55) + ' ' + (rx * 0.2) + ' ' + (-ry * 0.4) + '" fill="none" stroke="#E8F4E4" stroke-width="0.4" opacity="0.5"/>';
      return o + '</g>';
    }
    function oneFlower(x, y, sc) {
      var o = '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">';
      /* 后瓣 */
      var petals = [
        [-11, -2, -6], [11, -2, 6], [-7, -8, -18], [7, -8, 18], [0, -12, 0]
      ];
      for (var i = 0; i < petals.length; i++) {
        var p = petals[i];
        var fill = i === 4 ? petalG : petalD;
        o += '<g transform="translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ')">';
        o += '<path d="M0 0 C-5 -6 -5 -16 0 -22 C5 -16 5 -6 0 0 Z" fill="' + fill + '" stroke="#C27E8B" stroke-width="0.45"/>';
        o += '</g>';
      }
      /* 前瓣稍展开 */
      o += '<path d="M-9 2 C-14 -4 -12 -14 -4 -16 C-8 -6 -6 0 -2 3 Z" fill="' + petalG + '" stroke="#C27E8B" stroke-width="0.45"/>';
      o += '<path d="M9 2 C14 -4 12 -14 4 -16 C8 -6 6 0 2 3 Z" fill="' + petalG + '" stroke="#C27E8B" stroke-width="0.45"/>';
      o += '<path d="M-3 4 C-6 -2 -4 -12 0 -15 C4 -12 6 -2 3 4 Z" fill="#FFF8F6" stroke="#C27E8B" stroke-width="0.4"/>';
      /* 花芯 */
      o += '<circle cx="0" cy="-2" r="3.2" fill="#E8C070"/>';
      o += '<circle cx="0" cy="-2" r="2" fill="#F6E2A8"/>';
      o += '<circle cx="-1.2" cy="-3" r="0.6" fill="#FFF8DC"/>';
      return o + '</g>';
    }
    function bud(x, y, rot) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">' +
        '<path d="M0 0 C-4 -8 -3 -16 0 -20 C3 -16 4 -8 0 0 Z" fill="' + petalD + '" stroke="#C27E8B" stroke-width="0.5"/>' +
        '<path d="M0 -2 C-1.4 -8 0 -16 0 -18" fill="none" stroke="#FFF0F0" stroke-width="0.45" opacity="0.7"/>' +
        '</g>';
    }

    if (opt.single) {
      s += '<path d="M0 0 C-1 -10 2 -22 0 -34" fill="none" stroke="#5E8A6A" stroke-width="1.1"/>';
      s += oneLeaf(-16, -14, 16, 10, -18, leafG);
      s += oneFlower(0, -36, 1);
    } else {
      s += '<path d="M-8 0 C-10 -12 -6 -24 -10 -38" fill="none" stroke="#5E8A6A" stroke-width="1.05"/>';
      s += '<path d="M4 0 C8 -14 4 -28 8 -44" fill="none" stroke="#5E8A6A" stroke-width="1.05"/>';
      s += '<path d="M0 0 C2 -8 -2 -18 2 -28" fill="none" stroke="#6A9478" stroke-width="0.9"/>';
      s += oneLeaf(-22, -12, 18, 11, -24, leafG);
      s += oneLeaf(20, -8, 15, 9, 20, leaf2);
      s += oneLeaf(6, -20, 11, 7, 8, leafG);
      s += oneFlower(8, -48, 1);
      s += bud(-10, -40, -16);
    }
    return s;
  }

  /* 蒲苇 / 水草。origin 在根部入水处。 */
  function reeds(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'rd' + uid;
    var leaf = c.lg(id + 'l', 0, 1, 0, 0, [[0, '#8A9A5A'], [1, '#C5D4A0']]);
    var head = c.lg(id + 'h', 0, 0, 0, 1, [[0, '#E8C8A0'], [0.4, '#C4A06A'], [1, '#8A6A42']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2, 14, 3, 0.08);
    var stems = opt.stems || [
      [-10, -52, -8], [-4, -68, -3], [2, -58, 4], [8, -74, 6], [14, -48, 10]
    ];
    var i;
    for (i = 0; i < stems.length; i++) {
      var st = stems[i];
      var x0 = st[0], y1 = st[1], lean = st[2];
      s += '<path d="M' + x0 + ' 0 Q' + ((x0 + lean) * 0.5) + ' ' + (y1 * 0.55) + ' ' + lean + ' ' + y1 + '" fill="none" stroke="#6A7A42" stroke-width="1.15" stroke-linecap="round"/>';
      /* 叶 */
      s += '<path d="M' + x0 + ' ' + (y1 * 0.25) + ' Q' + (x0 - 10) + ' ' + (y1 * 0.5) + ' ' + (x0 - 8) + ' ' + (y1 * 0.85) + '" fill="none" stroke="' + leaf + '" stroke-width="1.35" stroke-linecap="round"/>';
      s += '<path d="M' + x0 + ' ' + (y1 * 0.35) + ' Q' + (x0 + 9) + ' ' + (y1 * 0.55) + ' ' + (x0 + 6) + ' ' + (y1 * 0.8) + '" fill="none" stroke="#8A9A5A" stroke-width="1.05" stroke-linecap="round"/>';
      /* 蒲穗 */
      if (i % 2 === 1 || i === 2) {
        s += '<ellipse cx="' + lean + '" cy="' + (y1 + 2) + '" rx="2.4" ry="7.5" fill="' + head + '" stroke="#8A6A42" stroke-width="0.4"/>';
        s += '<path d="M' + lean + ' ' + (y1 - 6) + ' L' + lean + ' ' + (y1 - 11) + '" stroke="#6A7A42" stroke-width="0.7" stroke-linecap="round"/>';
      }
    }
    return s;
  }

  /* 垂柳。origin 在树根着地。opt.small 则较矮，适合作一角点缀。 */
  function willow(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'wl' + uid;
    var bark = c.lg(id + 'b', 0, 0, 1, 0, [[0, '#C4A888'], [0.5, '#8A6E52'], [1, '#6A5040']]);
    var crown = c.rg(id + 'cr', '40%', '40%', '70%', [[0, '#C5D9B8', 0.85], [1, '#8AAD8E', 0.55]]);
    var s = '';
    if (!opt.noShadow) s += shadow(2, 3, 14, 4, 0.1);
    var sc = opt.small ? 0.72 : 1;
    s += '<g transform="scale(' + sc + ')">';
    s += '<path d="M0 0 C-4 -28 6 -56 2 -86 C0 -108 8 -128 16 -142" fill="none" stroke="' + bark + '" stroke-width="5.4" stroke-linecap="round"/>';
    s += '<path d="M-1 -8 C-5 -36 4 -60 1 -88" fill="none" stroke="#E8D4C0" stroke-width="1.1" opacity="0.45"/>';
    s += '<path d="M4 -92 C24 -100 36 -96 50 -84" fill="none" stroke="#8A6E52" stroke-width="2.3" stroke-linecap="round"/>';
    s += '<path d="M8 -118 C-16 -126 -30 -118 -40 -102" fill="none" stroke="#8A6E52" stroke-width="1.9" stroke-linecap="round"/>';
    s += '<path d="M14 -134 C30 -144 44 -138 52 -126" fill="none" stroke="#8A6E52" stroke-width="1.6" stroke-linecap="round"/>';
    /* 顶上薄薄一层叶，不要三个大圆球 */
    s += '<ellipse cx="10" cy="-142" rx="10" ry="5.5" fill="' + crown + '" opacity="0.7"/>';
    s += '<ellipse cx="24" cy="-134" rx="8" ry="4.5" fill="' + crown + '" opacity="0.55"/>';
    s += '<ellipse cx="-6" cy="-130" rx="7" ry="4" fill="' + crown + '" opacity="0.5"/>';
    function spray(x, y, len, bend, w) {
      var d = 'M' + x + ' ' + y + ' C' + (x + bend) + ' ' + (y + len * 0.4) + ' ' + (x + bend * 0.6) + ' ' + (y + len * 0.75) + ' ' + (x + bend * 0.3) + ' ' + (y + len);
      var o = '<path d="' + d + '" fill="none" stroke="#5E8A5A" stroke-width="' + (w || 0.75) + '" stroke-linecap="round"/>';
      var k;
      for (k = 0.12; k < 0.98; k += 0.085) {
        var px = x + bend * k * 0.85;
        var py = y + len * k;
        var side = (Math.floor(k * 12) % 2 === 0) ? -1 : 1;
        o += '<path d="M' + r1(px) + ' ' + r1(py) + ' L' + r1(px + side * 5.2) + ' ' + r1(py + 2.4) + '" stroke="#7FA084" stroke-width="0.75" stroke-linecap="round"/>';
        o += '<path d="M' + r1(px) + ' ' + r1(py + 1.2) + ' L' + r1(px - side * 4.2) + ' ' + r1(py + 3.2) + '" stroke="#8AAD8E" stroke-width="0.65" stroke-linecap="round"/>';
      }
      return o;
    }
    s += spray(16, -140, 78, 11, 0.8);
    s += spray(28, -134, 70, 16, 0.75);
    s += spray(40, -128, 62, 10, 0.7);
    s += spray(50, -84, 56, 14, 0.75);
    s += spray(38, -90, 64, 7, 0.7);
    s += spray(20, -96, 60, 4, 0.65);
    s += spray(-18, -124, 66, -12, 0.75);
    s += spray(-32, -112, 58, -10, 0.7);
    s += spray(-8, -118, 62, -7, 0.65);
    s += spray(6, -126, 72, 5, 0.75);
    s += spray(12, -110, 58, 9, 0.65);
    s += '</g>';
    return s;
  }

  function iceBasin(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'ib' + uid;
    var silver = c.lg(id + 's', 0, 0, 0, 1, [[0, '#F4F0E8'], [0.4, '#D8D4CC'], [1, '#A8A298']]);
    var silverI = c.rg(id + 'si', '50%', '40%', '70%', [[0, '#FAFCFF', 0.95], [0.55, '#D4E0E8', 0.8], [1, '#A8C0C8', 0.9]]);
    var stand = c.lg(id + 'st', 0, 0, 0, 1, [[0, '#E8D0A4'], [1, '#B08958']]);
    var ice = c.lg(id + 'i', 0.2, 0, 0.8, 1, [[0, '#FFFFFF'], [0.55, '#E4F0F6'], [1, '#B8D0DC']]);
    var melon = c.lg(id + 'm', 0, 0, 1, 0, [[0, '#F6E8B0'], [0.5, '#E8D48A'], [1, '#C8C070']]);
    var rind = c.lg(id + 'r', 0, 0, 0, 1, [[0, '#D4E8B0'], [1, '#8AAA60']]);
    var plum = c.rg(id + 'p', '35%', '35%', '70%', [[0, '#E8A0A8'], [1, '#8C4A5A']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 4, 24, 4, 0.1);
    /* 矮木座（槛意） */
    s += '<path d="M-16 2 L16 2 L13 8 L-13 8 Z" fill="' + stand + '" stroke="#7A5C3A" stroke-width="0.7"/>';
    s += '<path d="M-12 2 L12 2 L10 6 L-10 6 Z" fill="none" stroke="#FFF2D6" stroke-width="0.4" opacity="0.45"/>';
    /* 圈足与盘壁 */
    s += '<ellipse cx="0" cy="-2" rx="10" ry="3" fill="#C4B8A8" stroke="#8A8478" stroke-width="0.5"/>';
    s += '<path d="M-28 -8 C-28 -2 -16 2 0 2 C16 2 28 -2 28 -8 L24 -12 C14 -8 0 -8 -14 -10 Z" fill="' + silver + '" stroke="#8A8478" stroke-width="0.75"/>';
    /* 盘口 */
    s += '<ellipse cx="0" cy="-14" rx="30" ry="10" fill="' + silverI + '" stroke="#8A8478" stroke-width="0.9"/>';
    s += '<ellipse cx="0" cy="-14" rx="26" ry="8" fill="#E8F2F6" opacity="0.85"/>';
    /* 盘中浅水 */
    s += '<ellipse cx="0" cy="-13.2" rx="24" ry="6.6" fill="#C8DEE6" opacity="0.65"/>';
    s += '<path d="M-16 -14 Q-4 -16 6 -13 Q14 -12 18 -14" fill="none" stroke="#FFFFFF" stroke-width="0.55" opacity="0.55"/>';
    /* 冰块 */
    s += '<path d="M-12 -18 L-6 -22 L0 -17 L-4 -14 Z" fill="' + ice + '" stroke="#8AAD8E" stroke-width="0.4" opacity="0.95"/>';
    s += '<path d="M2 -20 L10 -24 L14 -18 L8 -15 Z" fill="' + ice + '" stroke="#7AA0B0" stroke-width="0.4"/>';
    s += '<path d="M-4 -16 L4 -19 L6 -14 L0 -12 Z" fill="#F8FCFF" stroke="#A8C8D0" stroke-width="0.35" opacity="0.9"/>';
    s += '<path d="M-7 -20 L-4 -21" stroke="#FFFFFF" stroke-width="0.5" opacity="0.8"/>';
    s += '<path d="M8 -22 L12 -21" stroke="#FFFFFF" stroke-width="0.5" opacity="0.8"/>';
    /* 浮瓜：一块切开的香瓜 */
    s += '<g transform="translate(-14 -16) rotate(-18)">';
    s += '<ellipse cx="0" cy="0" rx="8" ry="5" fill="' + rind + '" stroke="#6A8A48" stroke-width="0.5"/>';
    s += '<path d="M-7 0 C-4 -4 4 -4 7 0 C4 2 -4 2 -7 0 Z" fill="' + melon + '"/>';
    s += '<path d="M-3 -1.5 L-2 1.5 M1 -1.8 L0.4 1.6" stroke="#E8C070" stroke-width="0.35"/>';
    s += '</g>';
    /* 沉李：两三枚 */
    s += '<ellipse cx="8" cy="-11" rx="3.4" ry="2.8" fill="' + plum + '" stroke="#6A3844" stroke-width="0.4"/>';
    s += '<ellipse cx="13" cy="-13" rx="2.8" ry="2.4" fill="#C47A8A" stroke="#6A3844" stroke-width="0.35"/>';
    s += '<ellipse cx="5" cy="-10.2" rx="2.4" ry="2" fill="#A85A68" stroke="#6A3844" stroke-width="0.3"/>';
    s += '<path d="M8 -13.4 C8.6 -15 9.4 -15.2 10 -14.4" fill="none" stroke="#5A4038" stroke-width="0.5"/>';
    s += '<ellipse cx="6.8" cy="-12" rx="0.8" ry="0.5" fill="#F4C8C8" opacity="0.6"/>';
    return s;
  }

  /* 青布伞下床凳摆卖冰雪。origin 在伞杆着地。 */
  function umbrellaStall(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'us' + uid;
    var cloth = c.lg(id + 'c', 0, 0, 0, 1, [[0, '#B8D4CC'], [0.35, '#6A9A92'], [1, '#3E6A64']]);
    var wood = c.lg(id + 'w', 0, 0, 0, 1, [[0, '#E8D0A4'], [1, '#C4A06A']]);
    var bench = c.lg(id + 'b', 0, 0, 0, 1, [[0, '#E6CDA4'], [1, '#B08958']]);
    var silver = c.lg(id + 's', 0, 0, 0, 1, [[0, '#F4F0E8'], [1, '#A8A298']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 6, 46, 5, 0.1);
    /* 床凳堆垛，要在伞下看得见 */
    s += '<path d="M-40 4 L14 4 L10 11 L-36 11 Z" fill="#8A6E4E" opacity="0.3"/>';
    s += '<path d="M-38 -10 L12 -10 L12 3 L-38 3 Z" fill="' + bench + '" stroke="#7A5C3A" stroke-width="0.8"/>';
    s += '<path d="M-38 -10 L12 -10 L8 -18 L-34 -18 Z" fill="' + wood + '" stroke="#7A5C3A" stroke-width="0.85" stroke-linejoin="round"/>';
    s += '<path d="M-30 -16 L-2 -16" stroke="#FFF2D6" stroke-width="0.45" opacity="0.5"/>';
    s += '<path d="M-36 3 v7 M10 3 v7" stroke="#7A5C3A" stroke-width="1.8" stroke-linecap="round"/>';
    s += '<path d="M6 -4 L42 -4 L42 6 L6 6 Z" fill="' + bench + '" stroke="#7A5C3A" stroke-width="0.75"/>';
    s += '<path d="M6 -4 L42 -4 L38 -11 L10 -11 Z" fill="' + wood + '" stroke="#7A5C3A" stroke-width="0.75"/>';
    s += '<path d="M9 6 v5 M39 6 v5" stroke="#7A5C3A" stroke-width="1.5" stroke-linecap="round"/>';
    /* 银器与冰堆 */
    s += '<ellipse cx="-20" cy="-22" rx="11" ry="4.4" fill="' + silver + '" stroke="#8A8478" stroke-width="0.55"/>';
    s += '<path d="M-30 -22 C-30 -30 -10 -30 -10 -22" fill="#E8F0F4" stroke="#8A8478" stroke-width="0.55"/>';
    s += '<path d="M-24 -29 L-20 -38 L-14 -28 Z" fill="#F4FAFC" stroke="#A8C8D0" stroke-width="0.45"/>';
    s += '<path d="M-18 -33 L-14 -36 L-11 -30 Z" fill="#F8FCFF" stroke="#A8C8D0" stroke-width="0.35"/>';
    s += '<path d="M-21 -36 L-17 -37" stroke="#FFFFFF" stroke-width="0.5"/>';
    s += '<ellipse cx="0" cy="-20" rx="8" ry="3.4" fill="' + silver + '" stroke="#8A8478" stroke-width="0.5"/>';
    s += '<path d="M-7 -20 C-7 -27 7 -27 7 -20" fill="#D8E8EE" stroke="#8A8478" stroke-width="0.45"/>';
    s += '<path d="M-2 -26 L3 -32 L6 -25" fill="#F8FCFF" stroke="#A8C8D0" stroke-width="0.35"/>';
    s += '<ellipse cx="24" cy="-14" rx="9" ry="3.4" fill="#E8DCC8" stroke="#8A8478" stroke-width="0.5"/>';
    s += '<ellipse cx="21" cy="-16.2" rx="3.6" ry="2.6" fill="#C8C070" stroke="#8A8A48" stroke-width="0.35"/>';
    s += '<ellipse cx="27" cy="-15.6" rx="2.4" ry="2" fill="#C47A8A" stroke="#6A3844" stroke-width="0.3"/>';
    /* 伞杆 */
    s += '<path d="M0 -16 L0 -102" stroke="#7A5C3A" stroke-width="2.3" stroke-linecap="round"/>';
    s += '<path d="M-0.7 -18 L-0.7 -100" stroke="#E8D2AA" stroke-width="0.5" opacity="0.45"/>';
    /* 青布伞：侧上看见穹顶，不要只露伞骨底面 */
    s += '<path d="M-52 -74 Q-30 -118 0 -122 Q30 -118 52 -74 Q28 -82 0 -84 Q-28 -82 -52 -74 Z" fill="' + cloth + '" stroke="#3E6A64" stroke-width="0.9" stroke-linejoin="round"/>';
    s += '<path d="M-46 -78 Q-24 -112 0 -116 Q24 -112 46 -78" fill="none" stroke="#D0E8E2" stroke-width="0.7" opacity="0.55"/>';
    s += '<path d="M0 -122 L-40 -78 M0 -122 L-18 -80 M0 -122 L18 -80 M0 -122 L40 -78" stroke="#3E6A64" stroke-width="0.45" opacity="0.45"/>';
    /* 伞缘浅浅的垂瓣 */
    s += '<path d="M-52 -74 Q-44 -66 -38 -74 Q-28 -66 -20 -75 Q-10 -67 0 -76 Q10 -67 20 -75 Q28 -66 38 -74 Q44 -66 52 -74" fill="none" stroke="#3E6A64" stroke-width="0.8"/>';
    s += '<circle cx="0" cy="-122" r="2.8" fill="#E8C090" stroke="#8A6E4E" stroke-width="0.5"/>';
    s += '<circle cx="0" cy="-123" r="1" fill="#FFF4CF"/>';
    return s;
  }

  function gauzeCanopy(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'gc' + uid;
    var wood = c.lg(id + 'w', 0, 0, 0, 1, [[0, '#E8D0A4'], [1, '#C4A06A']]);
    var gauze = c.lg(id + 'g', 0, 0, 0, 1, [[0, '#F6FAF6', 0.55], [0.6, '#E4EDE4', 0.32], [1, '#D0E0D4', 0.22]]);
    var s = '';
    var w = opt.w || 118, d = opt.d || 40, h = opt.h || 88, bedH = 16;
    if (!opt.noShadow) s += shadow(0, 5, w * 0.46, 5, 0.1);
    var hw = w / 2;
    var fl = -hw + 6, fr = hw - 6, bl = -hw + 16, br = hw - 16;
    var back = -d;
    s += '<g>' + bambooBed(c, { noShadow: true, w: w, d: d, legH: bedH, withMat: true }) + '</g>';
    var topY = -h;
    var topBack = topY + back * 0.18;
    function post(x, y0, y1) {
      return '<path d="M' + x + ' ' + y0 + ' L' + x + ' ' + y1 + '" stroke="#7A5C3A" stroke-width="2.1" stroke-linecap="round"/>' +
        '<path d="M' + (x - 0.6) + ' ' + (y0 - 2) + ' L' + (x - 0.6) + ' ' + (y1 + 2) + '" stroke="#E8D2AA" stroke-width="0.4" opacity="0.45"/>';
    }
    var ft = -bedH;
    var bt = -bedH - d * 0.12;
    s += post(fl + 2, ft, topY);
    s += post(fr - 2, ft, topY);
    s += post(bl + 2, bt, topBack);
    s += post(br - 2, bt, topBack);
    s += '<path d="M' + (fl + 2) + ' ' + topY + ' L' + (fr - 2) + ' ' + topY + ' L' + (br - 2) + ' ' + topBack + ' L' + (bl + 2) + ' ' + topBack + ' Z" fill="' + wood + '" stroke="#7A5C3A" stroke-width="0.85" stroke-linejoin="round"/>';
    s += '<path d="M' + (fl + 8) + ' ' + (topY + 1.2) + ' L' + (fr - 8) + ' ' + (topY + 1.2) + '" stroke="#FFF2D6" stroke-width="0.4" opacity="0.5"/>';
    var frill = 'M' + (fl + 4) + ' ' + (topY + 2);
    var x;
    for (x = fl + 4; x < fr - 4; x += 10) {
      frill += ' Q' + (x + 5) + ' ' + (topY + 9) + ' ' + (x + 10) + ' ' + (topY + 2);
    }
    s += '<path d="' + frill + ' L' + (fr - 4) + ' ' + (topY + 2) + ' L' + (fl + 4) + ' ' + (topY + 2) + ' Z" fill="#F4EDE4" opacity="0.55"/>';
    s += '<path d="' + frill + '" fill="none" stroke="#C9B8A4" stroke-width="0.7"/>';
    function drape(side) {
      var x0 = side > 0 ? (fr - 2) : (fl + 2);
      var x1 = x0 - side * 22;
      var mid = x0 - side * 8;
      var d = 'M' + x0 + ' ' + (topY + 3) +
        ' L' + x1 + ' ' + (topY + 3) +
        ' C' + (x1 + side * 4) + ' ' + (topY * 0.55) + ' ' + (mid - side * 2) + ' ' + (topY * 0.5) + ' ' + mid + ' ' + (topY * 0.48) +
        ' C' + (x0 - side * 4) + ' ' + (topY * 0.28) + ' ' + (x0 - side * 10) + ' ' + (topY * 0.12) + ' ' + (x0 - side * 6) + ' ' + ft +
        ' L' + x0 + ' ' + (ft + 2) + ' Z';
      var o = '<path d="' + d + '" fill="' + gauze + '" stroke="#A9C3BA" stroke-width="0.6"/>';
      o += '<path d="M' + (x0 - side * 6) + ' ' + (topY + 5) + ' C' + (x1 + side * 6) + ' ' + (topY * 0.6) + ' ' + mid + ' ' + (topY * 0.5) + ' ' + mid + ' ' + (topY * 0.48) + '" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="0.55"/>';
      o += '<path d="M' + (x0 - side * 12) + ' ' + (topY + 5) + ' C' + (x1 + side * 2) + ' ' + (topY * 0.62) + ' ' + (mid - side) + ' ' + (topY * 0.52) + ' ' + mid + ' ' + (topY * 0.48) + '" fill="none" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="0.45"/>';
      o += '<ellipse cx="' + mid + '" cy="' + (topY * 0.48) + '" rx="3.6" ry="2.4" fill="' + ROSE + '"/>';
      o += '<path d="M' + mid + ' ' + (topY * 0.46) + ' l' + (side * 1.6) + ' 10 M' + mid + ' ' + (topY * 0.46) + ' l' + (-side * 1.4) + ' 8" stroke="' + ROSE + '" stroke-width="0.9" stroke-linecap="round"/>';
      return o;
    }
    s += drape(-1);
    s += drape(1);
    s += '<path d="M' + (bl + 4) + ' ' + (topBack + 2) + ' L' + (br - 4) + ' ' + (topBack + 2) + ' L' + (br - 6) + ' ' + (bt + 4) + ' L' + (bl + 6) + ' ' + (bt + 4) + ' Z" fill="#E8F0EC" fill-opacity="0.28" stroke="#A9C3BA" stroke-width="0.4"/>';
    return s;
  }

  function waterPavilion(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'wp' + uid;
    var roof = c.lg(id + 'r', 0, 0, 0, 1, [[0, '#C9847A'], [0.5, '#A85A52'], [1, '#8A4844']]);
    var tile = c.lg(id + 't', 0, 0, 0, 1, [[0, '#D4A098'], [1, '#8A504C']]);
    var wood = c.lg(id + 'w', 0, 0, 0, 1, [[0, '#E8D0A4'], [1, '#C4A06A']]);
    var floor = c.lg(id + 'f', 0, 0, 0, 1, [[0, '#E6CDA4'], [1, '#B08958']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 6, 36, 4, 0.1);
    /* 水中台基 */
    s += '<path d="M-40 2 L40 2 L32 10 L-32 10 Z" fill="#C4B8A0" stroke="#8A8478" stroke-width="0.7"/>';
    s += '<path d="M-36 0 L36 0 L28 -8 L-28 -8 Z" fill="' + floor + '" stroke="#7A5C3A" stroke-width="0.8" stroke-linejoin="round"/>';
    s += '<path d="M-24 -6.6 L24 -6.6" stroke="#FFF2D6" stroke-width="0.4" opacity="0.45"/>';
    /* 四柱 */
    s += '<path d="M-20 -8 L-20 -52 M20 -8 L20 -52 M-12 -10 L-12 -48 M12 -10 L12 -48" stroke="#7A5C3A" stroke-width="2" stroke-linecap="round"/>';
    s += '<path d="M-20.6 -12 L-20.6 -50 M19.4 -12 L19.4 -50" stroke="#E8D2AA" stroke-width="0.45" opacity="0.4"/>';
    /* 栏杆 */
    s += '<path d="M-20 -22 H20 M-20 -16 H20" stroke="#7A5C3A" stroke-width="0.85"/>';
    s += '<path d="M-10 -22 V-8 M0 -22 V-8 M10 -22 V-8" stroke="#7A5C3A" stroke-width="0.7"/>';
    /* 屋顶：轻微反曲，不是琉璃高脊 */
    s += '<path d="M-38 -48 L0 -72 L38 -48 L28 -50 L0 -66 L-28 -50 Z" fill="' + roof + '" stroke="#6A3834" stroke-width="0.8" stroke-linejoin="round"/>';
    s += '<path d="M-36 -50 Q0 -58 36 -50" fill="none" stroke="#E8B8B0" stroke-width="0.5" opacity="0.5"/>';
    s += '<path d="M-28 -50 L0 -66 L28 -50 L22 -48 L0 -60 L-22 -48 Z" fill="' + tile + '" opacity="0.85"/>';
    /* 正脊与两端小小翘角 */
    s += '<path d="M-4 -70 L0 -76 L4 -70" fill="#8A4844" stroke="#6A3834" stroke-width="0.5"/>';
    s += '<path d="M-38 -48 Q-42 -54 -36 -56" fill="none" stroke="#6A3834" stroke-width="1.1" stroke-linecap="round"/>';
    s += '<path d="M38 -48 Q42 -54 36 -56" fill="none" stroke="#6A3834" stroke-width="1.1" stroke-linecap="round"/>';
    /* 额枋 */
    s += '<path d="M-22 -52 H22" stroke="#7A5C3A" stroke-width="1.6"/>';
    s += '<path d="M-20 -52 H20" stroke="#E8D2AA" stroke-width="0.4" opacity="0.4"/>';
    return s;
  }

  /* 针线笼：小竹篮，盛一帕布与线团。origin 在篮底着地。 */
  function needleBasket(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'nb' + uid;
    var bask = c.lg(id + 'b', 0, 0, 0, 1, [[0, '#E8D4A0'], [1, '#C4A06A']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2, 14, 2.6, 0.1);
    s += '<ellipse cx="0" cy="0" rx="16" ry="5" fill="#C4A06A" stroke="#8A6E4E" stroke-width="0.6"/>';
    s += '<path d="M-16 0 C-17 -14 -12 -18 0 -18 C12 -18 17 -14 16 0" fill="' + bask + '" stroke="#8A6E4E" stroke-width="0.7"/>';
    /* 编织 */
    var i;
    for (i = -12; i <= 12; i += 4) {
      s += '<path d="M' + i + ' -16 C' + (i * 0.9) + ' -8 ' + (i * 0.95) + ' -2 ' + i + ' 0" fill="none" stroke="#8A6E4E" stroke-width="0.4" opacity="0.55"/>';
    }
    s += '<path d="M-15 -6 H15 M-15.5 -11 H15.5" fill="none" stroke="#8A6E4E" stroke-width="0.4" opacity="0.5"/>';
    s += '<ellipse cx="0" cy="-18" rx="11" ry="3.2" fill="#E8DCC0" stroke="#8A6E4E" stroke-width="0.55"/>';
    /* 提梁 */
    s += '<path d="M-10 -17 Q0 -32 10 -17" fill="none" stroke="#7A5C3A" stroke-width="1.15" stroke-linecap="round"/>';
    s += '<path d="M-9 -17.4 Q0 -30.6 9 -17.4" fill="none" stroke="#E8D2AA" stroke-width="0.4" opacity="0.45"/>';
    /* 一帕浅粉布，一枚线团 */
    s += '<path d="M-6 -20 Q0 -26 8 -19 Q6 -16 -2 -16 Q-8 -17 -6 -20 Z" fill="#E8C8C4" stroke="#C996A0" stroke-width="0.45"/>';
    s += '<path d="M-2 -22 Q2 -24 4 -20" fill="none" stroke="#FFF0F0" stroke-width="0.4"/>';
    s += '<circle cx="6" cy="-18" r="3" fill="#C996A0" stroke="#B8848A" stroke-width="0.4"/>';
    s += '<path d="M4.5 -18 Q6 -16 7.5 -18 Q6 -20 4.5 -18" fill="none" stroke="#F6D5DA" stroke-width="0.45"/>';
    return s;
  }

  /* 树阴：一株较小的阔叶树，乡间纳凉用。origin 在树根。 */
  function shadeTree(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'st' + uid;
    var bark = c.lg(id + 'b', 0, 0, 1, 0, [[0, '#C4A888'], [1, '#6A5040']]);
    var leaf = c.rg(id + 'l', '40%', '40%', '70%', [[0, '#C5D9B8'], [0.55, '#8AAD8E'], [1, '#5E8A6A']]);
    var leaf2 = c.rg(id + 'l2', '45%', '40%', '70%', [[0, '#D4E5D0'], [1, '#7FA084']]);
    var s = '';
    if (!opt.noShadow) s += shadow(2, 3, 16, 4, 0.1);
    s += '<path d="M0 0 C-3 -22 5 -44 1 -62 C-2 -74 6 -84 4 -92" fill="none" stroke="' + bark + '" stroke-width="4.4" stroke-linecap="round"/>';
    s += '<path d="M0 -52 C-18 -62 -22 -46 -16 -34" fill="none" stroke="#8A6E52" stroke-width="2" stroke-linecap="round"/>';
    s += '<path d="M3 -68 C20 -76 22 -56 16 -44" fill="none" stroke="#8A6E52" stroke-width="1.8" stroke-linecap="round"/>';
    s += '<ellipse cx="-6" cy="-78" rx="20" ry="16" fill="' + leaf + '" stroke="#5E8A6A" stroke-width="0.5"/>';
    s += '<ellipse cx="14" cy="-84" rx="18" ry="15" fill="' + leaf2 + '" stroke="#5E8A6A" stroke-width="0.5"/>';
    s += '<ellipse cx="2" cy="-98" rx="15" ry="13" fill="' + leaf + '" stroke="#5E8A6A" stroke-width="0.5"/>';
    s += '<ellipse cx="-18" cy="-66" rx="11" ry="9" fill="' + leaf2 + '" opacity="0.95"/>';
    s += '<ellipse cx="20" cy="-68" rx="10" ry="8" fill="#A8C4A0" opacity="0.9"/>';
    s += '<ellipse cx="-4" cy="-90" rx="9" ry="7" fill="#B8D4B0" opacity="0.7"/>';
    s += '<path d="M-8 -92 Q2 -102 14 -94" fill="none" stroke="#E8F4E4" stroke-width="0.7" opacity="0.5"/>';
    return s;
  }

  window.SUMMER = {
    parts: {
      bambooMat: bambooMat,
      bambooBed: bambooBed,
      lakeBoat: lakeBoat,
      lotus: lotus,
      reeds: reeds,
      willow: willow,
      iceBasin: iceBasin,
      umbrellaStall: umbrellaStall,
      gauzeCanopy: gauzeCanopy,
      waterPavilion: waterPavilion,
      needleBasket: needleBasket,
      shadeTree: shadeTree
    }
  };
})();
