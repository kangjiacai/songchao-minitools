/* 宋朝姑娘·早饭器物（精细版 v2）——No.33 早饭篇。
 * 依赖 wine_motifs_v2.js（WINE.ctx / blossom / fall / steam / disc）。
 * 着地点 (0,0)，向上为负 y。opt.noShadow 可关影。
 * 形制为文献与宋画意绘，非文物复原。不要现代餐具、马克杯、保温壶、塑料盒。
 */
(function () {
  var W = window.WINE, INK = '#3E4852', ROSE = '#C996A0', BLUSH = '#ECCECE', GOLD = '#D6AA78';
  var WOOD = '#8A6E4E', CEL = '#5D7F7B', BAMBOO = '#7A5C3A';
  var uid = 0;
  function r1(n) { return Math.round(n * 100) / 100; }
  function shadow(cx, cy, rx, ry, op) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + INK + '" opacity="' + (op || 0.11) + '"/>';
  }

  /* 热气：比酒器那道偏青的蒸汽更白、更像早晨粥气。起点在 (x,y)，向上走 h。 */
  function steamWisp(x, y, h, w) {
    var d = 'M' + r1(x) + ' ' + r1(y) + ' C ' + r1(x - w) + ' ' + r1(y - h * 0.3) + ' ' + r1(x + w) + ' ' + r1(y - h * 0.62) + ' ' + r1(x) + ' ' + r1(y - h);
    return '<path d="' + d + '" fill="none" stroke="#E8DDD0" stroke-width="3.6" stroke-opacity="0.4" stroke-linecap="round"/>' +
      '<path d="' + d + '" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-opacity="0.92" stroke-linecap="round"/>';
  }

  /* 陶/瓷粥碗。origin 在圈足着地点。
   * opt.kind: 'celadon' 雅青瓷 | 'pottery' 浅赭陶 | 'plain' 素陶（家用更简单）
   * opt.tone: 'brown' 略深的粥色（不画肉料）| 'pale' 浅粥 | 'bean' 豆子粥（可点两三颗豆，因名目如此）
   * opt.steam 默认 true；opt.sc 缩放；opt.r 碗口半径，默认 16。
   */
  function porridgeBowl(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'pb' + uid;
    var r = opt.r || 16;
    var kind = opt.kind || 'pottery';
    var tone = opt.tone || 'pale';
    var bodyG, rimC, strokeC, footC, hi;
    if (kind === 'celadon') {
      bodyG = c.lg(id + 'b', 0, 0, 1, 0, [[0, '#C3DAD5'], [0.4, '#F2F8F5'], [1, '#98B8B3']]);
      rimC = '#E3EFEA'; strokeC = CEL; footC = '#DCEAE5'; hi = '#FFFFFF';
    } else if (kind === 'plain') {
      bodyG = c.lg(id + 'b', 0, 0, 1, 0, [[0, '#E8D8C0'], [0.45, '#F3EADF'], [1, '#C8B090']]);
      rimC = '#F0E6D4'; strokeC = '#8A6E4E'; footC = '#D8C8A8'; hi = '#FFF8EC';
    } else {
      bodyG = c.lg(id + 'b', 0, 0, 1, 0, [[0, '#E4C4A4'], [0.4, '#F3E2D0'], [1, '#C49A72']]);
      rimC = '#F0DCC8'; strokeC = '#8A5E42'; footC = '#D4B090'; hi = '#FFF4E8';
    }
    var porridge;
    if (tone === 'brown') porridge = c.lg(id + 'p', 0, 0, 0, 1, [[0, '#F0E0C4'], [1, '#D4B888']]);
    else if (tone === 'bean') porridge = c.lg(id + 'p', 0, 0, 0, 1, [[0, '#F6EEDC'], [1, '#E2D0A8']]);
    else porridge = c.lg(id + 'p', 0, 0, 0, 1, [[0, '#FFF8EC'], [1, '#E8D8B4']]);
    var footH = r * 0.22, bodyH = r * 0.78, rimY = -(footH + bodyH);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 1.8, r * 0.78, 2.4, 0.11);
    /* 圈足 */
    s += '<path d="M' + r1(-r * 0.32) + ' 0 L' + r1(-r * 0.28) + ' ' + r1(-footH) + ' L' + r1(r * 0.28) + ' ' + r1(-footH) + ' L' + r1(r * 0.32) + ' 0 Z" fill="' + footC + '" stroke="' + strokeC + '" stroke-width="0.7" stroke-linejoin="round"/>';
    /* 碗身 */
    s += '<path d="M' + r1(-r * 0.34) + ' ' + r1(-footH) +
      ' C' + r1(-r * 0.9) + ' ' + r1(-footH - bodyH * 0.15) + ' ' + r1(-r * 1.02) + ' ' + r1(-footH - bodyH * 0.7) + ' ' + r1(-r) + ' ' + r1(rimY) +
      ' L' + r1(r) + ' ' + r1(rimY) +
      ' C' + r1(r * 1.02) + ' ' + r1(-footH - bodyH * 0.7) + ' ' + r1(r * 0.9) + ' ' + r1(-footH - bodyH * 0.15) + ' ' + r1(r * 0.34) + ' ' + r1(-footH) +
      ' Z" fill="' + bodyG + '" stroke="' + strokeC + '" stroke-width="0.85" stroke-linejoin="round"/>';
    /* 碗身高光与一道弦纹 */
    s += '<path d="M' + r1(-r * 0.62) + ' ' + r1(-footH - bodyH * 0.22) + ' Q' + r1(-r * 0.4) + ' ' + r1(-footH - bodyH * 0.62) + ' ' + r1(-r * 0.48) + ' ' + r1(rimY + 2) + '" fill="none" stroke="' + hi + '" stroke-width="1.3" stroke-opacity="0.65" stroke-linecap="round"/>';
    s += '<path d="M' + r1(-r * 0.78) + ' ' + r1(-footH - bodyH * 0.42) + ' Q0 ' + r1(-footH - bodyH * 0.32) + ' ' + r1(r * 0.78) + ' ' + r1(-footH - bodyH * 0.42) + '" fill="none" stroke="' + strokeC + '" stroke-width="0.45" opacity="0.45"/>';
    /* 口沿 */
    s += '<ellipse cx="0" cy="' + r1(rimY) + '" rx="' + r1(r) + '" ry="' + r1(r * 0.22) + '" fill="' + rimC + '" stroke="' + strokeC + '" stroke-width="0.8"/>';
    /* 粥面 */
    s += '<ellipse cx="0" cy="' + r1(rimY + r * 0.04) + '" rx="' + r1(r * 0.82) + '" ry="' + r1(r * 0.16) + '" fill="' + porridge + '" stroke="' + strokeC + '" stroke-width="0.4" stroke-opacity="0.55"/>';
    s += '<path d="M' + r1(-r * 0.4) + ' ' + r1(rimY + r * 0.01) + ' Q' + r1(-r * 0.1) + ' ' + r1(rimY - r * 0.06) + ' ' + r1(r * 0.22) + ' ' + r1(rimY + r * 0.03) + '" fill="none" stroke="#FFFFFF" stroke-width="0.7" opacity="0.7" stroke-linecap="round"/>';
    if (kind === 'celadon') {
      /* 梅花在碗壁中下部，避开口沿与粥面，不要看起来像粥上的花饰 */
      s += W.blossom(0, r1(-footH - bodyH * 0.32), r * 0.2, '#F4CBD1', '#C27E8B');
    } else if (kind === 'pottery') {
      /* 陶碗口沿内侧一道浅褐弦纹，不要现代logo */
      s += '<ellipse cx="0" cy="' + r1(rimY) + '" rx="' + r1(r * 0.86) + '" ry="' + r1(r * 0.16) + '" fill="none" stroke="#C49A72" stroke-width="0.4" opacity="0.55"/>';
    }
    if (tone === 'bean') {
      s += '<ellipse cx="' + r1(-r * 0.22) + '" cy="' + r1(rimY + r * 0.02) + '" rx="' + r1(r * 0.09) + '" ry="' + r1(r * 0.055) + '" fill="#A87858" stroke="#8A5E42" stroke-width="0.3"/>';
      s += '<ellipse cx="' + r1(r * 0.18) + '" cy="' + r1(rimY + r * 0.05) + '" rx="' + r1(r * 0.08) + '" ry="' + r1(r * 0.05) + '" fill="#C4966A" stroke="#8A5E42" stroke-width="0.3"/>';
      s += '<ellipse cx="' + r1(r * 0.02) + '" cy="' + r1(rimY - r * 0.01) + '" rx="' + r1(r * 0.07) + '" ry="' + r1(r * 0.045) + '" fill="#B88858" stroke="#8A5E42" stroke-width="0.3"/>';
    }
    if (opt.steam !== false) {
      s += steamWisp(-r * 0.32, rimY - 1, r * 1.15, r * 0.22);
      s += steamWisp(r * 0.08, rimY - 2.2, r * 1.45, r * 0.28);
      s += steamWisp(r * 0.42, rimY - 1, r * 1.05, r * 0.2);
    }
    if (opt.sc && opt.sc !== 1) return '<g transform="scale(' + opt.sc + ')">' + s + '</g>';
    return s;
  }

  /* 竹蒸笼。origin 在笼底着地点。两层竹笼 + 盖，可出热气。不要现代金属蒸锅。 */
  function steamer(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'st' + uid;
    var bam = c.lg(id + 'b', 0, 0, 1, 0, [[0, '#B9925F'], [0.25, '#E6CB98'], [0.6, '#D8B47C'], [1, '#A47E4C']]);
    var lid = c.lg(id + 'l', 0, 0, 0, 1, [[0, '#EFD9AE'], [1, '#CDA770']]);
    var hw = opt.w ? opt.w / 2 : 22;
    var th = opt.tierH || 11;
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2, hw * 1.05, 2.6, 0.12);
    function tier(yTop, h) {
      var o = '<path d="M' + (-hw) + ' ' + yTop + ' L' + hw + ' ' + yTop + ' L' + hw + ' ' + (yTop + h) + ' C' + hw + ' ' + (yTop + h + 2.4) + ' ' + (-hw) + ' ' + (yTop + h + 2.4) + ' ' + (-hw) + ' ' + (yTop + h) + ' Z" fill="' + bam + '" stroke="' + BAMBOO + '" stroke-width="0.85"/>';
      o += '<path d="M' + (-hw) + ' ' + (yTop + 1.2) + ' C' + (-hw) + ' ' + (yTop + 3.2) + ' ' + hw + ' ' + (yTop + 3.2) + ' ' + hw + ' ' + (yTop + 1.2) + '" fill="none" stroke="#8E6B42" stroke-width="0.7"/>';
      o += '<path d="M' + (-hw) + ' ' + (yTop + h - 1.2) + ' C' + (-hw) + ' ' + (yTop + h + 1.2) + ' ' + hw + ' ' + (yTop + h + 1.2) + ' ' + hw + ' ' + (yTop + h - 1.2) + '" fill="none" stroke="#8E6B42" stroke-width="0.7"/>';
      var i, x, n = 8;
      for (i = 0; i < n; i++) {
        x = -hw + 3 + i * ((hw * 2 - 6) / (n - 1));
        o += '<path d="M' + r1(x) + ' ' + (yTop + 2.6) + ' L' + r1(x) + ' ' + (yTop + h - 0.8) + '" stroke="#FFF2D6" stroke-opacity="0.34" stroke-width="0.55"/>';
      }
      o += '<path d="M' + r1(-hw + 3.2) + ' ' + (yTop + 2.4) + ' L' + r1(-hw + 3.2) + ' ' + (yTop + h - 0.6) + '" stroke="#FFF6E2" stroke-opacity="0.7" stroke-width="1.4" stroke-linecap="round"/>';
      return o;
    }
    var y0 = 0;
    s += tier(-(th * 2), th);
    s += tier(-th, th);
    /* 盖：扁圆竹盖 + 提梁 */
    var lidY = -(th * 2);
    s += '<path d="M' + (-hw - 1.2) + ' ' + lidY + ' C' + (-hw - 1.2) + ' ' + (lidY - 5.5) + ' ' + (-hw * 0.42) + ' ' + (lidY - 9.5) + ' 0 ' + (lidY - 9.5) + ' C' + (hw * 0.42) + ' ' + (lidY - 9.5) + ' ' + (hw + 1.2) + ' ' + (lidY - 5.5) + ' ' + (hw + 1.2) + ' ' + lidY + ' C' + (hw + 1.2) + ' ' + (lidY + 2) + ' ' + (-hw - 1.2) + ' ' + (lidY + 2) + ' ' + (-hw - 1.2) + ' ' + lidY + ' Z" fill="' + lid + '" stroke="' + BAMBOO + '" stroke-width="0.85"/>';
    var k, a, x2;
    for (k = 0; k < 7; k++) {
      a = (-60 + k * 20) * Math.PI / 180;
      x2 = Math.sin((-60 + k * 20) * Math.PI / 180) * (hw + 0.4);
      s += '<path d="M0 ' + (lidY - 9) + ' L' + r1(x2) + ' ' + lidY + '" stroke="#A9834F" stroke-opacity="0.45" stroke-width="0.55"/>';
    }
    s += '<path d="M' + r1(-hw * 0.7) + ' ' + (lidY - 2.4) + ' C' + r1(-hw * 0.4) + ' ' + (lidY - 6.5) + ' ' + r1(-hw * 0.15) + ' ' + (lidY - 8.4) + ' ' + r1(-2) + ' ' + (lidY - 9) + '" fill="none" stroke="#FFF8E8" stroke-opacity="0.75" stroke-width="1.3" stroke-linecap="round"/>';
    s += '<rect x="-5" y="' + (lidY - 12.4) + '" width="10" height="3.2" rx="1.4" fill="#B38A57" stroke="' + BAMBOO + '" stroke-width="0.6"/>';
    if (opt.steam !== false) {
      s += steamWisp(-hw * 0.45, lidY - 13, 16, 3.2);
      s += steamWisp(1, lidY - 14.5, 20, 3.8);
      s += steamWisp(hw * 0.42, lidY - 13, 15, 3);
    }
    return s;
  }

  /* 方糕：一小叠蒸糕，origin 在案面着点。不要生日蛋糕、不要现代面包。 */
  function gao(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'ga' + uid;
    var t = c.lg(id + 't', 0, 0, 0, 1, [[0, '#FFFDF7'], [1, '#F1E6D2']]);
    var f = c.lg(id + 'f', 0, 0, 0, 1, [[0, '#F3E8D4'], [1, '#DDC9A6']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 1.6, 16, 2.2, 0.11);
    function block(x, y) {
      var o = '<path d="M' + (x - 9) + ' ' + y + ' L' + (x + 2) + ' ' + (y - 4) + ' L' + (x + 12) + ' ' + y + ' L' + (x + 1) + ' ' + (y + 4) + ' Z" fill="' + t + '" stroke="#BFA57F" stroke-width="0.55"/>';
      o += '<path d="M' + (x - 9) + ' ' + y + ' L' + (x + 1) + ' ' + (y + 4) + ' L' + (x + 1) + ' ' + (y + 10) + ' L' + (x - 9) + ' ' + (y + 6) + ' Z" fill="' + f + '" stroke="#BFA57F" stroke-width="0.55"/>';
      o += '<path d="M' + (x + 1) + ' ' + (y + 4) + ' L' + (x + 12) + ' ' + y + ' L' + (x + 12) + ' ' + (y + 6) + ' L' + (x + 1) + ' ' + (y + 10) + ' Z" fill="#E4D2B0" stroke="#BFA57F" stroke-width="0.55"/>';
      o += W.blossom(x + 1.5, y, 1.7, '#F4CBD1', '#C27E8B');
      return o;
    }
    /* 块的底边大约落在 y=-2 附近，整体坐在 origin */
    s += block(-8, -8) + block(7, -7) + block(-1, -14);
    return s;
  }

  /* 汤瓶 / 执壶。宋意带流、柄、盖、圈足的执壶，不是保温壶，不是咖啡机。origin 在圈足着点。 */
  function soupEwer(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'ew' + uid;
    var g = c.lg(id + 'b', 0, 0, 1, 0, [[0, '#C3DAD5'], [0.35, '#F2F8F5'], [0.7, '#C9DED9'], [1, '#98B8B3']]);
    var s = '';
    if (!opt.noShadow) s += shadow(1, 2, 14, 2.6, 0.11);
    /* 圈足 */
    s += '<path d="M-7 0 L-6.2 -3.2 L6.2 -3.2 L7 0 Z" fill="#DCEAE5" stroke="' + CEL + '" stroke-width="0.7" stroke-linejoin="round"/>';
    /* 流（后画被壶身压住一部分，先画流） */
    s += '<path d="M8 -18 C16 -19 20 -26 21.6 -36 L24.2 -36.6 C24  -22 18 -12 9 -10 Z" fill="' + g + '" stroke="' + CEL + '" stroke-width="0.75" stroke-linejoin="round"/>';
    s += '<ellipse cx="23.2" cy="-36.4" rx="2.1" ry="0.85" transform="rotate(-12 23.2 -36.4)" fill="#E3EFEA" stroke="' + CEL + '" stroke-width="0.5"/>';
    s += '<path d="M9 -18 C16 -20 19.4 -27 21 -34" fill="none" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="0.7" stroke-linecap="round"/>';
    /* 柄 */
    s += '<path d="M-6 -34 C-16 -38 -18 -18 -9 -12" fill="none" stroke="' + CEL + '" stroke-width="3.4" stroke-linecap="round"/>';
    s += '<path d="M-6 -34 C-16 -38 -18 -18 -9 -12" fill="none" stroke="#DCEBE6" stroke-width="2.4" stroke-linecap="round"/>';
    s += '<path d="M-7 -33 C-14 -35 -15.4 -22 -10.4 -16" fill="none" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="0.7" stroke-linecap="round"/>';
    s += '<circle cx="-6" cy="-34" r="1.3" fill="#E7C985" stroke="#A8793A" stroke-width="0.4"/>';
    /* 壶身 */
    s += '<path d="M-6.4 -32 C-6.4 -28 -10.5 -25 -12.6 -18 C-15.4 -10 -13.2  -2 -8.4  -3.2 L8.4 -3.2 C13.2 -2 15.4 -10 12.6 -18 C10.5 -25 6.4 -28 6.4 -32 Z" fill="' + g + '" stroke="' + CEL + '" stroke-width="0.85" stroke-linejoin="round"/>';
    s += '<path d="M0 -30 C-6 -22 -6 -8 -2.4 -3.4 M0 -30 C0 -18 0 -8 0 -3.4 M0 -30 C6 -22 6 -8 2.4 -3.4" fill="none" stroke="#7FA3A0" stroke-opacity="0.5" stroke-width="0.45"/>';
    s += '<path d="M-11.6 -17 Q0 -13 11.6 -17" fill="none" stroke="' + GOLD + '" stroke-width="0.55" stroke-opacity="0.85"/>';
    s += W.blossom(0, -16, 3.1, '#F4CBD1', '#C27E8B');
    s += '<path d="M-9.6 -20 C-11 -14 -10.2 -8 -8.4 -4.6" fill="none" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="1.15" stroke-linecap="round"/>';
    /* 口与盖 */
    s += '<ellipse cx="0" cy="-32.4" rx="6.6" ry="1.7" fill="#E3EFEA" stroke="' + CEL + '" stroke-width="0.7"/>';
    s += '<path d="M-5.4 -32.2 C-5.4 -37.2 -2.6 -40.4 0 -40.4 C2.6 -40.4 5.4 -37.2 5.4 -32.2 Z" fill="' + g + '" stroke="' + CEL + '" stroke-width="0.7" stroke-linejoin="round"/>';
    s += '<path d="M-3.4 -33.6 C-3.4 -37 -1.6 -39.2 0 -39.4" fill="none" stroke="#FFFFFF" stroke-opacity="0.9" stroke-width="0.7" stroke-linecap="round"/>';
    s += '<circle cx="0" cy="-41.2" r="1.7" fill="#F2E1B0" stroke="#A8793A" stroke-width="0.45"/><circle cx="0" cy="-41.2" r="0.6" fill="#D6AA78"/>';
    return s;
  }

  /* 矮食案。origin 在足底中央。桌面前沿在 y=-h，远沿再向上（负 y）一个深度 d。腿要看得见。 */
  function lowTable(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'lt' + uid;
    var Wd = opt.w || 90;
    var D = opt.d || 11;
    var H = opt.h || 16;
    var half = Wd / 2;
    var yF = -H, yB = -H - D;
    var top = c.lg(id + 't', 0, 0, 0, 1, [[0, '#E8D0A8'], [1, '#C4A06A']]);
    var fr = c.lg(id + 'f', 0, 0, 0, 1, [[0, '#B8966B'], [1, '#97774F']]);
    var leg = c.lg(id + 'g', 0, 0, 1, 0, [[0, '#C4A06A'], [1, '#8A6E4E']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2.2, half * 0.9, 3.2, 0.1);
    s += '<path d="M' + (-half + 16) + ' 0 L' + (-half + 18) + ' ' + yB + '" stroke="#7A5C3A" stroke-width="1.8" stroke-linecap="round"/>';
    s += '<path d="M' + (half - 16) + ' 0 L' + (half - 18) + ' ' + yB + '" stroke="#7A5C3A" stroke-width="1.8" stroke-linecap="round"/>';
    s += '<path d="M' + (-half + 14) + ' ' + (-H * 0.42) + ' H' + (half - 14) + '" stroke="#7A5C3A" stroke-width="1.25" stroke-linecap="round"/>';
    s += '<path d="M' + (-half) + ' ' + yB + ' L' + half + ' ' + yB + ' L' + (half - 8) + ' ' + yF + ' L' + (-half + 8) + ' ' + yF + ' Z" fill="' + top + '" stroke="#8A6E4E" stroke-width="0.85" stroke-linejoin="round"/>';
    s += '<path d="M' + (-half + 12) + ' ' + (yB + 2) + ' L' + (half - 12) + ' ' + (yB + 2) + '" stroke="#FFF2D6" stroke-opacity="0.55" stroke-width="0.7"/>';
    s += '<rect x="' + (-half + 8) + '" y="' + yF + '" width="' + (Wd - 16) + '" height="4.2" rx="0.7" fill="' + fr + '" stroke="#7A5C3A" stroke-width="0.7"/>';
    s += '<path d="M' + (-half + 16) + ' ' + (yF + 4.2) + ' Q0 ' + (yF + 8) + ' ' + (half - 16) + ' ' + (yF + 4.2) + '" fill="none" stroke="#7A5C3A" stroke-width="0.9"/>';
    s += '<path d="M' + (-half + 10) + ' ' + (yF + 3) + ' L' + (-half + 9) + ' 0" stroke="' + leg + '" stroke-width="2.4" stroke-linecap="round"/>';
    s += '<path d="M' + (half - 10) + ' ' + (yF + 3) + ' L' + (half - 9) + ' 0" stroke="' + leg + '" stroke-width="2.4" stroke-linecap="round"/>';
    s += '<path d="M' + (-half + 10.7) + ' ' + (yF + 3) + ' L' + (-half + 9.7) + ' 0" stroke="#E8D2AA" stroke-width="0.6" opacity="0.45" stroke-linecap="round"/>';
    s += '<path d="M' + (half - 10.7) + ' ' + (yF + 3) + ' L' + (half - 9.7) + ' 0" stroke="#E8D2AA" stroke-width="0.6" opacity="0.45" stroke-linecap="round"/>';
    return s;
  }

  /* 早市矮案 + 布帘。origin 在案足中央。布帘是布，不要霓虹、塑料棚、推车冰箱。 */
  function morningStall(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'ms' + uid;
    var cloth = c.lg(id + 'c', 0, 0, 1, 0, [[0, '#F3E6DA'], [0.45, '#E8D0C0'], [1, '#D4B4A4']]);
    var Wd = opt.w || 100;
    var half = Wd / 2;
    var s = '';
    var poleY = opt.curtainH || -72;
    if (!opt.noCurtain) {
      s += '<path d="M' + (-half + 4) + ' 0 L' + (-half + 4) + ' ' + poleY + '" stroke="#7A5C3A" stroke-width="2.1" stroke-linecap="round"/>';
      s += '<path d="M' + (half - 4) + ' 0 L' + (half - 4) + ' ' + poleY + '" stroke="#7A5C3A" stroke-width="2.1" stroke-linecap="round"/>';
      s += '<path d="M' + (-half + 2) + ' ' + poleY + ' L' + (half - 2) + ' ' + poleY + '" stroke="#8A6E4E" stroke-width="2.3" stroke-linecap="round"/>';
      s += '<path d="M' + (-half + 4) + ' ' + (poleY + 0.7) + ' L' + (half - 4) + ' ' + (poleY + 0.7) + '" stroke="#E8D2AA" stroke-width="0.6" opacity="0.55"/>';
      var i, x0, x1, mid, bot;
      var folds = 3;
      var drop = opt.curtainDrop || 36;
      for (i = 0; i < folds; i++) {
        x0 = -half + 6 + i * ((Wd - 12) / folds);
        x1 = -half + 6 + (i + 1) * ((Wd - 12) / folds);
        mid = (x0 + x1) / 2;
        bot = poleY + drop + (i === 1 ? 3 : 0);
        s += '<path d="M' + r1(x0) + ' ' + (poleY + 2) + ' L' + r1(x1) + ' ' + (poleY + 2) + ' L' + r1(x1 - 0.8) + ' ' + r1(bot - 6) + ' Q' + r1(mid) + ' ' + r1(bot + 2) + ' ' + r1(x0 + 0.8) + ' ' + r1(bot - 6) + ' Z" fill="' + cloth + '" stroke="#B89A88" stroke-width="0.45"/>';
        s += '<path d="M' + r1(mid - 1) + ' ' + (poleY + 4) + ' Q' + r1(mid + 1.5) + ' ' + r1(poleY + drop * 0.55) + ' ' + r1(mid) + ' ' + r1(bot - 8) + '" stroke="#F7EDE4" stroke-width="0.7" opacity="0.6" fill="none"/>';
      }
      s += W.blossom(0, poleY + drop * 0.42, 3.2, '#F9E6E6', ROSE);
    }
    s += lowTable(c, { w: opt.w || 100, d: opt.d || 11, h: opt.h || 16, noShadow: opt.noShadow });
    return s;
  }

  /* 晨窗：格子窗透进浅日。origin 在窗下沿中央。 */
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
    s += '<rect x="' + (-hw) + '" y="' + (-h) + '" width="' + w + '" height="' + h + '" rx="2.2" fill="none" stroke="' + frame + '" stroke-width="1.6"/>';
    s += '<path d="M' + (-hw + 3) + ' ' + (-h + 6) + ' L' + (-hw + 3) + ' ' + (-8) + '" stroke="#FFF8E8" stroke-width="0.7" opacity="0.55"/>';
    return s;
  }

  /* 浅日。origin 在日心。柔亮晨光，不要画成夜月或灯焰。 */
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

  /* 食盒：叠起的漆/竹食盒，可有提梁。origin 在盒底着点。 */
  function foodBox(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'fb' + uid;
    var lac = c.lg(id + 'l', 0, 0, 1, 0, [[0, '#C45C52'], [0.45, '#A84842'], [1, '#7A302C']]);
    var lid = c.lg(id + 'd', 0, 0, 0, 1, [[0, '#D4786E'], [1, '#A84842']]);
    var bam = c.lg(id + 'b', 0, 0, 1, 0, [[0, '#E6CB98'], [1, '#B9925F']]);
    var s = '';
    var hw = 14;
    if (!opt.noShadow) s += shadow(0, 1.8, 16, 2.4, 0.11);
    function layer(y0, h, fill) {
      var o = '<path d="M' + (-hw) + ' ' + y0 + ' L' + hw + ' ' + y0 + ' L' + (hw - 1.2) + ' ' + (y0 + h) + ' L' + (-hw + 1.2) + ' ' + (y0 + h) + ' Z" fill="' + fill + '" stroke="#6A302C" stroke-width="0.7"/>';
      o += '<path d="M' + (-hw + 3) + ' ' + (y0 + 1.4) + ' L' + (hw - 3) + ' ' + (y0 + 1.4) + '" stroke="#F0C0B8" stroke-width="0.4" opacity="0.5"/>';
      o += '<path d="M' + (-hw + 2) + ' ' + (y0 + h - 0.6) + ' L' + (hw - 2) + ' ' + (y0 + h - 0.6) + '" stroke="#5A2420" stroke-width="0.4" opacity="0.45"/>';
      return o;
    }
    s += layer(-8, 8, lac);
    s += layer(-16, 8, lac);
    /* 盖 */
    s += '<path d="M' + (-hw - 1) + ' -16 L' + (hw + 1) + ' -16 L' + (hw - 1) + ' -21 L' + (-hw + 1) + ' -21 Z" fill="' + lid + '" stroke="#6A302C" stroke-width="0.7" stroke-linejoin="round"/>';
    s += '<path d="M' + (-hw + 3) + ' -19.6 L' + (hw - 3) + ' -19.6" stroke="#F4C8C0" stroke-width="0.55" opacity="0.6"/>';
    /* 盖上浅金弦纹与一小朵梅，不作文字 */
    s += '<ellipse cx="0" cy="-18.5" rx="5" ry="1.1" fill="none" stroke="#E8C090" stroke-width="0.4"/>';
    s += W.blossom(0, -18.5, 2.2, '#F9E6E6', '#E8C090');
    /* 提梁 */
    s += '<path d="M-8 -21 C-8 -30 8 -30 8 -21" fill="none" stroke="#8A6E4E" stroke-width="1.5" stroke-linecap="round"/>';
    s += '<path d="M-7.2 -21 C-7.2 -28.4 7.2 -28.4 7.2 -21" fill="none" stroke="#E8D2AA" stroke-width="0.5" opacity="0.55"/>';
    return s;
  }

  /* 家用灶：砖灶 + 陶锅（可盛粥），origin 在灶座着点。不要煤气灶、不要现代厨具。 */
  function homeStove(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'hs' + uid;
    var br = c.lg(id + 'b', 0, 0, 0, 1, [[0, '#E3CDB0'], [1, '#C7A985']]);
    var top = c.lg(id + 't', 0, 0, 0, 1, [[0, '#EEDDC4'], [1, '#D9C2A0']]);
    var pot = c.lg(id + 'p', 0, 0, 1, 0, [[0, '#C4A07A'], [0.4, '#E8D0B0'], [1, '#A07A4C']]);
    var fire = c.rg(id + 'f', '50%', '70%', '70%', [[0, '#FFE6A8', 0.85], [0.55, '#F2A65A', 0.7], [1, '#C9564B', 0]]);
    var s = '';
    var hw = 28, H = 28;
    if (!opt.noShadow) s += shadow(0, 2, hw + 2, 3, 0.11);
    s += '<path d="M' + (-hw) + ' ' + (-H) + ' L' + hw + ' ' + (-H) + ' L' + hw + ' 0 L' + (-hw) + ' 0 Z" fill="' + br + '" stroke="#8E7050" stroke-width="0.85"/>';
    var r, k, y, x;
    for (r = 0; r < 3; r++) {
      y = -H + 8 + r * 7;
      s += '<path d="M' + (-hw) + ' ' + y + ' L' + hw + ' ' + y + '" stroke="#A88A66" stroke-opacity="0.35" stroke-width="0.55"/>';
      for (k = 0; k < 5; k++) {
        x = -hw + 6 + k * 11 + (r % 2) * 5;
        if (x < hw - 2) s += '<path d="M' + x + ' ' + (y - 7) + ' L' + x + ' ' + y + '" stroke="#A88A66" stroke-opacity="0.28" stroke-width="0.5"/>';
      }
    }
    s += '<path d="M' + (-hw - 2) + ' ' + (-H - 2) + ' L' + (hw + 2) + ' ' + (-H - 2) + ' L' + hw + ' ' + (-H + 3) + ' L' + (-hw) + ' ' + (-H + 3) + ' Z" fill="' + top + '" stroke="#8E7050" stroke-width="0.85"/>';
    /* 灶门，火光极弱，只提示晨炊：小小火舌，不要圆团，不要做成夜焰主气氛 */
    s += '<path d="M-8 0 L-8 -8 C-8 -13 8 -13 8 -8 L8 0 Z" fill="#5A4636" stroke="#3E3026" stroke-width="0.7"/>';
    s += '<ellipse cx="0" cy="-3.2" rx="5.2" ry="3.4" fill="' + fire + '" opacity="0.7"/>';
    s += '<path d="M-1.6 -1.2 C-2.2 -3.4 -0.8 -5.4 0 -6.4 C0.8 -5.4 1.6 -3.6 1.2 -1.4 Z" fill="#F7C774" opacity="0.85"/>';
    s += '<path d="M1.4 -1.0 C1.8 -2.8 1.2 -4.4 0.6 -5.2" fill="none" stroke="#FFE6A8" stroke-width="0.7" opacity="0.7" stroke-linecap="round"/>';
    /* 陶锅坐在灶上 */
    s += '<path d="M-16 ' + (-H - 2) + ' C-16 ' + (-H - 10) + ' -10 ' + (-H - 16) + ' 0 ' + (-H - 16) + ' C10 ' + (-H - 16) + ' 16 ' + (-H - 10) + ' 16 ' + (-H - 2) + ' Z" fill="' + pot + '" stroke="#8A5E42" stroke-width="0.8"/>';
    s += '<path d="M-11 ' + (-H - 8) + ' Q-6 ' + (-H - 13) + ' -2 ' + (-H - 14) + '" fill="none" stroke="#FFF4E8" stroke-width="1.1" stroke-opacity="0.65" stroke-linecap="round"/>';
    s += '<ellipse cx="0" cy="' + (-H - 16) + '" rx="16.2" ry="3.2" fill="#F0DCC8" stroke="#8A5E42" stroke-width="0.7"/>';
    s += '<ellipse cx="0" cy="' + (-H - 15.4) + '" rx="13" ry="2.2" fill="#F3E2C8" stroke="#8A5E42" stroke-width="0.35" stroke-opacity="0.5"/>';
    if (opt.steam !== false) {
      s += steamWisp(-6, -H - 18, 14, 2.6);
      s += steamWisp(2, -H - 19, 17, 3.2);
      s += steamWisp(8, -H - 17, 13, 2.4);
    }
    return s;
  }

  /* 馓子：油炸绞丝点心，一簇金黄环套。origin 在着盘点。不要写成现代饼干。 */
  function sandzi(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'sz' + uid;
    var dough = c.lg(id + 'd', 0, 0, 1, 1, [[0, '#F8E0A8'], [0.55, '#E8B45C'], [1, '#C88838']]);
    var dish = c.lg(id + 's', 0, 0, 0, 1, [[0, '#E8F0EC'], [1, '#A8C4BE']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2, 14, 2.2, 0.1);
    if (opt.noDish !== true) {
      s += '<ellipse cx="0" cy="0" rx="16" ry="4.2" fill="' + dish + '" stroke="#6A8A84" stroke-width="0.6"/>';
      s += '<ellipse cx="0" cy="-0.8" rx="12.5" ry="2.8" fill="#F7F2EA" stroke="#6A8A84" stroke-width="0.35"/>';
    }
    /* 几圈绞丝，像一巢馓子 */
    var loops = [
      [0, -7, 8.5, 5.2, -18],
      [-3, -6, 7.2, 4.4, 22],
      [3.2, -5.6, 6.6, 4, 50],
      [0, -9.5, 5.4, 3.2, -40],
      [-5.5, -5, 4.6, 3, 70]
    ];
    var i, L;
    for (i = 0; i < loops.length; i++) {
      L = loops[i];
      s += '<ellipse cx="' + L[0] + '" cy="' + L[1] + '" rx="' + L[2] + '" ry="' + L[3] + '" fill="none" stroke="' + dough + '" stroke-width="1.7" transform="rotate(' + L[4] + ' ' + L[0] + ' ' + L[1] + ')"/>';
      s += '<ellipse cx="' + L[0] + '" cy="' + L[1] + '" rx="' + (L[2] - 0.5) + '" ry="' + (L[3] - 0.4) + '" fill="none" stroke="#FFF3C8" stroke-width="0.45" opacity="0.55" transform="rotate(' + L[4] + ' ' + L[0] + ' ' + L[1] + ')"/>';
    }
    return s;
  }

  /* 极弱的宋意油灯盏。浅盘灯盏 + 短灯芯 + 极小焰，不要蜡烛、不要现代茶烛、不要大光晕。origin 在盏座着点。 */
  function faintLamp(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'fl' + uid;
    var porc = c.lg(id + 'p', 0, 0, 0, 1, [[0, '#F7F1E4'], [0.45, '#EFE6D4'], [1, '#D4C4A6']]);
    var oil = c.lg(id + 'o', 0, 0, 0, 1, [[0, '#F3D78A'], [1, '#D4A84A']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 1.8, 11, 2, 0.08);
    s += '<ellipse cx="0" cy="0" rx="12" ry="2.8" fill="#E8D8B8" stroke="#8A6E4E" stroke-width="0.55"/>';
    s += '<ellipse cx="0" cy="-1.4" rx="9.5" ry="1.8" fill="#F0E6D0" stroke="#A88868" stroke-width="0.35"/>';
    s += '<path d="M-3.6 -1.6 L-3 -3.4 L3 -3.4 L3.6 -1.6 Z" fill="#D8C8A8" stroke="#8A6E4E" stroke-width="0.4"/>';
    s += '<path d="M-9.2 -3.4 C-10 -6.2 -9.4 -8.6 -10.4 -10 L10.4 -10 C9.4 -8.6 10 -6.2 9.2 -3.4 Z" fill="' + porc + '" stroke="#8A6E4E" stroke-width="0.65" stroke-linejoin="round"/>';
    s += '<path d="M-6.2 -4.6 Q-4 -8 -5 -9.4" fill="none" stroke="#FFFFFF" stroke-width="0.8" stroke-opacity="0.5" stroke-linecap="round"/>';
    s += '<ellipse cx="0" cy="-10" rx="10.6" ry="2.3" fill="#EFE6D4" stroke="#8A6E4E" stroke-width="0.55"/>';
    s += '<ellipse cx="0" cy="-9.5" rx="8.2" ry="1.6" fill="' + oil + '" stroke="#A07A38" stroke-width="0.3"/>';
    s += '<path d="M-4.4 -9.7 Q-1.2 -10.4 2.2 -9.5" fill="none" stroke="#FFF4C8" stroke-width="0.45" opacity="0.65"/>';
    s += '<path d="M0 -8.8 L0 -13.2" stroke="#5A4636" stroke-width="0.7" stroke-linecap="round"/>';
    var flame = c.rg(id + 'f', '50%', '78%', '55%', [[0, '#FFF8E0', 0.75], [0.55, '#FFE08A', 0.4], [1, '#F0C060', 0]]);
    s += '<ellipse cx="0" cy="-14.6" rx="2.4" ry="3.2" fill="' + flame + '" opacity="0.55"/>';
    s += '<path d="M0 -12.4 C-0.9 -13.8 -0.6 -15.6 0 -16.6 C0.6 -15.6 0.9 -13.8 0 -12.4 Z" fill="#FFF4C8" opacity="0.85"/>';
    return s;
  }

  /* 小碟点心：一两块蒸饼/糕，不是现代面包。origin 在碟底着点。 */
  function snackDish(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'sd' + uid;
    var dish = c.lg(id + 's', 0, 0, 0, 1, [[0, '#E8F0EC'], [1, '#A8C4BE']]);
    var cake = c.lg(id + 'k', 0, 0, 0, 1, [[0, '#FFFDF7'], [1, '#E8D8B8']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 1.6, 13, 2, 0.1);
    s += '<ellipse cx="0" cy="0" rx="15" ry="4" fill="' + dish + '" stroke="#6A8A84" stroke-width="0.6"/>';
    s += '<ellipse cx="0" cy="-0.7" rx="11.5" ry="2.6" fill="#F7F2EA" stroke="#6A8A84" stroke-width="0.35"/>';
    /* 圆蒸饼两块，顶上微裂，不是切片面包 */
    s += '<ellipse cx="-3.2" cy="-3.4" rx="5.6" ry="3.4" fill="' + cake + '" stroke="#C4A87A" stroke-width="0.45"/>';
    s += '<path d="M-6.2 -3.8 Q-3.2 -5.2 -0.4 -3.6" fill="none" stroke="#FFFFFF" stroke-width="0.55" opacity="0.7"/>';
    s += '<path d="M-3.2 -4.8 L-3.2 -2.4" stroke="#D8C49A" stroke-width="0.35" opacity="0.7"/>';
    s += '<ellipse cx="4.4" cy="-2.6" rx="5" ry="3" fill="' + cake + '" stroke="#C4A87A" stroke-width="0.45"/>';
    s += '<path d="M2 -3 Q4.4 -4.2 6.8 -2.8" fill="none" stroke="#FFFFFF" stroke-width="0.5" opacity="0.7"/>';
    return s;
  }

  window.BREAKFAST = {
    parts: {
      porridgeBowl: porridgeBowl,
      steamer: steamer,
      gao: gao,
      soupEwer: soupEwer,
      lowTable: lowTable,
      morningStall: morningStall,
      morningWindow: morningWindow,
      paleSun: paleSun,
      foodBox: foodBox,
      homeStove: homeStove,
      sandzi: sandzi,
      faintLamp: faintLamp,
      snackDish: snackDish,
      steamWisp: steamWisp
    }
  };
})();
