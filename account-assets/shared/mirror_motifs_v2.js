/* 宋朝姑娘·铜镜器物（精细版 v2）——No.32 照镜子篇。依赖 wine_motifs_v2.js。
 * 每个 part(c, …) 返回局部坐标 SVG 片段；着地点多为 (0,0)，向上为负 y。
 * 形制为文献与宋画意绘，非文物复原。
 * 镜子为宋意铜镜（圆镜或菱花形，有钮/镜缘），正面为磨亮的青铜镜面，
 * 略带冷银或浅金反光，不是现代玻璃白镜；背面可有浅浮雕花纹与镜钮。
 * 镜台为木座把铜镜立起来，不是欧式梳妆镜、带灯泡的化妆镜、浴室挂镜或洛可可手柄镜。
 * 磨镜只画盘街担具或磨具搁在一旁；妆奁为漆匣/分层小盒，不要现代化妆品瓶罐。
 * 不要电灯、煤油灯、玻璃墙镜、现代砂轮。 */
(function () {
  var W = window.WINE, INK = '#3E4852', ROSE = '#C996A0', GOLD = '#D6AA78';
  var BRONZE = '#8A6E4E', BRONZE_D = '#6A5040', BRONZE_L = '#C4A878', WOOD = '#7A5C3A';
  function r1(n) { return Math.round(n * 100) / 100; }
  function shadow(cx, cy, rx, ry, op) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + INK + '" opacity="' + (op || 0.12) + '"/>';
  }
  var uid = 0;

  function polar(cx, cy, r, deg) {
    var a = (deg * Math.PI) / 180;
    return [r1(cx + Math.cos(a) * r), r1(cy + Math.sin(a) * r)];
  }

  /* 菱花外轮廓：六瓣，略尖而不过分，宋镜常见形制意。 */
  function linghuaOutline(cx, cy, r, lobes) {
    lobes = lobes || 6;
    var steps = lobes * 16, d = '', i, t, ang, rr, x, y;
    for (i = 0; i <= steps; i++) {
      t = i / steps;
      ang = -Math.PI / 2 + t * Math.PI * 2;
      rr = r * (1.06 + 0.2 * Math.cos(lobes * (ang + Math.PI / 2)));
      x = r1(cx + Math.cos(ang) * rr);
      y = r1(cy + Math.sin(ang) * rr);
      d += (i === 0 ? 'M' : 'L') + x + ' ' + y;
    }
    return d + 'Z';
  }

  function linghuaExtent(r) {
    return r * 1.26;
  }

  /* 镜钮：半球形钮 + 钮座，钮上横穿一小孔，可系绶，不是手柄。 */
  function mirrorKnob(c, cx, cy, sc, id) {
    sc = sc == null ? 1 : sc;
    var seat = c.rg(id + 'ks', '50%', '40%', '65%', [[0, '#E0C898'], [0.55, '#B08A58'], [1, '#6A5040']]);
    var knob = c.rg(id + 'kk', '38%', '32%', '70%', [[0, '#F0D8A8'], [0.45, '#C4A06A'], [1, '#6A5040']]);
    var s = '';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(4.6 * sc) + '" fill="' + seat + '" stroke="' + BRONZE_D + '" stroke-width="' + r1(0.55 * sc) + '"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(3.6 * sc) + '" fill="none" stroke="#E8D4A4" stroke-width="' + r1(0.35 * sc) + '" opacity="0.55"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(2.7 * sc) + '" fill="' + knob + '" stroke="' + BRONZE_D + '" stroke-width="' + r1(0.5 * sc) + '"/>';
    s += '<ellipse cx="' + r1(cx - 0.5 * sc) + '" cy="' + r1(cy - 0.6 * sc) + '" rx="' + r1(1.1 * sc) + '" ry="' + r1(0.7 * sc) + '" fill="#FFF3D6" opacity="0.45"/>';
    /* 横穿小孔，示意可系绶，勿画成长柄 */
    s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r1(1.35 * sc) + '" ry="' + r1(0.7 * sc) + '" fill="#3E2A18" opacity="0.85"/>';
    s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r1(0.85 * sc) + '" ry="' + r1(0.4 * sc) + '" fill="#1A120C"/>';
    return s;
  }

  /* 镜背浅浮雕小花，不是梅花装饰贴纸。 */
  function reliefFlower(x, y, r, stroke) {
    stroke = stroke || '#7A5A38';
    var fill = '#C4A070';
    var s = '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')">';
    var i, a, px, py;
    for (i = 0; i < 5; i++) {
      a = (-90 + i * 72) * Math.PI / 180;
      px = r1(Math.cos(a) * r * 0.55);
      py = r1(Math.sin(a) * r * 0.55);
      s += '<circle cx="' + px + '" cy="' + py + '" r="' + r1(r * 0.42) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + r1(Math.max(0.28, r * 0.08)) + '"/>';
    }
    s += '<circle r="' + r1(r * 0.22) + '" fill="#E8D4A4" stroke="' + stroke + '" stroke-width="0.3"/>';
    return s + '</g>';
  }

  function reliefLeaf(x, y, rot, sc) {
    sc = sc || 1;
    return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + rot + ') scale(' + r1(sc) + ')">' +
      '<path d="M0 0 C-2.2 -3.2 -2 -7.2 0 -9.2 C2 -7.2 2.2 -3.2 0 0Z" fill="#A07A48" stroke="#6A5040" stroke-width="0.35"/>' +
      '<path d="M0 -1.2 L0 -7.6" stroke="#E8D4A4" stroke-width="0.28" opacity="0.55"/>' +
      '</g>';
  }

  /* 镜背纹：内区花叶绕钮，外圈联珠，不写具体作坊铭文。 */
  function mirrorBackDecor(c, cx, cy, r, id) {
    var s = '';
    var field = c.rg(id + 'bf', '46%', '40%', '70%', [[0, '#D4B07A'], [0.55, '#A07A4C'], [1, '#6E5230']]);
    var band = c.lg(id + 'bb', 0, 0, 0, 1, [[0, '#C4A06A'], [1, '#8A6A42']]);
    var innerR = r * 0.78;
    var bandR = r * 0.88;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(innerR) + '" fill="' + field + '" stroke="#6A5040" stroke-width="0.55"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(bandR) + '" fill="none" stroke="' + band + '" stroke-width="' + r1(r * 0.1) + '"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(r * 0.93) + '" fill="none" stroke="#E8D4A4" stroke-width="0.35" opacity="0.45"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(r * 0.83) + '" fill="none" stroke="#6A5040" stroke-width="0.4"/>';
    /* 联珠纹，只作圆点，不写字 */
    var n = 28, i, p;
    for (i = 0; i < n; i++) {
      p = polar(cx, cy, r * 0.88, -90 + (360 / n) * i);
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r1(Math.max(0.55, r * 0.035)) + '" fill="#E0C898" stroke="#6A5040" stroke-width="0.2"/>';
    }
    /* 四向花叶，绕钮对称 */
    var arms = [-90, -18, 54, 126, 198, 270 - 18];
    /* 用四正四隅太挤，取四向 */
    var dirs = [-90, 0, 90, 180];
    for (i = 0; i < dirs.length; i++) {
      p = polar(cx, cy, r * 0.5, dirs[i]);
      s += reliefFlower(p[0], p[1], r * 0.13);
      var mid = polar(cx, cy, r * 0.38, dirs[i] + 45);
      s += reliefLeaf(mid[0], mid[1], dirs[i] + 45, r / 18);
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(r * 0.22) + '" fill="none" stroke="#E8D4A4" stroke-width="0.4" opacity="0.6"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(r * 0.22) + '" fill="none" stroke="#6A5040" stroke-width="0.35"/>';
    s += mirrorKnob(c, cx, cy, r / 18, id);
    return s;
  }

  /* 菱花镜背：瓣内各一朵小花，中心仍是钮。 */
  function linghuaBackDecor(c, cx, cy, r, id) {
    var s = '';
    var field = c.rg(id + 'lf', '46%', '40%', '70%', [[0, '#D4B07A'], [0.55, '#A07A4C'], [1, '#6E5230']]);
    var inner = linghuaOutline(cx, cy, r * 0.78, 6);
    s += '<path d="' + inner + '" fill="' + field + '" stroke="#6A5040" stroke-width="0.5"/>';
    s += '<path d="' + linghuaOutline(cx, cy, r * 0.86, 6) + '" fill="none" stroke="#E8D4A4" stroke-width="0.4" opacity="0.5"/>';
    var i, p;
    for (i = 0; i < 6; i++) {
      p = polar(cx, cy, r * 0.52, -90 + i * 60);
      s += reliefFlower(p[0], p[1], r * 0.11);
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(r * 0.22) + '" fill="none" stroke="#6A5040" stroke-width="0.4"/>';
    s += mirrorKnob(c, cx, cy, r / 18, id);
    return s;
  }

  /* 正面磨亮镜面。亮面略带冷银/浅金，暗面作氧化发暗，皆非玻璃白镜。 */
  function mirrorFace(c, cx, cy, r, id, dark) {
    var face, sheen;
    if (dark) {
      face = c.rg(id + 'f', '42%', '38%', '72%', [[0, '#B8B8A4'], [0.4, '#8A8A74'], [0.75, '#6A6A58'], [1, '#4E4E42']]);
      sheen = c.rg(id + 's', '34%', '30%', '50%', [[0, '#D8D4C0', 0.35], [1, '#8A8A74', 0]]);
    } else {
      face = c.rg(id + 'f', '38%', '32%', '72%', [[0, '#F0F2EC'], [0.28, '#DCE4DC'], [0.62, '#C4D0C4'], [1, '#9AA890']]);
      sheen = c.rg(id + 's', '32%', '28%', '48%', [[0, '#FFFFFF', 0.42], [0.45, '#E8EEE8', 0.12], [1, '#C4D0C4', 0]]);
    }
    var s = '';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(r) + '" fill="' + face + '"/>';
    s += '<ellipse cx="' + r1(cx - r * 0.22) + '" cy="' + r1(cy - r * 0.28) + '" rx="' + r1(r * 0.42) + '" ry="' + r1(r * 0.28) + '" fill="' + sheen + '"/>';
    /* 一道浅弧高光，金属感，不要画成玻璃反光块 */
    s += '<path d="M' + r1(cx - r * 0.46) + ' ' + r1(cy - r * 0.22) +
      ' Q' + r1(cx - r * 0.08) + ' ' + r1(cy - r * 0.52) + ' ' + r1(cx + r * 0.28) + ' ' + r1(cy - r * 0.3) +
      '" fill="none" stroke="#FFFFFF" stroke-width="' + r1(Math.max(0.55, r * 0.04)) + '" opacity="' + (dark ? 0.22 : 0.45) + '" stroke-linecap="round"/>';
    if (dark) {
      s += '<ellipse cx="' + r1(cx + r * 0.18) + '" cy="' + r1(cy + r * 0.2) + '" rx="' + r1(r * 0.28) + '" ry="' + r1(r * 0.2) + '" fill="#5A5848" opacity="0.28"/>';
      s += '<ellipse cx="' + r1(cx - r * 0.1) + '" cy="' + r1(cy + r * 0.08) + '" rx="' + r1(r * 0.16) + '" ry="' + r1(r * 0.12) + '" fill="#6A6048" opacity="0.2"/>';
    }
    /* 近缘一圈浅凹，提醒这是铸镜的镜面，不是平板玻璃 */
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(r * 0.92) + '" fill="none" stroke="#7A8A7A" stroke-width="0.4" opacity="' + (dark ? 0.35 : 0.22) + '"/>';
    return s;
  }

  function bronzeRim(c, cx, cy, r, id, shape) {
    var rim = c.rg(id + 'r', '42%', '32%', '70%', [[0, '#E8D4A4'], [0.4, '#C4A06A'], [1, '#6A5040']]);
    var s = '';
    if (shape === 'linghua') {
      var outer = linghuaOutline(cx, cy, r, 6);
      var innerR = r * 0.84;
      s += '<path d="' + outer + '" fill="' + rim + '" stroke="' + BRONZE_D + '" stroke-width="0.75" stroke-linejoin="round"/>';
      s += '<path d="' + linghuaOutline(cx, cy, r * 0.94, 6) + '" fill="none" stroke="#E8D4A4" stroke-width="0.45" opacity="0.55"/>';
      s += '<path d="' + linghuaOutline(cx, cy, innerR, 6) + '" fill="#8A6E4E" stroke="' + BRONZE_D + '" stroke-width="0.4"/>';
    } else {
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(r) + '" fill="' + rim + '" stroke="' + BRONZE_D + '" stroke-width="0.75"/>';
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(r * 0.94) + '" fill="none" stroke="#E8D4A4" stroke-width="0.45" opacity="0.55"/>';
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(r * 0.84) + '" fill="#8A6E4E" stroke="' + BRONZE_D + '" stroke-width="0.4"/>';
    }
    return s;
  }

  /* 圆形铜镜。opt.face: 'front'|'back'；opt.dark 仅作用于正面；opt.r 半径；默认着地在镜缘最低点。 */
  function bronzeMirror(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'bm' + uid;
    var r = opt.r || 22;
    var face = opt.face || 'front';
    var cx = 0, cy = opt.center ? 0 : -r;
    var s = '';
    var lean = opt.lean || 0;
    if (!opt.noShadow && !opt.center) s += shadow(0, 1.6, r * 0.72, r * 0.16, 0.1);
    var inner = '';
    inner += bronzeRim(c, cx, cy, r, id, 'round');
    if (face === 'back') inner += mirrorBackDecor(c, cx, cy, r * 0.8, id);
    else inner += mirrorFace(c, cx, cy, r * 0.8, id, !!opt.dark);
    if (lean) s += '<g transform="rotate(' + lean + ' ' + cx + ' ' + (opt.center ? 0 : 0) + ')">' + inner + '</g>';
    else s += inner;
    return s;
  }

  /* 菱花形铜镜。参数同 bronzeMirror。着地在瓣尖最低点。 */
  function linghuaMirror(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'lm' + uid;
    var r = opt.r || 20;
    var face = opt.face || 'front';
    var ext = linghuaExtent(r);
    var cx = 0, cy = opt.center ? 0 : -ext;
    var s = '';
    if (!opt.noShadow && !opt.center) s += shadow(0, 1.8, ext * 0.7, ext * 0.16, 0.1);
    s += bronzeRim(c, cx, cy, r, id, 'linghua');
    if (face === 'back') s += linghuaBackDecor(c, cx, cy, r * 0.8, id);
    else {
      /* 正面镜面也随菱花内轮廓裁切 */
      var clipId = id + 'fc';
      c.raw(clipId, '<clipPath id="' + c.p + clipId + '"><path d="' + linghuaOutline(cx, cy, r * 0.84, 6) + '"/></clipPath>');
      s += '<g clip-path="url(#' + c.p + clipId + ')">' + mirrorFace(c, cx, cy, r * 0.84, id, !!opt.dark) + '</g>';
    }
    return s;
  }

  /* 木座镜台：把铜镜立在槽里，略向后倾。不是欧式台镜，也没有灯泡。opt.mirror: front|back|linghua|dark|none */
  function mirrorStand(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'ms' + uid;
    var top = c.lg(id + 't', 0, 0, 0, 1, [[0, '#E8D0A8'], [1, '#C4A06A']]);
    var front = c.lg(id + 'f', 0, 0, 0, 1, [[0, '#C4A06A'], [1, '#8A6E4E']]);
    var post = c.lg(id + 'p', 0, 0, 1, 0, [[0, '#E4C898'], [0.4, '#C4A06A'], [1, '#8A6E4E']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2.4, 26, 3.4, 0.11);
    /* 后腿 */
    s += '<path d="M-14 -16 L-15  -4" stroke="' + WOOD + '" stroke-width="2.3" stroke-linecap="round"/>';
    s += '<path d="M14 -16 L15 -4" stroke="' + WOOD + '" stroke-width="2.3" stroke-linecap="round"/>';
    /* 底座：扁木座，壶门牙板 */
    s += '<path d="M-24 -9 L24 -9 L20 0 L-20 0 Z" fill="' + front + '" stroke="' + WOOD + '" stroke-width="0.7"/>';
    s += '<path d="M-26 -12 L26 -12 L20 -20 L-20 -20 Z" fill="' + top + '" stroke="' + WOOD + '" stroke-width="0.85" stroke-linejoin="round"/>';
    s += '<path d="M-22 -11 L18 -19.2" stroke="#FFF2D6" stroke-width="0.5" opacity="0.45"/>';
    s += '<path d="M-18 0 Q-12 6 -6 0 M6 0 Q12 6 18 0" fill="none" stroke="' + WOOD + '" stroke-width="1.15"/>';
    /* 前腿 */
    s += '<path d="M-18 0 L-18 2" stroke="' + WOOD + '" stroke-width="2.4" stroke-linecap="round"/>';
    s += '<path d="M18 0 L18 2" stroke="' + WOOD + '" stroke-width="2.4" stroke-linecap="round"/>';
    /* 后倚柱与横枨，略向后 */
    s += '<path d="M-13 -20 L-11 -62" stroke="' + WOOD + '" stroke-width="2.2" stroke-linecap="round"/>';
    s += '<path d="M13 -20 L11 -62" stroke="' + WOOD + '" stroke-width="2.2" stroke-linecap="round"/>';
    s += '<path d="M-13.5 -22 L-11.5 -60" stroke="#E8D2AA" stroke-width="0.5" opacity="0.45"/>';
    s += '<path d="M13.5 -22 L11.5 -60" stroke="#E8D2AA" stroke-width="0.5" opacity="0.45"/>';
    s += '<path d="M-12 -36 L12 -36" stroke="' + WOOD + '" stroke-width="1.6" stroke-linecap="round"/>';
    s += '<path d="M-11 -60 L11 -60" stroke="' + post + '" stroke-width="2.2" stroke-linecap="round"/>';
    /* 上横木微作如意弯，仍是木构件，不是洛可可雕花 */
    s += '<path d="M-12 -62 Q-6 -68 0 -64 Q6 -68 12 -62" fill="none" stroke="' + WOOD + '" stroke-width="1.8" stroke-linecap="round"/>';
    s += '<path d="M-10 -62.4 Q-6 -66.6 0 -63.2 Q6 -66.6 10 -62.4" fill="none" stroke="#E8D2AA" stroke-width="0.45" opacity="0.5"/>';
    /* 座面浅槽 */
    s += '<path d="M-10 -13 L10 -13 L8 -15.4 L-8 -15.4 Z" fill="#8A6E4E" stroke="' + WOOD + '" stroke-width="0.4" opacity="0.85"/>';
    var kind = opt.mirror == null ? 'front' : opt.mirror;
    if (kind !== 'none') {
      var mopt = { r: opt.mirrorR || 17, noShadow: true, lean: 0 };
      if (kind === 'dark') { mopt.dark = true; kind = 'front'; }
      var mir;
      if (kind === 'linghua') mir = linghuaMirror(c, Object.assign({}, mopt, { face: 'front' }));
      else mir = bronzeMirror(c, Object.assign({}, mopt, { face: kind === 'back' ? 'back' : 'front' }));
      /* 镜底落入浅槽，略向后倾 */
      s += '<g transform="translate(0 -13.2) rotate(-8)">' + mir + '</g>';
    }
    return s;
  }

  /* 妆台矮案。origin 在前腿着地。可调宽深高。 */
  function vanityTable(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'vt' + uid;
    var top = c.lg(id + 't', 0, 0, 0, 1, [[0, '#E8D0A8'], [1, '#C4A06A']]);
    var front = c.lg(id + 'f', 0, 0, 0, 1, [[0, '#C4A06A'], [1, '#8A6E4E']]);
    var w = opt.w || 130, d = opt.d || 36, h = opt.h || 18;
    var hw = w / 2;
    var s = '';
    if (!opt.noShadow) s += shadow(0, 3, hw * 0.78, 4, 0.1);
    var fl = -hw + 4, fr = hw - 4, bl = -hw + 14, br = hw - 14;
    var topY = -h, backY = -h - d;
    s += '<path d="M' + (bl + 3) + ' ' + backY + ' L' + (bl + 3) + ' ' + (backY + h + d * 0.15) + '" stroke="' + WOOD + '" stroke-width="2.4" stroke-linecap="round"/>';
    s += '<path d="M' + (br - 3) + ' ' + backY + ' L' + (br - 3) + ' ' + (backY + h + d * 0.15) + '" stroke="' + WOOD + '" stroke-width="2.4" stroke-linecap="round"/>';
    s += '<path d="M' + fl + ' ' + topY + ' L' + fr + ' ' + topY + ' L' + br + ' ' + backY + ' L' + bl + ' ' + backY + ' Z" fill="' + top + '" stroke="' + WOOD + '" stroke-width="0.9" stroke-linejoin="round"/>';
    s += '<path d="M' + (fl + 3) + ' ' + (topY + 1.2) + ' L' + (fr - 3) + ' ' + (topY + 1.2) + '" stroke="#FFF2D6" stroke-width="0.6" opacity="0.45"/>';
    s += '<path d="M' + fl + ' ' + topY + ' L' + fr + ' ' + topY + ' L' + (fr - 1.2) + ' ' + (topY + 6) + ' L' + (fl + 1.2) + ' ' + (topY + 6) + ' Z" fill="' + front + '" stroke="' + WOOD + '" stroke-width="0.7"/>';
    /* 壶门牙板，略加点梅芯，仍是案，不是梳妆柜 */
    s += '<path d="M' + (fl + 8) + ' ' + (topY + 6) + ' Q' + (fl + 18) + ' ' + (topY + 13) + ' ' + (fl + 28) + ' ' + (topY + 6) +
      ' M' + (fr - 8) + ' ' + (topY + 6) + ' Q' + (fr - 18) + ' ' + (topY + 13) + ' ' + (fr - 28) + ' ' + (topY + 6) + '" fill="none" stroke="' + WOOD + '" stroke-width="1.15"/>';
    if (opt.flower !== false) {
      s += '<g transform="translate(0 ' + (topY + 9) + ') scale(0.55)">' + W.blossom(0, 0, 5, '#F9E6E6', ROSE, GOLD) + '</g>';
    }
    s += '<path d="M' + (fl + 6) + ' ' + (topY + 6) + ' L' + (fl + 6) + ' 0" stroke="' + WOOD + '" stroke-width="2.6" stroke-linecap="round"/>';
    s += '<path d="M' + (fr - 6) + ' ' + (topY + 6) + ' L' + (fr - 6) + ' 0" stroke="' + WOOD + '" stroke-width="2.6" stroke-linecap="round"/>';
    return s;
  }

  /* 宝奁：分层漆匣。opt.dusty 则盖面蒙一点尘意。不要画成现代化妆瓶罐。 */
  function makeupBox(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'bx' + uid;
    var dusty = !!opt.dusty;
    var lac = dusty
      ? c.lg(id + 'l', 0, 0, 0, 1, [[0, '#B88880'], [0.5, '#8C5A56'], [1, '#6A4240']])
      : c.lg(id + 'l', 0, 0, 0, 1, [[0, '#C46A6A'], [0.5, '#A04A4C'], [1, '#6A3030']]);
    var lid = dusty
      ? c.rg(id + 'd', '40%', '40%', '70%', [[0, '#D0A8A0'], [1, '#8C5A56']])
      : c.rg(id + 'd', '40%', '40%', '70%', [[0, '#E08A88'], [1, '#8C4044']]);
    var gold = dusty ? '#C4B08A' : '#E8C090';
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2.4, 16, 3.2, 0.11);
    /* 下层匣身，略作透视 */
    s += '<path d="M-16 0 L16 0 L18 -4 L-18 -4 Z" fill="#6A3030" stroke="#4A2020" stroke-width="0.5"/>';
    s += '<path d="M-16 0 L-18 -4 L-18 -16 L-16 -12 Z" fill="#7A3838" stroke="#4A2020" stroke-width="0.45"/>';
    s += '<path d="M16 0 L18 -4 L18 -16 L16 -12 Z" fill="#8C4044" stroke="#4A2020" stroke-width="0.45"/>';
    s += '<path d="M-16 0 L16 0 L16 -12 L-16 -12 Z" fill="' + lac + '" stroke="#4A2020" stroke-width="0.7"/>';
    s += '<path d="M-13 -3 H13" stroke="' + gold + '" stroke-width="0.45" opacity="0.8"/>';
    s += '<path d="M-13 -8 H13" stroke="' + gold + '" stroke-width="0.35" opacity="0.55"/>';
    /* 前脸小搭扣 */
    s += '<path d="M-2.2 -6.2 H2.2 V-2.6 H-2.2 Z" fill="' + gold + '" stroke="#8A6E4E" stroke-width="0.3"/>';
    s += '<circle cx="0" cy="-4.4" r="0.55" fill="#8A6E4E"/>';
    /* 上层盖 */
    s += '<path d="M-16 -12 L16 -12 L18 -16 L-18 -16 Z" fill="#6A3030" stroke="#4A2020" stroke-width="0.45"/>';
    s += '<path d="M-17 -16 L17 -16 L13 -26 L-13 -26 Z" fill="' + lid + '" stroke="#4A2020" stroke-width="0.7" stroke-linejoin="round"/>';
    s += '<path d="M-14 -17 L12 -25.2" stroke="#F4D0C8" stroke-width="0.45" opacity="' + (dusty ? 0.2 : 0.4) + '"/>';
    s += '<path d="M-11 -24 L11 -24 L13 -17 L-13 -17 Z" fill="none" stroke="' + gold + '" stroke-width="0.45"/>';
    /* 盖顶一朵金梅，点明是妆匣不是食盒 */
    s += W.blossom(0, -21.4, dusty ? 3.4 : 3.8, dusty ? '#E8D4D0' : '#F9E6E6', dusty ? '#B88880' : '#C27E8B', gold);
    /* 盖钮 */
    s += '<ellipse cx="0" cy="-26.2" rx="2.1" ry="1.05" fill="' + gold + '" stroke="#8A6E4E" stroke-width="0.3"/>';
    if (dusty) {
      s += '<path d="M-17 -16 L17 -16 L13 -26 L-13 -26 Z" fill="#C8C0A8" opacity="0.32"/>';
      s += '<ellipse cx="4" cy="-20" rx="4.5" ry="2.2" fill="#D8D0B8" opacity="0.28"/>';
      s += '<circle cx="-7" cy="-19.5" r="0.45" fill="#C8C0A0" opacity="0.7"/>';
      s += '<circle cx="6.5" cy="-22.2" r="0.35" fill="#C8C0A0" opacity="0.65"/>';
      s += '<circle cx="1" cy="-18.4" r="0.3" fill="#D0C8B0" opacity="0.6"/>';
    }
    return s;
  }

  /* 磨具一组：磨板、皮垫、灰碗、软布。搁在一旁，绝不是现代砂轮或清洁剂瓶。 */
  function polishKit(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'pk' + uid;
    var wood = c.lg(id + 'w', 0, 0, 1, 0, [[0, '#E8D0A4'], [1, '#C4A06A']]);
    var board = c.lg(id + 'b', 0, 0, 0, 1, [[0, '#E0C898'], [1, '#A07A48']]);
    var bowl = c.lg(id + 'v', 0, 0, 0, 1, [[0, '#E8E0CC'], [0.5, '#D4C8B0'], [1, '#B0A488']]);
    var powder = c.rg(id + 'p', '45%', '40%', '65%', [[0, '#D8D4C4'], [1, '#9A9680']]);
    var leather = c.rg(id + 'l', '40%', '36%', '70%', [[0, '#E8C4A0'], [1, '#A06A42']]);
    var cloth = c.lg(id + 'c', 0, 0, 1, 0, [[0, '#F4E8D4'], [1, '#D8C4A4']]);
    var s = '';
    if (!opt.noShadow) s += shadow(2, 2.2, 22, 3.4, 0.1);
    /* 磨板：扁平木板，中心微凹，不是圆盘砂轮 */
    s += '<path d="M-22 0 L10 0 L16 -10 L-16 -10 Z" fill="' + board + '" stroke="' + WOOD + '" stroke-width="0.7" stroke-linejoin="round"/>';
    s += '<path d="M-13 -8.6 L9 -8.6 L6 -2.4 L-16 -2.4 Z" fill="#C4A878" stroke="#8A6E4E" stroke-width="0.4" opacity="0.7"/>';
    s += '<ellipse cx="-4" cy="-5.2" rx="8" ry="2.4" fill="#A08A62" opacity="0.35"/>';
    s += '<path d="M-14 -8 L8 -8" stroke="#FFF2D6" stroke-width="0.4" opacity="0.4"/>';
    /* 皮垫 */
    s += '<ellipse cx="14" cy="-2" rx="7.2" ry="3.6" fill="' + leather + '" stroke="#8A5A32" stroke-width="0.55"/>';
    s += '<ellipse cx="13.2" cy="-2.8" rx="3.4" ry="1.5" fill="#F0D4B4" opacity="0.4"/>';
    /* 小陶碗盛细灰 */
    s += '<path d="M-8 -10 L-2 -10 L-1 -16 L-9 -16 Z" fill="' + bowl + '" stroke="#8A7A5A" stroke-width="0.5"/>';
    s += '<ellipse cx="-5" cy="-16" rx="4.2" ry="1.5" fill="#E8E0CC" stroke="#8A7A5A" stroke-width="0.45"/>';
    s += '<ellipse cx="-5" cy="-15.7" rx="3.2" ry="1.05" fill="' + powder + '"/>';
    s += '<path d="M-7.2 -15.5 Q-5 -16.2 -3 -15.4" fill="none" stroke="#F4F0E4" stroke-width="0.35" opacity="0.5"/>';
    /* 折叠软布 */
    s += '<path d="M6 -12 L18 -14 L17 -19 L5 -17 Z" fill="' + cloth + '" stroke="#B8A078" stroke-width="0.5"/>';
    s += '<path d="M7 -13.4 L16.4 -15" stroke="#FFF8EC" stroke-width="0.4" opacity="0.6"/>';
    s += '<path d="M6.4 -15.2 L17.2 -17" stroke="#C4A878" stroke-width="0.35" opacity="0.7"/>';
    return s;
  }

  /* 盘街磨镜担具：竹扁担两端挂木匣与磨具，不是货郎大架子，更不是现代砂轮。 */
  function streetPolishYoke(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'sy' + uid;
    var wood = c.lg(id + 'w', 0, 0, 0, 1, [[0, '#E8D0A4'], [1, '#C4A06A']]);
    var dark = c.lg(id + 'd', 0, 0, 0, 1, [[0, '#D4B07A'], [1, '#8A6A42']]);
    var cloth = c.lg(id + 'c', 0, 0, 1, 0, [[0, '#E8C8C4'], [1, '#C996A0']]);
    var bowl = c.lg(id + 'v', 0, 0, 0, 1, [[0, '#E8E0CC'], [1, '#B0A488']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2.6, 46, 3.6, 0.1);
    function box(x, openFront) {
      var r = '';
      r += '<path d="M' + (x - 12) + ' 0 L' + (x + 12) + ' 0 L' + (x + 12) + ' -22 L' + (x - 12) + ' -22 Z" fill="' + wood + '" stroke="' + WOOD + '" stroke-width="0.7"/>';
      r += '<path d="M' + (x - 12) + ' -22 L' + (x - 9) + ' -26 L' + (x + 15) + ' -26 L' + (x + 12) + ' -22 Z" fill="' + dark + '" stroke="' + WOOD + '" stroke-width="0.6"/>';
      r += '<path d="M' + (x + 12) + ' 0 L' + (x + 15) + ' -4 L' + (x + 15) + ' -26 L' + (x + 12) + ' -22 Z" fill="#A07A48" stroke="' + WOOD + '" stroke-width="0.5"/>';
      r += '<path d="M' + (x - 10) + ' -3 H' + (x + 10) + '" stroke="#FFF2D6" stroke-width="0.35" opacity="0.4"/>';
      return r;
    }
    /* 左匣：灰碗、皮垫、软布 */
    s += box(-30);
    s += '<ellipse cx="-34" cy="-16" rx="4.4" ry="1.6" fill="#8A7A5A"/>';
    s += '<path d="M-38 -16 C-39 -22 -29 -22 -30 -16 Z" fill="' + bowl + '" stroke="#8A7A5A" stroke-width="0.45"/>';
    s += '<ellipse cx="-34" cy="-22" rx="4.2" ry="1.4" fill="#E8E0CC" stroke="#8A7A5A" stroke-width="0.4"/>';
    s += '<ellipse cx="-34" cy="-21.7" rx="3.1" ry="0.95" fill="#B0AA94"/>';
    s += '<ellipse cx="-24" cy="-12" rx="5.2" ry="2.6" fill="#C48A5A" stroke="#8A5A32" stroke-width="0.4"/>';
    s += '<path d="M-28 -8 L-18 -10 L-17 -6 L-27 -4 Z" fill="#F0E4D0" stroke="#B8A078" stroke-width="0.4"/>';
    /* 右匣：立着的磨板 + 小水盂，匣侧挂布 */
    s += box(30);
    s += '<path d="M24 -6 L36 -8 L34 -24 L22 -22 Z" fill="#C4A06A" stroke="' + WOOD + '" stroke-width="0.55"/>';
    s += '<path d="M25 -8 L34.2 -9.4" stroke="#FFF2D6" stroke-width="0.35" opacity="0.45"/>';
    s += '<path d="M36 -4 C38 -12 42 -12 40 -4 Z" fill="#D4E0DC" stroke="#6A8A82" stroke-width="0.45"/>';
    s += '<ellipse cx="38" cy="-12" rx="3" ry="1.1" fill="#E8F0EC" stroke="#6A8A82" stroke-width="0.4"/>';
    s += '<path d="M42 -18 Q48 -14 42 -8" fill="none" stroke="#C996A0" stroke-width="1.6" stroke-linecap="round"/>';
    s += '<path d="M42.8 -17 Q47 -14 42.8 -9" fill="none" stroke="#F0D8D4" stroke-width="0.4"/>';
    /* 吊绳 */
    s += '<path d="M-30 -26 L-30 -40" stroke="#5A4A42" stroke-width="0.8"/>';
    s += '<path d="M30 -26 L30 -40" stroke="#5A4A42" stroke-width="0.8"/>';
    /* 竹扁担，略弯，带节 */
    s += '<path d="M-30 -40 Q-12 -48 0 -46 Q12 -48 30 -40" fill="none" stroke="#7A5C3A" stroke-width="2.8" stroke-linecap="round"/>';
    s += '<path d="M-28 -40.8 Q-12 -48.6 0 -46.6 Q12 -48.6 28 -40.8" fill="none" stroke="#E8D2AA" stroke-width="0.7" opacity="0.55"/>';
    s += '<ellipse cx="-14" cy="-45" rx="1.05" ry="1.6" fill="#8A6E4E"/>';
    s += '<ellipse cx="14" cy="-45" rx="1.05" ry="1.6" fill="#8A6E4E"/>';
    /* 担中央一块小布幌，只作市井意，不写具体字号 */
    s += '<path d="M0 -50 L0 -46" stroke="#5A4A42" stroke-width="0.6"/>';
    s += '<path d="M-6 -60 L6 -60 L6 -50 L-6 -50 Z" fill="' + cloth + '" stroke="#B8848A" stroke-width="0.5"/>';
    s += '<path d="M-4.4 -58 H4.4 M-4.4 -52 H4.4" stroke="#E8C090" stroke-width="0.35"/>';
    return s;
  }

  /* 晨窗：格子窗透进浅日，不要夜月。origin 在窗下沿中央。 */
  function morningWindow(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'mw' + uid;
    var frame = c.lg(id + 'f', 0, 0, 1, 0, [[0, '#E4C898'], [0.5, '#C4A06A'], [1, '#8A6E4E']]);
    var pane = c.rg(id + 'p', '55%', '28%', '80%', [[0, '#FFFDF8', 0.96], [0.4, '#F4EEDC', 0.85], [1, '#E2D8C4', 0.7]]);
    var w = opt.w || 52, h = opt.h || 70;
    var hw = w / 2;
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2, hw * 0.7, 2.2, 0.08);
    s += '<rect x="' + (-hw) + '" y="' + (-h) + '" width="' + w + '" height="' + h + '" rx="2.2" fill="' + pane + '" stroke="' + WOOD + '" stroke-width="1.6"/>';
    s += '<rect x="' + (-hw + 2.4) + '" y="' + (-h + 2.4) + '" width="' + (w - 4.8) + '" height="' + (h - 4.8) + '" fill="none" stroke="#C4A06A" stroke-width="0.7"/>';
    var cols = opt.cols || 3, rows = opt.rows || 4;
    var i, x, y;
    var inL = -hw + 3.2, inR = hw - 3.2, inT = -h + 3.2, inB = -3.2;
    for (i = 1; i < cols; i++) {
      x = inL + (inR - inL) * (i / cols);
      s += '<path d="M' + r1(x) + ' ' + inT + ' L' + r1(x) + ' ' + inB + '" stroke="#8A6E4E" stroke-width="0.7" opacity="0.85"/>';
    }
    for (i = 1; i < rows; i++) {
      y = inT + (inB - inT) * (i / rows);
      s += '<path d="M' + inL + ' ' + r1(y) + ' L' + inR + ' ' + r1(y) + '" stroke="#8A6E4E" stroke-width="0.7" opacity="0.85"/>';
    }
    s += '<rect x="' + (-hw) + '" y="' + (-h) + '" width="' + w + '" height="' + h + '" rx="2.2" fill="none" stroke="' + WOOD + '" stroke-width="1.6"/>';
    /* 左侧一道晨光 */
    s += '<path d="M' + (-hw + 3) + ' ' + (-h + 6) + ' L' + (-hw + 3) + ' ' + (-8) + '" stroke="#FFF8E8" stroke-width="0.7" opacity="0.55"/>';
    return s;
  }

  /* 浅日。origin 在日心。柔亮晨光，不要画成夜月或琥珀灯焰。 */
  function paleSun(c, x, y, r, id) {
    id = id || ('sun' + (++uid));
    r = r || 16;
    var sun = c.rg(id, '42%', '40%', '62%', [[0, '#FFFDF4', 0.98], [0.5, '#FFE9A8', 0.88], [1, '#F0D48A', 0]]);
    var glow = c.rg(id + 'g', '50%', '45%', '70%', [[0, '#FFE7B0', 0.4], [1, '#F0D48A', 0]]);
    var s = '';
    s += '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 8) + '" fill="' + glow + '"/>';
    s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + sun + '"/>';
    s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#FFFFFF" stroke-opacity="0.75" stroke-width="0.8"/>';
    var i, a, x0, y0, x1, y1;
    for (i = 0; i < 8; i++) {
      a = (i * 45 - 90) * Math.PI / 180;
      x0 = r1(x + Math.cos(a) * (r + 2.2));
      y0 = r1(y + Math.sin(a) * (r + 2.2));
      x1 = r1(x + Math.cos(a) * (r + 7.5));
      y1 = r1(y + Math.sin(a) * (r + 7.5));
      s += '<path d="M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + '" stroke="#FFE9A8" stroke-width="0.7" opacity="0.55" stroke-linecap="round"/>';
    }
    s += '<path d="M' + (x - r * 0.35) + ' ' + (y - r * 0.12) + ' Q' + x + ' ' + (y - r * 0.48) + ' ' + (x + r * 0.22) + ' ' + (y - r * 0.08) + '" fill="none" stroke="#FFFFFF" stroke-width="0.7" opacity="0.6"/>';
    return s;
  }

  window.MIRROR = {
    parts: {
      bronzeMirror: bronzeMirror,
      linghuaMirror: linghuaMirror,
      mirrorStand: mirrorStand,
      vanityTable: vanityTable,
      makeupBox: makeupBox,
      polishKit: polishKit,
      streetPolishYoke: streetPolishYoke,
      morningWindow: morningWindow,
      paleSun: paleSun
    }
  };
})();
