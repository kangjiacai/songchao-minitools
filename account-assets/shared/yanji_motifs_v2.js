/* 宋朝姑娘·腌齑器物（精细版 v2）——No.36 霜后腌菜篇。
 * 依赖 wine_motifs_v2.js（WINE.ctx / blossom / fall / disc）。
 * 着地点 (0,0)，向上为负 y。opt.noShadow 可关影。
 * 形制为文献与宋画意绘，非文物复原。
 * 瓮与罂是陶/粗瓷储藏器：小口或中口圆腹，深褐釉、青釉或酱釉，可有薄釉泪痕与肩线。
 * 不是玻璃梅森罐，不是泡菜塑料桶，不是清宫珐琅罐，不是景德宝蓝白大瓶当主物。
 * 菘是宋意白菜（叶帮青、心可偏黄白），不是卷心菜圆球；韭菜是细长青绿叶。
 * 盐是雪白细盐一小碟；泥封是湿土封住坛口；糠火是小而低、有人照看的糠壳火塘。
 */
(function () {
  var W = window.WINE, INK = "#3E4852", ROSE = "#C996A0", BLUSH = "#ECCECE", GOLD = "#D6AA78";
  var WOOD = "#8A6E4E", CEL = "#5D7F7B";
  var uid = 0;
  function r1(n) { return Math.round(n * 100) / 100; }
  function shadow(cx, cy, rx, ry, op) {
    return "<ellipse cx=\"" + cx + "\" cy=\"" + cy + "\" rx=\"" + rx + "\" ry=\"" + ry + "\" fill=\"" + INK + "\" opacity=\"" + (op || 0.11) + "\"/>";
  }
  function frostSpark(x, y, r) {
    r = r || 1.1;
    return "<g opacity=\"0.7\">" +
      "<path d=\"M" + r1(x) + " " + r1(y - r * 1.6) + " L" + r1(x) + " " + r1(y + r * 1.6) + "\" stroke=\"#FFFFFF\" stroke-width=\"0.45\" stroke-linecap=\"round\"/>" +
      "<path d=\"M" + r1(x - r * 1.4) + " " + r1(y) + " L" + r1(x + r * 1.4) + " " + r1(y) + "\" stroke=\"#FFFFFF\" stroke-width=\"0.45\" stroke-linecap=\"round\"/>" +
      "<circle cx=\"" + r1(x) + "\" cy=\"" + r1(y) + "\" r=\"" + r1(r * 0.35) + "\" fill=\"#FFFFFF\" opacity=\"0.85\"/>" +
      "</g>";
  }

  /* 廊下浅色地面带，略带霜意冷白，仍是奶油系，不是黑夜地面。origin 沿用 y 为带面上沿。 */
  function courtyardFloor(c, y) {
    uid++;
    var id = "cf" + uid;
    var fl = c.lg(id, 0, 0, 0, 1, [[0, "#F2EBE0"], [1, "#DDD4C4"]]);
    return "<path d=\"M6 " + y + " C80 " + (y - 8) + " 200 " + (y - 8) + " 294 " + y + " L294 " + (y + 28) + " L6 " + (y + 28) + " Z\" fill=\"" + fl + "\" opacity=\"0.9\"/>" +
      "<path d=\"M20 " + (y + 8) + " Q150 " + (y + 4) + " 280 " + (y + 8) + "\" fill=\"none\" stroke=\"#FFF8EE\" stroke-width=\"0.7\" opacity=\"0.55\"/>" +
      "<path d=\"M36 " + (y + 16) + " Q150 " + (y + 12) + " 264 " + (y + 16) + "\" fill=\"none\" stroke=\"#D6C4A8\" stroke-width=\"0.45\" opacity=\"0.35\"/>" +
      "<path d=\"M48 " + (y + 6) + " Q90 " + (y + 3) + " 128 " + (y + 7) + "\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"0.55\" opacity=\"0.35\"/>";
  }

  /* 柔亮晨窗。origin 在窗框下沿中央。晨光略偏冷白，不要夜月、不要黑夜。 */
  function softWindow(c, opt) {
    opt = opt || {};
    uid++;
    var id = "sw" + uid;
    var frame = c.lg(id + "f", 0, 0, 1, 0, [[0, "#E4C898"], [0.5, "#C4A06A"], [1, "#8A6E4E"]]);
    var pane = c.rg(id + "p", "55%", "28%", "80%", [[0, "#FBFDFC", 0.96], [0.4, "#E8EEE8", 0.86], [1, "#D4DCD6", 0.7]]);
    var glow = c.rg(id + "g", "50%", "50%", "75%", [[0, "#F4F7F4", 0.34], [1, "#E4E8E0", 0]]);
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
    s += "<path d=\"M" + (-hw + 3) + " " + (-h + 6) + " L" + (-hw + 3) + " " + (-8) + "\" stroke=\"#F4F8F4\" stroke-width=\"0.7\" opacity=\"0.6\"/>";
    return s;
  }

  /* 霜瓦屋檐。origin 在檐口中央（额枋下沿）。浅弧瓦当、坡顶与薄霜，是一角廊下屋檐，不是悬挂的齿耙。 */
  function frostTiles(c, opt) {
    opt = opt || {};
    uid++;
    var id = "ft" + uid;
    var n = opt.n || 6;
    var tileW = opt.tileW || 11;
    var rise = opt.h || 18;
    var totalW = n * tileW;
    var wood = c.lg(id + "w", 0, 0, 0, 1, [[0, "#E0C494"], [1, "#8A6E4E"]]);
    var tile = c.lg(id + "t", 0, 0, 0, 1, [[0, "#B8C4BC"], [0.55, "#8A9A92"], [1, "#6A7A72"]]);
    var slope = c.lg(id + "s", 0, 1, 0, 0, [[0, "#9AAA9E"], [1, "#C8D2CC"]]);
    var s = "";
    var hw = totalW / 2;
    if (!opt.noShadow) s += shadow(0, 2, hw * 0.85, 2.2, 0.1);
    if (opt.posts !== false) {
      var post = c.lg(id + "p", 0, 0, 1, 0, [[0, "#E8D4B0"], [1, "#8A6E4E"]]);
      s += "<rect x=\"" + r1(-hw + 3) + "\" y=\"0\" width=\"3.2\" height=\"" + r1(opt.postH || 16) + "\" rx=\"0.4\" fill=\"" + post + "\" stroke=\"#6A5238\" stroke-width=\"0.4\"/>";
      s += "<rect x=\"" + r1(hw - 6.2) + "\" y=\"0\" width=\"3.2\" height=\"" + r1(opt.postH || 16) + "\" rx=\"0.4\" fill=\"" + post + "\" stroke=\"#6A5238\" stroke-width=\"0.4\"/>";
    }
    s += "<path d=\"M" + r1(-hw - 3) + " " + r1(-rise) + " L" + r1(hw + 3) + " " + r1(-rise - 2) + " L" + r1(hw + 1) + " -3.2 L" + r1(-hw - 1) + " -2.4 Z\" fill=\"" + slope + "\" stroke=\"#4A5A52\" stroke-width=\"0.55\"/>";
    var i, x0, cx;
    for (i = 0; i <= n; i++) {
      x0 = -hw + i * tileW;
      s += "<path d=\"M" + r1(x0) + " -2.6 L" + r1(x0 + (i === n ? 2 : 3)) + " " + r1(-rise + (i === n ? -1.2 : 0.6)) + "\" fill=\"none\" stroke=\"#5A6A62\" stroke-width=\"0.45\" opacity=\"0.7\"/>";
      s += "<path d=\"M" + r1(x0 + 0.6) + " " + r1(-rise + 1.2) + " L" + r1(x0 + 2.2) + " -3\" fill=\"none\" stroke=\"#F4F7F4\" stroke-width=\"0.7\" stroke-opacity=\"0.55\" stroke-linecap=\"round\"/>";
    }
    s += "<rect x=\"" + r1(-hw - 2) + "\" y=\"-3.4\" width=\"" + r1(totalW + 4) + "\" height=\"3.4\" rx=\"0.5\" fill=\"" + wood + "\" stroke=\"#6A5238\" stroke-width=\"0.5\"/>";
    for (i = 0; i < n; i++) {
      cx = -hw + (i + 0.5) * tileW;
      s += "<ellipse cx=\"" + r1(cx) + "\" cy=\"-0.2\" rx=\"" + r1(tileW * 0.42) + "\" ry=\"2.1\" fill=\"" + tile + "\" stroke=\"#4A5A52\" stroke-width=\"0.4\"/>";
      s += "<path d=\"M" + r1(cx - tileW * 0.28) + " -1.1 Q" + r1(cx) + " -2.4 " + r1(cx + tileW * 0.28) + " -1.1\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"0.7\" stroke-opacity=\"0.8\" stroke-linecap=\"round\"/>";
    }
    s += "<path d=\"M" + r1(-hw - 3) + " " + r1(-rise) + " L" + r1(hw + 3) + " " + r1(-rise - 2) + "\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.4\" stroke-linecap=\"round\" opacity=\"0.75\"/>";
    s += "<path d=\"M" + r1(-hw + 4) + " " + r1(-rise + 3) + " Q0 " + r1(-rise + 1.4) + " " + r1(hw - 4) + " " + r1(-rise + 1.6) + "\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"0.6\" opacity=\"0.4\"/>";
    return s;
  }

  /* 矮木案/板。origin 在足底中央。桌面前沿约在 y=-h。 */
  function lowTable(c, opt) {
    opt = opt || {};
    uid++;
    var id = "lt" + uid;
    var Wd = opt.w || 90;
    var D = opt.d || 11;
    var h = opt.h || 16;
    var top = c.lg(id + "t", 0, 0, 0, 1, [[0, "#E8D4B4"], [1, "#C4A06A"]]);
    var side = c.lg(id + "s", 0, 0, 0, 1, [[0, "#C4A078"], [1, "#8A6E4E"]]);
    var hw = Wd / 2;
    var s = "";
    if (!opt.noShadow) s += shadow(0, 2, hw * 0.82, 3.2, 0.12);
    s += "<path d=\"M" + r1(-hw + 6) + " 0 L" + r1(-hw + 8) + " " + r1(-h) + " L" + r1(-hw + 12) + " " + r1(-h) + " L" + r1(-hw + 10) + " 0 Z\" fill=\"" + side + "\" stroke=\"#6A5238\" stroke-width=\"0.55\"/>";
    s += "<path d=\"M" + r1(hw - 6) + " 0 L" + r1(hw - 8) + " " + r1(-h) + " L" + r1(hw - 12) + " " + r1(-h) + " L" + r1(hw - 10) + " 0 Z\" fill=\"" + side + "\" stroke=\"#6A5238\" stroke-width=\"0.55\"/>";
    s += "<path d=\"M" + r1(-hw) + " " + r1(-h) + " L" + r1(-hw + 4) + " " + r1(-h - D) + " L" + r1(hw - 4) + " " + r1(-h - D) + " L" + r1(hw) + " " + r1(-h) + " Z\" fill=\"" + top + "\" stroke=\"#6A5238\" stroke-width=\"0.7\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M" + r1(-hw + 10) + " " + r1(-h - 2) + " Q0 " + r1(-h - 4) + " " + r1(hw - 10) + " " + r1(-h - 2) + "\" fill=\"none\" stroke=\"#FFF4E0\" stroke-width=\"0.6\" opacity=\"0.45\"/>";
    return s;
  }

  function glazeOf(c, id, tone) {
    if (tone === "celadon") {
      return {
        body: c.lg(id + "b", 0, 0, 1, 0, [[0, "#C5D3CE"], [0.35, "#E4EEEA"], [0.7, "#9BB0A8"], [1, "#6E8B82"]]),
        stroke: "#4A5E58",
        drip: "#5E7A72",
        hi: "#F4FAF6",
        rim: "#D5E2DC",
        inner: "#E8F0EC"
      };
    }
    if (tone === "dark") {
      return {
        body: c.lg(id + "b", 0, 0, 1, 0, [[0, "#8A6A52"], [0.4, "#6A4A36"], [1, "#4A3226"]]),
        stroke: "#3A2418",
        drip: "#3E2A1E",
        hi: "#C4A890",
        rim: "#8A6E58",
        inner: "#D8C8B4"
      };
    }
    return {
      body: c.lg(id + "b", 0, 0, 1, 0, [[0, "#C49A6E"], [0.4, "#A87848"], [1, "#7A5230"]]),
      stroke: "#5A3A22",
      drip: "#6A4228",
      hi: "#E8D0B0",
      rim: "#D4B48A",
      inner: "#E8D8C0"
    };
  }

  function mudCap(c, id, cx, cy, rx, ry) {
    var mud = c.lg(id + "md", 0, 0, 0, 1, [[0, "#C4A078"], [0.4, "#A07A4C"], [1, "#6E4C2C"]]);
    var lump = "M" + r1(cx - rx) + " " + r1(cy + ry * 0.15) +
      " Q" + r1(cx - rx * 0.85) + " " + r1(cy - ry * 0.55) + " " + r1(cx - rx * 0.45) + " " + r1(cy - ry * 0.7) +
      " Q" + r1(cx - rx * 0.1) + " " + r1(cy - ry * 1.15) + " " + r1(cx + rx * 0.18) + " " + r1(cy - ry * 0.72) +
      " Q" + r1(cx + rx * 0.7) + " " + r1(cy - ry * 0.85) + " " + r1(cx + rx * 0.95) + " " + r1(cy - ry * 0.2) +
      " Q" + r1(cx + rx * 1.02) + " " + r1(cy + ry * 0.35) + " " + r1(cx + rx * 0.4) + " " + r1(cy + ry * 0.45) +
      " Q" + r1(cx) + " " + r1(cy + ry * 0.55) + " " + r1(cx - rx * 0.5) + " " + r1(cy + ry * 0.4) +
      " Q" + r1(cx - rx * 0.95) + " " + r1(cy + ry * 0.35) + " " + r1(cx - rx) + " " + r1(cy + ry * 0.15) + " Z";
    var s = "<path d=\"" + lump + "\" fill=\"" + mud + "\" stroke=\"#5A3A20\" stroke-width=\"0.7\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M" + r1(cx - rx * 0.55) + " " + r1(cy - ry * 0.15) + " Q" + r1(cx - rx * 0.15) + " " + r1(cy - ry * 0.85) + " " + r1(cx + rx * 0.12) + " " + r1(cy - ry * 0.2) + "\" fill=\"none\" stroke=\"#E4C898\" stroke-width=\"0.75\" opacity=\"0.5\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M" + r1(cx - rx * 0.4) + " " + r1(cy + ry * 0.1) + " Q" + r1(cx) + " " + r1(cy - ry * 0.05) + " " + r1(cx + rx * 0.35) + " " + r1(cy + ry * 0.18) + "\" fill=\"none\" stroke=\"#6A4A2E\" stroke-width=\"0.35\" opacity=\"0.45\"/>";
    s += "<path d=\"M" + r1(cx + rx * 0.05) + " " + r1(cy - ry * 0.2) + " Q" + r1(cx + rx * 0.4) + " " + r1(cy - ry * 0.05) + " " + r1(cx + rx * 0.28) + " " + r1(cy + ry * 0.28) + "\" fill=\"none\" stroke=\"#6A4A2E\" stroke-width=\"0.3\" opacity=\"0.4\"/>";
    s += "<ellipse cx=\"" + r1(cx - rx * 0.28) + "\" cy=\"" + r1(cy - ry * 0.05) + "\" rx=\"" + r1(rx * 0.1) + "\" ry=\"" + r1(ry * 0.12) + "\" fill=\"#8A6238\" opacity=\"0.35\"/>";
    s += "<ellipse cx=\"" + r1(cx + rx * 0.32) + "\" cy=\"" + r1(cy + ry * 0.08) + "\" rx=\"" + r1(rx * 0.09) + "\" ry=\"" + r1(ry * 0.1) + "\" fill=\"#8A6238\" opacity=\"0.3\"/>";
    s += "<ellipse cx=\"" + r1(cx + rx * 0.08) + "\" cy=\"" + r1(cy - ry * 0.45) + "\" rx=\"" + r1(rx * 0.12) + "\" ry=\"" + r1(ry * 0.1) + "\" fill=\"#C8A070\" opacity=\"0.4\"/>";
    return s;
  }

  function vegInMouth(cx, cy, rx, kind) {
    var s = "";
    if (kind === "chopped") {
      var bits = [[-0.45, 0.05, "#7A9A62"], [0.05, -0.15, "#C8D4A0"], [0.4, 0.1, "#6E8E58"], [-0.15, 0.25, "#B8C878"], [0.25, 0.28, "#8AAA6A"], [-0.3, -0.2, "#D0D8B0"]];
      for (var i = 0; i < bits.length; i++) {
        var b = bits[i];
        s += "<ellipse cx=\"" + r1(cx + rx * b[0]) + "\" cy=\"" + r1(cy + rx * b[1] * 0.45) + "\" rx=\"" + r1(rx * 0.16) + "\" ry=\"" + r1(rx * 0.07) + "\" fill=\"" + b[2] + "\" stroke=\"#4A5E3A\" stroke-width=\"0.25\"/>";
      }
    } else if (kind === "whole") {
      s += "<ellipse cx=\"" + r1(cx) + "\" cy=\"" + r1(cy) + "\" rx=\"" + r1(rx * 0.62) + "\" ry=\"" + r1(rx * 0.22) + "\" fill=\"#8AAA72\" stroke=\"#4A5E3A\" stroke-width=\"0.35\"/>";
      s += "<ellipse cx=\"" + r1(cx) + "\" cy=\"" + r1(cy - rx * 0.06) + "\" rx=\"" + r1(rx * 0.4) + "\" ry=\"" + r1(rx * 0.14) + "\" fill=\"#E8EED0\"/>";
      s += "<path d=\"M" + r1(cx) + " " + r1(cy - rx * 0.18) + " L" + r1(cx) + " " + r1(cy + rx * 0.12) + "\" stroke=\"#D0D8B0\" stroke-width=\"0.45\"/>";
    } else {
      s += "<path d=\"M" + r1(cx - rx * 0.35) + " " + r1(cy + rx * 0.08) + " Q" + r1(cx - rx * 0.1) + " " + r1(cy - rx * 0.25) + " " + r1(cx + rx * 0.05) + " " + r1(cy + rx * 0.02) + "\" fill=\"none\" stroke=\"#6A8A4A\" stroke-width=\"1.1\" stroke-linecap=\"round\"/>";
      s += "<path d=\"M" + r1(cx - rx * 0.1) + " " + r1(cy + rx * 0.1) + " Q" + r1(cx + rx * 0.15) + " " + r1(cy - rx * 0.2) + " " + r1(cx + rx * 0.4) + " " + r1(cy + rx * 0.06) + "\" fill=\"none\" stroke=\"#7A9A5A\" stroke-width=\"1.0\" stroke-linecap=\"round\"/>";
      s += "<ellipse cx=\"" + r1(cx + rx * 0.08) + "\" cy=\"" + r1(cy + rx * 0.04) + "\" rx=\"" + r1(rx * 0.28) + "\" ry=\"" + r1(rx * 0.1) + "\" fill=\"#D8E0B8\" opacity=\"0.85\"/>";
    }
    return s;
  }

  /* 大瓮。origin 在足底中央。圆腹稳重，中口。tone: soy|celadon|dark。
   * opt.mudSeal 泥封坛口；opt.open 开口可见内壁（洗净待用，默认不见菜）；
   * opt.content 仅在已入瓮时使用：'chopped'|'whole'|'mixed'；
   * opt.cutaway 剖面，可见封泥厚度与瓮内菜；opt.lid 加盖（与泥封不同时用）。 */
  function weng(c, opt) {
    opt = opt || {};
    uid++;
    var id = "wg" + uid;
    var H = opt.h || 54;
    var belly = opt.belly || 22;
    var mouth = opt.mouth || 11;
    var foot = opt.foot || 11;
    var tone = opt.tone || "soy";
    var g = glazeOf(c, id, tone);
    var neckY = -H * 0.78;
    var rimY = -H * 0.86;
    var bellyY = -H * 0.42;
    var footH = H * 0.08;
    var s = "";
    if (!opt.noShadow) s += shadow(0, 2.2, belly * 0.92, 3.4, 0.13);
    if (opt.cutaway) {
      s += jarCutaway(c, id, H, belly, mouth, foot, footH, neckY, rimY, bellyY, g, opt);
      return s;
    }
    s += "<path d=\"M" + r1(-foot) + " 0 C" + r1(-foot * 1.05) + " " + r1(-footH) + " " + r1(-belly * 0.85) + " " + r1(-H * 0.18) + " " + r1(-belly) + " " + r1(bellyY) +
      " C" + r1(-belly * 1.02) + " " + r1(-H * 0.62) + " " + r1(-mouth * 1.25) + " " + r1(neckY) + " " + r1(-mouth) + " " + r1(rimY) +
      " L" + r1(mouth) + " " + r1(rimY) +
      " C" + r1(mouth * 1.25) + " " + r1(neckY) + " " + r1(belly * 1.02) + " " + r1(-H * 0.62) + " " + r1(belly) + " " + r1(bellyY) +
      " C" + r1(belly * 0.85) + " " + r1(-H * 0.18) + " " + r1(foot * 1.05) + " " + r1(-footH) + " " + r1(foot) + " 0 Z\" fill=\"" + g.body + "\" stroke=\"" + g.stroke + "\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M" + r1(-belly * 0.72) + " " + r1(-H * 0.2) + " Q" + r1(-belly * 0.55) + " " + r1(-H * 0.48) + " " + r1(-belly * 0.42) + " " + r1(rimY + 4) + "\" fill=\"none\" stroke=\"" + g.hi + "\" stroke-width=\"1.4\" stroke-opacity=\"0.55\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M" + r1(-belly * 0.7) + " " + r1(-H * 0.58) + " Q0 " + r1(-H * 0.54) + " " + r1(belly * 0.7) + " " + r1(-H * 0.58) + "\" fill=\"none\" stroke=\"" + g.stroke + "\" stroke-width=\"0.45\" opacity=\"0.4\"/>";
    s += "<path d=\"M" + r1(-belly * 0.15) + " " + r1(-H * 0.5) + " C" + r1(-belly * 0.12) + " " + r1(-H * 0.38) + " " + r1(-belly * 0.22) + " " + r1(-H * 0.28) + " " + r1(-belly * 0.18) + " " + r1(-H * 0.18) + "\" fill=\"none\" stroke=\"" + g.drip + "\" stroke-width=\"1.6\" stroke-opacity=\"0.45\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M" + r1(belly * 0.32) + " " + r1(-H * 0.52) + " C" + r1(belly * 0.3) + " " + r1(-H * 0.4) + " " + r1(belly * 0.4) + " " + r1(-H * 0.3) + " " + r1(belly * 0.36) + " " + r1(-H * 0.2) + "\" fill=\"none\" stroke=\"" + g.drip + "\" stroke-width=\"1.2\" stroke-opacity=\"0.35\" stroke-linecap=\"round\"/>";
    s += "<ellipse cx=\"0\" cy=\"" + r1(rimY) + "\" rx=\"" + r1(mouth) + "\" ry=\"" + r1(mouth * 0.32) + "\" fill=\"" + g.rim + "\" stroke=\"" + g.stroke + "\" stroke-width=\"0.8\"/>";
    if (opt.mudSeal) {
      s += mudCap(c, id, 0, rimY - mouth * 0.12, mouth * 0.95, mouth * 0.48);
    } else if (opt.lid) {
      var lid = c.lg(id + "ld", 0, 0, 0, 1, [[0, g.rim], [1, tone === "celadon" ? "#8AA098" : "#8A6A48"]]);
      s += "<ellipse cx=\"0\" cy=\"" + r1(rimY - 1.2) + "\" rx=\"" + r1(mouth * 1.08) + "\" ry=\"" + r1(mouth * 0.36) + "\" fill=\"" + lid + "\" stroke=\"" + g.stroke + "\" stroke-width=\"0.7\"/>";
      s += "<ellipse cx=\"0\" cy=\"" + r1(rimY - 3.4) + "\" rx=\"" + r1(mouth * 0.28) + "\" ry=\"" + r1(mouth * 0.16) + "\" fill=\"" + g.rim + "\" stroke=\"" + g.stroke + "\" stroke-width=\"0.5\"/>";
    } else if (opt.open) {
      s += "<ellipse cx=\"0\" cy=\"" + r1(rimY) + "\" rx=\"" + r1(mouth * 0.82) + "\" ry=\"" + r1(mouth * 0.24) + "\" fill=\"" + g.inner + "\" stroke=\"" + g.stroke + "\" stroke-width=\"0.4\" opacity=\"0.95\"/>";
      if (opt.content && opt.content !== "empty") s += vegInMouth(0, rimY + mouth * 0.02, mouth, opt.content);
    } else {
      s += "<ellipse cx=\"0\" cy=\"" + r1(rimY) + "\" rx=\"" + r1(mouth * 0.78) + "\" ry=\"" + r1(mouth * 0.22) + "\" fill=\"" + g.inner + "\" stroke=\"" + g.stroke + "\" stroke-width=\"0.35\" opacity=\"0.8\"/>";
    }
    return s;
  }

  function jarCutaway(c, id, H, belly, mouth, foot, footH, neckY, rimY, bellyY, g, opt) {
    var brine = c.lg(id + "br", 0, 0, 0, 1, [[0, "#EDE6CC"], [1, "#C8C090"]]);
    var innerWall = c.lg(id + "iw", 1, 0, 0, 0, [[0, "#F3E6D0"], [1, "#D0B898"]]);
    var s = "";
    var wall = Math.max(2.6, belly * 0.12);
    s += "<path d=\"M" + r1(-foot) + " 0 C" + r1(-foot * 1.05) + " " + r1(-footH) + " " + r1(-belly * 0.85) + " " + r1(-H * 0.18) + " " + r1(-belly) + " " + r1(bellyY) +
      " C" + r1(-belly * 1.02) + " " + r1(-H * 0.62) + " " + r1(-mouth * 1.25) + " " + r1(neckY) + " " + r1(-mouth) + " " + r1(rimY) +
      " L0 " + r1(rimY) + " L0 0 Z\" fill=\"" + g.body + "\" stroke=\"" + g.stroke + "\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M" + r1(-belly * 0.7) + " " + r1(-H * 0.22) + " Q" + r1(-belly * 0.5) + " " + r1(-H * 0.5) + " " + r1(-belly * 0.38) + " " + r1(rimY + 5) + "\" fill=\"none\" stroke=\"" + g.hi + "\" stroke-width=\"1.2\" stroke-opacity=\"0.5\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M0 0 L0 " + r1(rimY) + " L" + r1(mouth) + " " + r1(rimY) +
      " C" + r1(mouth * 1.25) + " " + r1(neckY) + " " + r1(belly * 1.02) + " " + r1(-H * 0.62) + " " + r1(belly) + " " + r1(bellyY) +
      " C" + r1(belly * 0.85) + " " + r1(-H * 0.18) + " " + r1(foot * 1.05) + " " + r1(-footH) + " " + r1(foot) + " 0 Z\" fill=\"" + innerWall + "\" stroke=\"" + g.stroke + "\" stroke-width=\"0.75\"/>";
    /* 壁厚：剖面右半内侧空腔 */
    s += "<path d=\"M" + r1(wall) + " " + r1(-footH * 0.3) +
      " L" + r1(wall) + " " + r1(rimY + 1.6) +
      " L" + r1(mouth - 1.4) + " " + r1(rimY + 1.6) +
      " C" + r1(mouth * 0.85) + " " + r1(neckY) + " " + r1((belly - wall)) + " " + r1(-H * 0.6) + " " + r1(belly - wall) + " " + r1(bellyY) +
      " C" + r1((belly - wall) * 0.85) + " " + r1(-H * 0.18) + " " + r1(foot - wall * 0.45) + " " + r1(-footH) + " " + r1(foot - wall * 0.5) + " " + r1(-footH * 0.15) +
      " Z\" fill=\"" + brine + "\" stroke=\"" + g.stroke + "\" stroke-width=\"0.4\"/>";
    /* 剖面切开的壁厚边 */
    s += "<path d=\"M0 0 L0 " + r1(rimY) + "\" stroke=\"" + g.stroke + "\" stroke-width=\"1.3\"/>";
    s += "<path d=\"M0 0 L" + r1(wall) + " " + r1(-footH * 0.3) + " L" + r1(wall) + " " + r1(rimY + 1.6) + " L0 " + r1(rimY) + "\" fill=\"#C4A078\" stroke=\"" + g.stroke + "\" stroke-width=\"0.45\" opacity=\"0.9\"/>";
    s += "<ellipse cx=\"" + r1((belly - wall) * 0.45) + "\" cy=\"" + r1(-H * 0.26) + "\" rx=\"" + r1(6.4) + "\" ry=\"" + r1(3.4) + "\" fill=\"#7A9A58\" stroke=\"#4A5E3A\" stroke-width=\"0.3\"/>";
    s += "<path d=\"M" + r1((belly - wall) * 0.45 - 3) + " " + r1(-H * 0.26) + " L" + r1((belly - wall) * 0.45 + 3) + " " + r1(-H * 0.26) + "\" stroke=\"#E8F0D0\" stroke-width=\"0.4\"/>";
    s += "<ellipse cx=\"" + r1((belly - wall) * 0.3) + "\" cy=\"" + r1(-H * 0.4) + "\" rx=\"" + r1(5.6) + "\" ry=\"" + r1(2.8) + "\" fill=\"#D0D8A8\" stroke=\"#6A6A42\" stroke-width=\"0.3\"/>";
    s += "<ellipse cx=\"" + r1((belly - wall) * 0.52) + "\" cy=\"" + r1(-H * 0.52) + "\" rx=\"" + r1(5.8) + "\" ry=\"" + r1(2.9) + "\" fill=\"#6E8E50\" stroke=\"#4A5E3A\" stroke-width=\"0.3\"/>";
    s += "<path d=\"M" + r1(wall + 2.2) + " " + r1(-H * 0.62) + " Q" + r1(belly * 0.4) + " " + r1(-H * 0.66) + " " + r1(belly - wall - 2) + " " + r1(-H * 0.6) + "\" fill=\"none\" stroke=\"#5A7A4A\" stroke-width=\"1.05\" stroke-linecap=\"round\"/>";
    if (opt.mudSeal !== false) {
      var mudFill = c.lg(id + "msx", 0, 0, 0, 1, [[0, "#C4A078"], [0.5, "#A07A4C"], [1, "#6E4C2C"]]);
      s += "<path d=\"M" + r1(-mouth * 1.05) + " " + r1(rimY) +
        " Q" + r1(-mouth * 0.7) + " " + r1(rimY - mouth * 0.95) + " 0 " + r1(rimY - mouth * 1.15) +
        " Q" + r1(mouth * 0.7) + " " + r1(rimY - mouth * 0.95) + " " + r1(mouth * 1.05) + " " + r1(rimY) +
        " L" + r1(mouth * 0.15) + " " + r1(rimY) +
        " L" + r1(mouth * 0.2) + " " + r1(rimY + 2.2) +
        " L" + r1(-mouth * 0.15) + " " + r1(rimY + 2.2) +
        " L" + r1(-mouth * 0.1) + " " + r1(rimY) + " Z\" fill=\"" + mudFill + "\" stroke=\"#5A3A20\" stroke-width=\"0.65\" stroke-linejoin=\"round\"/>";
      s += "<path d=\"M" + r1(-mouth * 0.55) + " " + r1(rimY - 1) + " Q0 " + r1(rimY - mouth * 0.7) + " " + r1(mouth * 0.2) + " " + r1(rimY - 2) + "\" fill=\"none\" stroke=\"#E4C898\" stroke-width=\"0.6\" opacity=\"0.5\"/>";
      s += "<path d=\"M" + r1(-mouth * 0.12) + " " + r1(rimY) + " L" + r1(-mouth * 0.16) + " " + r1(rimY + 2.2) + " M" + r1(mouth * 0.12) + " " + r1(rimY) + " L" + r1(mouth * 0.18) + " " + r1(rimY + 2.2) + "\" stroke=\"#5A3A20\" stroke-width=\"0.4\"/>";
    }
    return s;
  }

  /* 小罂。较瘦小。origin 在足底中央。 */
  function yingJar(c, opt) {
    opt = opt || {};
    opt = Object.assign({ h: 42, belly: 12.5, mouth: 6.5, foot: 6.2, tone: opt.tone || "celadon" }, opt);
    return weng(c, opt);
  }

  /* 菘 / 白菜。origin 在根底。长形抱合的大白菜：下部叶帮宽而偏白/浅黄，上部多层皱边绿叶与叶脉。
   * 不是杨桃（两瓣尖顶中槽），不是莲花瓣，不是卷心菜圆球。opt.cut 切段；opt.chopped 碎段一堆。 */
  function cabbage(c, opt) {
    opt = opt || {};
    uid++;
    var id = "cb" + uid;
    var sc = opt.sc || 1;
    var s = "";
    if (opt.chopped) {
      if (!opt.noShadow) s += shadow(0, 1.6, 16, 3.2, 0.1);
      var bits = [
        [-9, -4, 15, 5.4, -16], [5, -3, 14, 5.0, 12],
        [-2, -11, 13, 4.8, -8], [10, -9, 12, 4.4, 20],
        [-12, -13, 11, 4.2, 10], [2, -17, 13.5, 4.6, -12],
        [11, -5, 10.5, 3.8, 8]
      ];
      for (var i = 0; i < bits.length; i++) {
        var b = bits[i];
        var hw = b[2] / 2, hh = b[3] / 2;
        s += "<g transform=\"translate(" + b[0] + " " + b[1] + ") rotate(" + b[4] + ")\">" +
          "<path d=\"M" + r1(-hw) + " 0 C" + r1(-hw) + " " + r1(-hh) + " " + r1(-hw * 0.35) + " " + r1(-hh) + " 0 " + r1(-hh) +
          " C" + r1(hw * 0.35) + " " + r1(-hh) + " " + r1(hw) + " " + r1(-hh) + " " + r1(hw) + " 0" +
          " C" + r1(hw) + " " + r1(hh) + " " + r1(hw * 0.35) + " " + r1(hh) + " 0 " + r1(hh) +
          " C" + r1(-hw * 0.35) + " " + r1(hh) + " " + r1(-hw) + " " + r1(hh) + " " + r1(-hw) + " 0 Z\" fill=\"#8AAA66\" stroke=\"#4A5E3A\" stroke-width=\"0.4\"/>" +
          "<path d=\"M" + r1(-hw) + " 0 C" + r1(-hw) + " " + r1(-hh) + " " + r1(-hw * 0.2) + " " + r1(-hh) + " " + r1(-hw * 0.05) + " " + r1(-hh * 0.15) +
          " L" + r1(-hw * 0.05) + " " + r1(hh * 0.15) +
          " C" + r1(-hw * 0.2) + " " + r1(hh) + " " + r1(-hw) + " " + r1(hh) + " " + r1(-hw) + " 0 Z\" fill=\"#F2F0D8\" stroke=\"#C4C498\" stroke-width=\"0.3\"/>" +
          "<path d=\"M" + r1(-hw * 0.15) + " " + r1(-hh * 0.55) + " L" + r1(-hw * 0.15) + " " + r1(hh * 0.55) + "\" stroke=\"#E8E8C8\" stroke-width=\"0.55\" stroke-linecap=\"round\"/>" +
          "</g>";
      }
      return sc !== 1 ? "<g transform=\"scale(" + sc + ")\">" + s + "</g>" : s;
    }
    if (!opt.noShadow) s += shadow(0, 1.8, 11, 2.6, 0.11);
    var stemG = c.lg(id + "st", 0, 0, 1, 0, [[0, "#F7F4E2"], [0.45, "#EDE8C8"], [1, "#D4CEA0"]]);
    var leafDk = c.lg(id + "ld", 1, 0, 0, 0, [[0, "#5E7E40"], [0.55, "#7A9A54"], [1, "#4E6E34"]]);
    var leafMd = c.lg(id + "lm", 0, 0, 1, 0, [[0, "#6E8E4C"], [0.55, "#8AAA62"], [1, "#5E7E40"]]);
    var leafLt = c.lg(id + "ll", 0, 1, 0, 0, [[0, "#E8E8B8"], [0.45, "#C4D080"], [1, "#8AAA62"]]);

    function ruffleLeaf(flip, fill, yOff) {
      yOff = yOff || 0;
      return "<g transform=\"scale(" + flip + " 1) translate(0 " + yOff + ")\">" +
        "<path d=\"M-3.2 -13 C-8 -15 -11.6 -18 -11.1 -22.5 C-13 -25 -11.4 -27.5 -10.1 -29.6 C-11.7 -32 -8.4 -34.8 -5 -35.4 C-2.4 -36 -0.8 -34.2 -1.1 -31.6 C-2 -26 -2.6 -19 -3.2 -13.4 Z\" fill=\"" + fill + "\" stroke=\"#3E5A2E\" stroke-width=\"0.5\" stroke-linejoin=\"round\"/>" +
        "<path d=\"M-4.4 -16.5 Q-8 -20.5 -8.4 -25 Q-9.2 -28.5 -6.8 -32\" fill=\"none\" stroke=\"#D8E8C0\" stroke-width=\"0.5\" opacity=\"0.65\" stroke-linecap=\"round\"/>" +
        "<path d=\"M-4.2 -20 Q-6.4 -24 -5.8 -29 M-4.8 -23 Q-7.2 -26.5 -6.6 -30\" fill=\"none\" stroke=\"#D8E8C0\" stroke-width=\"0.32\" opacity=\"0.45\" stroke-linecap=\"round\"/>" +
        "</g>";
    }

    /* 先画上部多层皱边绿叶（圆顶、有波缘与叶脉），再画下部宽叶帮，避免中间一条浅槽贯穿全高 */
    s += ruffleLeaf(-1, leafDk, 0);
    s += ruffleLeaf(1, leafMd, 0.6);
    s += ruffleLeaf(-1, leafMd, 2.2);
    s += "<g transform=\"scale(0.78 0.86) translate(-1.2 -3)\">" + ruffleLeaf(1, leafLt, 0).replace("scale(1 1)", "scale(1 1)") + "</g>";

    /* 菜心：数片淡黄绿的圆顶皱叶聚在上部，不是尖瓣 */
    s += "<path d=\"M-4.6 -22 C-6.2 -24 -6.8 -28 -5.2 -32.5 C-3.6 -36.2 -0.8 -37 0.6 -34.2 C-0.6 -29 -2.2 -25 -4.6 -22 Z\" fill=\"" + leafLt + "\" stroke=\"#8A9A58\" stroke-width=\"0.45\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M4.4 -21.5 C6.2 -24 6.6 -28.5 5 -32.8 C3.2 -36.4 0.4 -37 -0.8 -34 C0.8 -29 2.2 -24.5 4.4 -21.5 Z\" fill=\"#C8D486\" stroke=\"#8A9A58\" stroke-width=\"0.45\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M-2.4 -24 C-3.4 -27 -3 -32 0 -36.6 C3 -32 3.2 -27 2.2 -24 C1 -26 -1 -26 -2.4 -24 Z\" fill=\"#E8E8B8\" stroke=\"#A8B878\" stroke-width=\"0.45\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M-3.8 -26 Q-4.6 -29.5 -3.2 -33.5 M2.2 -25.5 Q3.4 -29.5 2.4 -33.2 M0 -25.5 L0 -35\" fill=\"none\" stroke=\"#F4F4D4\" stroke-width=\"0.4\" opacity=\"0.75\" stroke-linecap=\"round\"/>";
    /* 顶缘再加两道浅波，读成皱边而不是尖顶 */
    s += "<path d=\"M-5.2 -32.2 Q-3.2 -35.6 -0.4 -35.2 Q2.4 -36.4 4.8 -32.6\" fill=\"none\" stroke=\"#6A8A48\" stroke-width=\"0.45\" opacity=\"0.55\" stroke-linecap=\"round\"/>";

    /* 下部叶帮：宽、白/浅黄，纵棱清楚 */
    s += "<path d=\"M-5.6 0 C-6.6 -3.2 -6.9 -8.5 -6.3 -16.2 L6.3 -16.2 C6.9 -8.5 6.6 -3.2 5.6 0 Z\" fill=\"" + stemG + "\" stroke=\"#A8A478\" stroke-width=\"0.55\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M-5.4 -15.8 C-3 -17.2 3 -17.2 5.4 -15.8\" fill=\"none\" stroke=\"#C8C490\" stroke-width=\"0.4\" opacity=\"0.7\"/>";
    var ribs = [-4.2, -2.1, 0, 2.1, 4.2];
    for (var r = 0; r < ribs.length; r++) {
      var x = ribs[r];
      var xt = x * 0.92;
      s += "<path d=\"M" + r1(x) + " -1.2 L" + r1(xt) + " -15.2\" fill=\"none\" stroke=\"#C8C490\" stroke-width=\"0.7\" stroke-linecap=\"round\" opacity=\"0.85\"/>";
      s += "<path d=\"M" + r1(x - 0.55) + " -1.6 L" + r1(xt - 0.5) + " -14.6\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"0.45\" stroke-linecap=\"round\" opacity=\"0.55\"/>";
    }
    /* 叶基轻轻覆在叶帮上沿，连接上下，仍保持帮宽叶皱的分区 */
    s += "<path d=\"M-6 -14.5 Q-3.5 -18.5 0 -17.2 Q3.5 -18.5 6 -14.5\" fill=\"#8AAA62\" stroke=\"#4A5E3A\" stroke-width=\"0.4\" opacity=\"0.9\"/>";
    s += "<path d=\"M-3.6 -15.2 Q0 -19 3.6 -15.2\" fill=\"#C4D080\" stroke=\"#7A8A50\" stroke-width=\"0.3\" opacity=\"0.8\"/>";

    if (opt.cut) {
      s += "<path d=\"M-7.2 -0.2 L7.2 -0.2 L6.4 2.2 L-6.4 2.2 Z\" fill=\"#F3F1DC\" stroke=\"#A8A478\" stroke-width=\"0.4\"/>";
      s += "<ellipse cx=\"-2.6\" cy=\"0.8\" rx=\"1.5\" ry=\"1.05\" fill=\"#E8E8C8\" stroke=\"#C8C890\" stroke-width=\"0.3\"/>";
      s += "<ellipse cx=\"2.6\" cy=\"0.8\" rx=\"1.5\" ry=\"1.05\" fill=\"#E8E8C8\" stroke=\"#C8C890\" stroke-width=\"0.3\"/>";
    }
    return sc !== 1 ? "<g transform=\"scale(" + sc + ")\">" + s + "</g>" : s;
  }

  /* 韭菜。细长青绿叶，不是洋葱或大蒜。opt.chopped 为切段。origin 在根底。 */
  function chives(c, opt) {
    opt = opt || {};
    var s = "";
    if (opt.chopped) {
      if (!opt.noShadow) s += shadow(0, 1.4, 10, 2.2, 0.1);
      var segs = [[-8, -2, 10, 18], [-4, -8, 9, -12], [2, -3, 11, 8], [6, -10, 8, -22], [9, -4, 9, 28], [-10, -11, 7, 6]];
      for (var i = 0; i < segs.length; i++) {
        var g = segs[i];
        s += "<rect x=\"" + g[0] + "\" y=\"" + g[1] + "\" width=\"1.15\" height=\"" + g[2] + "\" rx=\"0.55\" fill=\"#5A8A42\" stroke=\"#3A5E2A\" stroke-width=\"0.2\" transform=\"rotate(" + g[3] + " " + g[0] + " " + g[1] + ")\"/>";
      }
      return s;
    }
    if (!opt.noShadow) s += shadow(0, 1.5, 7, 2, 0.1);
    var blades = [
      [-3.2, -26, -5.5, "#4E7A38"], [-1.6, -30, -2.2, "#5A8A42"],
      [0, -32, 0.8, "#6A9A4A"], [1.5, -29, 3.2, "#4A7234"],
      [3.0, -25, 6.0, "#5E8E40"], [-2.4, -22, -7.5, "#6A9848"],
      [2.2, -22, 8.2, "#527A36"]
    ];
    s += "<ellipse cx=\"0\" cy=\"-1.2\" rx=\"3.4\" ry=\"1.6\" fill=\"#E8E8C8\" stroke=\"#A8B878\" stroke-width=\"0.35\"/>";
    for (var j = 0; j < blades.length; j++) {
      var bl = blades[j];
      s += "<path d=\"M" + r1(bl[0] * 0.3) + " -1.2 C" + r1(bl[0]) + " " + r1(bl[1] * 0.45) + " " + r1(bl[0] + bl[2] * 0.35) + " " + r1(bl[1] * 0.8) + " " + r1(bl[0] + bl[2] * 0.15) + " " + r1(bl[1]) + "\" fill=\"none\" stroke=\"" + bl[3] + "\" stroke-width=\"1.15\" stroke-linecap=\"round\"/>";
      s += "<path d=\"M" + r1(bl[0] * 0.3 + 0.25) + " -3 C" + r1(bl[0] + 0.2) + " " + r1(bl[1] * 0.5) + " " + r1(bl[0] + bl[2] * 0.3) + " " + r1(bl[1] * 0.75) + " " + r1(bl[0] + bl[2] * 0.12) + " " + r1(bl[1] + 2) + "\" fill=\"none\" stroke=\"#C8E0A8\" stroke-width=\"0.35\" stroke-opacity=\"0.45\" stroke-linecap=\"round\"/>";
    }
    return s;
  }

  /* 雪白吴盐小碟。不是碘盐包装袋。origin 在碟足。 */
  function saltDish(c, opt) {
    opt = opt || {};
    uid++;
    var id = "sd" + uid;
    var r = opt.r || 11;
    var body = c.lg(id + "b", 0, 0, 1, 0, [[0, "#F2E6D0"], [0.5, "#E8D8C0"], [1, "#C8B090"]]);
    var salt = c.rg(id + "s", "45%", "40%", "70%", [[0, "#FFFFFF"], [0.65, "#F4F4F0"], [1, "#E4E0D8"]]);
    var s = "";
    if (!opt.noShadow) s += shadow(0, 1.4, r * 0.85, 2.0, 0.11);
    s += "<path d=\"M" + r1(-r * 0.4) + " 0 C" + r1(-r * 0.95) + " " + r1(-r * 0.15) + " " + r1(-r) + " " + r1(-r * 0.55) + " " + r1(-r) + " " + r1(-r * 0.7) +
      " L" + r1(r) + " " + r1(-r * 0.7) +
      " C" + r1(r) + " " + r1(-r * 0.55) + " " + r1(r * 0.95) + " " + r1(-r * 0.15) + " " + r1(r * 0.4) + " 0 Z\" fill=\"" + body + "\" stroke=\"#8A6E4E\" stroke-width=\"0.7\" stroke-linejoin=\"round\"/>";
    s += "<ellipse cx=\"0\" cy=\"" + r1(-r * 0.7) + "\" rx=\"" + r1(r) + "\" ry=\"" + r1(r * 0.28) + "\" fill=\"#F6ECD8\" stroke=\"#8A6E4E\" stroke-width=\"0.65\"/>";
    s += "<ellipse cx=\"0\" cy=\"" + r1(-r * 0.62) + "\" rx=\"" + r1(r * 0.72) + "\" ry=\"" + r1(r * 0.2) + "\" fill=\"" + salt + "\" stroke=\"#D0CCC4\" stroke-width=\"0.3\"/>";
    s += "<ellipse cx=\"" + r1(-r * 0.15) + "\" cy=\"" + r1(-r * 0.78) + "\" rx=\"" + r1(r * 0.22) + "\" ry=\"" + r1(r * 0.1) + "\" fill=\"#FFFFFF\" opacity=\"0.8\"/>";
    s += "<circle cx=\"" + r1(-r * 0.28) + "\" cy=\"" + r1(-r * 0.58) + "\" r=\"0.55\" fill=\"#FFFFFF\"/>";
    s += "<circle cx=\"" + r1(r * 0.18) + "\" cy=\"" + r1(-r * 0.52) + "\" r=\"0.45\" fill=\"#FFFFFF\"/>";
    s += "<circle cx=\"" + r1(r * 0.32) + "\" cy=\"" + r1(-r * 0.66) + "\" r=\"0.4\" fill=\"#F0F0EC\"/>";
    return s;
  }

  /* 清泉水瓯。origin 在足底。水清浅，略见冷青，不要现代玻璃杯。 */
  function springBowl(c, opt) {
    opt = opt || {};
    uid++;
    var id = "sp" + uid;
    var r = opt.r || 12;
    var body = c.lg(id + "b", 0, 0, 1, 0, [[0, "#C3DAD5"], [0.4, "#F2F8F5"], [1, "#98B8B3"]]);
    var water = c.lg(id + "w", 0, 0, 0, 1, [[0, "#EEF6F4"], [1, "#C5D8D4"]]);
    var footH = r * 0.2, bodyH = r * 0.85, rimY = -(footH + bodyH);
    var s = "";
    if (!opt.noShadow) s += shadow(0, 1.6, r * 0.78, 2.2, 0.11);
    s += "<path d=\"M" + r1(-r * 0.3) + " 0 L" + r1(-r * 0.26) + " " + r1(-footH) + " L" + r1(r * 0.26) + " " + r1(-footH) + " L" + r1(r * 0.3) + " 0 Z\" fill=\"#DCEAE5\" stroke=\"" + CEL + "\" stroke-width=\"0.6\"/>";
    s += "<path d=\"M" + r1(-r * 0.32) + " " + r1(-footH) +
      " C" + r1(-r * 0.92) + " " + r1(-footH - bodyH * 0.15) + " " + r1(-r * 1.02) + " " + r1(-footH - bodyH * 0.7) + " " + r1(-r) + " " + r1(rimY) +
      " L" + r1(r) + " " + r1(rimY) +
      " C" + r1(r * 1.02) + " " + r1(-footH - bodyH * 0.7) + " " + r1(r * 0.92) + " " + r1(-footH - bodyH * 0.15) + " " + r1(r * 0.32) + " " + r1(-footH) +
      " Z\" fill=\"" + body + "\" stroke=\"" + CEL + "\" stroke-width=\"0.75\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M" + r1(-r * 0.6) + " " + r1(-footH - bodyH * 0.22) + " Q" + r1(-r * 0.38) + " " + r1(-footH - bodyH * 0.62) + " " + r1(-r * 0.46) + " " + r1(rimY + 2) + "\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.15\" stroke-opacity=\"0.65\" stroke-linecap=\"round\"/>";
    s += "<ellipse cx=\"0\" cy=\"" + r1(rimY) + "\" rx=\"" + r1(r) + "\" ry=\"" + r1(r * 0.22) + "\" fill=\"#E3EFEA\" stroke=\"" + CEL + "\" stroke-width=\"0.7\"/>";
    s += "<ellipse cx=\"0\" cy=\"" + r1(rimY + r * 0.05) + "\" rx=\"" + r1(r * 0.78) + "\" ry=\"" + r1(r * 0.15) + "\" fill=\"" + water + "\" stroke=\"#7A9A94\" stroke-width=\"0.35\"/>";
    s += "<path d=\"M" + r1(-r * 0.35) + " " + r1(rimY + r * 0.02) + " Q" + r1(-r * 0.05) + " " + r1(rimY - r * 0.06) + " " + r1(r * 0.28) + " " + r1(rimY + r * 0.04) + "\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"0.7\" opacity=\"0.75\" stroke-linecap=\"round\"/>";
    return s;
  }

  /* 空廊弃叶。略发黄的白菜叶散落一堆。origin 在堆底中央。 */
  function discardedLeaves(c, opt) {
    opt = opt || {};
    var s = "";
    if (!opt.noShadow) s += shadow(0, 1.8, 16, 3.2, 0.1);
    function wilt(x, y, rot, w, h, fill, vein) {
      return "<g transform=\"translate(" + x + " " + y + ") rotate(" + rot + ")\">" +
        "<path d=\"M0 0 C" + r1(-w) + " " + r1(-h * 0.18) + " " + r1(-w * 1.05) + " " + r1(-h * 0.6) + " " + r1(-w * 0.15) + " " + r1(-h) +
        " C" + r1(w * 0.2) + " " + r1(-h * 0.62) + " " + r1(w * 0.95) + " " + r1(-h * 0.22) + " 0 0 Z\" fill=\"" + fill + "\" stroke=\"#6A6A42\" stroke-width=\"0.5\" opacity=\"0.95\"/>" +
        "<path d=\"M0 " + r1(-h * 0.06) + " Q" + r1(w * 0.05) + " " + r1(-h * 0.5) + " " + r1(-w * 0.05) + " " + r1(-h * 0.9) + "\" fill=\"none\" stroke=\"" + (vein || "#E8E0B8") + "\" stroke-width=\"0.45\" opacity=\"0.7\"/>" +
        "<path d=\"M0 " + r1(-h * 0.35) + " Q" + r1(-w * 0.3) + " " + r1(-h * 0.45) + " " + r1(-w * 0.4) + " " + r1(-h * 0.55) + "\" fill=\"none\" stroke=\"" + (vein || "#E8E0B8") + "\" stroke-width=\"0.3\" opacity=\"0.45\"/>" +
        "</g>";
    }
    s += wilt(-7, -1, -55, 7.5, 18, "#C4B86A");
    s += wilt(7, 0, 40, 7.2, 16, "#A8A05A");
    s += wilt(-1, -3, 8, 8, 15, "#D0C878");
    s += wilt(11, -5, 62, 6.2, 13, "#B8A860");
    s += wilt(-13, -6, -78, 6, 12, "#C8B870");
    return s;
  }

  /* 坛口泥封特写。origin 在瓮足。默认为放大的泥封瓮；opt.cutaway 用剖面。 */
  function mudSeal(c, opt) {
    opt = opt || {};
    return weng(c, Object.assign({ mudSeal: true, tone: opt.tone || "soy", cutaway: !!opt.cutaway, h: opt.h || 56, belly: opt.belly || 23 }, opt));
  }

  /* 小糠火。浅盆/低塘里的糠壳，火焰极小，有人照看的感觉。绝不是熊熊炭炉。origin 在盆足。 */
  function chaffFire(c, opt) {
    opt = opt || {};
    uid++;
    var id = "cfir" + uid;
    var basin = c.lg(id + "b", 0, 0, 1, 0, [[0, "#C4A078"], [0.5, "#A87848"], [1, "#7A5230"]]);
    var glow = c.rg(id + "g", "50%", "50%", "70%", [[0, "#F0C878", 0.5], [0.55, "#E8A85A", 0.2], [1, "#E8A85A", 0]]);
    var s = "";
    if (!opt.noShadow) s += shadow(0, 2.2, 16, 3.0, 0.13);
    s += "<ellipse cx=\"0\" cy=\"-16\" rx=\"20\" ry=\"12\" fill=\"" + glow + "\"/>";
    s += "<path d=\"M-16 0 C-17.5 -5 -18.5 -10 -18 -13.5 L18 -13.5 C18.5 -10 17.5 -5 16 0 Z\" fill=\"" + basin + "\" stroke=\"#5A3A22\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/>";
    s += "<ellipse cx=\"0\" cy=\"-13.5\" rx=\"18\" ry=\"5.0\" fill=\"#C4A078\" stroke=\"#5A3A22\" stroke-width=\"0.7\"/>";
    s += "<ellipse cx=\"0\" cy=\"-12.6\" rx=\"15.2\" ry=\"3.8\" fill=\"#8A6A42\"/>";
    var husks = [[-8, -12.8, 3.0, 1.3, -20], [-3, -13.8, 2.6, 1.2, 12], [4, -13.2, 2.8, 1.3, -8], [9, -12.6, 2.3, 1.1, 18], [-11, -12.0, 2.2, 1.0, 6], [1, -12.2, 2.5, 1.15, -14], [7, -14.0, 2.1, 1.0, 24], [-5, -11.6, 2.0, 0.9, 8], [11, -13.4, 1.8, 0.85, -12]];
    for (var i = 0; i < husks.length; i++) {
      var u = husks[i];
      s += "<ellipse cx=\"" + u[0] + "\" cy=\"" + u[1] + "\" rx=\"" + u[2] + "\" ry=\"" + u[3] + "\" fill=\"" + (i % 2 ? "#D4B068" : "#B89050") + "\" stroke=\"#6A5228\" stroke-width=\"0.25\" transform=\"rotate(" + u[4] + " " + u[0] + " " + u[1] + ")\"/>";
    }
    function flame(x, y, h, fill) {
      return "<path d=\"M" + r1(x) + " " + r1(y) + " C" + r1(x - 1.7) + " " + r1(y - h * 0.4) + " " + r1(x - 0.7) + " " + r1(y - h * 0.75) + " " + r1(x) + " " + r1(y - h) +
        " C" + r1(x + 0.7) + " " + r1(y - h * 0.75) + " " + r1(x + 1.7) + " " + r1(y - h * 0.4) + " " + r1(x) + " " + r1(y) + " Z\" fill=\"" + fill + "\" opacity=\"0.95\"/>";
    }
    s += flame(-2.0, -14.6, 6.2, "#E07030");
    s += flame(1.8, -14.8, 7.2, "#F09038");
    s += flame(0, -15.0, 5.0, "#FFE49A");
    s += "<path d=\"M0.3 -20 C-1.4 -24 1.6 -27.5 0.4 -31\" fill=\"none\" stroke=\"#E8D8C0\" stroke-width=\"1.0\" stroke-opacity=\"0.4\" stroke-linecap=\"round\"/>";
    return s;
  }

  /* 草覆盖出黄芽。大菜覆草，可见黄白菜心。origin 在根底。opt.parted 草略分开。 */
  function huangya(c, opt) {
    opt = opt || {};
    uid++;
    var id = "hy" + uid;
    var s = "";
    if (!opt.noShadow) s += shadow(0, 2.2, 16, 3.4, 0.13);
    var heart = c.lg(id + "h", 0, 1, 0, 0, [[0, "#F8F4C8"], [0.5, "#EDE4A4"], [1, "#D4C878"]]);
    var strawG = c.lg(id + "st", 0, 0, 1, 0, [[0, "#E8D090"], [1, "#B89048"]]);
    /* 先画被覆盖的菜体轮廓，再覆草，左侧揭开见黄白心 */
    s += "<path d=\"M-4 0 C-14 -8 -16 -22 -10 -38 C-4 -46 6 -44 12 -34 C16 -22 14 -8 6 0 Z\" fill=\"#C8C070\" stroke=\"#8A8448\" stroke-width=\"0.5\" opacity=\"0.85\"/>";
    function straw(x1, y1, x2, y2, w, fill) {
      return "<path d=\"M" + r1(x1) + " " + r1(y1) + " Q" + r1((x1 + x2) / 2 + (y1 - y2) * 0.08) + " " + r1((y1 + y2) / 2) + " " + r1(x2) + " " + r1(y2) + "\" fill=\"none\" stroke=\"" + fill + "\" stroke-width=\"" + w + "\" stroke-linecap=\"round\" opacity=\"0.92\"/>";
    }
    var bundle = [
      [4, -1, 10, -36, 1.5, "#C4A05A"], [8, 0, 16, -30, 1.4, "#D4B068"],
      [2, -2, 6, -40, 1.6, "#B89048"], [10, -2, 14, -34, 1.35, "#C8A858"],
      [6, 0, 18, -24, 1.3, "#D8C078"], [0, -1, 4, -38, 1.45, "#B89450"],
      [12, -1, 20, -28, 1.25, "#C4A45C"], [5, -3, 12, -42, 1.2, "#D0B46A"],
      [9, 0, 8, -32, 1.4, "#E0C880"], [14, -2, 22, -22, 1.15, "#C8A860"],
      [3, 0, 0, -34, 1.3, "#C4A05A"], [11, -3, 18, -36, 1.2, "#D4B068"],
      [7, -1, 14, -28, 1.35, "#B89048"], [1, -2, 8, -30, 1.15, "#D8C078"]
    ];
    for (var i = 0; i < bundle.length; i++) {
      var t = bundle[i];
      s += straw(t[0], t[1], t[2], t[3], t[4], t[5]);
    }
    /* 左侧揭开：黄白脆嫩的菜心 */
    s += "<path d=\"M-2 0 C-9 -8 -10 -22 -6 -36 C-3 -42 1 -40 1 -30 C-1 -18 -1.5 -8 -2 0 Z\" fill=\"" + heart + "\" stroke=\"#B8B068\" stroke-width=\"0.55\"/>";
    s += "<path d=\"M-3.5 0 C-8 -6 -8.5 -18 -5 -32 C-3 -36 -1 -34 -1.2 -26 C-2 -16 -3 -6 -3.5 0 Z\" fill=\"#F4F0C4\" stroke=\"#C8C080\" stroke-width=\"0.4\"/>";
    s += "<path d=\"M-2.2 -4 L-3.2 -30\" stroke=\"#FFFCEC\" stroke-width=\"0.65\" opacity=\"0.8\"/>";
    s += "<path d=\"M-2 -14 Q-3.4 -18 -4.2 -24\" fill=\"none\" stroke=\"#F8F4D0\" stroke-width=\"0.35\" opacity=\"0.7\"/>";
    /* 根际略见外叶 */
    s += "<path d=\"M-6 0 C-10 -4 -11 -10 -8 -14 C-5 -8 -4 -3 -3 0 Z\" fill=\"#A8B060\" stroke=\"#6A6A42\" stroke-width=\"0.4\" opacity=\"0.85\"/>";
    return s;
  }

  /* 浇了黄齑的饭碗，可附一小饼。origin 在碗足。opt.withBing 在右侧略偏后画出饼，调用时注意不要重叠。 */
  function riceBowlWithPickle(c, opt) {
    opt = opt || {};
    uid++;
    var id = "rb" + uid;
    var r = opt.r || 13;
    var body = c.lg(id + "b", 0, 0, 1, 0, [[0, "#E4C4A4"], [0.4, "#F3E2D0"], [1, "#C49A72"]]);
    var rice = c.lg(id + "r", 0, 0, 0, 1, [[0, "#FFF8EC"], [1, "#E8D8B4"]]);
    var footH = r * 0.2, bodyH = r * 0.78, rimY = -(footH + bodyH);
    var s = "";
    if (!opt.noShadow) s += shadow(0, 1.6, r * 0.8, 2.2, 0.11);
    s += "<path d=\"M" + r1(-r * 0.3) + " 0 L" + r1(-r * 0.26) + " " + r1(-footH) + " L" + r1(r * 0.26) + " " + r1(-footH) + " L" + r1(r * 0.3) + " 0 Z\" fill=\"#D4B090\" stroke=\"#8A5E42\" stroke-width=\"0.6\"/>";
    s += "<path d=\"M" + r1(-r * 0.32) + " " + r1(-footH) +
      " C" + r1(-r * 0.9) + " " + r1(-footH - bodyH * 0.15) + " " + r1(-r * 1.02) + " " + r1(-footH - bodyH * 0.7) + " " + r1(-r) + " " + r1(rimY) +
      " L" + r1(r) + " " + r1(rimY) +
      " C" + r1(r * 1.02) + " " + r1(-footH - bodyH * 0.7) + " " + r1(r * 0.9) + " " + r1(-footH - bodyH * 0.15) + " " + r1(r * 0.32) + " " + r1(-footH) +
      " Z\" fill=\"" + body + "\" stroke=\"#8A5E42\" stroke-width=\"0.75\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M" + r1(-r * 0.58) + " " + r1(-footH - bodyH * 0.22) + " Q" + r1(-r * 0.36) + " " + r1(-footH - bodyH * 0.6) + " " + r1(-r * 0.46) + " " + r1(rimY + 2) + "\" fill=\"none\" stroke=\"#FFF4E8\" stroke-width=\"1.1\" stroke-opacity=\"0.6\" stroke-linecap=\"round\"/>";
    s += "<ellipse cx=\"0\" cy=\"" + r1(rimY) + "\" rx=\"" + r1(r) + "\" ry=\"" + r1(r * 0.22) + "\" fill=\"#F0DCC8\" stroke=\"#8A5E42\" stroke-width=\"0.7\"/>";
    s += "<ellipse cx=\"0\" cy=\"" + r1(rimY + r * 0.04) + "\" rx=\"" + r1(r * 0.8) + "\" ry=\"" + r1(r * 0.16) + "\" fill=\"" + rice + "\" stroke=\"#C4B08A\" stroke-width=\"0.3\"/>";
    s += "<ellipse cx=\"" + r1(-r * 0.18) + "\" cy=\"" + r1(rimY + r * 0.02) + "\" rx=\"" + r1(r * 0.22) + "\" ry=\"" + r1(r * 0.08) + "\" fill=\"#C8D080\" stroke=\"#7A8A48\" stroke-width=\"0.3\"/>";
    s += "<ellipse cx=\"" + r1(r * 0.16) + "\" cy=\"" + r1(rimY + r * 0.05) + "\" rx=\"" + r1(r * 0.16) + "\" ry=\"" + r1(r * 0.06) + "\" fill=\"#B8C070\" stroke=\"#7A8A48\" stroke-width=\"0.25\"/>";
    s += "<path d=\"M" + r1(-r * 0.05) + " " + r1(rimY - r * 0.02) + " Q" + r1(r * 0.1) + " " + r1(rimY - r * 0.08) + " " + r1(r * 0.28) + " " + r1(rimY + r * 0.01) + "\" fill=\"#D4DC90\" stroke=\"#8A9A50\" stroke-width=\"0.3\"/>";
    if (opt.withBing) {
      var bing = c.lg(id + "bg", 0, 0, 1, 1, [[0, "#F0D8A8"], [1, "#D4A86A"]]);
      s += "<g transform=\"translate(" + r1(r + 8) + " " + r1(-1) + ")\">";
      s += "<ellipse cx=\"0\" cy=\"0\" rx=\"7.5\" ry=\"3.2\" fill=\"#C4A070\" opacity=\"0.25\"/>";
      s += "<ellipse cx=\"0\" cy=\"-2.2\" rx=\"7.2\" ry=\"6.2\" fill=\"" + bing + "\" stroke=\"#8A6A3A\" stroke-width=\"0.55\"/>";
      s += "<ellipse cx=\"0\" cy=\"-2.2\" rx=\"4.2\" ry=\"3.6\" fill=\"none\" stroke=\"#C49050\" stroke-width=\"0.4\" opacity=\"0.7\"/>";
      s += "<path d=\"M-2 -3.4 Q0 -4.2 2.2 -2.8\" fill=\"none\" stroke=\"#FFE8C0\" stroke-width=\"0.5\" opacity=\"0.6\"/>";
      s += "</g>";
    }
    return s;
  }

  /* 都城收贮车马小景。两轮木车载冬菜。意绘，不是写实长卷，不是现代卡车。origin 在车轮着地点。opt.small 更小一辆。默认不画牲畜，以免认不出。 */
  function streetStore(c, opt) {
    opt = opt || {};
    uid++;
    var id = "ss" + uid;
    var wood = c.lg(id + "w", 0, 0, 0, 1, [[0, "#E0C494"], [1, "#8A6E4E"]]);
    var s = "";
    var sc = opt.small ? 0.72 : 1;
    s += "<g transform=\"scale(" + sc + ")\">";
    if (!opt.noShadow) s += shadow(2, 2.2, 24, 3.2, 0.12);
    function wheel(x, r) {
      var w = "<g transform=\"translate(" + x + " 0)\">";
      w += "<circle r=\"" + r + "\" fill=\"#C4A078\" stroke=\"#5A3A22\" stroke-width=\"0.85\"/>";
      w += "<circle r=\"" + r1(r * 0.78) + "\" fill=\"none\" stroke=\"#8A6E4E\" stroke-width=\"0.4\"/>";
      w += "<circle r=\"" + r1(r * 0.2) + "\" fill=\"#8A6E4E\" stroke=\"#5A3A22\" stroke-width=\"0.4\"/>";
      for (var i = 0; i < 6; i++) w += "<path d=\"M0 0 L" + r1(Math.cos(i * Math.PI / 3) * r * 0.9) + " " + r1(Math.sin(i * Math.PI / 3) * r * 0.9) + "\" stroke=\"#6A5238\" stroke-width=\"0.5\"/>";
      w += "</g>";
      return w;
    }
    s += wheel(-12, 9);
    s += wheel(16, 9);
    s += "<path d=\"M-20 -9 L26 -9 L26 -16 L-20 -16 Z\" fill=\"" + wood + "\" stroke=\"#5A3A22\" stroke-width=\"0.75\" stroke-linejoin=\"round\"/>";
    s += "<path d=\"M-20 -9 L-20 -13 M26 -9 L26 -13\" stroke=\"#5A3A22\" stroke-width=\"0.7\"/>";
    s += "<path d=\"M26 -12.5 L40 -18\" stroke=\"#5A3A22\" stroke-width=\"1.2\" stroke-linecap=\"round\"/>";
    s += "<path d=\"M-16 -16 Q-8 -36 0 -18\" fill=\"#6E8E50\" stroke=\"#3E5A2E\" stroke-width=\"0.5\"/>";
    s += "<path d=\"M-4 -16 Q6 -40 16 -18\" fill=\"#8AAA66\" stroke=\"#3E5A2E\" stroke-width=\"0.5\"/>";
    s += "<path d=\"M8 -16 Q18 -34 24 -17\" fill=\"#D0D8A8\" stroke=\"#6A6A42\" stroke-width=\"0.45\"/>";
    s += "<path d=\"M-8 -22 Q2 -32 10 -22\" fill=\"#C8D4A0\" stroke=\"#6A6A42\" stroke-width=\"0.4\"/>";
    s += "<path d=\"M0 -18 L0 -30\" stroke=\"#F4F4DC\" stroke-width=\"0.55\" opacity=\"0.7\"/>";
    s += "</g>";
    return s;
  }

  /* 短标签。viewBox 单位字号，渲染后应可读。 */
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

  /* 淡霜气。 */
  function frostWisp(x, y, h, w) {
    h = h || 14; w = w || 4;
    var d = "M" + r1(x) + " " + r1(y) + " C " + r1(x - w) + " " + r1(y - h * 0.3) + " " + r1(x + w) + " " + r1(y - h * 0.62) + " " + r1(x) + " " + r1(y - h);
    return "<path d=\"" + d + "\" fill=\"none\" stroke=\"#E8EEEA\" stroke-width=\"2.2\" stroke-opacity=\"0.4\" stroke-linecap=\"round\"/>" +
      "<path d=\"" + d + "\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.15\" stroke-opacity=\"0.7\" stroke-linecap=\"round\"/>";
  }

  window.YANJI = {
    parts: {
      courtyardFloor: courtyardFloor,
      softWindow: softWindow,
      frostTiles: frostTiles,
      lowTable: lowTable,
      weng: weng,
      pickleJar: weng,
      yingJar: yingJar,
      cabbage: cabbage,
      song: cabbage,
      chives: chives,
      jiu: chives,
      saltDish: saltDish,
      springBowl: springBowl,
      discardedLeaves: discardedLeaves,
      mudSeal: mudSeal,
      chaffFire: chaffFire,
      huangya: huangya,
      grassCoveredCabbage: huangya,
      riceBowlWithPickle: riceBowlWithPickle,
      streetStore: streetStore,
      carts: streetStore,
      tag: tag,
      stepDot: stepDot,
      arrow: arrow,
      frostSpark: frostSpark,
      frostWisp: frostWisp
    }
  };
})();
