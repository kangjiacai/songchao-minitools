/* 宋朝姑娘·点灯器物（精细版 v2）——No.31 点灯篇。依赖 wine_motifs_v2.js。
 * 每个 part(c, …) 返回局部坐标 SVG 片段；着地点多为 (0,0)，向上为负 y。
 * 形制为文献与宋画意绘，非文物复原。
 * 油灯为瓷盏；灯檠为托高灯盏的简架，非西洋烛台或落地灯；
 * 夹灯盏为上下夹层、一侧小孔/短流可注水的省油灯，不是壶；
 * 烛为细长管状蜡，非生日蜡烛；灯具皆宋意，不用电灯、煤油罩灯。 */
(function () {
  var W = window.WINE, INK = '#3E4852', ROSE = '#C996A0', GOLD = '#D6AA78';
  var BRONZE = '#8A6E4E', BRONZE_D = '#6A5040', WOOD = '#7A5C3A';
  function r1(n) { return Math.round(n * 100) / 100; }
  function shadow(cx, cy, rx, ry, op) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + INK + '" opacity="' + (op || 0.12) + '"/>';
  }
  var uid = 0;

  /* 灯焰。着点在灯芯顶端 (x,y)，火焰向上。opt.flower 则在焰心结一朵灯花。 */
  function flame(c, x, y, sc, opt) {
    opt = opt || {};
    sc = sc == null ? 1 : sc;
    uid++;
    var id = 'fl' + uid;
    var glowR = (opt.glowR || 15) * sc;
    var glow = c.rg(id + 'g', '50%', '58%', '72%', [[0, '#FFE9A8', 0.88], [0.42, '#F4C46A', 0.32], [1, '#E8C894', 0]]);
    var outer = c.rg(id + 'o', '50%', '72%', '68%', [[0, '#FFF8DC'], [0.28, '#FFE08A'], [0.7, '#E8A24A'], [1, '#C87838']]);
    var inner = c.rg(id + 'i', '50%', '70%', '62%', [[0, '#FFFFFF'], [0.45, '#FFF3C4'], [1, '#FFD068']]);
    var s = '';
    s += '<ellipse cx="' + r1(x) + '" cy="' + r1(y - 9 * sc) + '" rx="' + r1(glowR) + '" ry="' + r1(glowR * 1.18) + '" fill="' + glow + '"/>';
    s += '<path d="M' + r1(x) + ' ' + r1(y - 18.5 * sc) +
      ' C' + r1(x - 6.2 * sc) + ' ' + r1(y - 11 * sc) + ' ' + r1(x - 5.6 * sc) + ' ' + r1(y - 2.2 * sc) + ' ' + r1(x) + ' ' + r1(y + 1.2 * sc) +
      ' C' + r1(x + 5.6 * sc) + ' ' + r1(y - 2.2 * sc) + ' ' + r1(x + 6.2 * sc) + ' ' + r1(y - 11 * sc) + ' ' + r1(x) + ' ' + r1(y - 18.5 * sc) +
      ' Z" fill="' + outer + '"/>';
    s += '<path d="M' + r1(x) + ' ' + r1(y - 13.2 * sc) +
      ' C' + r1(x - 3.1 * sc) + ' ' + r1(y - 8 * sc) + ' ' + r1(x - 2.8 * sc) + ' ' + r1(y - 2.4 * sc) + ' ' + r1(x) + ' ' + r1(y + 0.2 * sc) +
      ' C' + r1(x + 2.8 * sc) + ' ' + r1(y - 2.4 * sc) + ' ' + r1(x + 3.1 * sc) + ' ' + r1(y - 8 * sc) + ' ' + r1(x) + ' ' + r1(y - 13.2 * sc) +
      ' Z" fill="' + inner + '"/>';
    s += '<path d="M' + r1(x - 0.15 * sc) + ' ' + r1(y - 8.5 * sc) + ' Q' + r1(x + 0.8 * sc) + ' ' + r1(y - 5 * sc) + ' ' + r1(x) + ' ' + r1(y - 1.6 * sc) + '" fill="none" stroke="#FFFFFF" stroke-width="' + r1(0.7 * sc) + '" stroke-opacity="0.75" stroke-linecap="round"/>';
    if (opt.flower) s += lampFlowerBlob(c, x + 1.6 * sc, y - 6.2 * sc, sc * (opt.flowerSc || 1));
    return s;
  }

  /* 灯花：焰心旁一簇碳结，略作花形，但不要画成梅花。 */
  function lampFlowerBlob(c, x, y, sc) {
    sc = sc == null ? 1 : sc;
    uid++;
    var id = 'fw' + uid;
    var bloom = c.rg(id + 'b', '45%', '40%', '68%', [[0, '#FFF6D0'], [0.45, '#E8B060'], [1, '#8A4E28']]);
    var s = '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(' + r1(sc) + ')">';
    s += '<ellipse cx="0" cy="0.5" rx="2.15" ry="1.9" fill="#6A3E24" opacity="0.85"/>';
    s += '<ellipse cx="-1.15" cy="-0.25" rx="1.45" ry="1.2" fill="#C88848" stroke="#8A5A32" stroke-width="0.25"/>';
    s += '<ellipse cx="1.25" cy="-0.45" rx="1.35" ry="1.15" fill="#E0A858" stroke="#8A5A32" stroke-width="0.25"/>';
    s += '<ellipse cx="0.15" cy="-1.35" rx="1.15" ry="1.05" fill="' + bloom + '" stroke="#A06A38" stroke-width="0.25"/>';
    s += '<ellipse cx="0" cy="-0.15" rx="0.8" ry="0.65" fill="#FFF4C8"/>';
    s += '<circle cx="1.7" cy="-2.15" r="0.38" fill="#FFE08A" opacity="0.9"/>';
    s += '</g>';
    return s;
  }

  function wick(x, y0, y1, w) {
    w = w || 0.85;
    var s = '<path d="M' + r1(x) + ' ' + r1(y0) + ' L' + r1(x) + ' ' + r1(y1) + '" stroke="#C4A878" stroke-width="' + w + '" stroke-linecap="round"/>';
    s += '<path d="M' + r1(x) + ' ' + r1(y1) + ' L' + r1(x) + ' ' + r1(y1 - (y0 - y1) * 0.18) + '" stroke="#5A4030" stroke-width="' + (w * 0.95) + '" stroke-linecap="round"/>';
    return s;
  }

  /* 瓷盏油灯。盏内可见油面与灯芯，暖色火焰，可带浅碟。origin 在碟/足着点。 */
  function oilLamp(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'ol' + uid;
    var porc = c.lg(id + 'p', 0, 0, 0, 1, [[0, '#F7F1E4'], [0.45, '#EFE6D4'], [1, '#D4C4A6']]);
    var oil = c.lg(id + 'o', 0, 0, 0, 1, [[0, '#F3D78A'], [0.55, '#D4A84A'], [1, '#B88838']]);
    var dish = c.lg(id + 'd', 0, 0, 0, 1, [[0, '#E8D8B8'], [1, '#C4B08A']]);
    var s = '';
    var hasDish = opt.noDish ? false : true;
    var footY = hasDish ? -5.2 : 0;
    if (!opt.noShadow) s += shadow(0, 2.2, hasDish ? 16 : 11, 2.4, 0.1);
    if (hasDish) {
      s += '<ellipse cx="0" cy="0" rx="16" ry="3.4" fill="' + dish + '" stroke="#8A6E4E" stroke-width="0.7"/>';
      s += '<ellipse cx="0" cy="-2.2" rx="13.5" ry="2.5" fill="#EFE4CC" stroke="#A88868" stroke-width="0.45"/>';
      s += '<path d="M-10 -1.6 Q-4 -3.2 2 -1.8" fill="none" stroke="#FFF8E8" stroke-width="0.5" opacity="0.55"/>';
    }
    /* 圈足 */
    s += '<path d="M-5.2 ' + footY + ' L-4.4 ' + (footY - 2.2) + ' L4.4 ' + (footY - 2.2) + ' L5.2 ' + footY + ' Z" fill="#D8C8A8" stroke="#8A6E4E" stroke-width="0.5"/>';
    /* 盏身 */
    var rimY = footY - 9.6;
    s += '<path d="M-11.2 ' + footY + ' C-12.4 ' + (footY - 4.2) + ' -11.6 ' + (footY - 8) + ' -12.6 ' + rimY +
      ' L12.6 ' + rimY +
      ' C11.6 ' + (footY - 8) + ' 12.4 ' + (footY - 4.2) + ' 11.2 ' + footY +
      ' Z" fill="' + porc + '" stroke="#8A6E4E" stroke-width="0.75" stroke-linejoin="round"/>';
    s += '<path d="M-9.4 ' + (footY - 2.2) + ' Q-6 ' + (footY - 7) + ' -7.2 ' + (rimY + 1.2) + '" fill="none" stroke="#FFFFFF" stroke-width="1.05" stroke-opacity="0.55" stroke-linecap="round"/>';
    /* 口沿 */
    s += '<ellipse cx="0" cy="' + rimY + '" rx="12.8" ry="3.15" fill="#EFE6D4" stroke="#8A6E4E" stroke-width="0.7"/>';
    /* 油面 */
    s += '<ellipse cx="0" cy="' + (rimY + 0.7) + '" rx="10.4" ry="2.35" fill="' + oil + '" stroke="#A07A38" stroke-width="0.4"/>';
    s += '<path d="M-6.4 ' + (rimY + 0.15) + ' Q-2 ' + (rimY - 0.55) + ' 2.2 ' + (rimY + 0.25) + '" fill="none" stroke="#FFF4C8" stroke-width="0.55" opacity="0.7"/>';
    /* 灯芯 */
    var wickTop = rimY - 7.2;
    s += wick(0, rimY + 1.6, wickTop, 0.9);
    s += flame(c, 0, wickTop, opt.flameSc || 0.92, { flower: !!opt.flower, glowR: opt.glowR || 14, flowerSc: opt.flowerSc });
    return s;
  }

  /* 宋式灯檠：把灯盏托高的架子。造型简洁稳定。opt.withLamp 默认 true。origin 在底座着点。 */
  function lampStand(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'ls' + uid;
    var metal = c.lg(id + 'm', 0, 0, 1, 0, [[0, '#E4C898'], [0.45, '#C4A06A'], [1, '#8A6E4E']]);
    var pan = c.lg(id + 'p', 0, 0, 0, 1, [[0, '#E8D4A4'], [1, '#B89058']]);
    var s = '';
    var H = opt.h || 58;
    var midY = -H * 0.42;
    var topY = -H + 2;
    if (!opt.noShadow) s += shadow(0, 2.4, 16, 3, 0.11);
    /* 底座：稳重的海棠/圆座 */
    s += '<ellipse cx="0" cy="0" rx="15.5" ry="4.2" fill="' + metal + '" stroke="' + BRONZE_D + '" stroke-width="0.75"/>';
    s += '<ellipse cx="0" cy="-2.6" rx="11.5" ry="3.1" fill="#D4B078" stroke="' + BRONZE + '" stroke-width="0.55"/>';
    s += '<path d="M-7.5 -2 Q-2 -4.2 4 -2.2" fill="none" stroke="#FFF2D6" stroke-width="0.5" opacity="0.45"/>';
    /* 柱 */
    s += '<path d="M-2.15 -3 L-1.7 ' + (midY + 3) + ' L1.7 ' + (midY + 3) + ' L2.15 -3 Z" fill="' + metal + '" stroke="' + BRONZE_D + '" stroke-width="0.55"/>';
    s += '<path d="M-0.85 -3 L-0.55 ' + (midY + 3) + '" stroke="#FFF2D6" stroke-width="0.55" opacity="0.4"/>';
    /* 中承盘，承接余油 */
    s += '<ellipse cx="0" cy="' + (midY + 2.2) + '" rx="11" ry="2.6" fill="#C4A06A" stroke="' + BRONZE_D + '" stroke-width="0.55"/>';
    s += '<path d="M-11 ' + midY + ' C-11 ' + (midY - 2.4) + ' -7 ' + (midY - 3.6) + ' 0 ' + (midY - 3.6) + ' C7 ' + (midY - 3.6) + ' 11 ' + (midY - 2.4) + ' 11 ' + midY +
      ' L9.5 ' + (midY + 2) + ' C6 ' + (midY + 3.4) + ' -6 ' + (midY + 3.4) + ' -9.5 ' + (midY + 2) + ' Z" fill="' + pan + '" stroke="' + BRONZE_D + '" stroke-width="0.7"/>';
    s += '<ellipse cx="0" cy="' + midY + '" rx="10.2" ry="2.3" fill="#E8D4A8" stroke="' + BRONZE + '" stroke-width="0.45"/>';
    /* 上段柱 */
    s += '<path d="M-1.55 ' + (midY - 3.2) + ' L-1.35 ' + (topY + 6) + ' L1.35 ' + (topY + 6) + ' L1.55 ' + (midY - 3.2) + ' Z" fill="' + metal + '" stroke="' + BRONZE_D + '" stroke-width="0.5"/>';
    /* 托盏杯 */
    s += '<path d="M-7.4 ' + (topY + 6.2) + ' C-7.8 ' + (topY + 3.2) + ' -6.2 ' + (topY + 1.2) + ' -6.8 ' + topY +
      ' L6.8 ' + topY +
      ' C6.2 ' + (topY + 1.2) + ' 7.8 ' + (topY + 3.2) + ' 7.4 ' + (topY + 6.2) +
      ' Z" fill="' + pan + '" stroke="' + BRONZE_D + '" stroke-width="0.65"/>';
    s += '<ellipse cx="0" cy="' + topY + '" rx="7" ry="1.8" fill="#EFE0C0" stroke="' + BRONZE + '" stroke-width="0.5"/>';
    if (opt.withLamp !== false) {
      s += '<g transform="translate(0 ' + topY + ')">' + oilLamp(c, { noShadow: true, noDish: true, flower: !!opt.flower, flameSc: opt.flameSc, glowR: opt.glowR, flowerSc: opt.flowerSc }) + '</g>';
    }
    return s;
  }

  /* 夹灯盏 / 省油灯：碗形夹层盏，口沿可见内盏与夹层，一侧近沿有小孔可注水。不要画成壶或茶壶。origin 在足底。 */
  function savingOilLamp(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'sv' + uid;
    var body = c.lg(id + 'b', 0, 0, 0, 1, [[0, '#E8F0E6'], [0.42, '#C5D6C8'], [1, '#8AA494']]);
    var jacket = c.lg(id + 'j', 0, 0, 0, 1, [[0, '#D4E2D8'], [1, '#A8BCAE']]);
    var oil = c.lg(id + 'o', 0, 0, 0, 1, [[0, '#F3D78A'], [0.55, '#D4A84A'], [1, '#B88838']]);
    var water = c.lg(id + 'w', 0, 0, 0, 1, [[0, '#C5D8D4'], [1, '#8AACA4']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2.2, 14, 2.6, 0.1);
    /* 圈足 */
    s += '<path d="M-6 0 L-5 -2.4 L5 -2.4 L6 0 Z" fill="#A8B8A8" stroke="#5E7A6E" stroke-width="0.5"/>';
    /* 盏身：仍是碗，只是壁更厚，略鼓处以示夹层 */
    s += '<path d="M-13.2 -2.2 C-14.4 -7.4 -13.6 -12.8 -13.6 -15.6 L13.6 -15.6 C13.6 -12.8 14.4 -7.4 13.2 -2.2 Z" fill="' + body + '" stroke="#5E7A6E" stroke-width="0.8" stroke-linejoin="round"/>';
    /* 腰间一道浅缝和水色，暗示夹层，不做剖视 */
    s += '<path d="M-13.5 -8.2 Q0 -6.8 13.5 -8.2" fill="none" stroke="#5E7A6E" stroke-width="0.45" opacity="0.55"/>';
    s += '<path d="M-13.2 -9.6 C-8 -8.6 8 -8.6 13.2 -9.6 L13 -12.2 C8 -11.2 -8 -11.2 -13 -12.2 Z" fill="' + water + '" opacity="0.38"/>';
    s += '<path d="M-10.6 -4 Q-11.6 -9.5 -9.8 -14.6" fill="none" stroke="#FFFFFF" stroke-width="1.05" stroke-opacity="0.5" stroke-linecap="round"/>';
    /* 外沿 */
    var rimY = -15.6;
    s += '<ellipse cx="0" cy="' + rimY + '" rx="13.8" ry="3.4" fill="#B8C8BA" stroke="#5E7A6E" stroke-width="0.75"/>';
    /* 夹层顶面（内外沿之间的宽环形） */
    s += '<ellipse cx="0" cy="' + (rimY - 0.35) + '" rx="12.6" ry="3.05" fill="' + jacket + '"/>';
    /* 内盏口，明显缩进，厚壁即夹层 */
    s += '<ellipse cx="0" cy="' + (rimY - 0.7) + '" rx="8.2" ry="2.15" fill="#E8F0E8" stroke="#5E7A6E" stroke-width="0.6"/>';
    s += '<ellipse cx="0" cy="' + (rimY - 0.15) + '" rx="6.9" ry="1.7" fill="' + oil + '" stroke="#A07A38" stroke-width="0.4"/>';
    s += '<path d="M-4.2 ' + (rimY - 0.55) + ' Q-1.2 ' + (rimY - 1.2) + ' 2 ' + (rimY - 0.35) + '" fill="none" stroke="#FFF4C8" stroke-width="0.45" opacity="0.7"/>';
    /* 近口沿的一侧小孔，极短，只是注水口，绝不是壶嘴 */
    s += '<ellipse cx="13.6" cy="' + (rimY + 1.6) + '" rx="1.7" ry="1.5" fill="#9AB0A0" stroke="#5E7A6E" stroke-width="0.5"/>';
    s += '<ellipse cx="13.85" cy="' + (rimY + 1.55) + '" rx="0.95" ry="0.85" fill="#3A4E46" stroke="#2E3E38" stroke-width="0.3"/>';
    s += '<ellipse cx="13.95" cy="' + (rimY + 1.35) + '" rx="0.35" ry="0.3" fill="#1A2420"/>';
    /* 灯芯与焰，从内盏升起 */
    var wickTop = rimY - 8.2;
    s += wick(0, rimY + 1.2, wickTop, 0.85);
    s += flame(c, 0, wickTop, opt.flameSc || 0.9, { flower: !!opt.flower, glowR: opt.glowR || 13, flowerSc: opt.flowerSc });
    return s;
  }

  /* 宋式细长管状烛，立于简单烛台。不要生日蜡烛彩纹。origin 在烛台足底。 */
  function candle(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'cd' + uid;
    var wax = c.lg(id + 'w', 0, 0, 1, 0, [[0, '#FFF8E8'], [0.35, '#F4E6C4'], [1, '#E0C898']]);
    var hold = c.lg(id + 'h', 0, 0, 0, 1, [[0, '#E4C898'], [1, '#8A6E4E']]);
    var s = '';
    var H = opt.h || 36;
    if (!opt.noShadow) s += shadow(0, 2.2, 11, 2.4, 0.1);
    /* 简烛台：浅盘 + 短柱，非西洋枝状 */
    s += '<ellipse cx="0" cy="0" rx="11.5" ry="3" fill="' + hold + '" stroke="' + BRONZE_D + '" stroke-width="0.7"/>';
    s += '<path d="M-11  -1.2 C-9 -3.6 -5 -4.6 0 -4.6 C5 -4.6 9 -3.6 11 -1.2 L8.6 1.2 C5 2.4 -5 2.4 -8.6 1.2 Z" fill="#D4B078" stroke="' + BRONZE_D + '" stroke-width="0.55"/>';
    s += '<ellipse cx="0" cy="-3.4" rx="7.2" ry="1.8" fill="#E8D4A4" stroke="' + BRONZE + '" stroke-width="0.45"/>';
    /* 烛身：圆柱，微有蜡泪 */
    var top = -4.4 - H;
    s += '<path d="M-3.1 -4.2 L-2.7 ' + top + ' L2.7 ' + top + ' L3.1 -4.2 Z" fill="' + wax + '" stroke="#C4A878" stroke-width="0.55"/>';
    s += '<path d="M-1.5 -4.2 L-1.25 ' + top + '" stroke="#FFFFFF" stroke-width="0.7" opacity="0.45"/>';
    s += '<ellipse cx="0" cy="' + top + '" rx="2.75" ry="1.05" fill="#FFF8E8" stroke="#C4A878" stroke-width="0.4"/>';
    if (opt.drip !== false) {
      s += '<path d="M2.55 ' + (top + 8) + ' C3.6 ' + (top + 11) + ' 3.8 ' + (top + 16) + ' 3.1 ' + (top + 18.5) + ' C3.8 ' + (top + 16) + ' 3.4 ' + (top + 11) + ' 2.7 ' + (top + 8.4) + ' Z" fill="#F0E0B8" stroke="#C4A878" stroke-width="0.4"/>';
    }
    s += wick(0, top + 0.4, top - 3.6, 0.7);
    s += flame(c, 0, top - 3.6, opt.flameSc || 0.88, { flower: !!opt.flower, glowR: opt.glowR || 12, flowerSc: opt.flowerSc });
    return s;
  }

  /* 灯剪：剪灯芯的小剪，须能看出两个指环和刃口；一股可带承屑小匣。origin 在轴下沿。 */
  function lampShears(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'sh' + uid;
    var met = c.lg(id + 'm', 0, 0, 1, 0, [[0, '#EFE4D0'], [0.45, '#C8B898'], [1, '#8A7860']]);
    var met2 = c.lg(id + 'm2', 0, 0, 1, 0, [[0, '#E8DCC8'], [0.45, '#B8A888'], [1, '#7A6A54']]);
    var s = '';
    var rot = opt.rot != null ? opt.rot : -36;
    if (!opt.noShadow) s += shadow(1, 2.6, 15, 2.3, 0.1);
    function arm(ang, fill, withBox) {
      var r = '<g transform="rotate(' + ang + ')">';
      r += '<ellipse cx="-13.2" cy="0" rx="5.6" ry="4.5" fill="' + fill + '" stroke="#6A5A48" stroke-width="0.7"/>';
      r += '<ellipse cx="-13.2" cy="0" rx="3.15" ry="2.45" fill="#F7F2EA" stroke="#6A5A48" stroke-width="0.55"/>';
      r += '<path d="M-8.2 -1.35 L-1.15 -1.15 L-1.15 1.15 L-8.2 1.35 Z" fill="' + fill + '" stroke="#6A5A48" stroke-width="0.55"/>';
      r += '<path d="M1.15 -1.2 L16.4 -0.4 L17.2 0 L16.4 0.75 L1.15 1.2 Z" fill="' + fill + '" stroke="#6A5A48" stroke-width="0.55" stroke-linejoin="round"/>';
      r += '<path d="M2.2 -0.55 L14.8 -0.15" fill="none" stroke="#FFF8E8" stroke-width="0.4" opacity="0.5"/>';
      if (withBox) {
        r += '<path d="M6.2 1.15 L13.4 1.15 L13.4 4.5 L6.2 4.5 Z" fill="#C8B898" stroke="#6A5A48" stroke-width="0.5"/>';
        r += '<path d="M6.2 1.15 L7.3 0.25 L14.5 0.25 L13.4 1.15 Z" fill="#E4D4B8" stroke="#6A5A48" stroke-width="0.45"/>';
      }
      r += '</g>';
      return r;
    }
    s += '<g transform="rotate(' + rot + ')">';
    s += arm(-13, met2, false);
    s += arm(13, met, true);
    s += '<circle cx="0" cy="0" r="1.9" fill="#E8DCC0" stroke="#6A5A48" stroke-width="0.55"/>';
    s += '<circle cx="0" cy="0" r="0.65" fill="#8A7860"/>';
    s += '</g>';
    return s;
  }

  /* 灯花特写：焰心上一点结花，下面露出盏沿。origin 在盏沿中心略下。 */
  function lampFlower(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'lf' + uid;
    var porc = c.lg(id + 'p', 0, 0, 0, 1, [[0, '#F7F1E4'], [1, '#D4C4A6']]);
    var oil = c.lg(id + 'o', 0, 0, 0, 1, [[0, '#F3D78A'], [1, '#B88838']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2, 12, 2, 0.08);
    s += '<path d="M-14 0 C-14.8 -4 -13.6 -8 -15 -11 L15 -11 C13.6 -8 14.8 -4 14 0 Z" fill="' + porc + '" stroke="#8A6E4E" stroke-width="0.75"/>';
    s += '<ellipse cx="0" cy="-11" rx="15.2" ry="3.4" fill="#EFE6D4" stroke="#8A6E4E" stroke-width="0.7"/>';
    s += '<ellipse cx="0" cy="-10.3" rx="12.2" ry="2.5" fill="' + oil + '" stroke="#A07A38" stroke-width="0.4"/>';
    s += wick(0, -9.2, -20.4, 1.05);
    s += flame(c, 0, -20.4, opt.flameSc || 1.25, { flower: true, glowR: opt.glowR || 20, flowerSc: opt.flowerSc || 1.35 });
    return s;
  }

  /* 格子窗与浅月，用于暗示夜里。不要把整页涂暗。origin 在窗框下沿中央。 */
  function nightWindow(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'nw' + uid;
    var frame = c.lg(id + 'f', 0, 0, 1, 0, [[0, '#E4C898'], [0.5, '#C4A06A'], [1, '#8A6E4E']]);
    var pane = c.rg(id + 'p', '55%', '30%', '80%', [[0, '#FFF8E8', 0.92], [0.55, '#F0E4C4', 0.7], [1, '#E4D4B0', 0.55]]);
    var moon = c.rg(id + 'm', '42%', '40%', '62%', [[0, '#FFFDF6', 0.98], [0.6, '#F5E6C4', 0.8], [1, '#E8C894', 0]]);
    var w = opt.w || 52, h = opt.h || 70;
    var hw = w / 2;
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2, hw * 0.7, 2.2, 0.08);
    /* 月可略探出窗外交叠，先画月再画框，格子压在月上 */
    var mx = opt.moonX != null ? opt.moonX : -hw + 8;
    var my = opt.moonY != null ? opt.moonY : -h + 6;
    var mr = opt.moonR || 16;
    if (!opt.noMoon) {
      s += '<circle cx="' + mx + '" cy="' + my + '" r="' + (mr + 7) + '" fill="' + c.rg(id + 'mh', '50%', '45%', '70%', [[0, '#FFE9B0', 0.45], [1, '#E8C894', 0]]) + '"/>';
      s += '<circle cx="' + mx + '" cy="' + my + '" r="' + mr + '" fill="' + moon + '"/>';
      s += '<circle cx="' + mx + '" cy="' + my + '" r="' + mr + '" fill="none" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="0.7"/>';
      s += '<path d="M' + (mx - mr * 0.4) + ' ' + (my - mr * 0.15) + ' Q' + mx + ' ' + (my - mr * 0.55) + ' ' + (mx + mr * 0.25) + ' ' + (my - mr * 0.1) + '" fill="none" stroke="#FFFFFF" stroke-width="0.7" opacity="0.55"/>';
    }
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
    /* 外框再压一道，让格子收在框里 */
    s += '<rect x="' + (-hw) + '" y="' + (-h) + '" width="' + w + '" height="' + h + '" rx="2.2" fill="none" stroke="' + WOOD + '" stroke-width="1.6"/>';
    s += '<path d="M' + (-hw + 3) + ' ' + (-h + 6) + ' L' + (-hw + 3) + ' ' + (-8) + '" stroke="#E8D4A8" stroke-width="0.6" opacity="0.45"/>';
    return s;
  }

  /* 小油瓶。origin 在瓶底。 */
  function oilBottle(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'ob' + uid;
    var body = c.lg(id + 'b', 0, 0, 1, 0, [[0, '#F4E8CC'], [0.4, '#E4C898'], [1, '#C4A06A']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 1.8, 6.5, 1.8, 0.1);
    s += '<ellipse cx="0" cy="0" rx="6.2" ry="2" fill="#C4A06A" stroke="' + WOOD + '" stroke-width="0.5"/>';
    s += '<path d="M-6.2 0 C-7.2 -6 -6 -12 -3.2 -15.5 L-2.2 -20.2 L2.2 -20.2 L3.2 -15.5 C6 -12 7.2 -6 6.2 0 Z" fill="' + body + '" stroke="' + WOOD + '" stroke-width="0.7" stroke-linejoin="round"/>';
    s += '<path d="M-3.4 -3.2 Q-4.2 -9 -2.4 -15" fill="none" stroke="#FFF8E8" stroke-width="0.85" stroke-opacity="0.5" stroke-linecap="round"/>';
    s += '<rect x="-1.7" y="-23.2" width="3.4" height="3.2" rx="0.6" fill="#D4B078" stroke="' + WOOD + '" stroke-width="0.5"/>';
    s += '<ellipse cx="0" cy="-23.2" rx="1.9" ry="0.8" fill="#E8D4A4" stroke="' + WOOD + '" stroke-width="0.4"/>';
    s += '<path d="M-1.5 -20.2 L1.5 -20.2" stroke="#8A6E4E" stroke-width="0.45"/>';
    return s;
  }

  /* 矮几 / 案，用于放置灯具。origin 在足底前沿中央，几面向负 y 延伸。opt.h 为几面高度。 */
  function lowTable(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'lt' + uid;
    var top = c.lg(id + 't', 0, 0, 0, 1, [[0, '#E8D0A8'], [1, '#C4A06A']]);
    var front = c.lg(id + 'f', 0, 0, 0, 1, [[0, '#C4A06A'], [1, '#8A6E4E']]);
    var w = opt.w || 118, d = opt.d || 36, h = opt.h || 18;
    var hw = w / 2;
    var s = '';
    if (!opt.noShadow) s += shadow(0, 3, hw * 0.78, 4, 0.1);
    var fl = -hw + 4, fr = hw - 4, bl = -hw + 14, br = hw - 14;
    var topY = -h, backY = -h - d;
    /* 后腿 */
    s += '<path d="M' + (bl + 3) + ' ' + backY + ' L' + (bl + 3) + ' ' + (backY + h + d * 0.15) + '" stroke="' + WOOD + '" stroke-width="2.4" stroke-linecap="round"/>';
    s += '<path d="M' + (br - 3) + ' ' + backY + ' L' + (br - 3) + ' ' + (backY + h + d * 0.15) + '" stroke="' + WOOD + '" stroke-width="2.4" stroke-linecap="round"/>';
    /* 几面 */
    s += '<path d="M' + fl + ' ' + topY + ' L' + fr + ' ' + topY + ' L' + br + ' ' + backY + ' L' + bl + ' ' + backY + ' Z" fill="' + top + '" stroke="' + WOOD + '" stroke-width="0.9" stroke-linejoin="round"/>';
    s += '<path d="M' + (fl + 3) + ' ' + (topY + 1.2) + ' L' + (fr - 3) + ' ' + (topY + 1.2) + '" stroke="#FFF2D6" stroke-width="0.6" opacity="0.45"/>';
    /* 牙板与前沿 */
    s += '<path d="M' + fl + ' ' + topY + ' L' + fr + ' ' + topY + ' L' + (fr - 1.2) + ' ' + (topY + 6) + ' L' + (fl + 1.2) + ' ' + (topY + 6) + ' Z" fill="' + front + '" stroke="' + WOOD + '" stroke-width="0.7"/>';
    s += '<path d="M' + (fl + 8) + ' ' + (topY + 6) + ' Q' + (fl + 16) + ' ' + (topY + 12) + ' ' + (fl + 26) + ' ' + (topY + 6) +
      ' M' + (fr - 8) + ' ' + (topY + 6) + ' Q' + (fr - 16) + ' ' + (topY + 12) + ' ' + (fr - 26) + ' ' + (topY + 6) + '" fill="none" stroke="' + WOOD + '" stroke-width="1.15"/>';
    /* 前腿 */
    s += '<path d="M' + (fl + 6) + ' ' + (topY + 6) + ' L' + (fl + 6) + ' 0" stroke="' + WOOD + '" stroke-width="2.6" stroke-linecap="round"/>';
    s += '<path d="M' + (fr - 6) + ' ' + (topY + 6) + ' L' + (fr - 6) + ' 0" stroke="' + WOOD + '" stroke-width="2.6" stroke-linecap="round"/>';
    return s;
  }

  /* 针线笼。放在旁边，不要让姑娘拿着。参考 summer 形制，写在本期，不改 summer 文件。 */
  function needleBasket(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'nb' + uid;
    var bask = c.lg(id + 'b', 0, 0, 0, 1, [[0, '#E8D4A0'], [1, '#C4A06A']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2, 14, 2.6, 0.1);
    s += '<ellipse cx="0" cy="0" rx="16" ry="5" fill="#C4A06A" stroke="#8A6E4E" stroke-width="0.6"/>';
    s += '<path d="M-16 0 C-17 -14 -12 -18 0 -18 C12 -18 17 -14 16 0" fill="' + bask + '" stroke="#8A6E4E" stroke-width="0.7"/>';
    var i;
    for (i = -12; i <= 12; i += 4) {
      s += '<path d="M' + i + ' -16 C' + (i * 0.9) + ' -8 ' + (i * 0.95) + ' -2 ' + i + ' 0" fill="none" stroke="#8A6E4E" stroke-width="0.4" opacity="0.55"/>';
    }
    s += '<path d="M-15 -6 H15 M-15.5 -11 H15.5" fill="none" stroke="#8A6E4E" stroke-width="0.4" opacity="0.5"/>';
    s += '<ellipse cx="0" cy="-18" rx="11" ry="3.2" fill="#E8DCC0" stroke="#8A6E4E" stroke-width="0.55"/>';
    s += '<path d="M-10 -17 Q0 -32 10 -17" fill="none" stroke="#7A5C3A" stroke-width="1.15" stroke-linecap="round"/>';
    s += '<path d="M-9 -17.4 Q0 -30.6 9 -17.4" fill="none" stroke="#E8D2AA" stroke-width="0.4" opacity="0.45"/>';
    s += '<path d="M-6 -20 Q0 -26 8 -19 Q6 -16 -2 -16 Q-8 -17 -6 -20 Z" fill="#E8C8C4" stroke="#C996A0" stroke-width="0.45"/>';
    s += '<path d="M-2 -22 Q2 -24 4 -20" fill="none" stroke="#FFF0F0" stroke-width="0.4"/>';
    s += '<circle cx="6" cy="-18" r="3" fill="#C996A0" stroke="#B8848A" stroke-width="0.4"/>';
    s += '<path d="M4.5 -18 Q6 -16 7.5 -18 Q6 -20 4.5 -18" fill="none" stroke="#F6D5DA" stroke-width="0.45"/>';
    return s;
  }

  /* 书卷，置于案上，不要让姑娘手持。origin 在卷轴着案处。 */
  function bookScroll(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'bs' + uid;
    var paper = c.lg(id + 'p', 0, 0, 0, 1, [[0, '#F7F0E0'], [1, '#E4D4B0']]);
    var roll = c.lg(id + 'r', 0.2, 0, 0.9, 1, [[0, '#E8D4A0'], [0.5, '#C4A06A'], [1, '#8A6E4E']]);
    var s = '';
    if (!opt.noShadow) s += shadow(6, 2.2, 20, 2.4, 0.1);
    s += '<path d="M-2 0 L28 -6 L30 -14 L0 -8 Z" fill="' + paper + '" stroke="#C4B08A" stroke-width="0.6" stroke-linejoin="round"/>';
    s += '<path d="M4 -2.4 L26 -7.2" stroke="#D8C8A8" stroke-width="0.4" opacity="0.7"/>';
    s += '<path d="M5 -5 L24 -9.4" stroke="#D8C8A8" stroke-width="0.35" opacity="0.5"/>';
    s += '<ellipse cx="-2" cy="-4.2" rx="5.2" ry="6.4" fill="' + roll + '" stroke="#7A5C3A" stroke-width="0.7"/>';
    s += '<ellipse cx="-2" cy="-4.2" rx="3.2" ry="4.1" fill="none" stroke="#7A5C3A" stroke-width="0.45"/>';
    s += '<ellipse cx="-2" cy="-4.2" rx="1.1" ry="1.5" fill="#8A6E4E"/>';
    s += '<path d="M-5.4 -7.2 Q-2 -9.4 1.2 -6.8" fill="none" stroke="#FFF2D6" stroke-width="0.5" opacity="0.55"/>';
    s += '<path d="M8 -14 Q12 -18 16 -13" fill="none" stroke="#7A5C3A" stroke-width="0.7" stroke-linecap="round"/>';
    s += '<circle cx="16.2" cy="-13" r="1.15" fill="#C996A0" stroke="#B8848A" stroke-width="0.3"/>';
    return s;
  }

  window.LAMP = {
    parts: {
      oilLamp: oilLamp,
      lampStand: lampStand,
      savingOilLamp: savingOilLamp,
      candle: candle,
      lampShears: lampShears,
      lampFlower: lampFlower,
      nightWindow: nightWindow,
      oilBottle: oilBottle,
      lowTable: lowTable,
      needleBasket: needleBasket,
      bookScroll: bookScroll,
      flame: flame
    }
  };
})();
