/* 宋朝姑娘·装绵器物（精细版 v2）——No.37 天冷装绵篇。
 * 依赖 wine_motifs_v2.js（WINE.ctx / blossom / fall / disc）。
 * 着地点 (0,0)，向上为负 y。opt.noShadow 可关影。
 * 形制为文献与宋画意绘，非文物复原，尤其不是黄昇墓某件衣服的标本复制。
 * 衣裳是宋意生活服饰：对襟或交领短袄、直领，衣身可略膨胀以示装绵。
 * 不是汉唐深衣大袖展陈，不是明清马褂，不是现代棉服连帽衫。
 * 丝绵是白色或浅象牙色的片状/絮状丝绵，有纤维拉丝；
 * 不是带壳棉桃、不是膨胀塑料棉、不是棉花田。
 * 单衣薄、可略透；夹衣表里两层、中间无絮；绵衣明显更厚，剖面可见表–绵–里。
 * 丝绵裤合裆示意，不要画开裆。针线只放筐内或桌上。
 */
(function () {
  var W = window.WINE, INK = "#3E4852", ROSE = "#C996A0", BLUSH = "#ECCECE", GOLD = "#D6AA78";
  var WOOD = "#8A6E4E", BAMBOO = "#7A5C3A";
  var uid = 0;
  function r1(n) { return Math.round(n * 100) / 100; }
  function shadow(cx, cy, rx, ry, op) {
    return "<ellipse cx=\"" + cx + "\" cy=\"" + cy + "\" rx=\"" + rx + "\" ry=\"" + ry + "\" fill=\"" + INK + "\" opacity=\"" + (op || 0.11) + "\"/>";
  }

  function toneOf(c, id, tone) {
    if (tone === "brown") {
      return {
        body: c.lg(id + "b", 0, 0, 1, 0, [[0, "#E4C898"], [0.4, "#C4A070"], [1, "#8E6A42"]]),
        stroke: "#6A4A2A",
        hi: "#F4E4C4",
        lining: "#F3E6D0",
        linStroke: "#B89A70",
        collar: "#A07848"
      };
    }
    if (tone === "pale") {
      return {
        body: c.lg(id + "b", 0, 0, 1, 0, [[0, "#F6F0E4"], [0.45, "#E8E0D2"], [1, "#D0C4B0"]]),
        stroke: "#8A7A66",
        hi: "#FFFaf2",
        lining: "#F7F2EA",
        linStroke: "#C4B8A4",
        collar: "#D8CCB8"
      };
    }
    if (tone === "dusk") {
      return {
        body: c.lg(id + "b", 0, 0, 1, 0, [[0, "#C8B4A4"], [0.4, "#A89080"], [1, "#7A6458"]]),
        stroke: "#5A463C",
        hi: "#E4D4C4",
        lining: "#E8D8C4",
        linStroke: "#A08068",
        collar: "#8A7060"
      };
    }
    /* 默认：绢褐 / 微暖豆沙，像旧绢或丝绵衣色 */
    return {
      body: c.lg(id + "b", 0, 0, 1, 0, [[0, "#E2C8BE"], [0.4, "#C9A9A5"], [1, "#9A7A72"]]),
      stroke: "#6E524C",
      hi: "#F4E4DC",
      lining: "#F3E6D4",
      linStroke: "#B8947C",
      collar: "#A07870"
    };
  }

  /* 廊下/闺房地面带，暖奶油，不是黑夜，也不是霜白院地。origin 的 y 为带面上沿。 */
  function courtyardFloor(c, y) {
    uid++;
    var id = "cf" + uid;
    var fl = c.lg(id, 0, 0, 0, 1, [[0, "#F3EBE0"], [1, "#E2D6C6"]]);
    return "<path d=\"M6 " + y + " C80 " + (y - 8) + " 200 " + (y - 8) + " 294 " + y + " L294 " + (y + 28) + " L6 " + (y + 28) + " Z\" fill=\"" + fl + "\" opacity=\"0.9\"/>" +
      "<path d=\"M20 " + (y + 8) + " Q150 " + (y + 4) + " 280 " + (y + 8) + "\" fill=\"none\" stroke=\"#FFF8EE\" stroke-width=\"0.7\" opacity=\"0.55\"/>" +
      "<path d=\"M36 " + (y + 16) + " Q150 " + (y + 12) + " 264 " + (y + 16) + "\" fill=\"none\" stroke=\"#D6C4A8\" stroke-width=\"0.45\" opacity=\"0.35\"/>";
  }

  /* 柔亮窗格。origin 在窗框下沿中央。opt.dusk 则窗光略偏暮暖，仍不是黑夜。 */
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
    s += "<path d=\"M" + (-half + 10) + " " + (yF + 3) + " L" + (-half + 9) + " 0\" stroke=\"#8A6E4E\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M" + (half - 10) + " " + (yF + 3) + " L" + (half - 9) + " 0\" stroke=\"#8A6E4E\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>";
    return s;
  }

  /* 丝绵絮。origin 在堆底中央。loose 蓬松，flattened 片状铺开，old 略黄板结，scraps 残絮。 */
  function silkFloss(c, opt) {
    opt = opt || {};
    uid++;
    var id = "sf" + uid;
    var kind = opt.kind || (opt.flattened ? "flat" : (opt.old ? "old" : (opt.scraps ? "scraps" : "loose")));
    var sc = opt.sc || 1;
    var old = kind === "old";
    var flat = kind === "flat";
    var scraps = kind === "scraps";
    var fill = old
      ? c.rg(id + "f", "45%", "40%", "70%", [[0, "#F2E6D0", 0.95], [0.55, "#E4D4B8", 0.9], [1, "#C8B898", 0.75]])
      : c.rg(id + "f", "42%", "35%", "72%", [[0, "#FFFdf6", 0.97], [0.5, "#F6F0E4", 0.92], [1, "#E4DCC8", 0.78]]);
    var stroke = old ? "#B8A888" : "#D0C8B8";
    var fiber = old ? "#C4B498" : "#E8E0D2";
    var s = "";
    function T(x) { return r1(x * sc); }
    if (!opt.noShadow) s += shadow(0, 1.4, T(flat ? 16 : scraps ? 8 : 13), T(2.2), 0.09);
    if (scraps) {
      s += flossWisp(-4, -3, 5, 3, fiber, stroke);
      s += flossWisp(3, -2.2, 4.2, 2.4, fiber, stroke);
      s += flossWisp(0.5, -5, 3.4, 2, fiber, stroke);
      return s;
    }
    if (flat) {
      s += "<ellipse cx=\"0\" cy=\"" + T(-3.2) + "\" rx=\"" + T(16) + "\" ry=\"" + T(6.2) + "\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"" + (0.45 * sc) + "\"/>";
      s += "<ellipse cx=\"" + T(-3) + "\" cy=\"" + T(-4.4) + "\" rx=\"" + T(11) + "\" ry=\"" + T(4.4) + "\" fill=\"#FFFaf2\" opacity=\"0.55\"/>";
      s += "<path d=\"M" + T(-12) + " " + T(-3) + " C" + T(-6) + " " + T(-8) + " " + T(2) + " " + T(-1) + " " + T(8) + " " + T(-5) + " C" + T(12) + " " + T(-7.5) + " " + T(14) + " " + T(-3) + " " + T(15) + " " + T(-2) + "\" fill=\"none\" stroke=\"" + fiber + "\" stroke-width=\"" + (0.7 * sc) + "\" stroke-linecap=\"round\" opacity=\"0.85\"/>";
      s += "<path d=\"M" + T(-14) + " " + T(-5) + " C" + T(-4) + " " + T(-9) + " " + T(4) + " " + T(-2) + " " + T(13) + " " + T(-6.5) + "\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"" + (0.55 * sc) + "\" stroke-linecap=\"round\" opacity=\"0.7\"/>";
      s += "<path d=\"M" + T(-10) + " " + T(-1.5) + " C" + T(-2) + " " + T(-6) + " " + T(6) + " " + T(0) + " " + T(12) + " " + T(-3) + "\" fill=\"none\" stroke=\"" + stroke + "\" stroke-width=\"" + (0.4 * sc) + "\" opacity=\"0.5\"/>";
      s += silkPull(T(14), T(-5), T(20), T(-10), sc);
      s += silkPull(T(-15), T(-4), T(-21), T(-8), sc);
      return s;
    }
    /* loose or old mound */
    var puff = old ? 0.82 : 1;
    s += "<ellipse cx=\"0\" cy=\"" + T(-6.5 * puff) + "\" rx=\"" + T(13.5) + "\" ry=\"" + T(8.8 * puff) + "\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"" + (0.5 * sc) + "\"/>";
    s += "<ellipse cx=\"" + T(-4.5) + "\" cy=\"" + T(-9 * puff) + "\" rx=\"" + T(7.5) + "\" ry=\"" + T(5.4 * puff) + "\" fill=\"#FFFaf4\" opacity=\"" + (old ? 0.35 : 0.6) + "\"/>";
    s += "<ellipse cx=\"" + T(5) + "\" cy=\"" + T(-7 * puff) + "\" rx=\"" + T(6.4) + "\" ry=\"" + T(4.6 * puff) + "\" fill=\"" + (old ? "#E8D8B8" : "#F8F2E6") + "\" opacity=\"0.7\"/>";
    s += "<ellipse cx=\"" + T(-1) + "\" cy=\"" + T(-3.2) + "\" rx=\"" + T(9) + "\" ry=\"" + T(3.4) + "\" fill=\"" + (old ? "#D8C8A8" : "#EFE8DA") + "\" opacity=\"0.55\"/>";
    var fibers = [
      [-10, -8, -2, -14, 6, -7],
      [-8, -4, 2, -12, 11, -6],
      [-12, -6, -4, -11, 3, -5],
      [4, -10, 9, -15, 13, -9],
      [-6, -11, 0, -16, 5, -10]
    ];
    var i;
    for (i = 0; i < fibers.length; i++) {
      var f = fibers[i];
      s += "<path d=\"M" + T(f[0]) + " " + T(f[1] * puff) + " Q" + T(f[2]) + " " + T(f[3] * puff) + " " + T(f[4]) + " " + T(f[5] * puff) + "\" fill=\"none\" stroke=\"" + (i % 2 ? "#FFFFFF" : fiber) + "\" stroke-width=\"" + ((i % 2 ? 0.55 : 0.7) * sc) + "\" stroke-linecap=\"round\" opacity=\"0.8\"/>";
    }
    s += silkPull(T(12), T(-9 * puff), T(19), T(-15 * puff), sc);
    s += silkPull(T(-13), T(-7 * puff), T(-20), T(-12 * puff), sc);
    if (old) {
      s += "<ellipse cx=\"" + T(2) + "\" cy=\"" + T(-5) + "\" rx=\"" + T(4.2) + "\" ry=\"" + T(2.4) + "\" fill=\"#C8B490\" opacity=\"0.45\"/>";
      s += "<ellipse cx=\"" + T(-5) + "\" cy=\"" + T(-6.5) + "\" rx=\"" + T(3.2) + "\" ry=\"" + T(1.8) + "\" fill=\"#B8A480\" opacity=\"0.35\"/>";
    }
    return s;
  }

  function silkPull(x1, y1, x2, y2, sc) {
    sc = sc || 1;
    return "<path d=\"M" + r1(x1) + " " + r1(y1) + " C" + r1((x1 + x2) / 2 + 2) + " " + r1((y1 + y2) / 2 - 3) + " " + r1((x1 + x2) / 2) + " " + r1((y1 + y2) / 2) + " " + r1(x2) + " " + r1(y2) + "\" fill=\"none\" stroke=\"#F4EEE2\" stroke-width=\"" + r1(0.55 * sc) + "\" stroke-linecap=\"round\" opacity=\"0.9\"/>" +
      "<path d=\"M" + r1(x1 + 0.6) + " " + r1(y1 + 0.8) + " C" + r1((x1 + x2) / 2) + " " + r1((y1 + y2) / 2 - 1) + " " + r1((x1 + x2) / 2 + 1) + " " + r1((y1 + y2) / 2 + 1) + " " + r1(x2 - 0.4) + " " + r1(y2 + 1) + "\" fill=\"none\" stroke=\"#E0D8C8\" stroke-width=\"" + r1(0.4 * sc) + "\" stroke-linecap=\"round\" opacity=\"0.7\"/>";
  }

  function flossWisp(x, y, rx, ry, fiber, stroke) {
    return "<ellipse cx=\"" + r1(x) + "\" cy=\"" + r1(y) + "\" rx=\"" + r1(rx) + "\" ry=\"" + r1(ry) + "\" fill=\"#F6F0E4\" stroke=\"" + stroke + "\" stroke-width=\"0.35\" opacity=\"0.9\"/>" +
      "<path d=\"M" + r1(x - rx) + " " + r1(y) + " Q" + r1(x) + " " + r1(y - ry * 1.4) + " " + r1(x + rx * 0.8) + " " + r1(y - ry * 0.2) + "\" fill=\"none\" stroke=\"" + fiber + "\" stroke-width=\"0.45\" stroke-linecap=\"round\"/>";
  }

  /* 丝绵纤维层，用于剖面或打开的衣里。w,h 为铺展范围，中心在 (0,0)。 */
  function flossLayer(c, w, h, opt) {
    opt = opt || {};
    uid++;
    var id = "fl" + uid;
    var fill = c.lg(id, 0, 0, 0, 1, [[0, "#FFFdf8"], [0.5, "#F4EEE0"], [1, "#E6DCC8"]]);
    var s = "<ellipse cx=\"0\" cy=\"0\" rx=\"" + r1(w / 2) + "\" ry=\"" + r1(h / 2) + "\" fill=\"" + fill + "\" stroke=\"#D8D0C0\" stroke-width=\"0.4\"/>";
    var i, x1, x2, y;
    for (i = 0; i < 5; i++) {
      y = -h * 0.32 + i * (h * 0.16);
      x1 = -w * 0.42 + (i % 2) * 2;
      x2 = w * 0.4 - (i % 3);
      s += "<path d=\"M" + r1(x1) + " " + r1(y) + " Q" + r1((x1 + x2) / 2) + " " + r1(y - 2.2) + " " + r1(x2) + " " + r1(y + 0.6) + "\" fill=\"none\" stroke=\"" + (i % 2 ? "#FFFFFF" : "#E4DCC8") + "\" stroke-width=\"0.45\" stroke-linecap=\"round\" opacity=\"0.85\"/>";
    }
    return s;
  }

  /* 短袄主体。origin 在下摆中央。
   * opt.kind: 'dan' 薄单衣 | 'jia' 夹衣 | 'mian' 绵衣（默认）
   * opt.cutaway 剖面，可见表–（绵）–里
   * opt.openLining 打开里襟；opt.flossInside 里襟内已铺絮
   * opt.sewn 已缝合（闭合的绵袄，可在襟边见细缝）
   * opt.tone: silk|brown|pale|dusk
   * opt.labels 在剖面旁标「表」「绵」「里」
   */
  function mianAo(c, opt) {
    opt = opt || {};
    uid++;
    var id = "ao" + uid;
    var kind = opt.kind || "mian";
    var tn = toneOf(c, id, opt.tone || (kind === "dan" ? "pale" : (opt.tone || "silk")));
    if (kind === "dan" && !opt.tone) tn = toneOf(c, id, "pale");
    var puff = kind === "mian" ? 1 : 0;
    var thin = kind === "dan";
    var H = opt.h || (kind === "mian" ? 54 : 52);
    var hemW = 13.2 + puff * 1.6;
    var shW = 11.6;
    var neckW = 4.2;
    var sleeveDrop = thin ? 10 : 8;
    var s = "";
    if (!opt.noShadow) s += shadow(0, 1.8, hemW + 10, 2.6, 0.1);

    var bodyL =
      "M" + r1(-hemW) + " 0 " +
      "C" + r1(-hemW - 0.6 - puff * 0.7) + " " + r1(-H * 0.28) + " " + r1(-shW - 0.7 - puff * 0.5) + " " + r1(-H * 0.62) + " " + r1(-shW) + " " + r1(-H + 10) +
      "L" + r1(-neckW) + " " + r1(-H + 7);
    var bodyR =
      "L" + r1(neckW) + " " + r1(-H + 7) +
      "L" + r1(shW) + " " + r1(-H + 10) +
      "C" + r1(shW + 0.7 + puff * 0.5) + " " + r1(-H * 0.62) + " " + r1(hemW + 0.6 + puff * 0.7) + " " + r1(-H * 0.28) + " " + r1(hemW) + " 0 Z";

    /* 远侧袖（左） */
    s += sleeve(c, id + "sl", -shW + 1, -H + 11, -1, sleeveDrop, tn, puff);
    /* 远侧袖（右），剖面时仍画，稍后会被切面盖住一部分 */
    if (!opt.cutaway) s += sleeve(c, id + "sr", shW - 1, -H + 11, 1, sleeveDrop, tn, puff);

    /* 衣身 */
    var bodyOp = thin ? 0.82 : 1;
    s += "<path d=\"" + bodyL + bodyR + "\" fill=\"" + tn.body + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.85\" stroke-linejoin=\"round\" opacity=\"" + bodyOp + "\"/>";
    /* 绢面光泽 */
    s += "<path d=\"M" + r1(-hemW * 0.55) + " " + r1(-H * 0.18) + " Q" + r1(-hemW * 0.35) + " " + r1(-H * 0.55) + " " + r1(-hemW * 0.42) + " " + r1(-H + 14) + "\" fill=\"none\" stroke=\"" + tn.hi + "\" stroke-width=\"1.15\" opacity=\"0.55\" stroke-linecap=\"round\"/>";

    if (kind === "jia" && !opt.openLining) {
      /* 夹衣：下摆可见表里两层，中间无絮 */
      s += "<path d=\"M" + r1(-hemW + 1.6) + " " + r1(-1.8) + " Q0 " + r1(-3.2) + " " + r1(hemW - 1.6) + " " + r1(-1.8) + " L" + r1(hemW - 2.2) + " 0 L" + r1(-hemW + 2.2) + " 0 Z\" fill=\"" + tn.lining + "\" stroke=\"" + tn.linStroke + "\" stroke-width=\"0.45\"/>";
      s += "<path d=\"M" + r1(-hemW + 3) + " " + r1(-1.4) + " Q0 " + r1(-2.4) + " " + r1(hemW - 3) + " " + r1(-1.4) + "\" fill=\"none\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.35\" opacity=\"0.45\"/>";
    }
    if (kind === "mian" && !opt.openLining && !opt.cutaway) {
      /* 绵衣更厚：下摆略鼓，隐约一道缝线 */
      s += "<path d=\"M" + r1(-hemW + 2) + " " + r1(-3.4) + " Q0 " + r1(-5.2) + " " + r1(hemW - 2) + " " + r1(-3.4) + "\" fill=\"none\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.4\" opacity=\"0.35\"/>";
      s += "<path d=\"M" + r1(-4) + " " + r1(-H * 0.22) + " L" + r1(-4) + " " + r1(-4) + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.3\" opacity=\"0.28\" stroke-dasharray=\"1.2 1.1\"/>";
      s += "<path d=\"M" + r1(4) + " " + r1(-H * 0.22) + " L" + r1(4) + " " + r1(-4) + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.3\" opacity=\"0.28\" stroke-dasharray=\"1.2 1.1\"/>";
    }
    if (opt.sewn && !opt.openLining) {
      s += "<path d=\"M0 " + r1(-H + 12) + " L0 " + r1(-2.5) + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.4\" opacity=\"0.45\"/>";
      var sy;
      for (sy = -H + 16; sy < -4; sy += 5.5) {
        s += "<path d=\"M-1.6 " + r1(sy) + " L1.6 " + r1(sy + 1.2) + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.45\" stroke-linecap=\"round\" opacity=\"0.55\"/>";
      }
    }

    /* 交领或对襟领 */
    if (opt.openLining) {
      s += openLiningDraw(c, id, tn, H, hemW, shW, neckW, !!opt.flossInside);
    } else if (kind === "dan") {
      /* 直领对襟，薄 */
      s += "<path d=\"M" + r1(-neckW) + " " + r1(-H + 7) + " L" + r1(-1.15) + " " + r1(-H + 7) + " L" + r1(-1.15) + " " + r1(-2) + "\" fill=\"none\" stroke=\"" + tn.stroke + "\" stroke-width=\"1.15\" stroke-linejoin=\"round\"/>";
      s += "<path d=\"M" + r1(neckW) + " " + r1(-H + 7) + " L" + r1(1.15) + " " + r1(-H + 7) + " L" + r1(1.15) + " " + r1(-2) + "\" fill=\"none\" stroke=\"" + tn.stroke + "\" stroke-width=\"1.15\" stroke-linejoin=\"round\"/>";
      s += "<path d=\"M" + r1(-1.15) + " " + r1(-H + 8) + " L" + r1(-1.15) + " " + r1(-3) + "\" stroke=\"#FFFFFF\" stroke-width=\"0.4\" opacity=\"0.4\"/>";
    } else {
      /* 交领 */
      s += "<path d=\"M" + r1(-neckW) + " " + r1(-H + 7) + " L" + r1(3.2) + " " + r1(-H * 0.42) + " L" + r1(2.2) + " " + r1(-2) + "\" fill=\"none\" stroke=\"" + tn.collar + "\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>";
      s += "<path d=\"M" + r1(neckW) + " " + r1(-H + 7) + " L" + r1(-1.4) + " " + r1(-H * 0.55) + "\" fill=\"none\" stroke=\"" + tn.collar + "\" stroke-width=\"2.1\" stroke-linecap=\"round\"/>";
      s += "<path d=\"M" + r1(-neckW + 0.6) + " " + r1(-H + 8) + " L" + r1(2.4) + " " + r1(-H * 0.44) + "\" fill=\"none\" stroke=\"" + tn.hi + "\" stroke-width=\"0.55\" opacity=\"0.5\"/>";
    }

    if (opt.cutaway) s += cutawayDraw(c, id, tn, kind, H, hemW, shW, !!opt.labels);

    if (opt.cutaway) s += sleeve(c, id + "sr2", shW - 1, -H + 11, 1, sleeveDrop, tn, puff);

    return s;
  }

  function sleeve(c, id, ax, ay, dir, drop, tn, puff) {
    var outX = ax + dir * (8.2 + puff * 0.7);
    var hemY = ay + 30 + drop;
    var midY = ay + 15;
    var s = "<path d=\"M" + r1(ax) + " " + r1(ay) +
      " C" + r1(ax + dir * 4) + " " + r1(ay - 2) + " " + r1(outX) + " " + r1(ay + 4) + " " + r1(outX + dir * 1.2) + " " + r1(midY) +
      " C" + r1(outX + dir * 1.6) + " " + r1(midY + 10) + " " + r1(outX + dir * 0.4) + " " + r1(hemY - 2) + " " + r1(ax + dir * 8) + " " + r1(hemY) +
      " C" + r1(ax + dir * 5) + " " + r1(hemY - 6) + " " + r1(ax + dir * 3.2) + " " + r1(midY + 4) + " " + r1(ax + dir * 1.4) + " " + r1(ay + 8) +
      " Z\" fill=\"" + tn.body + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M" + r1(ax + dir * 3) + " " + r1(ay + 6) + " Q" + r1(outX - dir * 2) + " " + r1(midY) + " " + r1(ax + dir * 9) + " " + r1(hemY - 3) + "\" fill=\"none\" stroke=\"" + tn.hi + "\" stroke-width=\"0.7\" opacity=\"0.4\" stroke-linecap=\"round\"/>";
    /* 袖口只有本色收口，不画白/奶油滚边 */
    s += "<path d=\"M" + r1(ax + dir * 8) + " " + r1(hemY) + " Q" + r1(ax + dir * 6.2) + " " + r1(hemY + 1.2) + " " + r1(ax + dir * 4.4) + " " + r1(hemY - 1) + "\" fill=\"none\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.45\" opacity=\"0.55\"/>";
    return s;
  }

  function openLiningDraw(c, id, tn, H, hemW, shW, neckW, withFloss) {
    /* 右襟打开，露出里与（可选）铺絮。针线不在这里出现。 */
    var s = "";
    /* 左襟仍闭合 */
    s += "<path d=\"M" + r1(-1.2) + " " + r1(-H + 8) + " L" + r1(-1.2) + " " + r1(-2) + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.7\"/>";
    /* 打开的里襟：向右翻开 */
    s += "<path d=\"M" + r1(1.0) + " " + r1(-H + 9) +
      " C" + r1(hemW * 0.4) + " " + r1(-H * 0.7) + " " + r1(hemW + 10) + " " + r1(-H * 0.45) + " " + r1(hemW + 12) + " " + r1(-H * 0.12) +
      " C" + r1(hemW + 8) + " " + r1(-2) + " " + r1(6) + " " + r1(-1.2) + " " + r1(1.2) + " " + r1(-2) +
      " Z\" fill=\"" + tn.lining + "\" stroke=\"" + tn.linStroke + "\" stroke-width=\"0.7\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M" + r1(3) + " " + r1(-H + 14) + " Q" + r1(hemW + 4) + " " + r1(-H * 0.4) + " " + r1(hemW + 9) + " " + r1(-H * 0.16) + "\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"0.6\" opacity=\"0.5\"/>";
    /* 衣里的内壁 */
    s += "<path d=\"M" + r1(1.2) + " " + r1(-H + 10) + " L" + r1(1.2) + " " + r1(-2.4) + " L" + r1(hemW - 1) + " " + r1(-1.5) + " C" + r1(hemW - 1) + " " + r1(-H * 0.4) + " " + r1(shW - 1) + " " + r1(-H + 12) + " " + r1(neckW + 1) + " " + r1(-H + 9) + " Z\" fill=\"" + tn.lining + "\" stroke=\"" + tn.linStroke + "\" stroke-width=\"0.5\" opacity=\"0.95\"/>";
    if (withFloss) {
      s += "<g transform=\"translate(" + r1(hemW * 0.28) + " " + r1(-H * 0.42) + ")\">" + flossLayer(c, hemW * 1.15, H * 0.58, {}) + "</g>";
      s += silkPull(hemW * 0.7, -H * 0.22, hemW + 8, -H * 0.08, 1);
    }
    /* 领缘 */
    s += "<path d=\"M" + r1(-neckW) + " " + r1(-H + 7) + " L" + r1(-1.1) + " " + r1(-H + 7) + " L" + r1(-1.1) + " " + r1(-2) + "\" fill=\"none\" stroke=\"" + tn.collar + "\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M" + r1(neckW) + " " + r1(-H + 7) + " L" + r1(1.1) + " " + r1(-H + 7) + "\" fill=\"none\" stroke=\"" + tn.collar + "\" stroke-width=\"1.6\"/>";
    return s;
  }

  function cutawayDraw(c, id, tn, kind, H, hemW, shW, labels) {
    /* 在衣身右侧画纵向剖面条：自上而下 表 / 绵或空 / 里，标签在条右侧，避免叠字。 */
    var s = "";
    var stackX = hemW + 7.5;
    var top = -H + 12;
    var bot = -2;
    var Htot = bot - top;
    var barW = 9.5;
    var outerH, midH, linH;
    if (kind === "mian") { outerH = Htot * 0.16; linH = Htot * 0.16; midH = Htot - outerH - linH; }
    else if (kind === "jia") { outerH = Htot * 0.22; linH = Htot * 0.22; midH = Htot - outerH - linH; }
    else { outerH = Htot; midH = 0; linH = 0; }
    /* 从衣身切线引一条细线到剖面，表明这是剖开的看层 */
    s += "<path d=\"M" + r1(hemW * 0.55) + " " + r1(top + Htot * 0.45) + " L" + r1(stackX - 1.2) + " " + r1(top + Htot * 0.45) + "\" fill=\"none\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.45\" stroke-dasharray=\"1.2 1\" opacity=\"0.6\"/>";
    var y = top;
    /* 表 */
    s += "<rect x=\"" + r1(stackX) + "\" y=\"" + r1(y) + "\" width=\"" + barW + "\" height=\"" + r1(outerH) + "\" fill=\"" + tn.body + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.55\"/>";
    if (labels) s += tag(stackX + barW + 4, y + outerH * 0.5 + 2.4, kind === "dan" ? "衣料" : "表", { fs: 8 });
    y += outerH;
    if (kind === "mian") {
      var fl = c.lg(id + "cutf", 0, 0, 0, 1, [[0, "#FFFdf8"], [0.5, "#F3EBDA"], [1, "#E4D8C0"]]);
      s += "<rect x=\"" + r1(stackX) + "\" y=\"" + r1(y) + "\" width=\"" + barW + "\" height=\"" + r1(midH) + "\" fill=\"" + fl + "\" stroke=\"#B8A888\" stroke-width=\"0.5\"/>";
      var i, yy;
      for (i = 0; i < 6; i++) {
        yy = y + 2.2 + i * ((midH - 4) / 5);
        s += "<path d=\"M" + r1(stackX + 0.8) + " " + r1(yy) + " Q" + r1(stackX + barW * 0.5) + " " + r1(yy - 1.5) + " " + r1(stackX + barW - 0.8) + " " + r1(yy + 0.5) + "\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"0.55\" opacity=\"0.85\" stroke-linecap=\"round\"/>";
      }
      if (labels) s += tag(stackX + barW + 4, y + midH * 0.5 + 2.4, "绵", { fs: 8 });
      y += midH;
    } else if (kind === "jia") {
      s += "<rect x=\"" + r1(stackX) + "\" y=\"" + r1(y) + "\" width=\"" + barW + "\" height=\"" + r1(midH) + "\" fill=\"#F7F2EA\" stroke=\"#C4B49A\" stroke-width=\"0.5\" stroke-dasharray=\"1.5 1.1\"/>";
      if (labels) s += tag(stackX + barW + 4, y + midH * 0.5 + 2.4, "空", { fs: 8, fill: "#6A6560" });
      y += midH;
    }
    if (kind !== "dan") {
      s += "<rect x=\"" + r1(stackX) + "\" y=\"" + r1(y) + "\" width=\"" + barW + "\" height=\"" + r1(linH) + "\" fill=\"" + tn.lining + "\" stroke=\"" + tn.linStroke + "\" stroke-width=\"0.55\"/>";
      if (labels) s += tag(stackX + barW + 4, y + linH * 0.5 + 2.4, "里", { fs: 8 });
    }
    s += "<rect x=\"" + r1(stackX) + "\" y=\"" + r1(top) + "\" width=\"" + barW + "\" height=\"" + r1(Htot) + "\" fill=\"none\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.7\"/>";
    return s;
  }

  function danYi(c, opt) {
    opt = opt || {};
    opt.kind = "dan";
    if (!opt.tone) opt.tone = "pale";
    return mianAo(c, opt);
  }
  function jiaYi(c, opt) {
    opt = opt || {};
    opt.kind = "jia";
    return mianAo(c, opt);
  }

  /* 外袍（示意，不是广袖展陈）。origin 在下摆中央。opt.open 前襟微开，可露出内里的绵袄。 */
  function waiPao(c, opt) {
    opt = opt || {};
    uid++;
    var id = "wp" + uid;
    var tn = toneOf(c, id, opt.tone || "dusk");
    var H = opt.h || 72;
    var hemW = 19;
    var s = "";
    if (!opt.noShadow) s += shadow(0, 2, 22, 3, 0.1);
    /* 先画两侧垂袖，再画左右前襟，中间留出开口给内衬绵袄 */
    s += "<path d=\"M-11 " + r1(-H + 13) + " C-22 " + r1(-H + 16) + " -24 " + r1(-H + 32) + " -22 " + r1(-H + 52) + " C-20 " + r1(-H + 62) + " -15 " + r1(-H + 64) + " -11 " + r1(-H + 50) + " Z\" fill=\"" + tn.body + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M11 " + r1(-H + 13) + " C22 " + r1(-H + 16) + " 24 " + r1(-H + 32) + " 22 " + r1(-H + 52) + " C20 " + r1(-H + 62) + " 15 " + r1(-H + 64) + " 11 " + r1(-H + 50) + " Z\" fill=\"" + tn.body + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/>";
    /* 左前襟 */
    s += "<path d=\"M-2.6 " + r1(-H + 9) + " C-8 " + r1(-H + 16) + " " + r1(-hemW) + " " + r1(-H * 0.4) + " " + r1(-hemW) + " 0 L-3.4 0 C-4.2 " + r1(-H * 0.4) + " -2.8 " + r1(-H * 0.7) + " -2.6 " + r1(-H + 9) + " Z\" fill=\"" + tn.body + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/>";
    /* 右前襟 */
    s += "<path d=\"M2.6 " + r1(-H + 9) + " C8 " + r1(-H + 16) + " " + r1(hemW) + " " + r1(-H * 0.4) + " " + r1(hemW) + " 0 L3.4 0 C4.2 " + r1(-H * 0.4) + " 2.8 " + r1(-H * 0.7) + " 2.6 " + r1(-H + 9) + " Z\" fill=\"" + tn.body + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M" + r1(-hemW * 0.55) + " " + r1(-H * 0.22) + " Q" + r1(-hemW * 0.4) + " " + r1(-H * 0.55) + " " + r1(-8) + " " + r1(-H + 18) + "\" fill=\"none\" stroke=\"" + tn.hi + "\" stroke-width=\"1.05\" opacity=\"0.4\" stroke-linecap=\"round\"/>";
    /* 交领搭在开口上沿 */
    s += "<path d=\"M-6.5 " + r1(-H + 9) + " L-1.8 " + r1(-H + 9) + " L-2.4 " + r1(-H * 0.55) + "\" fill=\"none\" stroke=\"" + tn.collar + "\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M6.5 " + r1(-H + 9) + " L1.8 " + r1(-H + 9) + " L2.4 " + r1(-H * 0.55) + "\" fill=\"none\" stroke=\"" + tn.collar + "\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>";
    return s;
  }

  /* 外袍微开、内衬黄褐绢丝绵袄的层次组合。origin 在外袍下摆中央。 */
  function robeWithJacket(c, opt) {
    opt = opt || {};
    uid++;
    var id = "rw" + uid;
    var tn = toneOf(c, id, opt.robeTone || "dusk");
    var H = 74, hemW = 19;
    var s = "";
    if (!opt.noShadow) s += shadow(0, 2, 22, 3, 0.1);
    /* 后身，把左右连成一件袍 */
    s += "<path d=\"M" + r1(-hemW + 1) + " 0 C" + r1(-16) + " " + r1(-H * 0.35) + " -12 " + r1(-H + 16) + " -6 " + r1(-H + 11) +
      " L6 " + r1(-H + 11) +
      " C12 " + r1(-H + 16) + " " + r1(16) + " " + r1(-H * 0.35) + " " + r1(hemW - 1) + " 0 Z\" fill=\"" + tn.body + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M-11 " + r1(-H + 13) + " C-22 " + r1(-H + 16) + " -24 " + r1(-H + 32) + " -22 " + r1(-H + 52) + " C-20 " + r1(-H + 62) + " -15 " + r1(-H + 64) + " -11 " + r1(-H + 50) + " Z\" fill=\"" + tn.body + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M11 " + r1(-H + 13) + " C22 " + r1(-H + 16) + " 24 " + r1(-H + 32) + " 22 " + r1(-H + 52) + " C20 " + r1(-H + 62) + " 15 " + r1(-H + 64) + " 11 " + r1(-H + 50) + " Z\" fill=\"" + tn.body + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/>";
    /* 黄褐绢丝绵袄落在开口里 */
    s += "<g transform=\"translate(0 -4) scale(0.82)\">" + mianAo(c, { tone: opt.jacketTone || "brown", sewn: true, noShadow: true }) + "</g>";
    /* 左右前襟覆在绵袄两侧，中间留出看见内袄的开口 */
    s += "<path d=\"M-6.6 " + r1(-H + 10) + " C-11 " + r1(-H + 18) + " " + r1(-hemW) + " " + r1(-H * 0.38) + " " + r1(-hemW) + " 0 L-7.4 0 C-8.2 " + r1(-H * 0.42) + " -7 " + r1(-H * 0.68) + " -6.6 " + r1(-H + 10) + " Z\" fill=\"" + tn.body + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M6.6 " + r1(-H + 10) + " C11 " + r1(-H + 18) + " " + r1(hemW) + " " + r1(-H * 0.38) + " " + r1(hemW) + " 0 L7.4 0 C8.2 " + r1(-H * 0.42) + " 7 " + r1(-H * 0.68) + " 6.6 " + r1(-H + 10) + " Z\" fill=\"" + tn.body + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M" + r1(-hemW * 0.55) + " " + r1(-H * 0.2) + " Q" + r1(-hemW * 0.4) + " " + r1(-H * 0.5) + " " + r1(-9) + " " + r1(-H + 20) + "\" fill=\"none\" stroke=\"" + tn.hi + "\" stroke-width=\"0.9\" opacity=\"0.4\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M-9 " + r1(-H + 10) + " L-5.8 " + r1(-H + 10) + " L-6.2 " + r1(-H * 0.55) + "\" fill=\"none\" stroke=\"" + tn.collar + "\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M9 " + r1(-H + 10) + " L5.8 " + r1(-H + 10) + " L6.2 " + r1(-H * 0.55) + "\" fill=\"none\" stroke=\"" + tn.collar + "\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>";
    return s;
  }

  /* 丝绵裤，合裆示意。origin 在裤脚着地点附近。opt.folded 叠好。不要画开裆。 */
  function mianKu(c, opt) {
    opt = opt || {};
    uid++;
    var id = "ku" + uid;
    var tn = toneOf(c, id, opt.tone || "brown");
    var s = "";
    if (opt.folded) {
      if (!opt.noShadow) s += shadow(0, 1.6, 15, 2.4, 0.1);
      /* 腰头 */
      s += "<path d=\"M-11 -22 L11 -22 L12 -17 L-12 -17 Z\" fill=\"" + tn.lining + "\" stroke=\"" + tn.linStroke + "\" stroke-width=\"0.6\" stroke-linejoin=\"round\"/>";
      s += "<path d=\"M-10.5 -21.2 H10.5\" stroke=\"" + tn.hi + "\" stroke-width=\"0.4\" opacity=\"0.45\"/>";
      /* 两条合裆裤管并排叠放，下端圆收，不要画成方盒子，也不要开裆 */
      s += "<path d=\"M-12 -17 L-12.5 -3 C-12.5 1.2 -7.2 2.4 -6 0.2 L-1.2 -1 L-1.6 -17 Z\" fill=\"" + tn.body + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.7\" stroke-linejoin=\"round\"/>";
      s += "<path d=\"M1.6 -17 L1.2 -1 L6 0.2 C7.2 2.4 12.5 1.2 12.5 -3 L12 -17 Z\" fill=\"" + tn.body + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.7\" stroke-linejoin=\"round\"/>";
      s += "<path d=\"M-0.2 -17 L0.2 -17 L0.6 -2\" fill=\"none\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.45\" opacity=\"0.5\"/>";
      s += "<path d=\"M-9 -12 Q-8 -8 -8.4 -4\" fill=\"none\" stroke=\"" + tn.hi + "\" stroke-width=\"0.65\" opacity=\"0.45\" stroke-linecap=\"round\"/>";
      s += "<path d=\"M8.6 -12 Q8 -8 8.2 -4\" fill=\"none\" stroke=\"" + tn.hi + "\" stroke-width=\"0.55\" opacity=\"0.35\" stroke-linecap=\"round\"/>";
      return s;
    }
    if (!opt.noShadow) s += shadow(0, 1.8, 12, 2.4, 0.1);
    var H = opt.h || 42;
    /* 腰 */
    s += "<path d=\"M-9 " + r1(-H) + " L9 " + r1(-H) + " L10 " + r1(-H + 5) + " L-10 " + r1(-H + 5) + " Z\" fill=\"" + tn.body + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.7\"/>";
    /* 合裆：两腿在裆部实布相连，不开口 */
    s += "<path d=\"M-10 " + r1(-H + 5) +
      " C-13 " + r1(-H + 14) + " -14 " + r1(-H + 26) + " -12.5 0" +
      " L-4.2 0" +
      " C-3.6 " + r1(-H * 0.28) + " -2 " + r1(-H * 0.38) + " 0 " + r1(-H * 0.4) +
      " C2 " + r1(-H * 0.38) + " 3.6 " + r1(-H * 0.28) + " 4.2 0" +
      " L12.5 0" +
      " C14 " + r1(-H + 26) + " 13 " + r1(-H + 14) + " 10 " + r1(-H + 5) +
      " Z\" fill=\"" + tn.body + "\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M-8 " + r1(-H + 8) + " Q-9 " + r1(-H + 22) + " -8.5 " + r1(-4) + "\" fill=\"none\" stroke=\"" + tn.hi + "\" stroke-width=\"0.8\" opacity=\"0.45\" stroke-linecap=\"round\"/>";
    /* 略鼓，示装绵 */
    s += "<path d=\"M-11 " + r1(-H + 18) + " Q-13.5 " + r1(-H + 24) + " -11.5 " + r1(-H + 30) + "\" fill=\"none\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.35\" opacity=\"0.3\"/>";
    s += "<path d=\"M11 " + r1(-H + 18) + " Q13.5 " + r1(-H + 24) + " 11.5 " + r1(-H + 30) + "\" fill=\"none\" stroke=\"" + tn.stroke + "\" stroke-width=\"0.35\" opacity=\"0.3\"/>";
    return s;
  }

  /* 针线笸箩。针与线、小剪都在筐内，绝不放到人物手上。origin 在筐底。 */
  function needleBasket(c, opt) {
    opt = opt || {};
    uid++;
    var id = "nb" + uid;
    var sc = opt.sc || 1;
    function T(x) { return r1(x * sc); }
    var wood = c.lg(id + "w", 0, 0, 0, 1, [[0, "#E8D0A0"], [0.5, "#C4A06A"], [1, "#8A6E4E"]]);
    var inn = c.lg(id + "i", 0, 0, 0, 1, [[0, "#F4E6C8"], [1, "#D4B888"]]);
    var s = "";
    if (!opt.noShadow) s += shadow(0, 1.6, T(16), T(3.2), 0.1);
    /* 筐身：浅圆笸箩，竹编 */
    s += "<ellipse cx=\"0\" cy=\"" + T(-4.2) + "\" rx=\"" + T(16) + "\" ry=\"" + T(6.4) + "\" fill=\"" + wood + "\" stroke=\"#6A5238\" stroke-width=\"" + (0.7 * sc) + "\"/>";
    s += "<path d=\"M" + T(-16) + " " + T(-4.2) + " C" + T(-16.6) + " " + T(-1) + " " + T(-10) + " " + T(0.6) + " 0 " + T(0.6) + " C" + T(10) + " " + T(0.6) + " " + T(16.6) + " " + T(-1) + " " + T(16) + " " + T(-4.2) + "\" fill=\"" + wood + "\" stroke=\"#6A5238\" stroke-width=\"" + (0.7 * sc) + "\"/>";
    s += "<ellipse cx=\"0\" cy=\"" + T(-5.2) + "\" rx=\"" + T(13.6) + "\" ry=\"" + T(5.1) + "\" fill=\"" + inn + "\"/>";
    /* 编织纹 */
    var i, a;
    for (i = 1; i <= 3; i++) {
      s += "<ellipse cx=\"0\" cy=\"" + T(-4.4) + "\" rx=\"" + T(16 - i * 3.4) + "\" ry=\"" + T(6.4 - i * 1.15) + "\" fill=\"none\" stroke=\"#8A6E4E\" stroke-width=\"" + (0.35 * sc) + "\" opacity=\"0.45\"/>";
    }
    for (i = 0; i < 8; i++) {
      a = (i / 8) * Math.PI;
      s += "<path d=\"M" + T(Math.cos(a) * 13) + " " + T(-5.2 + Math.sin(a) * 4.6) + " L" + T(Math.cos(a) * 15.4) + " " + T(-4.2 + Math.sin(a) * 5.8) + "\" stroke=\"#6A5238\" stroke-width=\"" + (0.35 * sc) + "\" opacity=\"0.4\"/>";
    }
    s += "<path d=\"M" + T(-11) + " " + T(-7.2) + " Q" + T(-4) + " " + T(-9) + " " + T(2) + " " + T(-7) + "\" fill=\"none\" stroke=\"#FFF2D0\" stroke-width=\"" + (0.55 * sc) + "\" opacity=\"0.45\"/>";
    if (opt.empty) {
      if (opt.scraps) s += "<g transform=\"translate(0 " + T(-6.2) + ")\">" + silkFloss(c, { scraps: true, noShadow: true, sc: 0.7 * sc }) + "</g>";
      return s;
    }
    /* 线卷 */
    s += "<g transform=\"translate(" + T(-5) + " " + T(-6.8) + ")\">";
    s += "<rect x=\"" + T(-3.2) + "\" y=\"" + T(-3.4) + "\" width=\"" + T(6.4) + "\" height=\"" + T(6.2) + "\" rx=\"" + T(0.6) + "\" fill=\"#C996A0\" stroke=\"#8A5A62\" stroke-width=\"" + (0.4 * sc) + "\"/>";
    s += "<rect x=\"" + T(-3.6) + "\" y=\"" + T(-4) + "\" width=\"" + T(7.2) + "\" height=\"" + T(1.3) + "\" rx=\"" + T(0.4) + "\" fill=\"#E8D0A0\" stroke=\"#8A6E4E\" stroke-width=\"" + (0.35 * sc) + "\"/>";
    s += "<rect x=\"" + T(-3.6) + "\" y=\"" + T(2.2) + "\" width=\"" + T(7.2) + "\" height=\"" + T(1.3) + "\" rx=\"" + T(0.4) + "\" fill=\"#E8D0A0\" stroke=\"#8A6E4E\" stroke-width=\"" + (0.35 * sc) + "\"/>";
    s += "<path d=\"M" + T(-2.4) + " " + T(-2.4) + " H" + T(2.4) + " M" + T(-2.4) + " " + T(-0.6) + " H" + T(2.4) + " M" + T(-2.4) + " " + T(1.2) + " H" + T(2.4) + "\" stroke=\"#E8C4C8\" stroke-width=\"" + (0.45 * sc) + "\" opacity=\"0.7\"/>";
    s += "</g>";
    /* 针，斜躺在筐内 */
    s += "<path d=\"M" + T(2) + " " + T(-7.4) + " L" + T(10.5) + " " + T(-4.6) + "\" stroke=\"#C0C4C8\" stroke-width=\"" + (0.7 * sc) + "\" stroke-linecap=\"round\"/>";
    s += "<ellipse cx=\"" + T(2) + "\" cy=\"" + T(-7.4) + "\" rx=\"" + T(0.9) + "\" ry=\"" + T(0.55) + "\" fill=\"none\" stroke=\"#A8ACB0\" stroke-width=\"" + (0.4 * sc) + "\"/>";
    s += "<path d=\"M" + T(3.4) + " " + T(-8.2) + " L" + T(11) + " " + T(-5.8) + "\" stroke=\"#D8DCE0\" stroke-width=\"" + (0.55 * sc) + "\" stroke-linecap=\"round\"/>";
    /* 小剪，合拢放在筐里 */
    s += "<g transform=\"translate(" + T(4.5) + " " + T(-5.2) + ") rotate(18)\">";
    s += "<path d=\"M" + T(-4) + " " + T(-0.4) + " L" + T(3.2) + " 0\" stroke=\"#8A9094\" stroke-width=\"" + (0.7 * sc) + "\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M" + T(-4) + " " + T(0.6) + " L" + T(3.2) + " 0\" stroke=\"#6A7074\" stroke-width=\"" + (0.7 * sc) + "\" stroke-linecap=\"round\"/>";
    s += "<circle cx=\"" + T(-4.2) + "\" cy=\"" + T(-1.1) + "\" r=\"" + T(1.35) + "\" fill=\"none\" stroke=\"#8A9094\" stroke-width=\"" + (0.55 * sc) + "\"/>";
    s += "<circle cx=\"" + T(-4.2) + "\" cy=\"" + T(1.3) + "\" r=\"" + T(1.35) + "\" fill=\"none\" stroke=\"#8A9094\" stroke-width=\"" + (0.55 * sc) + "\"/>";
    s += "</g>";
    return s;
  }

  /* 盛丝绵或几乎见底的筐。origin 在筐底。 */
  function flossBasket(c, opt) {
    opt = opt || {};
    var s = needleBasket(c, { empty: true, scraps: !!opt.scraps, noShadow: opt.noShadow, sc: opt.sc });
    if (opt.floss) {
      var sc = opt.sc || 1;
      s += "<g transform=\"translate(0 " + r1(-7.2 * sc) + ")\">" + silkFloss(c, { kind: opt.old ? "old" : "loose", noShadow: true, sc: 0.72 * sc }) + "</g>";
    }
    return s;
  }

  /* 简约宋意卧机/腰机。origin 在机足中央。不要工业织布机。 */
  function loom(c, opt) {
    opt = opt || {};
    uid++;
    var id = "lm" + uid;
    var wood = c.lg(id + "w", 0, 0, 0, 1, [[0, "#E4C898"], [0.5, "#C4A06A"], [1, "#7A5C3A"]]);
    var silk = c.lg(id + "s", 0, 0, 1, 0, [[0, "#FFFdf6"], [0.5, "#F4EBDA"], [1, "#E4D4B8"]]);
    var s = "";
    if (!opt.noShadow) s += shadow(0, 2.2, 28, 3, 0.1);
    /* 四足与边框，低而长 */
    s += "<path d=\"M-26 0 L-25 -10\" stroke=\"#6A5238\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M26 0 L25 -10\" stroke=\"#6A5238\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M-18 0 L-17.4 -8\" stroke=\"#6A5238\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M18 0 L17.4 -8\" stroke=\"#6A5238\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>";
    /* 机架长方 */
    s += "<path d=\"M-28 -10 L28 -10 L26 -16 L-26 -16 Z\" fill=\"" + wood + "\" stroke=\"#6A5238\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M-24 -16 L-24 -22 L24 -22 L24 -16\" fill=\"none\" stroke=\"#6A5238\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>";
    /* 经轴 / 布轴 */
    s += "<ellipse cx=\"-22\" cy=\"-22\" rx=\"2.4\" ry=\"3.6\" fill=\"#C4A06A\" stroke=\"#6A5238\" stroke-width=\"0.55\"/>";
    s += "<ellipse cx=\"22\" cy=\"-22\" rx=\"2.4\" ry=\"3.6\" fill=\"#C4A06A\" stroke=\"#6A5238\" stroke-width=\"0.55\"/>";
    /* 经线 */
    var i;
    for (i = -8; i <= 8; i++) {
      s += "<path d=\"M" + r1(-20) + " " + r1(-22 + i * 0.35) + " L" + r1(8) + " " + r1(-22 + i * 0.28) + "\" stroke=\"#F4EEE0\" stroke-width=\"0.4\" opacity=\"0.85\"/>";
    }
    /* 筘/综示意 */
    s += "<path d=\"M2 -28 L2 -16\" stroke=\"#8A6E4E\" stroke-width=\"1.1\"/>";
    s += "<path d=\"M-2 -27 L6 -27 L6 -17 L-2 -17 Z\" fill=\"#D4B888\" stroke=\"#6A5238\" stroke-width=\"0.5\"/>";
    for (i = 0; i < 5; i++) s += "<path d=\"M" + r1(-1 + i * 1.4) + " -27 L" + r1(-1 + i * 1.4) + " -17\" stroke=\"#8A6E4E\" stroke-width=\"0.3\"/>";
    /* 已织的绢，卷在右侧 */
    s += "<path d=\"M8 -24 L20 -24 L20 -20 L8 -20 Z\" fill=\"" + silk + "\" stroke=\"#C4B490\" stroke-width=\"0.45\"/>";
    s += "<path d=\"M8 -24 Q12 -26 16 -24\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"0.45\" opacity=\"0.6\"/>";
    s += "<ellipse cx=\"22\" cy=\"-22\" rx=\"3.2\" ry=\"4.2\" fill=\"#F4EBDA\" stroke=\"#C4B490\" stroke-width=\"0.5\"/>";
    /* 未完的丝头散开 */
    if (opt.looseEnds !== false) {
      s += "<path d=\"M-20 -20 C-24 -16 -26 -12 -28 -6\" fill=\"none\" stroke=\"#F0E8D8\" stroke-width=\"0.55\" stroke-linecap=\"round\"/>";
      s += "<path d=\"M-18 -21 C-23 -14 -22 -8 -26 -3\" fill=\"none\" stroke=\"#E4D8C4\" stroke-width=\"0.45\" stroke-linecap=\"round\"/>";
      s += "<path d=\"M-16 -20 C-20 -15 -18 -8 -22 -2\" fill=\"none\" stroke=\"#F8F2E6\" stroke-width=\"0.4\" stroke-linecap=\"round\"/>";
    }
    return s;
  }

  /* 灯檠：素铜/木座，浅盏油灯，暖火。origin 在底座。不是西洋烛台。 */
  function nightLamp(c, opt) {
    opt = opt || {};
    uid++;
    var id = "nl" + uid;
    var metal = c.lg(id + "m", 0, 0, 1, 0, [[0, "#E4C898"], [0.45, "#C4A06A"], [1, "#8A6E4E"]]);
    var pan = c.lg(id + "p", 0, 0, 0, 1, [[0, "#E8D4A4"], [1, "#B89058"]]);
    var oil = c.lg(id + "o", 0, 0, 0, 1, [[0, "#F3D78A"], [1, "#D4A84A"]]);
    var glow = c.rg(id + "g", "50%", "50%", "70%", [[0, "#FFE7A0", 0.55], [0.45, "#F0C878", 0.22], [1, "#E8C898", 0]]);
    var flame = c.rg(id + "f", "50%", "70%", "60%", [[0, "#FFF8D8", 1], [0.4, "#FFD56A", 0.95], [1, "#E07A30", 0.15]]);
    var H = opt.h || 52;
    var s = "";
    if (!opt.noShadow) s += shadow(0, 2, 12, 2.6, 0.1);
    s += "<ellipse cx=\"0\" cy=\"0\" rx=\"11.5\" ry=\"3.2\" fill=\"" + metal + "\" stroke=\"#6A5238\" stroke-width=\"0.7\"/>";
    s += "<ellipse cx=\"0\" cy=\"-2.2\" rx=\"8\" ry=\"2.2\" fill=\"#D4B078\" stroke=\"#8A6E4E\" stroke-width=\"0.45\"/>";
    s += "<path d=\"M-1.8 -2.4 L-1.5 " + r1(-H + 8) + " L1.5 " + r1(-H + 8) + " L1.8 -2.4 Z\" fill=\"" + metal + "\" stroke=\"#6A5238\" stroke-width=\"0.5\"/>";
    s += "<path d=\"M-0.7 -2.4 L-0.5 " + r1(-H + 8) + "\" stroke=\"#FFF2D6\" stroke-width=\"0.45\" opacity=\"0.4\"/>";
    var top = -H + 6;
    s += "<path d=\"M-7.2 " + r1(top + 5) + " C-7.6 " + r1(top + 2) + " -6 " + top + " -6.4 " + r1(top - 1.2) +
      " L6.4 " + r1(top - 1.2) +
      " C6 " + top + " 7.6 " + r1(top + 2) + " 7.2 " + r1(top + 5) + " Z\" fill=\"" + pan + "\" stroke=\"#6A5238\" stroke-width=\"0.6\"/>";
    s += "<ellipse cx=\"0\" cy=\"" + r1(top - 1.2) + "\" rx=\"6.4\" ry=\"1.7\" fill=\"#EFE0C0\" stroke=\"#8A6E4E\" stroke-width=\"0.45\"/>";
    s += "<ellipse cx=\"0\" cy=\"" + r1(top - 0.6) + "\" rx=\"4.8\" ry=\"1.15\" fill=\"" + oil + "\"/>";
    /* 灯芯与焰 */
    s += "<path d=\"M0 " + r1(top) + " L0 " + r1(top - 6.5) + "\" stroke=\"#5A4A38\" stroke-width=\"0.7\" stroke-linecap=\"round\"/>";
    s += "<ellipse cx=\"0\" cy=\"" + r1(top - 14) + "\" rx=\"16\" ry=\"14\" fill=\"" + glow + "\"/>";
    s += "<path d=\"M0 " + r1(top - 6) + " C-2.4 " + r1(top - 10) + " -1.6 " + r1(top - 15) + " 0 " + r1(top - 18) + " C1.6 " + r1(top - 15) + " 2.4 " + r1(top - 10) + " 0 " + r1(top - 6) + " Z\" fill=\"" + flame + "\"/>";
    s += "<path d=\"M0 " + r1(top - 7.2) + " C-0.9 " + r1(top - 10) + " -0.5 " + r1(top - 13) + " 0 " + r1(top - 14.5) + " C0.5 " + r1(top - 13) + " 0.9 " + r1(top - 10) + " 0 " + r1(top - 7.2) + " Z\" fill=\"#FFFCE8\" opacity=\"0.9\"/>";
    return s;
  }

  /* 丝纬/丝绞。origin 在底部。 */
  function silkSkein(c, opt) {
    opt = opt || {};
    uid++;
    var id = "sk" + uid;
    var silk = c.lg(id, 0, 0, 1, 0, [[0, "#FFFdf8"], [0.5, "#F4EBDA"], [1, "#E0D0B0"]]);
    var s = "";
    if (!opt.noShadow) s += shadow(0, 1.4, 8, 2, 0.08);
    s += "<ellipse cx=\"0\" cy=\"-8\" rx=\"6.4\" ry=\"9.2\" fill=\"" + silk + "\" stroke=\"#C4B490\" stroke-width=\"0.55\"/>";
    s += "<ellipse cx=\"0\" cy=\"-8\" rx=\"3.6\" ry=\"8.2\" fill=\"none\" stroke=\"#E8DCC4\" stroke-width=\"0.7\"/>";
    s += "<path d=\"M-2 -16 Q0 -8 -2 0 M2 -16 Q0 -8 2 0\" fill=\"none\" stroke=\"#D8CCB4\" stroke-width=\"0.4\" opacity=\"0.7\"/>";
    s += "<path d=\"M-6.2 -10 C-8 -6 -7 -2 -5.5 -1\" fill=\"none\" stroke=\"#F4EEE0\" stroke-width=\"0.5\" stroke-linecap=\"round\"/>";
    if (opt.scattered) {
      s += "<path d=\"M5 -2 C10 2 12 8 16 12\" fill=\"none\" stroke=\"#F0E8D8\" stroke-width=\"0.55\" stroke-linecap=\"round\"/>";
      s += "<path d=\"M4 0 C8 6 7 12 12 16\" fill=\"none\" stroke=\"#E4D8C4\" stroke-width=\"0.45\" stroke-linecap=\"round\"/>";
      s += "<path d=\"M6 -4 C14 0 16 8 20 10\" fill=\"none\" stroke=\"#F8F2E6\" stroke-width=\"0.4\" stroke-linecap=\"round\"/>";
    }
    return s;
  }

  /* 很小一只老鼠，克制、不卡通、不吓人。origin 在足底。 */
  function tinyMouse(c, opt) {
    opt = opt || {};
    var s = "";
    if (!opt.noShadow) s += shadow(-0.4, 0.8, 4.2, 1.2, 0.1);
    s += "<path d=\"M4.8 -2.2 C8.5 -3.2 11 -1.2 12.5 -0.4\" fill=\"none\" stroke=\"#6A5A50\" stroke-width=\"0.7\" stroke-linecap=\"round\"/>";
    s += "<ellipse cx=\"0\" cy=\"-3.2\" rx=\"5.1\" ry=\"3.1\" fill=\"#8A7A6E\" stroke=\"#5A4A42\" stroke-width=\"0.45\"/>";
    s += "<ellipse cx=\"-4.2\" cy=\"-3.8\" rx=\"2.6\" ry=\"2.1\" fill=\"#7A6A60\" stroke=\"#5A4A42\" stroke-width=\"0.4\"/>";
    s += "<ellipse cx=\"-5.6\" cy=\"-5.6\" rx=\"1.15\" ry=\"1.35\" fill=\"#8A7A6E\" stroke=\"#5A4A42\" stroke-width=\"0.35\"/>";
    s += "<ellipse cx=\"-3.4\" cy=\"-5.8\" rx=\"1.05\" ry=\"1.25\" fill=\"#8A7A6E\" stroke=\"#5A4A42\" stroke-width=\"0.35\"/>";
    s += "<ellipse cx=\"-5.6\" cy=\"-5.6\" rx=\"0.55\" ry=\"0.65\" fill=\"#C4A8A0\" opacity=\"0.7\"/>";
    s += "<circle cx=\"-5.2\" cy=\"-4.1\" r=\"0.45\" fill=\"#3A322C\"/>";
    s += "<circle cx=\"-5.35\" cy=\"-4.22\" r=\"0.18\" fill=\"#EDE6DE\" opacity=\"0.7\"/>";
    s += "<path d=\"M-6.6 -3.5 L-8.2 -3.2\" stroke=\"#5A4A42\" stroke-width=\"0.3\" stroke-linecap=\"round\"/>";
    return s;
  }

  /* 从衣里抽出的丝绵 + 叠好的夹衣。origin 在衣堆底。 */
  function flossOut(c, opt) {
    opt = opt || {};
    var s = "";
    s += mianAo(c, { kind: "jia", openLining: true, flossInside: false, noShadow: opt.noShadow, tone: opt.tone || "silk" });
    s += "<g transform=\"translate(10 -22) rotate(-18)\">" + silkFloss(c, { kind: "loose", noShadow: true, sc: 0.72 }) + "</g>";
    s += silkPull(6, -28, 22, -40, 1.1);
    s += silkPull(8, -18, 24, -30, 1);
    return s;
  }

  /* 叠好的待收纳衣裳。 */
  function foldedClothes(c, opt) {
    opt = opt || {};
    uid++;
    var id = "fd" + uid;
    var a = toneOf(c, id, opt.tone || "silk");
    var b = toneOf(c, id + "b", "pale");
    var s = "";
    if (!opt.noShadow) s += shadow(0, 1.6, 16, 2.6, 0.1);
    s += "<path d=\"M-16 -1 L-14 -10 L14 -10 L16 -1 Z\" fill=\"" + b.body + "\" stroke=\"" + b.stroke + "\" stroke-width=\"0.7\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M-15 -10 L-13 -18 L13 -18 L15 -10 Z\" fill=\"" + a.body + "\" stroke=\"" + a.stroke + "\" stroke-width=\"0.75\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M-13 -18 L-11 -24 L11 -24 L13 -18 Z\" fill=\"" + a.lining + "\" stroke=\"" + a.linStroke + "\" stroke-width=\"0.6\"/>";
    s += "<path d=\"M-8 -6 Q0 -8 8 -6\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"0.55\" opacity=\"0.45\"/>";
    s += "<path d=\"M-7 -14 Q0 -16 7 -14\" fill=\"none\" stroke=\"" + a.hi + "\" stroke-width=\"0.55\" opacity=\"0.5\"/>";
    return s;
  }

  function tag(x, y, text, opt) {
    opt = opt || {};
    var fs = opt.fs || 11;
    var fill = opt.fill || "#3E4852";
    var anchor = opt.anchor || "middle";
    var s = "<text x=\"" + r1(x) + "\" y=\"" + r1(y) + "\" text-anchor=\"" + anchor + "\" font-family=\"'Noto Serif CJK SC','Songti SC',serif\" font-size=\"" + fs + "\" font-weight=\"700\" fill=\"" + fill + "\" letter-spacing=\"0.06em\">" + text + "</text>";
    if (opt.sub) {
      s += "<text x=\"" + r1(x) + "\" y=\"" + r1(y + (opt.gap || 11)) + "\" text-anchor=\"" + anchor + "\" font-family=\"'Noto Sans CJK SC',sans-serif\" font-size=\"" + (opt.subFs || 7.5) + "\" fill=\"#6A6560\">" + opt.sub + "</text>";
    }
    return s;
  }

  function stepDot(x, y, n) {
    return "<g transform=\"translate(" + r1(x) + " " + r1(y) + ")\">" +
      "<circle r=\"6.2\" fill=\"#C996A0\" stroke=\"#B98490\" stroke-width=\"0.7\"/>" +
      "<text x=\"0\" y=\"3.4\" text-anchor=\"middle\" font-family=\"'Noto Serif CJK SC',serif\" font-size=\"8.5\" font-weight=\"700\" fill=\"#FFFFFF\">" + n + "</text>" +
      "</g>";
  }

  function arrow(x1, y1, x2, y2) {
    return "<path d=\"M" + r1(x1) + " " + r1(y1) + " L" + r1(x2) + " " + r1(y2) + "\" fill=\"none\" stroke=\"#C996A0\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>" +
      "<path d=\"M" + r1(x2 - 4) + " " + r1(y2 - 3) + " L" + r1(x2) + " " + r1(y2) + " L" + r1(x2 - 4) + " " + r1(y2 + 3) + "\" fill=\"none\" stroke=\"#C996A0\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>";
  }

  window.MIANYI = {
    parts: {
      courtyardFloor: courtyardFloor,
      softWindow: softWindow,
      lowTable: lowTable,
      mianAo: mianAo,
      paddedJacket: mianAo,
      danYi: danYi,
      jiaYi: jiaYi,
      silkFloss: silkFloss,
      flossLayer: flossLayer,
      needleBasket: needleBasket,
      flossBasket: flossBasket,
      trousers: mianKu,
      mianKu: mianKu,
      waiPao: waiPao,
      robeWithJacket: robeWithJacket,
      loom: loom,
      nightLamp: nightLamp,
      silkSkein: silkSkein,
      tinyMouse: tinyMouse,
      flossOut: flossOut,
      foldedClothes: foldedClothes,
      tag: tag,
      stepDot: stepDot,
      arrow: arrow
    }
  };
})();
