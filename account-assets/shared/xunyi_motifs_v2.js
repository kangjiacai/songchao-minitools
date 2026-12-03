/* 宋朝姑娘·熏衣器物（精细版 v2）——No.35 熏衣篇。
 * 依赖 wine_motifs_v2.js（WINE.ctx / blossom / fall / disc）。
 * 着地点 (0,0)，向上为负 y。opt.noShadow 可关影。
 * 形制为文献与宋画意绘，非文物复原。
 * 熏笼是竹（或藤）编圆罩/半球罩，盖在陶炉或铜汤炉之上，衣裳摊在笼顶。
 * 不是清宫铜罩珐琅熏笼，不是《红楼梦》式铜火盆罩，不是铁火车暖床，
 * 不是电热烘衣机，不是现代衣架烘干机，不是香炉本身。
 * 摊衣是宋意褙子或褶裙；香饼是手工小圆饼（软炭色，略见植物纤维）；
 * 银碟是薄浅小碟；沸汤是陶碗/瓯。轻烟要薄、透、少量。
 */
(function () {
  var W = window.WINE, INK = "#3E4852", ROSE = "#C996A0", BLUSH = "#ECCECE", GOLD = "#D6AA78";
  var WOOD = "#8A6E4E", BAMBOO = "#7A5C3A";
  var uid = 0;
  function r1(n) { return Math.round(n * 100) / 100; }
  function shadow(cx, cy, rx, ry, op) {
    return "<ellipse cx=\"" + cx + "\" cy=\"" + cy + "\" rx=\"" + rx + "\" ry=\"" + ry + "\" fill=\"" + INK + "\" opacity=\"" + (op || 0.11) + "\"/>";
  }

  /* 薄热汽。起点 (x,y)，向上走 h。白、透、少量，不要浓黑工业烟。 */
  function faintSteam(x, y, h, w) {
    h = h || 16; w = w || 4.5;
    var d = "M" + r1(x) + " " + r1(y) + " C " + r1(x - w) + " " + r1(y - h * 0.3) + " " + r1(x + w) + " " + r1(y - h * 0.62) + " " + r1(x) + " " + r1(y - h);
    return "<path d=\"" + d + "\" fill=\"none\" stroke=\"#E8DDD0\" stroke-width=\"2.8\" stroke-opacity=\"0.38\" stroke-linecap=\"round\"/>" +
      "<path d=\"" + d + "\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.6\" stroke-opacity=\"0.82\" stroke-linecap=\"round\"/>";
  }

  /* 极淡香烟。更细、略偏气灰蓝，仍要薄透，不要烟柱。 */
  function faintSmoke(x, y, h, w) {
    h = h || 18; w = w || 3.2;
    var d = "M" + r1(x) + " " + r1(y) + " C " + r1(x - w) + " " + r1(y - h * 0.22) + " " + r1(x + w * 1.25) + " " + r1(y - h * 0.52) + " " + r1(x - w * 0.35) + " " + r1(y - h);
    return "<path d=\"" + d + "\" fill=\"none\" stroke=\"#C8D0D4\" stroke-width=\"2.1\" stroke-opacity=\"0.28\" stroke-linecap=\"round\"/>" +
      "<path d=\"" + d + "\" fill=\"none\" stroke=\"#E8EEF0\" stroke-width=\"1.15\" stroke-opacity=\"0.55\" stroke-linecap=\"round\"/>";
  }
  /* 柔亮窗格。origin 在窗框下沿中央。不要夜月、不要黑夜。opt.dusk 则窗光略偏暮色暖光，仍不是黑夜。 */
  function softWindow(c, opt) {
    opt = opt || {};
    uid++;
    var id = "sw" + uid;
    var dusk = !!opt.dusk;
    var frame = c.lg(id + "f", 0, 0, 1, 0, [[0, "#E4C898"], [0.5, "#C4A06A"], [1, "#8A6E4E"]]);
    var pane = dusk
      ? c.rg(id + "p", "55%", "30%", "82%", [[0, "#FFF6E4", 0.96], [0.45, "#F0D8B0", 0.88], [1, "#D8B890", 0.72]])
      : c.rg(id + "p", "55%", "28%", "80%", [[0, "#FFFDF8", 0.96], [0.4, "#F4EEDC", 0.86], [1, "#E2D8C4", 0.7]]);
    var glow = dusk
      ? c.rg(id + "g", "50%", "50%", "75%", [[0, "#F3D6A0", 0.28], [1, "#E8C898", 0]])
      : c.rg(id + "g", "50%", "50%", "75%", [[0, "#FFF8E8", 0.32], [1, "#F0E6D0", 0]]);
    var w = opt.w || 52, h = opt.h || 70;
    var hw = w / 2;
    var s = "";
    if (!opt.noShadow) s += shadow(0, 2, hw * 0.7, 2.2, 0.08);
    s += "<ellipse cx=\"0\" cy=\"" + r1(-h * 0.55) + "\" rx=\"" + r1(hw + 10) + "\" ry=\"" + r1(h * 0.58) + "\" fill=\"" + glow + "\"/>";
    s += "<rect x=\"" + (-hw) + "\" y=\"" + (-h) + "\" width=\"" + w + "\" height=\"" + h + "\" rx=\"2.2\" fill=\"" + pane + "\" stroke=\"" + WOOD + "\" stroke-width=\"1.6\"/>";
    s += "<rect x=\"" + (-hw + 2.4) + "\" y=\"" + (-h + 2.4) + "\" width=\"" + (w - 4.8) + "\" height=\"" + (h - 4.8) + "\" fill=\"none\" stroke=\"#C4A06A\" stroke-width=\"0.7\"/>";
    var cols = opt.cols || 3, rows = opt.rows || 4;
    var i, x, y;
    var inL = -hw + 3.2, inR = hw - 3.2, inT = -h + 3.2, inB = -3.2;
    for (i = 1; i < cols; i++) {
      x = inL + (inR - inL) * (i / cols);
      s += "<path d=\"M" + r1(x) + " " + inT + " L" + r1(x) + " " + inB + "\" stroke=\"#8A6E4E\" stroke-width=\"0.7\" opacity=\"0.85\"/>";
    }
    for (i = 1; i < rows; i++) {
      y = inT + (inB - inT) * (i / rows);
      s += "<path d=\"M" + inL + " " + r1(y) + " L" + inR + " " + r1(y) + "\" stroke=\"#8A6E4E\" stroke-width=\"0.7\" opacity=\"0.85\"/>";
    }
    s += "<rect x=\"" + (-hw) + "\" y=\"" + (-h) + "\" width=\"" + w + "\" height=\"" + h + "\" rx=\"2.2\" fill=\"none\" stroke=\"" + frame + "\" stroke-width=\"1.6\"/>";
    s += "<path d=\"M" + (-hw + 3) + " " + (-h + 6) + " L" + (-hw + 3) + " " + (-8) + "\" stroke=\"#FFF8E8\" stroke-width=\"0.7\" opacity=\"0.55\"/>";
    if (dusk) {
      s += "<rect x=\"" + (-hw + 3) + "\" y=\"" + (-h + 3) + "\" width=\"" + (w - 6) + "\" height=\"" + (h - 8) + "\" rx=\"1.2\" fill=\"#E8B878\" opacity=\"0.08\"/>";
    }
    return s;
  }

  /* 矮案。origin 在足底中央。桌面前沿在 y=-h。 */
  function lowTable(c, opt) {
    opt = opt || {};
    uid++;
    var id = "lt" + uid;
    var Wd = opt.w || 90;
    var D = opt.d || 11;
    var H = opt.h || 16;
    var half = Wd / 2;
    var yF = -H, yB = -H - D;
    var top = c.lg(id + "t", 0, 0, 0, 1, [[0, "#E8D0A8"], [1, "#C4A06A"]]);
    var fr = c.lg(id + "f", 0, 0, 0, 1, [[0, "#B8966B"], [1, "#97774F"]]);
    var s = "";
    if (!opt.noShadow) s += shadow(0, 2.2, half * 0.9, 3.2, 0.1);
    s += "<path d=\"M" + (-half + 16) + " 0 L" + (-half + 18) + " " + yB + "\" stroke=\"#7A5C3A\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M" + (half - 16) + " 0 L" + (half - 18) + " " + yB + "\" stroke=\"#7A5C3A\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M" + (-half + 14) + " " + (-H * 0.42) + " H" + (half - 14) + "\" stroke=\"#7A5C3A\" stroke-width=\"1.25\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M" + (-half) + " " + yB + " L" + half + " " + yB + " L" + (half - 8) + " " + yF + " L" + (-half + 8) + " " + yF + " Z\" fill=\"" + top + "\" stroke=\"#8A6E4E\" stroke-width=\"0.85\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M" + (-half + 12) + " " + (yB + 2) + " L" + (half - 12) + " " + (yB + 2) + "\" stroke=\"#FFF2D6\" stroke-opacity=\"0.55\" stroke-width=\"0.7\"/>";
    s += "<rect x=\"" + (-half + 8) + "\" y=\"" + yF + "\" width=\"" + (Wd - 16) + "\" height=\"4.2\" rx=\"0.7\" fill=\"" + fr + "\" stroke=\"#7A5C3A\" stroke-width=\"0.7\"/>";
    s += "<path d=\"M" + (-half + 16) + " " + (yF + 4.2) + " Q0 " + (yF + 8) + " " + (half - 16) + " " + (yF + 4.2) + "\" fill=\"none\" stroke=\"#7A5C3A\" stroke-width=\"0.9\"/>";
    s += "<path d=\"M" + (-half + 10) + " " + (yF + 3) + " L" + (-half + 9) + " 0\" stroke=\"#8A6E4E\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M" + (half - 10) + " " + (yF + 3) + " L" + (half - 9) + " 0\" stroke=\"#8A6E4E\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M" + (-half + 10.7) + " " + (yF + 3) + " L" + (-half + 9.7) + " 0\" stroke=\"#E8D2AA\" stroke-width=\"0.6\" opacity=\"0.45\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M" + (half - 10.7) + " " + (yF + 3) + " L" + (half - 9.7) + " 0\" stroke=\"#E8D2AA\" stroke-width=\"0.6\" opacity=\"0.45\" stroke-linecap=\"round\"/>";
    return s;
  }
  /* 汤炉：陶或素铜小炉，短足、鼓腹、敞口。origin 在足底中央。不是珐琅炉、不是电炉。 */
  function tangLu(c, opt) {
    opt = opt || {};
    uid++;
    var id = "tl" + uid;
    var body = c.lg(id + "b", 0, 0, 1, 0, [[0, "#D8B898"], [0.4, "#F0DCC4"], [1, "#B08962"]]);
    var rim = c.lg(id + "r", 0, 0, 0, 1, [[0, "#E8D0B0"], [1, "#A07A52"]]);
    var inn = c.lg(id + "i", 0, 0, 0, 1, [[0, "#6A5340"], [1, "#3E3228"]]);
    var s = "";
    var sc = opt.sc || 1;
    function T(x) { return r1(x * sc); }
    if (!opt.noShadow) s += shadow(0, 1.8, T(14), T(2.4), 0.1);
    s += "<path d=\"M" + T(-9.2) + " 0 L" + T(-8.2) + " " + T(-5) + "\" stroke=\"#7A5C3A\" stroke-width=\"" + (1.7 * sc) + "\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M" + T(9.2) + " 0 L" + T(8.2) + " " + T(-5) + "\" stroke=\"#7A5C3A\" stroke-width=\"" + (1.7 * sc) + "\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M" + T(-1.2) + " " + T(-1) + " L" + T(-0.6) + " " + T(-6) + "\" stroke=\"#6A4E32\" stroke-width=\"" + (1.5 * sc) + "\" stroke-linecap=\"round\" opacity=\"0.7\"/>";
    s += "<path d=\"M" + T(-11.5) + " " + T(-5.2) +
      " C" + T(-15) + " " + T(-7) + " " + T(-16) + " " + T(-13) + " " + T(-13.5) + " " + T(-17.2) +
      " L" + T(13.5) + " " + T(-17.2) +
      " C" + T(16) + " " + T(-13) + " " + T(15) + " " + T(-7) + " " + T(11.5) + " " + T(-5.2) +
      " Z\" fill=\"" + body + "\" stroke=\"#8A6E4E\" stroke-width=\"" + (0.85 * sc) + "\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M" + T(-9) + " " + T(-8) + " Q" + T(-6.5) + " " + T(-13.5) + " " + T(-8.2) + " " + T(-16.4) + "\" fill=\"none\" stroke=\"#FFF4E4\" stroke-width=\"" + (1.05 * sc) + "\" opacity=\"0.55\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M" + T(-13) + " " + T(-12.2) + " Q0 " + T(-10.6) + " " + T(13) + " " + T(-12.2) + "\" fill=\"none\" stroke=\"#8A6E4E\" stroke-width=\"" + (0.45 * sc) + "\" opacity=\"0.45\"/>";
    s += "<ellipse cx=\"0\" cy=\"" + T(-17.2) + "\" rx=\"" + T(13.5) + "\" ry=\"" + T(3.3) + "\" fill=\"" + rim + "\" stroke=\"#8A6E4E\" stroke-width=\"" + (0.8 * sc) + "\"/>";
    s += "<ellipse cx=\"0\" cy=\"" + T(-17.6) + "\" rx=\"" + T(11.2) + "\" ry=\"" + T(2.5) + "\" fill=\"" + inn + "\"/>";
    if (opt.ash) {
      s += "<ellipse cx=\"0\" cy=\"" + T(-17.2) + "\" rx=\"" + T(8.4) + "\" ry=\"" + T(1.7) + "\" fill=\"#8A8074\" opacity=\"0.85\"/>";
      s += "<ellipse cx=\"" + T(-2.2) + "\" cy=\"" + T(-17.4) + "\" rx=\"" + T(2.4) + "\" ry=\"" + T(0.7) + "\" fill=\"#C8C0B4\" opacity=\"0.45\"/>";
    }
    return s;
  }

  /* 沸汤瓯。origin 在圈足着地点。清水，不是茶杯马克杯，不是玻璃壶。 */
  function boilingBowl(c, opt) {
    opt = opt || {};
    uid++;
    var id = "bb" + uid;
    var r = opt.r || 12;
    var bodyG = c.lg(id + "b", 0, 0, 1, 0, [[0, "#E4C4A4"], [0.4, "#F3E2D0"], [1, "#C49A72"]]);
    var water = c.lg(id + "w", 0, 0, 0, 1, [[0, "#F7FBFC"], [0.55, "#D8E4E8"], [1, "#B8C8C4"]]);
    var footH = r * 0.2, bodyH = r * 0.72, rimY = -(footH + bodyH);
    var s = "";
    if (!opt.noShadow) s += shadow(0, 1.6, r * 0.72, 2.1, 0.1);
    s += "<path d=\"M" + r1(-r * 0.3) + " 0 L" + r1(-r * 0.26) + " " + r1(-footH) + " L" + r1(r * 0.26) + " " + r1(-footH) + " L" + r1(r * 0.3) + " 0 Z\" fill=\"#D4B090\" stroke=\"#8A5E42\" stroke-width=\"0.65\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M" + r1(-r * 0.32) + " " + r1(-footH) +
      " C" + r1(-r * 0.88) + " " + r1(-footH - bodyH * 0.15) + " " + r1(-r * 1.0) + " " + r1(-footH - bodyH * 0.68) + " " + r1(-r) + " " + r1(rimY) +
      " L" + r1(r) + " " + r1(rimY) +
      " C" + r1(r * 1.0) + " " + r1(-footH - bodyH * 0.68) + " " + r1(r * 0.88) + " " + r1(-footH - bodyH * 0.15) + " " + r1(r * 0.32) + " " + r1(-footH) +
      " Z\" fill=\"" + bodyG + "\" stroke=\"#8A5E42\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M" + r1(-r * 0.58) + " " + r1(-footH - bodyH * 0.22) + " Q" + r1(-r * 0.38) + " " + r1(-footH - bodyH * 0.6) + " " + r1(-r * 0.46) + " " + r1(rimY + 1.6) + "\" fill=\"none\" stroke=\"#FFF4E8\" stroke-width=\"1.1\" stroke-opacity=\"0.65\" stroke-linecap=\"round\"/>";
    s += "<ellipse cx=\"0\" cy=\"" + r1(rimY) + "\" rx=\"" + r1(r) + "\" ry=\"" + r1(r * 0.22) + "\" fill=\"#F0DCC8\" stroke=\"#8A5E42\" stroke-width=\"0.75\"/>";
    s += "<ellipse cx=\"0\" cy=\"" + r1(rimY + r * 0.04) + "\" rx=\"" + r1(r * 0.78) + "\" ry=\"" + r1(r * 0.15) + "\" fill=\"" + water + "\" stroke=\"#8A6E4E\" stroke-width=\"0.3\" stroke-opacity=\"0.4\"/>";
    s += "<path d=\"M" + r1(-r * 0.36) + " " + r1(rimY + r * 0.02) + " Q" + r1(-r * 0.08) + " " + r1(rimY - r * 0.05) + " " + r1(r * 0.2) + " " + r1(rimY + r * 0.03) + "\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"0.65\" opacity=\"0.75\" stroke-linecap=\"round\"/>";
    if (opt.steam !== false) {
      s += faintSteam(-r * 0.28, rimY - 1, r * 1.15, r * 0.22);
      s += faintSteam(r * 0.18, rimY - 0.6, r * 0.95, r * 0.18);
    }
    return s;
  }
  /* 一枚手工香饼。origin 在饼底着点。软炭色，略见植物纤维，不是蜂窝煤或烧烤炭块。 */
  function oneCake(c, id, sc) {
    sc = sc || 1;
    var skin = c.rg(id + "k", "38%", "36%", "70%", [[0, "#6A6258"], [0.45, "#4A4640"], [1, "#2E2C28"]]);
    var s = "<g transform=\"scale(" + sc + ")\">";
    s += "<ellipse cx=\"0\" cy=\"0.55\" rx=\"7.2\" ry=\"1.7\" fill=\"#3A3834\" opacity=\"0.35\"/>";
    s += "<ellipse cx=\"0\" cy=\"-0.7\" rx=\"7.0\" ry=\"2.55\" fill=\"" + skin + "\" stroke=\"#2A2824\" stroke-width=\"0.45\"/>";
    s += "<ellipse cx=\"0\" cy=\"-1.15\" rx=\"5.6\" ry=\"1.55\" fill=\"#5A544C\" opacity=\"0.5\"/>";
    s += "<path d=\"M-4.8 -1.3 C-3.2 -2.1 -1.4 -2.2 0 -1.5 C1.4 -2.2 3.2 -1.9 4.8 -1.1\" fill=\"none\" stroke=\"#7A6E5E\" stroke-width=\"0.4\" opacity=\"0.7\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M-3.2 -0.2 L-1.6 -1.4 M0.8 0.1 L2.2 -1.2 M3.2 -0.3 L4.2 -1.1\" stroke=\"#6A5A48\" stroke-width=\"0.35\" opacity=\"0.65\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M-4.0 0.1 Q-2.2 0.7 -0.4 0.05\" fill=\"none\" stroke=\"#8A7A68\" stroke-width=\"0.3\" opacity=\"0.45\"/>";
    s += "</g>";
    return s;
  }

  /* 香饼。opt.count 1-3，默认 1。origin 在主饼底着点。 */
  function incenseCake(c, opt) {
    opt = opt || {};
    uid++;
    var id = "ck" + uid;
    var n = opt.count == null ? 1 : opt.count;
    var s = "";
    if (!opt.noShadow) {
      if (n >= 3) s += shadow(1.5, 1.6, 12, 2.2, 0.1);
      else if (n === 2) s += shadow(2, 1.5, 10, 2.0, 0.1);
      else s += shadow(0, 1.4, 6.4, 1.8, 0.1);
    }
    if (n >= 3) s += "<g transform=\"translate(-7.2 0.8)\">" + oneCake(c, id + "a", 0.82) + "</g>";
    if (n >= 2) s += "<g transform=\"translate(7.4 0.5)\">" + oneCake(c, id + "b", 0.88) + "</g>";
    s += oneCake(c, id + "m", opt.sc || 1);
    return s;
  }

  /* 薄银碟。origin 在碟底着点。浅、薄、小，不是西式银托盘。opt.withCake 则碟中托一枚香饼。 */
  function silverDish(c, opt) {
    opt = opt || {};
    uid++;
    var id = "sd" + uid;
    var dish = c.lg(id + "s", 0, 0, 0, 1, [[0, "#F4F6F7"], [0.4, "#D8DEE2"], [1, "#A8B0B6"]]);
    var s = "";
    if (!opt.noShadow) s += shadow(0, 1.5, 13, 2.0, 0.1);
    s += "<ellipse cx=\"0\" cy=\"0\" rx=\"16.5\" ry=\"3.2\" fill=\"" + dish + "\" stroke=\"#8A9298\" stroke-width=\"0.55\"/>";
    s += "<ellipse cx=\"0\" cy=\"-0.55\" rx=\"14.2\" ry=\"2.25\" fill=\"#EEF1F3\" stroke=\"#9AA2A8\" stroke-width=\"0.35\"/>";
    s += "<ellipse cx=\"0\" cy=\"-0.7\" rx=\"12.4\" ry=\"1.55\" fill=\"none\" stroke=\"#C8D0D4\" stroke-width=\"0.3\" opacity=\"0.8\"/>";
    s += "<path d=\"M-9.4 -0.25 Q-3.8 -1.5 2.0 -0.45\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"0.7\" opacity=\"0.85\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M10.2 -0.15 Q11.6 0.35 10.6 0.95\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"0.45\" opacity=\"0.7\" stroke-linecap=\"round\"/>";
    if (opt.withCake) s += "<g transform=\"translate(0 -1.15) scale(0.52)\">" + incenseCake(c, { noShadow: true }) + "</g>";
    return s;
  }

  /* 摊在笼顶的褙子。origin 在衣料覆于笼顶的顶点，向下为正 y。宋意衣褶，不是 T 恤或西服。 */
  function drapedRobe(c, opt) {
    opt = opt || {};
    uid++;
    var id = "dr" + uid;
    var tone = opt.tone || "rose";
    var fill, stroke, fold, hi, sash;
    if (tone === "cel") {
      fill = c.lg(id + "f", 0, 0, 0, 1, [[0, "#E4F0EC"], [0.45, "#B8D0C8"], [1, "#7A9A94"]]);
      stroke = "#5D7F7B"; fold = "#6A8A84"; hi = "#F4FAF8"; sash = ROSE;
    } else if (tone === "cream") {
      fill = c.lg(id + "f", 0, 0, 0, 1, [[0, "#FFF8EE"], [0.45, "#F0E2CC"], [1, "#D4C0A0"]]);
      stroke = "#A08A6A"; fold = "#C4B090"; hi = "#FFFDF8"; sash = ROSE;
    } else {
      fill = c.lg(id + "f", 0, 0, 0, 1, [[0, "#F8E6E4"], [0.45, "#E2C0BC"], [1, "#C996A0"]]);
      stroke = "#A07078"; fold = "#B0848A"; hi = "#FFF4F2"; sash = "#D6AA78";
    }
    var s = "";
    /* 衣料不对称地摊覆在圆顶上：左侧堆得更高，右侧更薄，避免左右对称的「小人坐在笼上」。
       褶是斜向/堆叠的布纹，绝不画拱起的笑嘴线或居中腰带。 */
    s += "<path d=\"M-17 -3 C-24 0 -27 8 -23 17 C-16 14 -6 11 3 12 C12 13 20 16 24 15 C27 8 22 1 14 -2 C6 -4.6 -8 -5.2 -17 -3 Z\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"0.7\" stroke-linejoin=\"round\"/>";
    /* 左袖空垂较长，右袖更短并收进一点，像摊开的广袖而不是一双胳膊 */
    s += "<path d=\"M-22 4 C-31 8 -33 18 -29 30 C-24 31.5 -18 24 -16 16 C-17 10 -19 6 -22 4 Z\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"0.65\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M18 5 C24 7 26 13 24 20 C20 21.5 16 17 15 12 C16 8 17 6 18 5 Z\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"0.65\" stroke-linejoin=\"round\"/>";
    /* 偏在左上的交领折边，打破「脸」的居中感 */
    s += "<path d=\"M-8 -2.2 L-1 6 L4 -1.4\" fill=\"none\" stroke=\"" + fold + "\" stroke-width=\"0.7\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M-7.2 -1.6 L-0.6 4.8\" fill=\"none\" stroke=\"" + hi + "\" stroke-width=\"0.55\" opacity=\"0.75\" stroke-linecap=\"round\"/>";
    /* 斜向衣褶，不要左右对称的拱线 */
    s += "<path d=\"M-12 3 Q-6 8 2 7\" fill=\"none\" stroke=\"" + fold + "\" stroke-width=\"0.5\" opacity=\"0.8\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M-4 8 Q6 11 14 7\" fill=\"none\" stroke=\"" + fold + "\" stroke-width=\"0.45\" opacity=\"0.7\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M-18 8 Q-14 16 -8 15\" fill=\"none\" stroke=\"" + hi + "\" stroke-width=\"0.55\" opacity=\"0.7\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M10 4 Q16 9 20 8\" fill=\"none\" stroke=\"" + hi + "\" stroke-width=\"0.5\" opacity=\"0.65\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M-14 -1.4 Q-4 -3.2 8 -0.6\" fill=\"none\" stroke=\"" + hi + "\" stroke-width=\"0.7\" opacity=\"0.6\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M-28.4 28.6 Q-24 31.2 -19.6 28.2\" fill=\"none\" stroke=\"" + fold + "\" stroke-width=\"0.5\" opacity=\"0.75\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M23.6 18.8 Q21 21.2 17.2 19\" fill=\"none\" stroke=\"" + fold + "\" stroke-width=\"0.5\" opacity=\"0.75\" stroke-linecap=\"round\"/>";
    return s;
  }

  /* 竹编熏笼罩在汤炉上。origin 在汤炉足底中央。
   * opt.drape 笼顶覆衣；opt.drapeTone: rose | cel | cream
   * opt.mode: steam（下可见沸汤瓯、薄热汽，不画燃烧香饼）
   *           burn（汤炉中香饼与薄银碟，极淡香烟）
   *           idle（炉火已收敛，可仍覆衣或空笼）
   */
  function xunLong(c, opt) {
    opt = opt || {};
    uid++;
    var id = "xl" + uid;
    var mode = opt.mode || "idle";
    var drape = !!opt.drape;
    var tone = opt.drapeTone || "rose";
    var rimY = -16.4, topY = -54, rx = 23.5;
    var bam = c.lg(id + "b", 0, 0, 1, 0, [[0, "#EED9B0"], [0.4, "#D4B07A"], [1, "#A88858"]]);
    var bamD = c.lg(id + "d", 0, 0, 0, 1, [[0, "#C4A06A"], [1, "#8A6E4E"]]);
    var s = "";
    if (!opt.noShadow) s += shadow(0, 2.2, 22, 3.2, 0.11);

    s += tangLu(c, { noShadow: true });

    /* 沸汤瓯改在笼前沿之后再画，避免被笼身挡住 */
    if (mode === "burn" || opt.showCake) {
      if (opt.showDish !== false) {
        s += "<g transform=\"translate(0 -16.2) scale(0.62)\">" + silverDish(c, { noShadow: true }) + "</g>";
        s += "<g transform=\"translate(0 -18.4) scale(0.58)\">" + incenseCake(c, { noShadow: true }) + "</g>";
      } else {
        s += "<g transform=\"translate(0 -18.2) scale(0.62)\">" + incenseCake(c, { noShadow: true }) + "</g>";
      }
    }
    if (mode === "idle" && opt.ash !== false) {
      s += "<ellipse cx=\"0\" cy=\"-17.4\" rx=\"6.2\" ry=\"1.4\" fill=\"#8A8074\" opacity=\"0.55\"/>";
    }

    var dome = "M" + (-rx) + " " + rimY +
      " C" + (-rx) + " " + (rimY - 10) + " " + (-rx * 0.92) + " " + (topY + 18) + " 0 " + topY +
      " C" + (rx * 0.92) + " " + (topY + 18) + " " + rx + " " + (rimY - 10) + " " + rx + " " + rimY +
      " C" + (rx * 0.6) + " " + (rimY + 3.6) + " " + (-rx * 0.6) + " " + (rimY + 3.6) + " " + (-rx) + " " + rimY + " Z";
    var clip = c.raw(id + "cl", "<clipPath id=\"" + c.p + id + "cl\"><path d=\"" + dome + "\"/></clipPath>");
    s += "<path d=\"" + dome + "\" fill=\"" + bam + "\" stroke=\"#8A6E4E\" stroke-width=\"0.85\" stroke-linejoin=\"round\"/>";
    var weave = "", i, y, x, t, rr, ry;
    var hoops = [0.16, 0.34, 0.52, 0.7, 0.86];
    for (i = 0; i < hoops.length; i++) {
      t = hoops[i];
      y = topY + (rimY - topY) * t;
      rr = rx * (0.28 + 0.72 * Math.pow(t, 0.85));
      ry = 2.1 + 2.4 * t;
      weave += "<ellipse cx=\"0\" cy=\"" + r1(y) + "\" rx=\"" + r1(rr) + "\" ry=\"" + r1(ry) + "\" fill=\"none\" stroke=\"#8A6E4E\" stroke-width=\"0.7\" opacity=\"0.72\"/>";
      weave += "<ellipse cx=\"0\" cy=\"" + r1(y - 0.45) + "\" rx=\"" + r1(rr * 0.98) + "\" ry=\"" + r1(ry * 0.9) + "\" fill=\"none\" stroke=\"#F3E2C4\" stroke-width=\"0.35\" opacity=\"0.45\"/>";
    }
    for (i = -6; i <= 6; i++) {
      x = i * (rx / 6.4);
      weave += "<path d=\"M" + r1(x * 0.22) + " " + (topY + 3) + " Q" + r1(x * 0.7) + " " + r1((topY + rimY) / 2) + " " + r1(x) + " " + rimY + "\" fill=\"none\" stroke=\"#7A5C3A\" stroke-width=\"0.55\" opacity=\"0.55\"/>";
    }
    for (i = -4; i <= 5; i++) {
      weave += "<path d=\"M" + r1(-rx + 2 + i * 7) + " " + (rimY - 1) + " Q" + r1(i * 4) + " " + r1((topY + rimY) * 0.5) + " " + r1(rx - 4 - i * 3) + " " + (topY + 8) + "\" fill=\"none\" stroke=\"#9A7A52\" stroke-width=\"0.35\" opacity=\"0.4\"/>";
    }
    s += "<g clip-path=\"" + clip + "\">" + weave + "</g>";
    s += "<path d=\"M" + (-rx + 3) + " " + (rimY - 6) + " Q" + (-rx + 8) + " " + (topY + 20) + " " + (-8) + " " + (topY + 6) + "\" fill=\"none\" stroke=\"#FFF6E4\" stroke-width=\"1.2\" opacity=\"0.4\" stroke-linecap=\"round\"/>";
    s += "<ellipse cx=\"0\" cy=\"" + rimY + "\" rx=\"" + rx + "\" ry=\"4.0\" fill=\"none\" stroke=\"#8A6E4E\" stroke-width=\"1.35\"/>";
    s += "<path d=\"M" + (-rx) + " " + rimY + " C" + (-rx * 0.55) + " " + (rimY + 4.2) + " " + (rx * 0.55) + " " + (rimY + 4.2) + " " + rx + " " + rimY + "\" fill=\"none\" stroke=\"" + bamD + "\" stroke-width=\"2.15\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M" + (-rx + 2) + " " + (rimY + 0.2) + " C" + (-rx * 0.5) + " " + (rimY + 3.3) + " " + (rx * 0.5) + " " + (rimY + 3.3) + " " + (rx - 2) + " " + (rimY + 0.2) + "\" fill=\"none\" stroke=\"#F3E2C4\" stroke-width=\"0.55\" opacity=\"0.55\"/>";
    if (!drape) {
      s += "<ellipse cx=\"0\" cy=\"" + (topY + 1.2) + "\" rx=\"2.4\" ry=\"1.3\" fill=\"#C4A06A\" stroke=\"#7A5C3A\" stroke-width=\"0.5\"/>";
      s += "<path d=\"M0 " + (topY + 0.2) + " C2 " + (topY - 4) + " -2 " + (topY - 5.5) + " 0.4 " + (topY - 6.2) + "\" fill=\"none\" stroke=\"#7A5C3A\" stroke-width=\"0.9\" stroke-linecap=\"round\"/>";
    }

    if (mode === "steam" || opt.showBowl) {
      s += "<g transform=\"translate(0 0.8) scale(0.95)\">" + boilingBowl(c, { noShadow: true, steam: false, r: 12 }) + "</g>";
    }
    if (drape) {
      s += "<g transform=\"translate(0 " + (topY + 2) + ")\">" + drapedRobe(c, { tone: tone }) + "</g>";
    }

    if (mode === "steam" || opt.steam) {
      /* 热汽从笼下沸汤瓯和笼侧升起，不要从覆衣「胸口」正中冒出两道，以免看成五官 */
      s += faintSteam(-11, 1.2, 16, 3.6);
      s += faintSteam(10, 0.4, 13, 3.0);
      s += faintSteam(-22, drape ? topY + 20 : rimY - 6, 11, 2.8);
    }
    if (mode === "burn" || opt.smoke) {
      s += faintSmoke(-3, drape ? topY + 12 : topY + 2, 18, 3.0);
      s += faintSmoke(5, drape ? topY + 10 : topY + 1, 15, 2.6);
    }
    return s;
  }
  /* 挂在衣架横杆上的褙子。origin 在杆上挂点，衣身向下为正 y。 */
  function hangingRobe(c, opt) {
    opt = opt || {};
    uid++;
    var id = "hr" + uid;
    var tone = opt.tone || "cel";
    var fill, stroke, fold, hi, sash;
    if (tone === "rose") {
      fill = c.lg(id + "f", 0, 0, 0, 1, [[0, "#F8E6E4"], [0.5, "#E2C0BC"], [1, "#C996A0"]]);
      stroke = "#A07078"; fold = "#B0848A"; hi = "#FFF4F2"; sash = "#D6AA78";
    } else if (tone === "cream") {
      fill = c.lg(id + "f", 0, 0, 0, 1, [[0, "#FFF8EE"], [0.5, "#F0E2CC"], [1, "#D4C0A0"]]);
      stroke = "#A08A6A"; fold = "#C4B090"; hi = "#FFFDF8"; sash = ROSE;
    } else {
      fill = c.lg(id + "f", 0, 0, 0, 1, [[0, "#E8F2EE"], [0.5, "#B8D0C8"], [1, "#7A9A94"]]);
      stroke = "#5D7F7B"; fold = "#6A8A84"; hi = "#F4FAF8"; sash = ROSE;
    }
    var s = "";
    /* 交领略偏左、衣身较长；腰带改成一侧垂下的结，不要横贯胸前的「嘴」。 */
    s += "<path d=\"M-11 1 C-14 12 -15 24 -13.5 42 L14 42 C15 24 13.5 12 10.5 1 L4.8 1 L-1.5 20 L-5.8 1 Z\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"0.7\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M-5.8 1 L-1.5 20 L4.8 1\" fill=\"none\" stroke=\"" + fold + "\" stroke-width=\"0.55\"/>";
    s += "<path d=\"M-5.2 2.2 L-1.5 16\" fill=\"none\" stroke=\"" + hi + "\" stroke-width=\"0.5\" opacity=\"0.7\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M-11 6 C-21 9 -24 18 -21 29 C-16 25 -13 14 -11 8 Z\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"0.65\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M10.5 6 C19 8 22 16 20 28 C16 24 13 14 10.5 8 Z\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"0.65\" stroke-linejoin=\"round\"/>";
    /* 结只在左侧腰际垂下 */
    s += "<path d=\"M-6 24 C-8.4 23.2 -8.6 26.6 -6.2 26.2 C-3.8 26.6 -3.6 23.2 -6 24 Z\" fill=\"" + sash + "\" stroke=\"" + sash + "\" stroke-width=\"0.3\"/>";
    s += "<path d=\"M-6 26.1 L-6.6 32 M-6 26.1 L-5.2 31.4\" stroke=\"" + sash + "\" stroke-width=\"0.7\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M-8 33 Q1 31 10 34\" fill=\"none\" stroke=\"" + hi + "\" stroke-width=\"0.5\" opacity=\"0.6\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M-9 42 Q-7 38.5 -5 42 M1 42 Q2.4 38.2 4 42 M8 42 Q9.4 39 11 42\" fill=\"none\" stroke=\"" + fold + "\" stroke-width=\"0.4\" opacity=\"0.7\"/>";
    return s;
  }

  /* 宋意木衣架（衣桁）。origin 在足底中央。云头横杆要宽过衣身，不是现代铁丝衣架或烘干机。opt.robe 则挂一件褙子。 */
  function clothesRack(c, opt) {
    opt = opt || {};
    uid++;
    var id = "cr" + uid;
    var wood = c.lg(id + "w", 0, 0, 1, 0, [[0, "#E8D0A8"], [0.5, "#C4A06A"], [1, "#8A6E4E"]]);
    var s = "";
    var barY = -56;
    if (!opt.noShadow) s += shadow(0, 2, 22, 2.4, 0.1);
    /* 两足、横枨与立柱，架子明显宽过挂衣，避免柱子看起来像袖管 */
    s += "<path d=\"M-22 0 L-18 0 L-19 " + barY + "\" stroke=\"#7A5C3A\" stroke-width=\"1.7\" stroke-linecap=\"round\" fill=\"none\"/>";
    s += "<path d=\"M22 0 L18 0 L19 " + barY + "\" stroke=\"#7A5C3A\" stroke-width=\"1.7\" stroke-linecap=\"round\" fill=\"none\"/>";
    s += "<path d=\"M-18 -8 H18\" stroke=\"#7A5C3A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M-19.5 -1 L-18.2 " + (barY + 2) + "\" stroke=\"#E8D2AA\" stroke-width=\"0.45\" opacity=\"0.5\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M19.5 -1 L18.2 " + (barY + 2) + "\" stroke=\"#E8D2AA\" stroke-width=\"0.45\" opacity=\"0.5\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M-26 " + barY + " L26 " + barY + "\" stroke=\"" + wood + "\" stroke-width=\"2.15\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M-25 " + (barY - 0.6) + " L25 " + (barY - 0.6) + "\" stroke=\"#F3E2C4\" stroke-width=\"0.5\" opacity=\"0.6\"/>";
    function cloud(x, flip) {
      var f = flip ? -1 : 1;
      return "<path d=\"M" + x + " " + barY + " C" + (x + f * 3) + " " + (barY - 3.4) + " " + (x + f * 6.5) + " " + (barY - 2.2) + " " + (x + f * 6.2) + " " + (barY + 0.6) + " C" + (x + f * 4.2) + " " + (barY + 2.4) + " " + (x + f * 1.6) + " " + (barY + 1.6) + " " + x + " " + barY + " Z\" fill=\"" + wood + "\" stroke=\"#7A5C3A\" stroke-width=\"0.55\"/>";
    }
    s += cloud(-26, 1) + cloud(26, -1);
    if (opt.robe) {
      s += "<g transform=\"translate(0 " + barY + ")\">" + hangingRobe(c, { tone: opt.tone || "cel" }) + "</g>";
    }
    return s;
  }

  /* 叠好的衣裳。origin 在叠衣着案点。2-3 层，有真实折边，不是纸板。 */
  function foldedRobes(c, opt) {
    opt = opt || {};
    uid++;
    var id = "fd" + uid;
    var n = opt.count == null ? 3 : opt.count;
    var layers = [
      c.lg(id + "a", 0, 0, 0, 1, [[0, "#E4F0EC"], [1, "#8AAAA4"]]),
      c.lg(id + "b", 0, 0, 0, 1, [[0, "#F8E6E4"], [1, "#C996A0"]]),
      c.lg(id + "c", 0, 0, 0, 1, [[0, "#FFF8EE"], [1, "#D4C0A0"]])
    ];
    var strokes = ["#5D7F7B", "#A07078", "#A08A6A"];
    var s = "";
    if (!opt.noShadow) s += shadow(0, 1.8, 16, 2.4, 0.1);
    function layer(y, w, fill, st, dx) {
      var hw = w / 2;
      var o = "<path d=\"M" + (-hw + dx) + " " + y + " Q" + dx + " " + (y + 1.4) + " " + (hw + dx) + " " + y + " L" + (hw + dx - 1.2) + " " + (y - 6.4) + " Q" + dx + " " + (y - 7.6) + " " + (-hw + dx + 1.2) + " " + (y - 6.4) + " Z\" fill=\"" + fill + "\" stroke=\"" + st + "\" stroke-width=\"0.65\" stroke-linejoin=\"round\"/>";
      o += "<path d=\"M" + (-hw + dx + 3) + " " + (y - 5.2) + " Q" + dx + " " + (y - 6.2) + " " + (hw + dx - 3) + " " + (y - 5.2) + "\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"0.5\" opacity=\"0.55\"/>";
      o += "<path d=\"M" + (dx - 6) + " " + (y - 6.4) + " Q" + (dx - 1) + " " + (y - 8.4) + " " + (dx + 6) + " " + (y - 6.6) + "\" fill=\"none\" stroke=\"" + st + "\" stroke-width=\"0.55\" opacity=\"0.75\" stroke-linecap=\"round\"/>";
      o += "<path d=\"M" + (hw + dx - 2) + " " + (y - 2) + " Q" + (hw + dx + 3.5) + " " + (y - 3.2) + " " + (hw + dx - 1) + " " + (y - 5) + "\" fill=\"none\" stroke=\"" + st + "\" stroke-width=\"0.45\" opacity=\"0.7\"/>";
      return o;
    }
    if (n >= 3) s += layer(0, 32, layers[0], strokes[0], -1.0);
    if (n >= 2) s += layer(n >= 3 ? -5.6 : 0, 30, layers[1], strokes[1], 0.7);
    s += layer(n >= 3 ? -11.2 : (n >= 2 ? -5.6 : 0), 28, layers[2], strokes[2], 0);
    return s;
  }

  window.XUNYI = {
    parts: {
      faintSteam: faintSteam,
      faintSmoke: faintSmoke,
      softWindow: softWindow,
      lowTable: lowTable,
      tangLu: tangLu,
      boilingBowl: boilingBowl,
      incenseCake: incenseCake,
      silverDish: silverDish,
      drapedRobe: drapedRobe,
      xunLong: xunLong,
      hangingRobe: hangingRobe,
      clothesRack: clothesRack,
      foldedRobes: foldedRobes
    }
  };
})();
