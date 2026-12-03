/* 宋朝姑娘·归宁器物（精细版 v2）——No.34 回娘家篇。
 * 依赖 wine_motifs_v2.js（WINE.ctx / blossom / fall / disc）。
 * 着地点 (0,0)，向上为负 y。opt.noShadow 可关影。
 * 形制为文献与宋画意绘，非文物复原。
 * 葫芦是宋意小葫芦（新葫芦儿），不是万圣节卡通南瓜，不是现代塑料壶。
 * 枣是红枣，放浅盘；蜜和油蒸饼是宋意蒸饼/茶食，不是生日蛋糕或汉堡。
 * 食盒为宋意多层提盒或漆盒；彩段是卷好的绸匹；头面/冠花放在盒中。
 * 檐子如出现只作极小远景，她绝不坐进轿里。鼓吹只做小乐器/旗帜点缀。
 */
(function () {
  var W = window.WINE, INK = '#3E4852', ROSE = '#C996A0', BLUSH = '#ECCECE', GOLD = '#D6AA78';
  var WOOD = '#8A6E4E', CEL = '#5D7F7B', BAMBOO = '#7A5C3A';
  var uid = 0;
  function r1(n) { return Math.round(n * 100) / 100; }
  function shadow(cx, cy, rx, ry, op) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + INK + '" opacity="' + (op || 0.11) + '"/>';
  }

  /* 浅秋日。原点在日心。柔亮秋光，略偏浅金，不要夜月或灯焰。 */
  function paleAutumnSun(c, x, y, r, id) {
    id = id || ('asun' + (++uid));
    r = r || 16;
    var sun = c.rg(id, '42%', '40%', '62%', [[0, '#FFFDF6', 0.98], [0.5, '#FFE2A0', 0.88], [1, '#E8C98A', 0]]);
    var glow = c.rg(id + 'g', '50%', '45%', '70%', [[0, '#F8DCA8', 0.38], [1, '#E8C98A', 0]]);
    var s = '';
    s += '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 8) + '" fill="' + glow + '"/>';
    s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + sun + '"/>';
    s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#FFFFFF" stroke-opacity="0.72" stroke-width="0.8"/>';
    var i, a, x0, y0, x1, y1;
    for (i = 0; i < 8; i++) {
      a = (i * 45 - 90) * Math.PI / 180;
      x0 = r1(x + Math.cos(a) * (r + 2.2));
      y0 = r1(y + Math.sin(a) * (r + 2.2));
      x1 = r1(x + Math.cos(a) * (r + 7.2));
      y1 = r1(y + Math.sin(a) * (r + 7.2));
      s += '<path d="M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + '" stroke="#FFE2A0" stroke-width="0.7" opacity="0.5" stroke-linecap="round"/>';
    }
    s += '<path d="M' + (x - r * 0.35) + ' ' + (y - r * 0.12) + ' Q' + x + ' ' + (y - r * 0.48) + ' ' + (x + r * 0.22) + ' ' + (y - r * 0.08) + '" fill="none" stroke="#FFFFFF" stroke-width="0.7" opacity="0.6"/>';
    return s;
  }

  /* 矮食案。origin 在足底中央。桌面前沿在 y=-h。 */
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

  /* 单只宋意小葫芦。origin 在下腹着地点。不是南瓜，无瓣棱、无橘皮、无瓜蒂盘。 */
  function oneGourd(c, id, sc) {
    sc = sc || 1;
    var skin = c.lg(id + 's', 0, 0, 1, 0, [[0, '#D8DE7A'], [0.28, '#F0E8A0'], [0.62, '#C8C25A'], [1, '#9AAA48']]);
    var dark = c.lg(id + 'd', 0, 0, 1, 0, [[0, '#B8BA58'], [1, '#8A9440']]);
    var s = '';
    /* 下腹 */
    s += '<ellipse cx="0" cy="-9.2" rx="9.4" ry="9.6" fill="' + skin + '" stroke="#6E7A38" stroke-width="0.75"/>';
    s += '<path d="M-6.4 -12.4 Q-4.2 -16.2 -2.4 -10.6" fill="none" stroke="#FFF8D8" stroke-width="1.15" opacity="0.7" stroke-linecap="round"/>';
    s += '<path d="M-3.2 -16.4 C-2.2 -10  -2.4 -5.2 0 -0.6 M2.6 -16.2 C2.2 -10 2.4 -5.4 0.8 -0.8" fill="none" stroke="#8A9440" stroke-width="0.35" opacity="0.4"/>';
    /* 腰 */
    s += '<path d="M-3.6 -17.6 C-3.2 -19.8 3.2 -19.8 3.6 -17.6 C3.8 -16.2 -3.8 -16.2 -3.6 -17.6 Z" fill="' + dark + '" stroke="#6E7A38" stroke-width="0.55"/>';
    /* 上腹 */
    s += '<ellipse cx="0" cy="-24.2" rx="5.4" ry="6.2" fill="' + skin + '" stroke="#6E7A38" stroke-width="0.7"/>';
    s += '<path d="M-3.4 -26.2 Q-2.2 -28.6 -0.8 -25.2" fill="none" stroke="#FFF8D8" stroke-width="0.85" opacity="0.7" stroke-linecap="round"/>';
    s += '<path d="M-1.4 -29.6 C-1.2 -26.2 -1 -23.2 0 -18.4 M1.8 -29.2 C1.6 -26 1.4 -23.2 0.6 -18.6" fill="none" stroke="#8A9440" stroke-width="0.3" opacity="0.4"/>';
    /* 蒂与弯茎 */
    s += '<ellipse cx="0" cy="-30.2" rx="1.6" ry="1.1" fill="#7A6A3A" stroke="#5A4A28" stroke-width="0.4"/>';
    s += '<path d="M0 -30.6 C2.4 -34.8 6.2 -35.6 8.2 -33.4" fill="none" stroke="#6A5A32" stroke-width="1.15" stroke-linecap="round"/>';
    s += '<path d="M0.4 -31 C2.4 -34.2 5.6 -34.8 7.4 -33.2" fill="none" stroke="#C8B878" stroke-width="0.4" opacity="0.7" stroke-linecap="round"/>';
    /* 一小片葫芦叶 */
    s += '<path d="M4.2 -34.2 C6.8 -36.6 10.2 -35.4 10.6 -32.8 C8.2 -32.4 5.8 -33 4.2 -34.2 Z" fill="#8A9A4A" stroke="#5A6A32" stroke-width="0.45"/>';
    s += '<path d="M5.2 -34 Q7.4 -34.4 9.4 -33.2" fill="none" stroke="#C8D48A" stroke-width="0.35" opacity="0.65"/>';
    if (sc !== 1) return '<g transform="scale(' + sc + ')">' + s + '</g>';
    return s;
  }

  /* 新葫芦儿。opt.count 1–3，默认 2。origin 在主葫芦下腹着点。 */
  function gourd(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'gd' + uid;
    var n = opt.count == null ? 2 : opt.count;
    var s = '';
    if (!opt.noShadow) {
      if (n >= 3) s += shadow(2, 2, 18, 2.6, 0.11);
      else if (n === 2) s += shadow(3, 2, 15, 2.4, 0.11);
      else s += shadow(0, 1.8, 9, 2.2, 0.11);
    }
    if (n >= 3) s += '<g transform="translate(-11 1.2) scale(0.78)">' + oneGourd(c, id + 'a', 1) + '</g>';
    if (n >= 2) s += '<g transform="translate(11 0.6) scale(0.86)">' + oneGourd(c, id + 'b', 1) + '</g>';
    s += oneGourd(c, id + 'm', opt.sc || 1);
    return s;
  }

  /* 枣盘：浅瓷盘盛几枚红枣。origin 在盘底着点。不是大枣树特写。 */
  function dateDish(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'dd' + uid;
    var dish = c.lg(id + 's', 0, 0, 0, 1, [[0, '#E8F0EC'], [1, '#A8C4BE']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 1.6, 14, 2.2, 0.1);
    s += '<ellipse cx="0" cy="0" rx="16" ry="4.2" fill="' + dish + '" stroke="#6A8A84" stroke-width="0.6"/>';
    s += '<ellipse cx="0" cy="-0.8" rx="12.6" ry="2.8" fill="#F7F2EA" stroke="#6A8A84" stroke-width="0.35"/>';
    s += '<ellipse cx="0" cy="-0.8" rx="11.4" ry="2.2" fill="none" stroke="#C3DAD5" stroke-width="0.35" opacity="0.7"/>';
    function date(x, y, rot, sc) {
      var skin = c.lg(id + 'z' + x + y, 0, 0, 0, 1, [[0, '#E07060'], [0.45, '#C4483C'], [1, '#8A2C28']]);
      var o = '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + (sc || 1) + ')">';
      o += '<ellipse cx="0" cy="0" rx="4.2" ry="2.7" fill="' + skin + '" stroke="#7A3028" stroke-width="0.4"/>';
      o += '<path d="M-2.2 -0.6 Q0 -1.6 2.2 -0.3" fill="none" stroke="#F4B0A4" stroke-width="0.45" opacity="0.75" stroke-linecap="round"/>';
      o += '<path d="M-0.3 -0.2 Q0 0.4 0.6 0.2" fill="none" stroke="#6A2420" stroke-width="0.35" opacity="0.7"/>';
      o += '<ellipse cx="-0.2" cy="-2.5" rx="0.55" ry="0.7" fill="#6A5A32"/>';
      o += '</g>';
      return o;
    }
    s += date(-4.6, -3.2, -18, 1);
    s += date(3.8, -2.8, 22, 0.95);
    s += date(0.2, -4.4, 6, 0.88);
    s += date(-1.6, -2.0, -8, 0.82);
    return s;
  }

  /* 蜜和油蒸饼：浅盘上两三枚带蜜光的圆蒸饼。不是生日蛋糕、汉堡、奶黄包。origin 在盘底着点。 */
  function youmiCake(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'ym' + uid;
    var dish = c.lg(id + 's', 0, 0, 0, 1, [[0, '#F3E6D0'], [1, '#C8A878']]);
    var cake = c.lg(id + 'k', 0, 0, 0, 1, [[0, '#FFF0C8'], [0.4, '#E8C878'], [1, '#C49248']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 1.6, 15, 2.2, 0.1);
    s += '<ellipse cx="0" cy="0" rx="17" ry="4.4" fill="' + dish + '" stroke="#8A6E4E" stroke-width="0.6"/>';
    s += '<ellipse cx="0" cy="-0.8" rx="13.2" ry="2.8" fill="#F7F0E4" stroke="#A88868" stroke-width="0.35"/>';
    function cakeOne(x, y, sc) {
      var o = '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">';
      o += '<ellipse cx="0" cy="0" rx="6.6" ry="4.3" fill="' + cake + '" stroke="#A87838" stroke-width="0.55"/>';
      /* 顶面微鼓、浅裂，像蒸熟的饼，不是裱花 */
      o += '<ellipse cx="0" cy="-0.55" rx="4.9" ry="2.5" fill="#FFF6D4" opacity="0.5"/>';
      o += '<path d="M-1.6 -2.2 L-0.6 0.6 M0.8 -2 L0.2 0.4" stroke="#A87838" stroke-width="0.4" opacity="0.75" stroke-linecap="round"/>';
      /* 一层薄蜜光 */
      o += '<path d="M-3.4 -0.8 Q0 -2.6 3.2 -0.4" fill="none" stroke="#FFF8D0" stroke-width="0.75" opacity="0.85" stroke-linecap="round"/>';
      o += '</g>';
      return o;
    }
    s += cakeOne(-4.4, -3.6, 1);
    s += cakeOne(5.0, -3.0, 0.92);
    s += cakeOne(0.6, -5.2, 0.78);
    return s;
  }

  /* 多层漆提盒。origin 在盒底着点。有搭扣与提梁，不要纸袋、蝴蝶结或快递箱。 */
  function foodBox(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'fb' + uid;
    var lac = c.lg(id + 'l', 0, 0, 1, 0, [[0, '#C45C52'], [0.45, '#A84842'], [1, '#7A302C']]);
    var lid = c.lg(id + 'd', 0, 0, 0, 1, [[0, '#D4786E'], [1, '#A84842']]);
    var s = '';
    var hw = opt.hw || 14;
    if (!opt.noShadow) s += shadow(0, 1.8, hw + 2, 2.4, 0.11);
    function layer(y0, h, fill) {
      var o = '<path d="M' + (-hw) + ' ' + y0 + ' L' + hw + ' ' + y0 + ' L' + (hw - 1.2) + ' ' + (y0 + h) + ' L' + (-hw + 1.2) + ' ' + (y0 + h) + ' Z" fill="' + fill + '" stroke="#6A302C" stroke-width="0.7"/>';
      o += '<path d="M' + (-hw + 3) + ' ' + (y0 + 1.4) + ' L' + (hw - 3) + ' ' + (y0 + 1.4) + '" stroke="#F0C0B8" stroke-width="0.4" opacity="0.5"/>';
      o += '<path d="M' + (-hw + 2) + ' ' + (y0 + h - 0.6) + ' L' + (hw - 2) + ' ' + (y0 + h - 0.6) + '" stroke="#5A2420" stroke-width="0.4" opacity="0.45"/>';
      /* 侧面小搭扣 */
      o += '<rect x="' + (hw - 0.4) + '" y="' + (y0 + h * 0.28) + '" width="2.2" height="2.4" rx="0.4" fill="#E8C090" stroke="#A8793A" stroke-width="0.35"/>';
      o += '<rect x="' + (-hw - 1.8) + '" y="' + (y0 + h * 0.28) + '" width="2.2" height="2.4" rx="0.4" fill="#E8C090" stroke="#A8793A" stroke-width="0.35"/>';
      return o;
    }
    s += layer(-8, 8, lac);
    s += layer(-16, 8, lac);
    s += '<path d="M' + (-hw - 1) + ' -16 L' + (hw + 1) + ' -16 L' + (hw - 1) + ' -21 L' + (-hw + 1) + ' -21 Z" fill="' + lid + '" stroke="#6A302C" stroke-width="0.7" stroke-linejoin="round"/>';
    s += '<path d="M' + (-hw + 3) + ' -19.6 L' + (hw - 3) + ' -19.6" stroke="#F4C8C0" stroke-width="0.55" opacity="0.6"/>';
    s += '<ellipse cx="0" cy="-18.5" rx="5" ry="1.1" fill="none" stroke="#E8C090" stroke-width="0.4"/>';
    s += W.blossom(0, -18.5, 2.2, '#F9E6E6', '#E8C090');
    /* 提梁 */
    s += '<path d="M-8 -21 C-8 -30 8 -30 8 -21" fill="none" stroke="#8A6E4E" stroke-width="1.5" stroke-linecap="round"/>';
    s += '<path d="M-7.2 -21 C-7.2 -28.4 7.2 -28.4 7.2 -21" fill="none" stroke="#E8D2AA" stroke-width="0.5" opacity="0.55"/>';
    return s;
  }

  /* 单层漆礼盒，略扁宽，有搭扣。origin 在盒底着点。 */
  function giftBox(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'gb' + uid;
    var lac = c.lg(id + 'l', 0, 0, 1, 0, [[0, '#B87858'], [0.45, '#9A5C40'], [1, '#6E3C2C']]);
    var lid = c.lg(id + 'd', 0, 0, 0, 1, [[0, '#D4A07A'], [1, '#A86C4C']]);
    var hw = opt.hw || 16;
    var s = '';
    if (!opt.noShadow) s += shadow(0, 1.8, hw + 2, 2.4, 0.11);
    s += '<path d="M' + (-hw) + ' -2 L' + hw + ' -2 L' + (hw - 1) + ' 0 L' + (-hw + 1) + ' 0 Z" fill="#8A5640" stroke="#6A3C2C" stroke-width="0.5"/>';
    s += '<path d="M' + (-hw) + ' -12 L' + hw + ' -12 L' + hw + ' -2 L' + (-hw) + ' -2 Z" fill="' + lac + '" stroke="#6A3C2C" stroke-width="0.7"/>';
    s += '<path d="M' + (-hw + 3) + ' -10.4 L' + (hw - 3) + ' -10.4" stroke="#E8C4A8" stroke-width="0.4" opacity="0.5"/>';
    /* 正面一枚圆形搭扣 */
    s += '<circle cx="0" cy="-6.4" r="2.1" fill="#E8C090" stroke="#A8793A" stroke-width="0.45"/>';
    s += '<circle cx="0" cy="-6.4" r="0.7" fill="#C49A58"/>';
    s += '<path d="M' + (-hw - 1.2) + ' -12 L' + (hw + 1.2) + ' -12 L' + (hw - 0.8) + ' -16.4 L' + (-hw + 0.8) + ' -16.4 Z" fill="' + lid + '" stroke="#6A3C2C" stroke-width="0.7" stroke-linejoin="round"/>';
    s += '<path d="M' + (-hw + 3) + ' -15 L' + (hw - 3) + ' -15" stroke="#F4E0C8" stroke-width="0.5" opacity="0.6"/>';
    s += W.blossom(0, -14.4, 2.0, '#F9E6E6', '#E8C090');
    return s;
  }

  /* 彩段：两三卷立着的绸匹，顶面可见卷层，一端软绸铺开。origin 在卷底着点。不要现代礼盒蝴蝶结。 */
  function silkBolt(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'sb' + uid;
    var rose = c.lg(id + 'r', 0, 0, 1, 0, [[0, '#F4D0D0'], [0.45, '#D49AA4'], [1, '#B0707C']]);
    var cel = c.lg(id + 'c', 0, 0, 1, 0, [[0, '#DCE8E4'], [0.45, '#A8C4BE'], [1, '#6E908C']]);
    var cream = c.lg(id + 'm', 0, 0, 1, 0, [[0, '#FFF8EC'], [0.45, '#E8D4B0'], [1, '#C4A070']]);
    var s = '';
    if (!opt.noShadow) s += shadow(1, 2, 16, 2.4, 0.1);
    function bolt(x, y, fill, stroke, rot, sc) {
      var o = '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + sc + ')">';
      o += '<path d="M-5.4 -17.5 L5.4 -17.5 L6.2 0 L-6.2 0 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="0.55"/>';
      o += '<path d="M-3.6 -16 L-4.4 0" fill="none" stroke="#FFFFFF" stroke-width="1.1" opacity="0.4" stroke-linecap="round"/>';
      o += '<path d="M-4.6 -12 Q0 -11.2 4.6 -12 M-4.8 -7 Q0 -6.2 4.8 -7 M-5.2 -3 Q0 -2.2 5.2 -3" fill="none" stroke="#FFFFFF" stroke-width="0.3" opacity="0.4"/>';
      /* 卷端：可见层层绸边 */
      o += '<ellipse cx="0" cy="-17.5" rx="5.4" ry="2.15" fill="' + fill + '" stroke="' + stroke + '" stroke-width="0.55"/>';
      o += '<ellipse cx="0" cy="-17.5" rx="3.8" ry="1.4" fill="none" stroke="' + stroke + '" stroke-width="0.35" opacity="0.7"/>';
      o += '<ellipse cx="0" cy="-17.5" rx="1.8" ry="0.7" fill="#FFF8F0" opacity="0.55"/>';
      o += '</g>';
      return o;
    }
    s += bolt(-8.5, 0, cream, '#A88858', -7, 0.9);
    s += bolt(6.5, 0, cel, '#6A8A84', 8, 0.98);
    s += bolt(-1, 0, rose, '#A07078', -2, 1.08);
    return s;
  }

  /* 头面/冠花盒：揭开的小漆盒，内有冠花与簪饰。不要改角色发型。origin 在盒底着点。 */
  function ornamentBox(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'ob' + uid;
    var lac = c.lg(id + 'l', 0, 0, 1, 0, [[0, '#C45C52'], [0.5, '#A84842'], [1, '#7A302C']]);
    var lid = c.lg(id + 'd', 0, 0, 0, 1, [[0, '#E8C8A8'], [1, '#C4966A']]);
    var s = '';
    if (!opt.noShadow) s += shadow(1, 2, 16, 2.4, 0.11);
    /* 盒身 */
    s += '<path d="M-14 0 L14 0 L14 -7.5 L-14 -7.5 Z" fill="' + lac + '" stroke="#6A302C" stroke-width="0.7"/>';
    s += '<path d="M-14 -7.5 L14 -7.5 L11.5 -11 L-11.5 -11 Z" fill="#D4786E" stroke="#6A302C" stroke-width="0.6"/>';
    /* 内衬 */
    s += '<path d="M-11.2 -10.4 L11.2 -10.4 L11.2 -7.6 L-11.2 -7.6 Z" fill="#F6E8DC"/>';
    s += '<path d="M-11.2 -7.6 L11.2 -7.6 L11.2 -3.8 L-11.2 -3.8 Z" fill="#EED8C8"/>';
    /* 盒中冠花与金簪，不是给她戴上 */
    s += W.blossom(-4.4, -7.0, 2.5, '#F9E6E6', ROSE);
    s += W.blossom(3.8, -6.4, 2.1, '#F4CBD1', '#C27E8B');
    s += '<path d="M-8.2 -4.6 L8.0 -4.0" stroke="#D6AA78" stroke-width="0.85" stroke-linecap="round"/>';
    s += '<circle cx="8.5" cy="-3.95" r="1.15" fill="#F2E1B0" stroke="#A8793A" stroke-width="0.35"/>';
    s += '<circle cx="8.5" cy="-3.95" r="0.4" fill="#FFFFFF" opacity="0.7"/>';
    /* 后盖掀起，铰在后沿，略向后仰 */
    s += '<path d="M-11.5 -11 L-10 -21.5 L10 -21.5 L11.5 -11 Z" fill="' + lid + '" stroke="#8A6E4E" stroke-width="0.65" stroke-linejoin="round"/>';
    s += '<path d="M-8 -13.2 L-7.2 -19.8 L7.2 -19.8 L8 -13.2" fill="none" stroke="#8A6E4E" stroke-width="0.4" opacity="0.55"/>';
    s += '<path d="M-7.5 -14.4 L-6.8 -19.2" stroke="#FFF4E4" stroke-width="0.45" opacity="0.6"/>';
    s += W.blossom(0, -17.2, 1.9, '#F9E6E6', '#E8C090');
    return s;
  }

  /* 庭院门。origin 在门槛中央着点。门楼、门楣、两扇门与浅秋藤，不要现代防盗门，也不要画成小屋或柜橱。 */
  function courtyardGate(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'cg' + uid;
    var wood = c.lg(id + 'w', 0, 0, 1, 0, [[0, '#E4C898'], [0.45, '#C4A06A'], [1, '#8A6E4E']]);
    var door = c.lg(id + 'd', 0, 0, 1, 0, [[0, '#E8D4B0'], [0.5, '#C8A878'], [1, '#A88858']]);
    var tile = c.lg(id + 't', 0, 0, 0, 1, [[0, '#9AADC0'], [0.55, '#6A7E92'], [1, '#4A5A68']]);
    var wall = c.lg(id + 'l', 0, 0, 0, 1, [[0, '#E8DCC8'], [1, '#C8B090']]);
    var w = opt.w || 54;
    var h = opt.h || 72;
    var hw = w / 2;
    var s = '';
    if (!opt.noShadow) s += shadow(0, 2.2, hw + 10, 3, 0.1);
    /* 左右院墙，说明这是门，不是一座独立小屋 */
    var wallH = h * 0.48;
    s += '<path d="M' + (-hw - 20) + ' 0 L' + (-hw - 3.2) + ' 0 L' + (-hw - 3.2) + ' ' + (-wallH) + ' L' + (-hw - 20) + ' ' + (-wallH) + ' Z" fill="' + wall + '" stroke="#8A6E4E" stroke-width="0.55"/>';
    s += '<path d="M' + (hw + 3.2) + ' 0 L' + (hw + 20) + ' 0 L' + (hw + 20) + ' ' + (-wallH) + ' L' + (hw + 3.2) + ' ' + (-wallH) + ' Z" fill="' + wall + '" stroke="#8A6E4E" stroke-width="0.55"/>';
    s += '<path d="M' + (-hw - 21) + ' ' + (-wallH) + ' L' + (-hw - 2.2) + ' ' + (-wallH) + ' Q' + (-hw - 11.5) + ' ' + (-wallH - 5.5) + ' ' + (-hw - 21) + ' ' + (-wallH) + ' Z" fill="' + tile + '" stroke="#4A5A68" stroke-width="0.45"/>';
    s += '<path d="M' + (hw + 2.2) + ' ' + (-wallH) + ' L' + (hw + 21) + ' ' + (-wallH) + ' Q' + (hw + 11.5) + ' ' + (-wallH - 5.5) + ' ' + (hw + 2.2) + ' ' + (-wallH) + ' Z" fill="' + tile + '" stroke="#4A5A68" stroke-width="0.45"/>';
    /* 门槛 */
    s += '<path d="M' + (-hw - 4) + ' 0 L' + (hw + 4) + ' 0 L' + (hw + 2.5) + ' -3.6 L' + (-hw - 2.5) + ' -3.6 Z" fill="#8A6E4E" stroke="#5A4A32" stroke-width="0.6"/>';
    /* 左右柱 */
    s += '<rect x="' + (-hw - 3.4) + '" y="' + (-h) + '" width="5.6" height="' + (h - 3.4) + '" fill="' + wood + '" stroke="#6A5238" stroke-width="0.7"/>';
    s += '<rect x="' + (hw - 2.2) + '" y="' + (-h) + '" width="5.6" height="' + (h - 3.4) + '" fill="' + wood + '" stroke="#6A5238" stroke-width="0.7"/>';
    s += '<path d="M' + (-hw - 2.2) + ' ' + (-h + 8) + ' L' + (-hw - 2.2) + ' ' + (-10) + '" stroke="#FFF2D6" stroke-width="0.55" opacity="0.5"/>';
    /* 门楣横梁 */
    s += '<rect x="' + (-hw - 6) + '" y="' + (-h - 6) + '" width="' + (w + 12) + '" height="8" rx="0.5" fill="' + wood + '" stroke="#6A5238" stroke-width="0.7"/>';
    s += '<path d="M' + (-hw - 3) + ' ' + (-h - 2.2) + ' L' + (hw + 3) + ' ' + (-h - 2.2) + '" stroke="#FFF2D6" stroke-width="0.5" opacity="0.5"/>';
    /* 瓦顶：更高的正脊、凹曲坡、微微上翘的檐角，檐下露出木色 */
    var eave = hw + 16;
    var ridgeY = -h - 26;
    var eaveY = -h - 6;
    var soffit = c.lg(id + 'sf', 0, 0, 0, 1, [[0, '#E8D0A8'], [1, '#C4A06A']]);
    /* 檐底 */
    s += '<path d="M' + (-eave) + ' ' + eaveY + ' L' + eave + ' ' + eaveY + ' L' + (eave - 1.5) + ' ' + (eaveY + 3.4) + ' L' + (-eave + 1.5) + ' ' + (eaveY + 3.4) + ' Z" fill="' + soffit + '" stroke="#8A6E4E" stroke-width="0.45"/>';
    /* 瓦面：左右檐角略上挑 */
    s += '<path d="M' + (-eave) + ' ' + eaveY + ' C' + (-eave + 4) + ' ' + (eaveY - 2) + ' ' + (-hw) + ' ' + (ridgeY + 8) + ' 0 ' + ridgeY + ' C' + hw + ' ' + (ridgeY + 8) + ' ' + (eave - 4) + ' ' + (eaveY - 2) + ' ' + eave + ' ' + eaveY + ' L' + (eave - 3) + ' ' + (eaveY - 4) + ' C' + (hw) + ' ' + (ridgeY + 5) + ' ' + (-hw) + ' ' + (ridgeY + 5) + ' ' + (-eave + 3) + ' ' + (eaveY - 4) + ' Z" fill="' + tile + '" stroke="#3E4E5A" stroke-width="0.7" stroke-linejoin="round"/>';
    /* 正脊 */
    s += '<path d="M-9 ' + (ridgeY + 1.2) + ' Q0 ' + (ridgeY - 3.2) + ' 9 ' + (ridgeY + 1.2) + '" fill="none" stroke="#3E4E5A" stroke-width="1.7" stroke-linecap="round"/>';
    s += '<path d="M-6 ' + (ridgeY + 0.2) + ' Q0 ' + (ridgeY - 2.2) + ' 6 ' + (ridgeY + 0.2) + '" fill="none" stroke="#C9D5E4" stroke-width="0.45" opacity="0.55"/>';
    /* 瓦陇示意 */
    var i, t0, x0, y0;
    for (i = 1; i <= 6; i++) {
      t0 = i / 7;
      x0 = r1((-eave + 3) * (1 - t0));
      y0 = r1(eaveY - 2 - (eaveY - 2 - ridgeY - 2) * t0);
      s += '<path d="M' + x0 + ' ' + y0 + ' L' + r1(-x0) + ' ' + y0 + '" stroke="#5A6A78" stroke-width="0.3" opacity="0.45"/>';
    }
    /* 左门扇关着；右门扇明显内开，露出浅院色 */
    s += '<path d="M' + (-hw + 2.6) + ' ' + (-h + 2.4) + ' L-1.0 ' + (-h + 2.4) + ' L-1.0 -3.6 L' + (-hw + 2.6) + ' -3.6 Z" fill="' + door + '" stroke="#6A5238" stroke-width="0.6"/>';
    s += '<rect x="' + (-hw + 5.0) + '" y="' + (-h + 10) + '" width="' + (hw - 8.0) + '" height="' + (h * 0.28) + '" fill="none" stroke="#8A6E4E" stroke-width="0.45"/>';
    s += '<circle cx="' + r1((-hw + 1.6) / 2) + '" cy="' + r1(-h * 0.42) + '" r="2.2" fill="none" stroke="#C49A58" stroke-width="0.75"/>';
    s += '<circle cx="' + r1((-hw + 1.6) / 2) + '" cy="' + r1(-h * 0.42) + '" r="0.55" fill="#C49A58"/>';
    /* 开启的右扇：透视成较窄的竖板，门洞露出庭院 */
    s += '<path d="M0.6 ' + (-h + 2.4) + ' L' + (hw - 2.4) + ' ' + (-h + 2.4) + ' L' + (hw - 2.4) + ' -3.6 L0.6 -3.6 Z" fill="#E8F0E8" opacity="0.85"/>';
    s += '<path d="M' + (hw - 2.4) + ' ' + (-h + 2.4) + ' L' + (hw + 6.5) + ' ' + (-h + 6) + ' L' + (hw + 6.5) + ' -3.2 L' + (hw - 2.4) + ' -3.6 Z" fill="' + door + '" stroke="#6A5238" stroke-width="0.6"/>';
    s += '<path d="M' + (hw - 1) + ' ' + (-h + 11) + ' L' + (hw + 4.6) + ' ' + (-h + 13) + ' L' + (hw + 4.6) + ' ' + (-h + 11 + h * 0.26) + ' L' + (hw - 1) + ' ' + (-h + 10 + h * 0.28) + ' Z" fill="none" stroke="#8A6E4E" stroke-width="0.4"/>';

    /* 浅秋藤沿左墙，不要密到盖住门洞 */
    s += '<path d="M' + (-hw - 10) + ' -6 C' + (-hw - 16) + ' -18 ' + (-hw - 8) + ' -32 ' + (-hw - 14) + ' -46 C' + (-hw - 18) + ' -58 ' + (-hw - 8) + ' -68 ' + (-hw - 2) + ' ' + (-h - 4) + '" fill="none" stroke="#6A5A32" stroke-width="1.05" stroke-linecap="round"/>';
    s += '<path d="M' + (-hw - 12) + ' -24 C' + (-hw - 20) + ' -28 ' + (-hw - 18) + ' -36 ' + (-hw - 12) + ' -38" fill="none" stroke="#6A5A32" stroke-width="0.7" stroke-linecap="round"/>';
    function leaf(x, y, rot) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"><path d="M0 0 C2.4 -3.6 6.2 -3.2 6.6 -0.4 C4.2 0.4 1.6 -0.2 0 0 Z" fill="#A8A050" stroke="#6A6A32" stroke-width="0.35"/><path d="M1 -0.4 Q3.2 -1.6 5.6 -0.6" fill="none" stroke="#D8D48A" stroke-width="0.3" opacity="0.7"/></g>';
    }
    s += leaf(-hw - 14, -22, -28) + leaf(-hw - 17, -36, 18) + leaf(-hw - 12, -52, -8) + leaf(-hw - 6, -68, 36);
    return s;
  }

  /* 极小远景檐子。origin 在轿足着点。只作点缀，不要当主物，她绝不坐进轿里。长杠是辨认关键。 */
  function faintSedan(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'fs' + uid;
    var body = c.lg(id + 'b', 0, 0, 1, 0, [[0, '#F0E0C4'], [0.5, '#D4B896'], [1, '#B0906A']]);
    var roof = c.lg(id + 'r', 0, 0, 0, 1, [[0, '#8A9FB5'], [1, '#5A6A78']]);
    var s = '';
    var op = opt.opacity == null ? 0.72 : opt.opacity;
    s += '<g opacity="' + op + '">';
    if (!opt.noShadow) s += shadow(0, 1.2, 16, 1.6, 0.08);
    /* 长抬杠，明显长过轿厢 */
    s += '<path d="M-28 -8 L28 -8" stroke="#7A5C3A" stroke-width="1.25" stroke-linecap="round"/>';
    s += '<path d="M-28 -8.4 L28 -8.4" stroke="#E8D2AA" stroke-width="0.35" opacity="0.5"/>';
    /* 短足 */
    s += '<path d="M-7 0 L-7 -5 M7 0 L7 -5" stroke="#7A5C3A" stroke-width="1.1" stroke-linecap="round"/>';
    /* 轿厢，不开门、不画人；两侧垂帷，避免画成小屋 */
    s += '<path d="M-9  -1 L9 -1 L9 -14 L-9 -14 Z" fill="' + body + '" stroke="#8A6E4E" stroke-width="0.55"/>';
    s += '<path d="M-8 -14 L-8 -9 M8 -14 L8 -9 M-4 -14 L-4 -10 M4 -14 L4 -10" stroke="#C996A0" stroke-width="1.05" stroke-linecap="round"/>';
    s += '<path d="M-13 -14 L0 -20.5 L13 -14 Z" fill="' + roof + '" stroke="#4A5A68" stroke-width="0.5" stroke-linejoin="round"/>';
    s += '<path d="M-8 -15.2 Q0 -18.8 8 -15.2" fill="none" stroke="#C9D5E4" stroke-width="0.35" opacity="0.55"/>';
    s += '</g>';
    return s;
  }

  /* 鼓吹点缀：侧向小鼓与一小旗。origin 在鼓座着点。勿喧宾，不要西洋铜管。 */
  function drumFlag(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'df' + uid;
    var drum = c.lg(id + 'd', 0, 0, 1, 0, [[0, '#E8C4A0'], [0.45, '#C4966A'], [1, '#8A5E3A']]);
    var skin = c.lg(id + 's', 0, 0, 1, 0, [[0, '#FFF8EC'], [1, '#E0D0A8']]);
    var s = '';
    if (!opt.noShadow) s += shadow(3, 2, 16, 2.2, 0.1);
    /* 小架 */
    s += '<path d="M-6 0 L-5 -3.5 L11 -3.5 L12 0" fill="none" stroke="#7A5C3A" stroke-width="1.15" stroke-linecap="round"/>';
    /* 侧向桶鼓：左面鼓皮为椭圆，桶身向右 */
    s += '<path d="M1 -16 C8 -16 13 -13 13 -8 C13 -3 8 0 1 0 C-1 0 -2 -3 -2 -8 C-2 -13 -1 -16 1 -16 Z" fill="' + drum + '" stroke="#6A4A32" stroke-width="0.65"/>';
    s += '<ellipse cx="0" cy="-8" rx="5.4" ry="8.1" fill="' + skin + '" stroke="#8A6E4E" stroke-width="0.65"/>';
    s += '<ellipse cx="0" cy="-8" rx="3.6" ry="5.6" fill="none" stroke="#C4A06A" stroke-width="0.35"/>';
    var k, a, px, py;
    for (k = 0; k < 8; k++) {
      a = (k * 45) * Math.PI / 180;
      px = r1(Math.cos(a) * 4.6);
      py = r1(-8 + Math.sin(a) * 7.0);
      s += '<circle cx="' + px + '" cy="' + py + '" r="0.55" fill="#8A6E4E"/>';
    }
    s += '<path d="M-2.4 -12.4 Q-1 -9 -2.2 -5.2" fill="none" stroke="#FFFFFF" stroke-width="0.55" opacity="0.55" stroke-linecap="round"/>';
    /* 旗杆与小旗，斜在鼓后，略大一些才认得出来 */
    s += '<path d="M10 -2 L16 -30" stroke="#6A5238" stroke-width="1.1" stroke-linecap="round"/>';
    s += '<path d="M16.2 -29.6 L26.5 -27.2 L24.2 -20.4 L16.4 -23.6 Z" fill="#C996A0" stroke="#A07078" stroke-width="0.45"/>';
    s += '<path d="M17.4 -28.2 L24.4 -26.2" stroke="#F8E0E0" stroke-width="0.4" opacity="0.7"/>';
    return s;
  }

  window.GUINING = {
    parts: {
      paleAutumnSun: paleAutumnSun,
      lowTable: lowTable,
      gourd: gourd,
      dateDish: dateDish,
      youmiCake: youmiCake,
      foodBox: foodBox,
      giftBox: giftBox,
      silkBolt: silkBolt,
      ornamentBox: ornamentBox,
      courtyardGate: courtyardGate,
      faintSedan: faintSedan,
      drumFlag: drumFlag
    }
  };
})();
