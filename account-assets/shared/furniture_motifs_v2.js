/* 宋朝姑娘·坐具器物（精细版 v2）——No.28 垂足坐篇。依赖 wine_motifs_v2.js（WINE.ctx）。
 * 每个 part(c, opt) 返回局部坐标 SVG 片段；原点在着地点中央，向上为负 y。
 * 形制据宋画 / 文献意绘（靠背椅取牛头搭脑、交椅取圆后背或直后背、兀子为无靠背四足凳），非文物复原。
 * 切勿画成明式圈椅、官帽椅。 */
(function () {
  var INK = '#3E4852', ROSE = '#C996A0', GOLD = '#D6AA78';
  function r1(n) { return Math.round(n * 100) / 100; }
  function shadow(cx, cy, rx, ry, op) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + INK + '" opacity="' + (op || 0.12) + '"/>';
  }
  var uid = 0;
  function woodH(c, id) {
    return c.lg(id, 0, 0, 1, 0, [[0, '#E8D2AA'], [0.45, '#C9A675'], [1, '#8E6E48']]);
  }
  function woodV(c, id) {
    return c.lg(id, 0, 0, 0, 1, [[0, '#EDE0C0'], [0.55, '#C4A06A'], [1, '#8A6A44']]);
  }
  function stroke() { return '#7A5C3A'; }

  /* 靠背椅（宋式无扶手，搭脑两端微微上翘如牛头；切勿画成明式官帽椅的大出头） */
  function backChair(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'bc' + uid;
    var w = woodH(c, id + 'w');
    var wv = woodV(c, id + 'wv');
    var seatG = c.lg(id + 's', 0, 0, 0, 1, [[0, '#F3E6C8'], [0.6, '#E2C99A'], [1, '#C9A675']]);
    var mat = c.lg(id + 'm', 0, 0, 0, 1, [[0, '#EFE4C8'], [1, '#D7C49A']]);
    var sc = opt.sc || 1;
    var s = '<g transform="scale(' + sc + ')">';
    if (!opt.noShadow) s += shadow(0, 3, 30, 6, 0.11);
    /* 四足：前长后短，略外撇；后足地面略上移以成近低远高 */
    var fl = { x: -20, y0: 0, y1: -40 };
    var fr = { x: 20, y0: 0, y1: -40 };
    var bl = { x: -15, y0: -9, y1: -52 };
    var br = { x: 15, y0: -9, y1: -52 };
    function leg(x, y0, y1, thick) {
      var t = thick || 3.1;
      return '<path d="M' + (x - t / 2) + ' ' + y0 + ' L' + (x - t / 2 + 0.3) + ' ' + y1 + ' L' + (x + t / 2 - 0.3) + ' ' + y1 + ' L' + (x + t / 2) + ' ' + y0 + ' Z" fill="' + wv + '" stroke="' + stroke() + '" stroke-width="0.85" stroke-linejoin="round"/>' +
        '<path d="M' + (x - t / 2 + 0.7) + ' ' + (y0 - 1) + ' L' + (x - t / 2 + 0.9) + ' ' + (y1 + 1) + '" stroke="#FFF2D6" stroke-opacity="0.45" stroke-width="0.7" stroke-linecap="round"/>';
    }
    /* 先画后足 */
    s += leg(bl.x, bl.y0, bl.y1, 2.7);
    s += leg(br.x, br.y0, br.y1, 2.7);
    /* 后横枨 */
    s += '<path d="M' + (bl.x + 1.2) + ' ' + (-22) + ' L' + (br.x - 1.2) + ' ' + (-22) + '" stroke="' + stroke() + '" stroke-width="2.1" stroke-linecap="round"/>';
    /* 座面（近宽远窄的梯形，带厚度） */
    var fY = -40, bY = -52, fW = 24, bW = 18;
    s += '<path d="M' + (-fW) + ' ' + (fY + 5) + ' L' + fW + ' ' + (fY + 5) + ' L' + bW + ' ' + (bY + 5) + ' L' + (-bW) + ' ' + (bY + 5) + ' Z" fill="#A07A4C" stroke="' + stroke() + '" stroke-width="0.7"/>';
    s += '<path d="M' + (-fW) + ' ' + fY + ' L' + fW + ' ' + fY + ' L' + bW + ' ' + bY + ' L' + (-bW) + ' ' + bY + ' Z" fill="' + seatG + '" stroke="' + stroke() + '" stroke-width="1" stroke-linejoin="round"/>';
    /* 席面编织纹 */
    s += '<path d="M' + (-fW + 2) + ' ' + (fY + 1.2) + ' L' + (fW - 2) + ' ' + (fY + 1.2) + ' L' + (bW - 1.6) + ' ' + (bY + 1.6) + ' L' + (-bW + 1.6) + ' ' + (bY + 1.6) + ' Z" fill="' + mat + '" stroke="#8A6E4E" stroke-width="0.45"/>';
    for (var i = 1; i <= 5; i++) {
      var t = i / 6;
      var y = (fY + 1.2) * (1 - t) + (bY + 1.6) * t;
      var x0 = (-fW + 2) * (1 - t) + (-bW + 1.6) * t;
      var x1 = (fW - 2) * (1 - t) + (bW - 1.6) * t;
      s += '<path d="M' + x0 + ' ' + y + ' L' + x1 + ' ' + y + '" stroke="#C4A878" stroke-width="0.4" opacity="0.7"/>';
    }
    s += '<path d="M' + (-fW + 6) + ' ' + (fY + 1.4) + ' L' + (-bW + 5) + ' ' + (bY + 1.6) + ' M' + (fW - 6) + ' ' + (fY + 1.4) + ' L' + (bW - 5) + ' ' + (bY + 1.6) + '" stroke="#C4A878" stroke-width="0.35" opacity="0.55"/>';
    s += '<path d="M' + (-fW + 3) + ' ' + (fY + 0.6) + ' L' + (fW - 3) + ' ' + (fY + 0.6) + '" stroke="#FFF6E0" stroke-opacity="0.55" stroke-width="0.7"/>';
    /* 前足、侧枨、脚踏枨 */
    s += leg(fl.x, fl.y0, fl.y1, 3.2);
    s += leg(fr.x, fr.y0, fr.y1, 3.2);
    s += '<path d="M' + (fl.x + 1.4) + ' ' + (-14) + ' L' + (fr.x - 1.4) + ' ' + (-14) + '" stroke="' + stroke() + '" stroke-width="2.2" stroke-linecap="round"/>';
    s += '<path d="M' + (fl.x + 1.4) + ' ' + (-13.2) + ' L' + (fr.x - 1.4) + ' ' + (-13.2) + '" stroke="#E8D2AA" stroke-width="0.6" opacity="0.5"/>';
    /* 牙条（座下简单素牙） */
    s += '<path d="M' + (-fW + 3) + ' ' + (fY + 5) + ' Q0 ' + (fY + 9) + ' ' + (fW - 3) + ' ' + (fY + 5) + '" fill="none" stroke="' + stroke() + '" stroke-width="1.3"/>';
    /* 后边两根背柱（由后足向上延伸） */
    var topY = -86;
    s += '<path d="M' + (bl.x - 1.4) + ' ' + bY + ' L' + (bl.x - 1.2) + ' ' + (topY + 4) + ' L' + (bl.x + 1.4) + ' ' + (topY + 4) + ' L' + (bl.x + 1.2) + ' ' + bY + ' Z" fill="' + wv + '" stroke="' + stroke() + '" stroke-width="0.85" stroke-linejoin="round"/>';
    s += '<path d="M' + (br.x - 1.4) + ' ' + bY + ' L' + (br.x - 1.2) + ' ' + (topY + 4) + ' L' + (br.x + 1.4) + ' ' + (topY + 4) + ' L' + (br.x + 1.2) + ' ' + bY + ' Z" fill="' + wv + '" stroke="' + stroke() + '" stroke-width="0.85" stroke-linejoin="round"/>';
    /* 靠背中部横档 + 两根微向外弯的衬档（江阴孙四娘子墓靠椅意） */
    s += '<path d="M' + (bl.x + 1.3) + ' ' + (-64) + ' L' + (br.x - 1.3) + ' ' + (-64) + '" stroke="' + stroke() + '" stroke-width="2" stroke-linecap="round"/>';
    s += '<path d="M' + (bl.x + 1.3) + ' ' + (-74) + ' Q0 ' + (-78) + ' ' + (br.x - 1.3) + ' ' + (-74) + '" fill="none" stroke="' + stroke() + '" stroke-width="1.7" stroke-linecap="round"/>';
    s += '<path d="M' + (bl.x + 1.3) + ' ' + (-73.3) + ' Q0 ' + (-77.2) + ' ' + (br.x - 1.3) + ' ' + (-73.3) + '" fill="none" stroke="#E8D2AA" stroke-width="0.55" opacity="0.5"/>';
    /* 牛头搭脑：中间微弓，两端上翘并向内轻轻卷，不要大出头 */
    var rail = 'M' + (bl.x - 5) + ' ' + (topY + 2) +
      ' C' + (bl.x - 7) + ' ' + (topY - 6) + ' ' + (bl.x - 2) + ' ' + (topY - 8) + ' ' + (bl.x + 1) + ' ' + (topY + 1) +
      ' Q0 ' + (topY - 3) + ' ' + (br.x - 1) + ' ' + (topY + 1) +
      ' C' + (br.x + 2) + ' ' + (topY - 8) + ' ' + (br.x + 7) + ' ' + (topY - 6) + ' ' + (br.x + 5) + ' ' + (topY + 2);
    s += '<path d="' + rail + '" fill="none" stroke="#6A5030" stroke-width="4.4" stroke-linecap="round"/>';
    s += '<path d="' + rail + '" fill="none" stroke="' + w + '" stroke-width="3.3" stroke-linecap="round"/>';
    s += '<path d="' + rail + '" fill="none" stroke="#FFF2D6" stroke-opacity="0.45" stroke-width="1.1" stroke-linecap="round"/>';
    /* 背柱与搭脑相交处的小小端部 */
    s += '<circle cx="' + bl.x + '" cy="' + (topY + 2) + '" r="1.7" fill="#C4A06A" stroke="' + stroke() + '" stroke-width="0.6"/>';
    s += '<circle cx="' + br.x + '" cy="' + (topY + 2) + '" r="1.7" fill="#C4A06A" stroke="' + stroke() + '" stroke-width="0.6"/>';
    s += '</g>';
    return s;
  }

  /* 圆后背交椅：交叉足 + 软屉 + 椅圈。据《蕉阴击球图》《春游晚归图》意绘。 */
  function jiaoYi(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'jy' + uid;
    var w = woodH(c, id + 'w');
    var wv = woodV(c, id + 'wv');
    var sling = c.lg(id + 'sl', 0, 0, 0, 1, [[0, '#E8D4B0'], [0.5, '#CDB38A'], [1, '#B08A58']]);
    var sc = opt.sc || 1;
    var s = '<g transform="scale(' + sc + ')">';
    if (!opt.noShadow) s += shadow(0, 3, 28, 5.5, 0.11);
    /* 左右两对交叉足（侧视略成 X，3/4 展开） */
    function xleg(sign) {
      var ox = sign * 10;
      /* 前下 -> 后上 */
      var a = '<path d="M' + (ox + sign * 16) + ' 0 L' + (ox - sign * 7) + ' -50" stroke="#6A5030" stroke-width="3.6" stroke-linecap="round"/>' +
        '<path d="M' + (ox + sign * 16) + ' 0 L' + (ox - sign * 7) + ' -50" stroke="' + wv + '" stroke-width="2.6" stroke-linecap="round"/>';
      /* 后下 -> 前上 */
      var b = '<path d="M' + (ox - sign * 12) + ' -8 L' + (ox + sign * 14) + ' -46" stroke="#6A5030" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M' + (ox - sign * 12) + ' -8 L' + (ox + sign * 14) + ' -46" stroke="' + wv + '" stroke-width="2.4" stroke-linecap="round"/>';
      return a + b;
    }
    s += xleg(-1) + xleg(1);
    /* 前脚踏枨、后脚枨 */
    s += '<path d="M-26 0 L26 0" stroke="' + stroke() + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<path d="M-26 -0.7 L26 -0.7" stroke="#E8D2AA" stroke-width="0.7" opacity="0.45"/>';
    s += '<path d="M-22 -8 L22 -8" stroke="' + stroke() + '" stroke-width="2.4" stroke-linecap="round"/>';
    /* 软屉座面（微下凹的编织面） */
    s += '<path d="M-22 -46 Q0 -40 22 -46 L20 -50 Q0 -46 -20 -50 Z" fill="' + sling + '" stroke="' + stroke() + '" stroke-width="0.9" stroke-linejoin="round"/>';
    for (var i = 0; i < 6; i++) {
      var t = (i + 1) / 7;
      var x0 = -20 + t * 2, x1 = 20 - t * 2;
      var y = -49.4 + t * 6.2;
      s += '<path d="M' + x0 + ' ' + y + ' Q0 ' + (y + 3) + ' ' + x1 + ' ' + y + '" fill="none" stroke="#8A6E4E" stroke-width="0.45" opacity="0.55"/>';
    }
    /* 左右扶手立材，接到椅圈 */
    s += '<path d="M-22 -50 L-24 -70" stroke="' + stroke() + '" stroke-width="2.6" stroke-linecap="round"/>';
    s += '<path d="M22 -50 L24 -70" stroke="' + stroke() + '" stroke-width="2.6" stroke-linecap="round"/>';
    s += '<path d="M-22 -50 L-24 -70" stroke="' + w + '" stroke-width="1.7" stroke-linecap="round"/>';
    s += '<path d="M22 -50 L24 -70" stroke="' + w + '" stroke-width="1.7" stroke-linecap="round"/>';
    /* 靠背板（纵向攒框装板意） */
    s += '<path d="M-5 -50 L-4 -86 Q0 -90 4 -86 L5 -50 Z" fill="' + woodV(c, id + 'sp') + '" stroke="' + stroke() + '" stroke-width="0.85" stroke-linejoin="round"/>';
    s += '<path d="M-2 -54 L-1.4 -82" stroke="#FFF2D6" stroke-opacity="0.4" stroke-width="0.6"/>';
    /* 椅圈：从左扶手绕到右，弧度饱满，不是正圆也不是明式高椅圈 */
    var ring = 'M-24 -70 C-28 -78 -22 -94 0 -96 C22 -94 28 -78 24 -70';
    s += '<path d="' + ring + '" fill="none" stroke="#6A5030" stroke-width="4.6" stroke-linecap="round"/>';
    s += '<path d="' + ring + '" fill="none" stroke="' + w + '" stroke-width="3.4" stroke-linecap="round"/>';
    s += '<path d="' + ring + '" fill="none" stroke="#FFF2D6" stroke-opacity="0.45" stroke-width="1.15" stroke-linecap="round"/>';
    /* 圈与立材交接的小圆端 */
    s += '<circle cx="-24" cy="-70" r="1.8" fill="#C4A06A" stroke="' + stroke() + '" stroke-width="0.6"/>';
    s += '<circle cx="24" cy="-70" r="1.8" fill="#C4A06A" stroke="' + stroke() + '" stroke-width="0.6"/>';
    s += '</g>';
    return s;
  }

  /* 直后背交椅：交叉足 + 直搭脑，见《清明上河图》一类。 */
  function straightJiao(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'sj' + uid;
    var w = woodH(c, id + 'w');
    var wv = woodV(c, id + 'wv');
    var sling = c.lg(id + 'sl', 0, 0, 0, 1, [[0, '#E8D4B0'], [1, '#B08A58']]);
    var sc = opt.sc || 1;
    var s = '<g transform="scale(' + sc + ')">';
    if (!opt.noShadow) s += shadow(0, 3, 26, 5, 0.11);
    function xleg(sign) {
      var ox = sign * 9;
      return '<path d="M' + (ox + sign * 15) + ' 0 L' + (ox - sign * 6) + ' -48" stroke="' + stroke() + '" stroke-width="3.3" stroke-linecap="round"/>' +
        '<path d="M' + (ox + sign * 15) + ' 0 L' + (ox - sign * 6) + ' -48" stroke="' + wv + '" stroke-width="2.3" stroke-linecap="round"/>' +
        '<path d="M' + (ox - sign * 11) + ' -7 L' + (ox + sign * 13) + ' -46" stroke="' + stroke() + '" stroke-width="3.1" stroke-linecap="round"/>' +
        '<path d="M' + (ox - sign * 11) + ' -7 L' + (ox + sign * 13) + ' -46" stroke="' + wv + '" stroke-width="2.1" stroke-linecap="round"/>';
    }
    s += xleg(-1) + xleg(1);
    s += '<path d="M-24 0 L24 0" stroke="' + stroke() + '" stroke-width="2.8" stroke-linecap="round"/>';
    s += '<path d="M-20 -46 Q0 -41 20 -46 L18 -50 Q0 -46 -18 -50 Z" fill="' + sling + '" stroke="' + stroke() + '" stroke-width="0.85"/>';
    /* 直后背两柱 + 直搭脑（两端微微出头，克制） */
    s += '<path d="M-12 -50 L-12 -84" stroke="' + stroke() + '" stroke-width="2.8" stroke-linecap="round"/>';
    s += '<path d="M12 -50 L12 -84" stroke="' + stroke() + '" stroke-width="2.8" stroke-linecap="round"/>';
    s += '<path d="M-12 -50 L-12 -84" stroke="' + w + '" stroke-width="1.8" stroke-linecap="round"/>';
    s += '<path d="M12 -50 L12 -84" stroke="' + w + '" stroke-width="1.8" stroke-linecap="round"/>';
    s += '<path d="M-12 -66 L12 -66" stroke="' + stroke() + '" stroke-width="1.8" stroke-linecap="round"/>';
    s += '<path d="M-16 -84 L16 -84" stroke="#6A5030" stroke-width="4" stroke-linecap="round"/>';
    s += '<path d="M-16 -84 L16 -84" stroke="' + w + '" stroke-width="2.8" stroke-linecap="round"/>';
    s += '<path d="M-16 -84.7 L16 -84.7" stroke="#FFF2D6" stroke-opacity="0.4" stroke-width="0.8"/>';
    s += '</g>';
    return s;
  }

  /* 兀子：无靠背四足凳，座面可略软可硬。 */
  function wuzi(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'wz' + uid;
    var wv = woodV(c, id + 'wv');
    var seatG = c.lg(id + 's', 0, 0, 0, 1, [[0, '#F3E6C8'], [1, '#C9A675']]);
    var sc = opt.sc || 1;
    var s = '<g transform="scale(' + sc + ')">';
    if (!opt.noShadow) s += shadow(0, 3, 22, 5, 0.11);
    function leg(x0, y0, x1, y1, t) {
      return '<path d="M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + '" stroke="' + stroke() + '" stroke-width="' + (t + 0.8) + '" stroke-linecap="round"/>' +
        '<path d="M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + '" stroke="' + wv + '" stroke-width="' + t + '" stroke-linecap="round"/>';
    }
    /* 四足外撇，后足略短，明确是凳腿而不是桌腿 */
    s += leg(-12, -8, -12, -38, 2.2);
    s += leg(12, -8, 12, -38, 2.2);
    s += leg(-18, 0, -17.2, -36, 2.6);
    s += leg(18, 0, 17.2, -36, 2.6);
    s += '<path d="M-18 0 L18 0" stroke="' + stroke() + '" stroke-width="2.3" stroke-linecap="round"/>';
    s += '<path d="M-15 -14 L15 -14" stroke="' + stroke() + '" stroke-width="1.7" stroke-linecap="round"/>';
    /* 薄座面：不要画成厚台面 */
    s += '<path d="M-21 -36 L21 -36 L17 -46 L-17 -46 Z" fill="#A07A4C" stroke="' + stroke() + '" stroke-width="0.7"/>';
    s += '<path d="M-21 -38 L21 -38 L17 -48 L-17 -48 Z" fill="' + seatG + '" stroke="' + stroke() + '" stroke-width="1" stroke-linejoin="round"/>';
    s += '<path d="M-18 -39 L18 -39 L15.4 -46.6 L-15.4 -46.6 Z" fill="#EFE4C8" stroke="#8A6E4E" stroke-width="0.4"/>';
    for (var i = 1; i <= 3; i++) {
      var t = i / 4;
      var y = -39 * (1 - t) + -46.6 * t;
      var x0 = -18 * (1 - t) + -15.4 * t;
      var x1 = 18 * (1 - t) + 15.4 * t;
      s += '<path d="M' + x0 + ' ' + y + ' L' + x1 + ' ' + y + '" stroke="#C4A878" stroke-width="0.4" opacity="0.7"/>';
    }
    s += '<path d="M-18 -39.4 L18 -39.4" stroke="#FFF6E0" stroke-opacity="0.5" stroke-width="0.7"/>';
    s += '</g>';
    return s;
  }

  /* 竹椅：瘦劲的竹节腿，靠背简单。 */
  function zhuYi(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'zy' + uid;
    var bam = c.lg(id + 'b', 0, 0, 1, 0, [[0, '#E8E0B8'], [0.5, '#C5C07A'], [1, '#8A8A4A']]);
    var bamV = c.lg(id + 'bv', 0, 0, 0, 1, [[0, '#EDE8C4'], [1, '#9A9650']]);
    var sc = opt.sc || 1;
    var s = '<g transform="scale(' + sc + ')">';
    if (!opt.noShadow) s += shadow(0, 3, 22, 5, 0.1);
    function cane(x0, y0, x1, y1, thick) {
      var t = thick || 2.4;
      var body = '<path d="M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + '" stroke="' + stroke() + '" stroke-width="' + (t + 0.8) + '" stroke-linecap="round"/>' +
        '<path d="M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + '" stroke="' + bamV + '" stroke-width="' + t + '" stroke-linecap="round"/>';
      /* 竹节 */
      var dx = x1 - x0, dy = y1 - y0, len = Math.sqrt(dx * dx + dy * dy);
      for (var k = 1; k <= 3; k++) {
        var t0 = k / 4;
        var x = x0 + dx * t0, y = y0 + dy * t0;
        body += '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + (t * 0.62) + '" fill="#B8B46A" stroke="#7A5C3A" stroke-width="0.45"/>';
      }
      return body;
    }
    s += cane(-14, -8, -14, -50, 2.2);
    s += cane(14, -8, 14, -50, 2.2);
    s += cane(-18, 0, -18, -32, 2.5);
    s += cane(18, 0, 18, -32, 2.5);
    s += '<path d="M-18 0 L18 0" stroke="' + stroke() + '" stroke-width="2.2" stroke-linecap="round"/>';
    s += '<path d="M-20 -32 L20 -32 L16 -42 L-16 -42 Z" fill="#C5C07A" stroke="' + stroke() + '" stroke-width="0.9" stroke-linejoin="round"/>';
    s += '<path d="M-17 -33.2 L17 -33.2 L14.4 -41 L-14.4 -41 Z" fill="#E8E0B8" stroke="#8A8A4A" stroke-width="0.4"/>';
    /* 搭脑微弧 */
    s += '<path d="M-16 -50 Q0 -56 16 -50" fill="none" stroke="#6A5030" stroke-width="3.6" stroke-linecap="round"/>';
    s += '<path d="M-16 -50 Q0 -56 16 -50" fill="none" stroke="' + bam + '" stroke-width="2.5" stroke-linecap="round"/>';
    s += '<path d="M-10 -42 L-10 -51 M10 -42 L10 -51" stroke="' + bamV + '" stroke-width="1.8" stroke-linecap="round"/>';
    s += '</g>';
    return s;
  }

  /* 高桌：细腿、小牙子、近桌面处横枨。origin 在桌面前沿中央。 */
  function highZhuo(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'hz' + uid;
    var top = c.lg(id + 't', 0, 0, 0, 1, [[0, '#E8D0A8'], [1, '#C9A675']]);
    var fr = c.lg(id + 'f', 0, 0, 0, 1, [[0, '#B8966B'], [1, '#97774F']]);
    var W = opt.w || 120;
    var D = opt.d || 10;
    var half = W / 2;
    var s = '';
    if (!opt.noShadow) s += shadow(0, D + 20, half * 0.86, 4.5, 0.1);
    /* 四足向下 */
    s += '<path d="M' + (-half + 10) + ' ' + D + ' v18 M' + (half - 10) + ' ' + D + ' v18" stroke="#7A5C3A" stroke-width="2.5" stroke-linecap="round"/>';
    s += '<path d="M' + (-half + 16) + ' ' + (D + 4) + ' v10 M' + (half - 16) + ' ' + (D + 4) + ' v10" stroke="#7A5C3A" stroke-width="2.1" stroke-linecap="round" opacity="0.85"/>';
    /* 横枨 */
    s += '<path d="M' + (-half + 10) + ' ' + (D + 12) + ' H' + (half - 10) + '" stroke="#7A5C3A" stroke-width="1.6" stroke-linecap="round"/>';
    /* 桌面 */
    s += '<path d="M' + (-half) + ' 0 L' + half + ' 0 L' + (half - 8) + ' ' + D + ' L' + (-half + 8) + ' ' + D + ' Z" fill="' + top + '" stroke="#8A6E4E" stroke-width="1" stroke-linejoin="round"/>';
    s += '<rect x="' + (-half + 8) + '" y="' + D + '" width="' + (W - 16) + '" height="6" rx="1" fill="' + fr + '" stroke="#7A5C3A" stroke-width="0.9"/>';
    s += '<path d="M' + (-half + 12) + ' 2.2 L' + (half - 12) + ' 2.2" stroke="#FFF2D6" stroke-opacity="0.5" stroke-width="0.8"/>';
    /* 小牙子 */
    s += '<path d="M' + (-half + 14) + ' ' + (D + 6) + ' Q0 ' + (D + 11) + ' ' + (half - 14) + ' ' + (D + 6) + '" fill="none" stroke="#7A5C3A" stroke-width="1.1"/>';
    return s;
  }

  /* 矮食案 + 席：唐/席地对照用。origin 在席前沿中央。 */
  function lowAn(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'la' + uid;
    var top = c.lg(id + 't', 0, 0, 0, 1, [[0, '#E8D0A8'], [1, '#C4A06A']]);
    var mat = c.lg(id + 'm', 0, 0, 0, 1, [[0, '#E6D8B4'], [1, '#CDBE96']]);
    var sc = opt.sc || 1;
    var s = '<g transform="scale(' + sc + ')">';
    /* 席 */
    s += '<path d="M-70 8 L70 8 L58 -28 L-58 -28 Z" fill="' + mat + '" stroke="#8A6E4E" stroke-width="0.9" stroke-linejoin="round"/>';
    s += '<path d="M-66 6 L66 6 L55 -26 L-55 -26 Z" fill="none" stroke="#BCA87A" stroke-width="0.5"/>';
    for (var i = 0; i < 8; i++) {
      var t = (i + 1) / 9;
      var y = 6 * (1 - t) + (-26) * t;
      var x0 = -66 * (1 - t) + -55 * t;
      var x1 = 66 * (1 - t) + 55 * t;
      s += '<path d="M' + x0 + ' ' + y + ' L' + x1 + ' ' + y + '" stroke="#C4B48A" stroke-width="0.45" opacity="0.65"/>';
    }
    /* 矮案：很矮的几，壶门牙板意，不要画成高桌 */
    s += '<path d="M-32 -18 L32 -18 L28 -8 L-28 -8 Z" fill="#A07A4C" stroke="#7A5C3A" stroke-width="0.7"/>';
    s += '<path d="M-32 -22 L32 -22 L28 -12 L-28 -12 Z" fill="' + top + '" stroke="#8A6E4E" stroke-width="0.9" stroke-linejoin="round"/>';
    s += '<path d="M-28 -11 Q-22 -4 -14 -11 M14 -11 Q22 -4 28 -11" fill="none" stroke="#7A5C3A" stroke-width="1.2"/>';
    s += '<path d="M-28 -21 L28 -13.2" stroke="#FFF2D6" stroke-opacity="0.4" stroke-width="0.6"/>';
    s += '</g>';
    return s;
  }

  /* 青瓷小碗，着于桌面（origin 在碗底着案）。 */
  function bowl(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'bw' + uid;
    var w = opt.w || 28;
    var cel = c.lg(id + 'c', 0, 0, 0, 1, [[0, '#D7E8E2'], [0.4, '#F2F8F5'], [1, '#9BB8B3']]);
    var tea = c.lg(id + 'l', 0, 0, 0, 1, [[0, '#F4E6C0'], [1, '#D9C08A']]);
    var hw = w / 2;
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2, hw * 0.7, 2.2, 0.1);
    s += '<path d="M' + (-hw + 2) + ' 0 Q0 4 ' + (hw - 2) + ' 0 L' + (hw - 1) + ' ' + (-w * 0.28) + ' Q0 ' + (-w * 0.38) + ' ' + (-hw + 1) + ' ' + (-w * 0.28) + ' Z" fill="' + cel + '" stroke="#6A8A84" stroke-width="0.8"/>';
    s += '<ellipse cx="0" cy="' + (-w * 0.28) + '" rx="' + (hw - 1.2) + '" ry="' + (w * 0.1) + '" fill="' + tea + '" stroke="#6A8A84" stroke-width="0.5"/>';
    s += '<path d="M' + (-hw * 0.45) + ' ' + (-w * 0.08) + ' Q' + (-hw * 0.2) + ' ' + (-w * 0.22) + ' ' + (-hw * 0.1) + ' ' + (-w * 0.04) + '" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="0.8"/>';
    return s;
  }

  /* 一双筷子，斜搁在桌上。 */
  function chopsticks(c, opt) {
    opt = opt || {};
    var rot = opt.rot || -28;
    var s = '<g transform="rotate(' + rot + ')">';
    s += '<path d="M-2 -22 L-1.2 6" stroke="#8A6E4E" stroke-width="1.5" stroke-linecap="round"/>';
    s += '<path d="M2 -22 L1.2 6" stroke="#8A6E4E" stroke-width="1.5" stroke-linecap="round"/>';
    s += '<path d="M-2 -22 L-1.2 6" stroke="#E8D2AA" stroke-width="0.5" opacity="0.5"/>';
    return s + '</g>';
  }

  /* 小碟。 */
  function dish(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'ds' + uid;
    var w = opt.w || 26;
    var cel = c.lg(id + 'c', 0, 0, 0, 1, [[0, '#E8F0EC'], [1, '#A8C4BE']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2, w * 0.42, 2, 0.1);
    s += '<ellipse cx="0" cy="0" rx="' + (w * 0.5) + '" ry="' + (w * 0.18) + '" fill="' + cel + '" stroke="#6A8A84" stroke-width="0.7"/>';
    s += '<ellipse cx="0" cy="-0.6" rx="' + (w * 0.32) + '" ry="' + (w * 0.1) + '" fill="#F7F2EA" stroke="#6A8A84" stroke-width="0.4"/>';
    /* 两点果子示意 */
    s += '<ellipse cx="-3" cy="-0.8" rx="3.2" ry="2.1" fill="#C996A0" stroke="#A87880" stroke-width="0.4"/>';
    s += '<ellipse cx="3.2" cy="-0.4" rx="2.8" ry="1.9" fill="#D6AA78" stroke="#B08A58" stroke-width="0.4"/>';
    return s;
  }

  window.FURNITURE = {
    parts: {
      backChair: backChair,
      jiaoYi: jiaoYi,
      straightJiao: straightJiao,
      wuzi: wuzi,
      zhuYi: zhuYi,
      highZhuo: highZhuo,
      lowAn: lowAn,
      bowl: bowl,
      chopsticks: chopsticks,
      dish: dish
    }
  };
})();
