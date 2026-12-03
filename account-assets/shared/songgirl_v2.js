/* 宋朝姑娘（精细版 v2）——「宋朝姑娘生活说明书」固定角色，可复用 SVG 模块。
 *
 * 角色设定（与往期一致）：黑发、头顶一个高髻，髻根横一支金簪、簪头三颗珍珠，
 * 额间一点珍珠花钿，弯弯细眉，笑眯眯的闭眼，淡粉腮红，小小红唇，脸颊两点珍珠面靥，
 * 青碧色褙子配奶油色直领滚边，暖米/藕粉/青碧/驼色。
 *
 * 用法（浏览器环境，需先加载本文件；持物的姿势需要 wine_motifs_v2.js 提供器物）：
 *   var c = SONGGIRL.ctx('g1');                       // 每个 <svg> 一个 ctx（id 前缀不可重复）
 *   var inner = SONGGIRL.pose(c, 'holdCup', {});      // 局部坐标：原点=头部中心，y 向下
 *   var svg = c.wrap('-200 -240 400 700', inner);     // 或直接 SONGGIRL.svg('holdCup')
 *
 * 姿势（POSES）：
 *   stand     全身站立，叉手礼（手拢在袖里）                bbox -200 -240 400 920
 *   holdCup   半身，双手捧台盏                               bbox -200 -240 400 560（下缘到 y=330，可被案几遮住）
 *   pour      半身，一手提注子倾酒（需 WINE.parts.ewerSolo），另一手扶袖  bbox -260 -240 520 600
 *   sit       半身，坐在案后，双手轻叠搁在案上                bbox -200 -240 400 560
 *   point     半身，一手抬起食指指点讲解，另一手拢于腹前      bbox -200 -240 460 560
 * 选项：opts.cup（holdCup 里是否带台盏，默认 true）、opts.flip（左右镜像）、opts.tilt（头部倾斜角度）。
 */
(function () {
  var INK = '#3E4852', ROSE = '#C996A0', BLUSH = '#ECCECE', GOLD = '#D6AA78', CEL = '#5D7F7B';
  function r1(n) { return Math.round(n * 100) / 100; }
  function stopsStr(stops) {
    var s = '';
    for (var i = 0; i < stops.length; i++) s += '<stop offset="' + stops[i][0] + '" stop-color="' + stops[i][1] + '"' + (stops[i][2] !== undefined ? ' stop-opacity="' + stops[i][2] + '"' : '') + '/>';
    return s;
  }
  function ctx(p) {
    var defs = [], seen = {};
    return {
      p: p,
      lg: function (n, x1, y1, x2, y2, stops) {
        if (!seen[n]) { seen[n] = 1; defs.push('<linearGradient id="' + p + n + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '">' + stopsStr(stops) + '</linearGradient>'); }
        return 'url(#' + p + n + ')';
      },
      rg: function (n, cx, cy, r, stops) {
        if (!seen[n]) { seen[n] = 1; defs.push('<radialGradient id="' + p + n + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '">' + stopsStr(stops) + '</radialGradient>'); }
        return 'url(#' + p + n + ')';
      },
      raw: function (n, str) { if (!seen[n]) { seen[n] = 1; defs.push(str); } return 'url(#' + p + n + ')'; },
      wrap: function (vb, body) {
        return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs>' + defs.join('') + '</defs>' + body + '</svg>';
      }
    };
  }
  function mirror(s) { return '<g transform="scale(-1 1)">' + s + '</g>'; }
  function petal(len, w) {
    return 'M0 0 C ' + r1(-w) + ' ' + r1(-len * 0.28) + ' ' + r1(-w * 1.1) + ' ' + r1(-len * 0.82) + ' 0 ' + r1(-len) + ' C ' + r1(w * 1.1) + ' ' + r1(-len * 0.82) + ' ' + r1(w) + ' ' + r1(-len * 0.28) + ' 0 0Z';
  }
  function blossom(x, y, r, fill, stroke, core) {
    var s = '<g transform="translate(' + x + ' ' + y + ')">';
    for (var i = 0; i < 5; i++) s += '<circle cx="0" cy="' + r1(-r * 0.62) + '" r="' + r1(r * 0.52) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + r1(Math.max(0.5, r * 0.07)) + '" transform="rotate(' + (i * 72) + ')"/>';
    s += '<circle r="' + r1(r * 0.24) + '" fill="' + (core || GOLD) + '"/>';
    return s + '</g>';
  }
  function pearl(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#FFFDF7" stroke="#CDBFA6" stroke-width="' + r1(Math.max(0.6, r * 0.1)) + '"/>' +
      '<circle cx="' + r1(x - r * 0.32) + '" cy="' + r1(y - r * 0.34) + '" r="' + r1(r * 0.34) + '" fill="#FFFFFF"/>' +
      '<circle cx="' + r1(x + r * 0.3) + '" cy="' + r1(y + r * 0.32) + '" r="' + r1(r * 0.4) + '" fill="#E7D8C6" opacity="0.55"/>';
  }

  /* ---------- 材质 ---------- */
  function mats(c) {
    return {
      hair: c.rg('hair', '38%', '22%', '95%', [[0, '#5E5964'], [0.45, '#3C3842'], [1, '#2A272F']]),
      skin: c.lg('skin', 0, 0, 0, 1, [[0, '#FDF0E6'], [1, '#F4D9CA']]),
      skinH: c.lg('skinh', 0, 0, 1, 0, [[0, '#F2D3C2'], [0.5, '#FBE8DC'], [1, '#EFCDBB']]),
      robe: c.raw('robe', '<linearGradient id="' + c.p + 'robe" gradientUnits="userSpaceOnUse" x1="-146" y1="0" x2="146" y2="0">' + stopsStr([[0, '#9CBBB5'], [0.22, '#C6DCD7'], [0.55, '#B7D0CB'], [0.85, '#A2C0BA'], [1, '#8DB0AA']]) + '</linearGradient>'),
      robeV: c.lg('robev', 0, 0, 0, 1, [[0, '#C9DFDA'], [1, '#A4C2BC']]),
      trim: c.lg('trim', 0, 0, 1, 0, [[0, '#F0E4CE'], [0.5, '#FFFBF2'], [1, '#EADCC2']]),
      skirt: c.lg('skirt', 0, 0, 0, 1, [[0, '#F7E8E0'], [1, '#E9C7C4']]),
      pibo: c.lg('pibo', 0, 0, 1, 1, [[0, '#F6D5D6'], [0.5, '#EDB8BF'], [1, '#E3A2AE']]),
      gold: c.lg('gold', 0, 0, 0, 1, [[0, '#F6E2A8'], [0.5, '#D9B063'], [1, '#A8793A']]),
      lip: c.lg('lip', 0, 0, 0, 1, [[0, '#E88F98'], [1, '#CC6A78']]),
      blush: c.rg('blush', '50%', '50%', '50%', [[0, '#F3A9B0', 0.85], [0.6, '#F6BCC0', 0.4], [1, '#F8CFCF', 0]])
    };
  }

  /* ---------- 头部（原点 = 头部中心） ---------- */
  function head(c, opt) {
    opt = opt || {};
    var m = mats(c);
    var s = '';
    // 发后片
    s += '<ellipse cx="0" cy="4" rx="121" ry="113" fill="' + m.hair + '"/>';
    // 高髻
    s += '<ellipse cx="0" cy="-150" rx="47" ry="60" fill="' + m.hair + '"/>';
    s += '<path d="M-32 -176 C-22 -208 22 -208 32 -176 M-38 -156 C-30 -190 30 -190 38 -156 M-24 -142 C-10 -158 10 -158 24 -142" fill="none" stroke="#7A7480" stroke-width="1.1" stroke-opacity="0.55" stroke-linecap="round"/>';
    s += '<path d="M-26 -186 C-14 -204 10 -206 22 -196" fill="none" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="4" stroke-linecap="round"/>';
    // 发髻根部：束发带
    s += '<path d="M-46 -100 C-30 -88 30 -88 46 -100 L46 -92 C30 -78 -30 -78 -46 -92 Z" fill="#E7B7BE" stroke="#C27E8B" stroke-width="0.8" stroke-linejoin="round"/>';
    s += '<path d="M-40 -94 C-20 -84 20 -84 40 -94" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1"/>';
    // 金簪（横贯髻根）
    s += '<path d="M-90 -150 L96 -168" stroke="#6E4D22" stroke-width="8.4" stroke-linecap="round" opacity="0.22" transform="translate(1.6 2.6)"/>';
    s += '<path d="M-90 -150 L96 -168" stroke="#A8793A" stroke-width="7.4" stroke-linecap="round"/>';
    s += '<path d="M-90 -150 L96 -168" stroke="' + m.gold + '" stroke-width="5.6" stroke-linecap="round"/>';
    s += '<path d="M-84 -151 L90 -167.4" stroke="#FFF4CF" stroke-width="1.3" stroke-linecap="round" stroke-opacity="0.9"/>';
    s += '<circle cx="-92" cy="-149.4" r="6" fill="' + m.gold + '" stroke="#A8793A" stroke-width="1"/><circle cx="-93.4" cy="-151" r="1.9" fill="#FFF4CF"/>';
    s += '<path d="M-60 -147 l-1 4 M-30 -150 l-1 4 M0 -153 l-1 4 M30 -156 l-1 4 M60 -159 l-1 4" stroke="#A8793A" stroke-width="1" stroke-opacity="0.7"/>';
    // 簪头三颗珍珠（自右端向上排开）
    s += pearl(76, -185, 8.6) + pearl(92, -193, 9.4) + pearl(108, -203, 8.4);
    s += '<path d="M96 -168 L92 -184" stroke="#C9AA6C" stroke-width="1.4"/>';
    // 髻上一朵小梅花
    s += blossom(-26, -178, 8.6, '#F9E6E6', ROSE) + '<g transform="translate(-44 -168) scale(0.78)">' + blossom(0, 0, 8.6, '#F6D5DA', ROSE) + '</g>';
    // 颈：纤细、略收，向下自然外展入领口
    s += '<path d="M-15 96 C-15 120 -18 134 -29 146 C-34 150 -37 153 -38 157 C-24 171 -10 174 0 174 C10 174 24 171 38 157 C37 153 34 150 29 146 C18 134 15 120 15 96 Z" fill="' + m.skinH + '" stroke="#E8C6B4" stroke-width="0.8" stroke-linejoin="round"/>';
    s += '<path d="M-16 108 C-9 132 9 132 16 108 L16 96 L-16 96 Z" fill="#CF9C86" opacity="0.30"/>';
    s += '<path d="M-14 124 C-15 136 -20 146 -27 152 M14 124 C15 136 20 146 27 152" fill="none" stroke="#DDB19C" stroke-width="0.9" stroke-opacity="0.65" stroke-linecap="round"/>';
    s += '<path d="M-6 167 C-13 166 -21 163 -28 158 M6 167 C13 166 21 163 28 158" fill="none" stroke="#E2B8A4" stroke-width="1.3" stroke-opacity="0.55" stroke-linecap="round"/>';
    // 脸
    s += '<ellipse cx="0" cy="17" rx="92" ry="102" fill="' + m.skin + '" stroke="#EBC8B6" stroke-width="1"/>';
    s += '<path d="M-84 56 C-70 110 -30 124 0 124 C30 124 70 110 84 56 C68 100 30 114 0 114 C-30 114 -68 100 -84 56 Z" fill="#E9C0AE" opacity="0.28"/>';
    // 刘海：中分，弧形发际
    s += '<path d="M-94 8 C-102 -64 -58 -108 0 -110 C58 -108 102 -64 94 8 C86 -26 58 -46 16 -50 Q0 -42 -16 -50 C-58 -46 -86 -26 -94 8 Z" fill="' + m.hair + '"/>';
    s += '<path d="M0 -108 C-4 -92 -8 -72 -16 -50 M0 -108 C4 -92 8 -72 16 -50 M-50 -92 C-62 -70 -80 -44 -92 -8 M50 -92 C62 -70 80 -44 92 -8 M-30 -100 C-40 -80 -60 -56 -72 -28 M30 -100 C40 -80 60 -56 72 -28" fill="none" stroke="#8A8490" stroke-opacity="0.35" stroke-width="1.1" stroke-linecap="round"/>';
    s += '<path d="M-90 -40 C-60 -92 -10 -104 20 -104" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5" stroke-linecap="round"/>';
    // 颊边垂鬓
    s += '<path d="M-94 6 C-100 40 -96 76 -82 100" fill="none" stroke="#2A272F" stroke-width="6" stroke-linecap="round"/><path d="M94 6 C100 40 96 76 82 100" fill="none" stroke="#2A272F" stroke-width="6" stroke-linecap="round"/>';
    // 额间珍珠花钿
    s += '<circle cx="0" cy="-27" r="8" fill="none" stroke="' + GOLD + '" stroke-width="1.2" stroke-dasharray="1.4 2.2"/>' + pearl(0, -27, 4.6);
    // 眉
    s += '<path d="M-72 -2 C-62 -14 -40 -16 -20 -5" fill="none" stroke="#85706A" stroke-width="3.6" stroke-linecap="round"/><path d="M-70 -3 C-60 -12 -42 -13 -24 -5" fill="none" stroke="#B49A92" stroke-width="1.2" stroke-linecap="round"/>';
    s += '<path d="M72 -2 C62 -14 40 -16 20 -5" fill="none" stroke="#85706A" stroke-width="3.6" stroke-linecap="round"/><path d="M70 -3 C60 -12 42 -13 24 -5" fill="none" stroke="#B49A92" stroke-width="1.2" stroke-linecap="round"/>';
    // 笑眼
    function eye(sx) {
      var o = '';
      o += '<path d="M' + sx * 58 + ' 22 Q' + sx * 40 + ' 2 ' + sx * 22 + ' 22" fill="none" stroke="#E7A4AB" stroke-width="7" stroke-opacity="0.28" stroke-linecap="round"/>';
      o += '<path d="M' + sx * 58 + ' 25 Q' + sx * 40 + ' 6 ' + sx * 22 + ' 25" fill="none" stroke="#3A2E30" stroke-width="4" stroke-linecap="round"/>';
      o += '<path d="M' + sx * 59 + ' 24 l' + sx * 3 + ' 3" stroke="#3A2E30" stroke-width="2.2" stroke-linecap="round"/>';
      return o;
    }
    s += eye(-1) + eye(1);
    // 鼻
    s += '<path d="M-3.4 58 Q0 63 4 59" fill="none" stroke="#DDAE9C" stroke-width="1.8" stroke-linecap="round" stroke-opacity="0.9"/>';
    // 腮红
    s += '<ellipse cx="-56" cy="68" rx="30" ry="15" fill="' + m.blush + '"/><ellipse cx="56" cy="68" rx="30" ry="15" fill="' + m.blush + '"/>';
    // 面靥珍珠
    s += pearl(-73, 62, 5.2) + pearl(73, 62, 5.2);
    // 唇
    s += '<path d="M-9 90 Q-4 86 0 88 Q4 86 9 90 Q5 99 0 99 Q-5 99 -9 90 Z" fill="' + m.lip + '" stroke="#B85A68" stroke-width="0.7" stroke-linejoin="round"/>';
    s += '<path d="M-7 90.4 Q0 93.4 7 90.4" fill="none" stroke="#B85A68" stroke-width="0.8" stroke-opacity="0.6"/><ellipse cx="-2.4" cy="94.4" rx="2.6" ry="1.3" fill="#FFFFFF" opacity="0.5"/>';
    var out = s;
    if (opt.tilt) out = '<g transform="rotate(' + opt.tilt + ' 0 140)">' + s + '</g>';
    return out;
  }

  /* ---------- 袖、手 ---------- */
  var SLEEVE = '#B7D0CB', SLEEVE_D = '#6E948F', SLEEVE_L = '#D6E7E3';
  function arm(d, w) {
    return '<path d="' + d + '" fill="none" stroke="' + SLEEVE_D + '" stroke-width="' + (w + 3.2) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + SLEEVE + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + SLEEVE_L + '" stroke-width="' + r1(w * 0.28) + '" stroke-linecap="round" stroke-opacity="0.65" transform="translate(-' + r1(w * 0.18) + ' -' + r1(w * 0.12) + ')"/>';
  }
  function flap(d) { // 垂下的大袖口
    return '<path d="' + d + '" fill="' + SLEEVE + '" stroke="' + SLEEVE_D + '" stroke-width="1.5" stroke-linejoin="round"/>';
  }
  /* 袖口大开口：椭圆口，袖里略深，奶油滚边 */
  function openMouth(c, cx, cy, rx, ry, rot) {
    var id = c ? c.raw('lining', '<linearGradient id="' + c.p + 'lining" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6E6DF"/><stop offset="1" stop-color="#E3C4BE"/></linearGradient>') : '#EBC8C6';
    var o = '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + rot + ')">';
    o += '<ellipse rx="' + rx + '" ry="' + ry + '" fill="' + id + '" stroke="#B98490" stroke-width="1.1"/>';
    o += '<ellipse cx="' + r1(rx * 0.25) + '" cy="' + r1(ry * 0.1) + '" rx="' + r1(rx * 0.6) + '" ry="' + r1(ry * 0.78) + '" fill="#B98C8C" opacity="0.30"/>';
    o += '<ellipse rx="' + r1(rx - 1) + '" ry="' + r1(ry - 1) + '" fill="none" stroke="#FFFBF2" stroke-width="5"/>';
    o += '<ellipse rx="' + r1(rx - 1) + '" ry="' + r1(ry - 1) + '" fill="none" stroke="#D9B063" stroke-width="0.9" stroke-dasharray="2 3"/>';
    return o + '</g>';
  }
  /* 垂坠广袖：自肘起前臂向体前斜伸，袖身在重力下沿前臂直直垂落成帘；
     袖口(rim)搭在手腕上，手从袖口内侧(朝体心一侧)伸出。
     y=手腕高度，rimX=袖口位置(距中线)，drop=袖帘最低点距手腕的下垂量 */
  function shadeFill(c) {
    return c ? c.raw('shade', '<linearGradient id="' + c.p + 'shade" gradientUnits="userSpaceOnUse" x1="0" y1="290" x2="0" y2="350"><stop offset="0" stop-color="#6E948F" stop-opacity="0"/><stop offset="1" stop-color="#6E948F" stop-opacity="0.13"/></linearGradient>') : 'none';
  }
  function rimPath(q, rimX, y) { // 袖口上沿起点即腕上缘 (y+4)，向下弯成袖口前缘
    return 'M' + q(rimX) + ' ' + (y + 4) +
      ' C' + q(rimX - 6) + ' ' + (y + 10) + ' ' + q(rimX - 8) + ' ' + (y + 20) + ' ' + q(rimX - 4) + ' ' + (y + 30) +
      ' C' + q(rimX - 1) + ' ' + (y + 36) + ' ' + q(rimX + 2) + ' ' + (y + 40) + ' ' + q(rimX + 4) + ' ' + (y + 44);
  }
  function bigSleeve(side, y, rimX, drop, c) {
    drop = drop || 108;
    var q = function (v) { return r1(v * side); };
    var fillc = c ? mats(c).robe : SLEEVE;
    var H = y + drop;
    var E = Math.min(300, y - 44);
    var rimUp = ' C' + q(rimX + 2) + ' ' + (y + 40) + ' ' + q(rimX - 1) + ' ' + (y + 36) + ' ' + q(rimX - 4) + ' ' + (y + 30) +
      ' C' + q(rimX - 8) + ' ' + (y + 20) + ' ' + q(rimX - 6) + ' ' + (y + 10) + ' ' + q(rimX) + ' ' + (y + 4);
    var low = ' C' + q(124) + ' ' + (E + 30) + ' ' + q(138) + ' ' + (H - 60) + ' ' + q(144) + ' ' + (H - 12) +
      ' C' + q(136) + ' ' + (H + 12) + ' ' + q(84) + ' ' + (H + 14) + ' ' + q(rimX + 8) + ' ' + (H - 6) +
      ' C' + q(rimX + 8) + ' ' + (H - 60) + ' ' + q(rimX + 6) + ' ' + (y + 80) + ' ' + q(rimX + 4) + ' ' + (y + 44) +
      rimUp +
      ' C' + q(rimX + 8) + ' ' + (y - 16) + ' ' + q(78) + ' ' + (E + 22) + ' ' + q(80) + ' ' + (E - 22) +
      ' C' + q(78) + ' ' + (E - 40) + ' ' + q(78) + ' 236 ' + q(78) + ' 222';
    var o = '';
    o += '<path d="M' + q(106) + ' 186 C' + q(112) + ' 206 ' + q(116) + ' ' + (E - 40) + ' ' + q(119) + ' ' + E + low + ' Z" fill="' + fillc + '"/>';
    // 袖帘在身前，略深一点以与躯干分层
    o += '<path d="M' + q(119) + ' ' + E + low + ' Z" fill="' + shadeFill(c) + '"/>';
    o += '<path d="M' + q(119) + ' ' + E + low + '" fill="none" stroke="' + SLEEVE_D + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>';
    o += '<path d="M' + q(75) + ' 230 C' + q(75) + ' 250 ' + q(77) + ' 266 ' + q(79) + ' ' + (E - 8) + '" fill="none" stroke="#6E948F" stroke-width="5" stroke-opacity="0.10" stroke-linecap="round"/>';
    o += '<path d="M' + q(106) + ' 226 C' + q(109) + ' 246 ' + q(111) + ' 270 ' + q(113) + ' ' + (E - 4) + '" fill="none" stroke="#E4F0ED" stroke-width="5" stroke-linecap="round" stroke-opacity="0.6"/>';
    // 垂落的竖向衣褶：自前臂下缘直落至袖摆
    var xs = [rimX + 12, rimX + 28, rimX + 44, rimX + 60, rimX + 74];
    var fo = '';
    for (var i = 0; i < xs.length; i++) {
      var fx = xs[i], top = y + 18 + (i % 2) * 8, bx = fx + (i - 2) * 2.4;
      fo += 'M' + q(fx) + ' ' + top + ' C' + q(fx - 2) + ' ' + r1(top + (H - top) * 0.4) + ' ' + q(bx + 2) + ' ' + r1(top + (H - top) * 0.75) + ' ' + q(bx) + ' ' + (H - 8 + (i === 0 ? -6 : 0));
    }
    o += '<path d="' + fo + '" fill="none" stroke="#7FA3A0" stroke-width="1" stroke-opacity="0.5" stroke-linecap="round"/>';
    o += '<path d="M' + q(100) + ' ' + (y + 30) + ' C' + q(101) + ' ' + (y + 70) + ' ' + q(103) + ' ' + (H - 40) + ' ' + q(102) + ' ' + (H - 14) + '" fill="none" stroke="#E4F0ED" stroke-width="6" stroke-linecap="round" stroke-opacity="0.45"/>';
    // 袖摆滚边与一线袖里
    var hem = 'M' + q(144) + ' ' + (H - 12) + ' C' + q(136) + ' ' + (H + 12) + ' ' + q(84) + ' ' + (H + 14) + ' ' + q(rimX + 8) + ' ' + (H - 6);


    return o;
  }
  /* 袖口压在手腕上：画在手之后，盖住手根部；袖口边内侧下半露一线袖里 */
  function cuffDrape(c, side, y, rimX) {
    var q = function (v) { return r1(v * side); };
    var fillc = mats(c).robe;
    var rim = rimPath(q, rimX, y);
    var o = '';
    // 袖里：袖口前缘下半露出的一线（腕以下）
    var lin = 'M' + q(rimX - 6) + ' ' + (y + 22) + ' C' + q(rimX - 9) + ' ' + (y + 29) + ' ' + q(rimX - 6) + ' ' + (y + 35) + ' ' + q(rimX - 1) + ' ' + (y + 40) + ' C' + q(rimX + 1) + ' ' + (y + 42) + ' ' + q(rimX + 2) + ' ' + (y + 43) + ' ' + q(rimX + 3) + ' ' + (y + 44);


    // 盖住手腕根部的袖片（与袖身同料）
    var cap = rim + ' L' + q(rimX + 26) + ' ' + (y + 44) + ' L' + q(rimX + 26) + ' ' + (y + 2) + ' Z';
    o += '<path d="' + cap + '" fill="' + fillc + '"/>';
    o += '<path d="' + cap + '" fill="' + shadeFill(c) + '"/>';
    // 袖口滚边：上沿正好压在腕上缘
    o += '<path d="' + rim + '" fill="none" stroke="' + SLEEVE_D + '" stroke-width="1.5" stroke-linecap="round" transform="translate(' + (-1.2 * side) + ' 0)"/>';


    // 自袖口向下坠的衣褶
    o += '<path d="M' + q(rimX + 10) + ' ' + (y + 10) + ' C' + q(rimX + 12) + ' ' + (y + 26) + ' ' + q(rimX + 12) + ' ' + (y + 40) + ' ' + q(rimX + 12) + ' ' + (y + 50) +
      ' M' + q(rimX + 18) + ' ' + (y + 2) + ' C' + q(rimX + 20) + ' ' + (y + 18) + ' ' + q(rimX + 22) + ' ' + (y + 34) + ' ' + q(rimX + 22) + ' ' + (y + 48) + '" fill="none" stroke="#7FA3A0" stroke-width="1" stroke-opacity="0.5" stroke-linecap="round"/>';
    return o;
  }
  function cuff(x, y, rot, w) { // 袖口滚边（奶油色）
    w = w || 40;
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"><rect x="' + (-w / 2) + '" y="-8" width="' + w + '" height="16" rx="6" fill="#FFFBF2" stroke="#B9A98C" stroke-width="1.1"/><path d="M' + (-w / 2 + 5) + ' 0 L' + (w / 2 - 5) + ' 0" stroke="#D9B063" stroke-width="1" stroke-dasharray="2 2.6"/></g>';
  }
  /* 手：局部坐标——腕在原点（腕端略伸入袖内），指尖朝 -y，拇指在 -x 侧（右手整体镜像）。
     kind: 'hold'(默认，叶形) | 'a' 托底 | 'bs' 托底单手 | 'bt' 指尖轻触 | 'c' Q版圆手 | 'd' 手背微曲 | 'e' 半藏袖中 | 'f' 两线示意 */
  function hand(c, x, y, rot, kind, sc) {
    sc = sc || 1;
    var flip = rot < 0;
    var EDGE = '#D8AE9C';
    var gid = c.raw('handg', '<linearGradient id="' + c.p + 'handg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F6D8C8"/><stop offset="0.5" stop-color="#FCE8DC"/><stop offset="1" stop-color="#F4D5C5"/></linearGradient>');
    var gid2 = c.raw('handg2', '<linearGradient id="' + c.p + 'handg2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#F3D2C1"/><stop offset="1" stop-color="#FDEBDF"/></linearGradient>');
    var s = '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + (flip ? -sc : sc) + ' ' + sc + ')">';
    function P(d, fill, sw) { return '<path d="' + d + '" fill="' + (fill || gid) + '" stroke="' + EDGE + '" stroke-width="' + (sw || 1) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
    function L(d, col, w, op) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-opacity="' + (op === undefined ? 1 : op) + '" stroke-linecap="round"/>'; }
    var hi = function (d, w) { return L(d, '#FFFFFF', w || 2.2, 0.45); };
    var sh = function (d, w) { return L(d, '#E2B09C', w || 3, 0.26); };
    if (!kind || kind === 'hold' || kind === 'point') kind = 'g6';
    var SK = '#FBE7DA', SK2 = '#F2CDB9', LN = '#C9967F';
    function T(x0, y0, cx1, cy1, x1, y1, w, fill) {   // 细指：描边 + 填充，两层细管
      var d = 'M' + x0 + ' ' + y0 + ' Q' + cx1 + ' ' + cy1 + ' ' + x1 + ' ' + y1;
      return '<path d="' + d + '" fill="none" stroke="' + LN + '" stroke-width="' + (w + 0.6) + '" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + (fill || SK) + '" stroke-width="' + w + '" stroke-linecap="round"/>';
    }
    function PL(d) { return '<path d="' + d + '" fill="' + SK + '" stroke="' + LN + '" stroke-width="0.55" stroke-linejoin="round"/>'; }
    var SIL = 'M-4.2 7 C-4.8 2 -5 -4 -4.4 -9 C-4.8 -13 -4.4 -17 -3.2 -18.6 C-2.2 -19.6 -1.4 -17 -1.4 -14 C-1.2 -17.6 -0.6 -21 0.6 -22 C1.8 -22.4 2.4 -19 2.2 -14.5 C2.6 -17.6 3.4 -20 4.4 -19.4 C5.4 -18.8 5 -15.4 4.4 -12 C5.2 -14.4 6.2 -15 6.8 -14 C7.2 -12.8 6.2 -9.6 5.2 -7.6 C5.6 -3 5.2 3 4.4 7 Z';
    if (kind === 'g1') {
      // ① 指尖托沿：掌藏在盏托下，只露几枚纤细指尖（微微扣向沿下），拇指轻搭在盏托沿上
      s += PL('M-3.2 8 C-4.6 3 -5 -3 -4.6 -7 L4.6 -7 C5 -3 4.6 3 3.2 8 Z');
      s += T(-3.2, -6, -3.6, -11, -1.4, -14.4, 2.0) + T(-0.8, -6.4, -0.8, -12, 1.2, -15.6, 2.1) + T(1.6, -6.4, 1.8, -11.6, 3.8, -14.6, 2.0) + T(3.8, -5.8, 4.4, -9.4, 6, -11.4, 1.8);
      s += T(-4.2, -2, -8.6, -4.6, -7.4, -11.6, 2.3);
    } else if (kind === 'g2') {
      // ② 托底掌：柔和平整的小手掌托住盏托下方，四指并拢收敛，拇指贴在侧面
      s += PL('M-3.2 8 C-4.8 2 -5.6 -4 -5 -8 C-2 -9.4 3 -9.4 5.4 -8 C6 -4 4.8 2 3.2 8 Z');
      s += PL('M-5 -8 C-5.4 -12.4 -4.4 -17 -0.4 -19 C3.2 -18.4 5.6 -13.6 5.4 -8 Z');
      s += L('M-1.8 -9 C-1.8 -12.4 -1.4 -15.4 -0.6 -17.6', LN, 0.5, 0.7) + L('M1.8 -9 C2 -12 2.6 -14.6 3.4 -16.4', LN, 0.5, 0.7);
      s += T(-4.6, -2, -8, -6, -6.4, -11, 2.5);
    } else if (kind === 'g3') {
      // ③ 手掌小，四根细指贴着盏身弧线轻握，拇指在前面
      s += PL('M-3.2 8 C-4.6 3 -5.2 -3 -4.8 -7.4 L4.8 -7.4 C5.2 -3 4.6 3 3.2 8 Z');
      s += T(-3.4, -7, -5.6, -14, -4.8, -20, 2.2) + T(-1.2, -7.4, -2.8, -15, -1.8, -22, 2.3) + T(1.2, -7.4, 0, -15, 1.2, -21, 2.3) + T(3.4, -7, 2.2, -13, 3.6, -17, 2.0);
      s += T(4.6, -1.5, 9.4, -6, 6.6, -13.4, 2.6);
    } else if (kind === 'g4') {
      // ③ 兰花指：食指舒展微翘、小指外翘，拇指横过掌心与中指指尖轻捻成小圈，无名指自然收拢
      s += PL('M-3.2 8 C-4.6 3 -5.2 -3 -4.8 -7 L4.8 -7 C5.2 -3 4.6 3 3.2 8 Z');
      s += T(-3.2, -6.6, -7.6, -13, -6, -23, 2.0);
      s += T(1.8, -6.8, 4.2, -10.4, 3.6, -13.4, 1.9);
      s += T(4, -6.2, 9, -10.4, 9.4, -17.6, 1.7);
      s += T(-0.6, -7, 3.4, -14, -0.4, -17.6, 2.1);
      s += T(-4, -2.4, -1.4, -4.6, -0.2, -15.6, 2.4);
    } else if (kind === 'g5') {
      // ④ 一线勾勒：只用一笔细线的小手，肤色平填、无渐变无高光；四指微分、拇指在前
      var FS = [[-3.2, -6, -4.4, -12, -3.6, -17.4, 2.2], [-0.9, -6.4, -1.1, -13, -0.4, -19.6, 2.3], [1.5, -6.4, 2, -12.4, 2.8, -18, 2.2], [3.7, -5.8, 4.8, -10, 5.8, -14, 1.9]];
      var TH = [-4.2, -2, -9, -4.6, -7.4, -11.4, 2.4];
      var PAL = 'M-3.2 8 C-4.6 3 -5.2 -3 -4.8 -7 L4.8 -7 C5.2 -3 4.6 3 3.2 8 Z';
      function sk(a, col, w) { return '<path d="M' + a[0] + ' ' + a[1] + ' Q' + a[2] + ' ' + a[3] + ' ' + a[4] + ' ' + a[5] + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
      var items = FS.concat([TH]);
      items.forEach(function (a) { s += sk(a, LN, a[6] + 0.55); });
      s += '<path d="' + PAL + '" fill="none" stroke="' + LN + '" stroke-width="0.7"/>';
      items.forEach(function (a) { s += sk(a, '#FCEDE1', a[6]); });
      s += '<path d="' + PAL + '" fill="#FCEDE1"/>';
    } else if (kind === 'g6') {
      // ⑥ 平涂小手：无描边，仅两层肤色块（亮面+指间暗部），现代扁平插画
      var FS2 = [[-3.2, -6, -4.4, -12, -3.6, -17.4, 2.3], [-0.9, -6.4, -1.1, -13, -0.4, -19.6, 2.4], [1.5, -6.4, 2, -12.4, 2.8, -18, 2.3], [3.7, -5.8, 4.8, -10, 5.8, -14, 2.0]];
      var TH2 = [-4.2, -2, -9, -4.6, -7.4, -11.4, 2.5];
      var PAL2 = 'M-3.2 8 C-4.6 3 -4.9 -2 -4.3 -6 C-3.8 -8 -2 -7.6 0 -7.6 L4.8 -7 C5.2 -3 4.6 3 3.2 8 Z';
      function sk2(a, col, w, dx) { return '<path d="M' + (a[0] + dx) + ' ' + a[1] + ' Q' + (a[2] + dx) + ' ' + a[3] + ' ' + (a[4] + dx) + ' ' + a[5] + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
      // 拇指：长在掌侧缘（上/内侧），先画、被掌与食指压住根部，只露出沿掌缘向前的一截
      var TH3 = [-4.4, 3.5, -8.6, -2.5, -7.4, -10.6, 2.6];
      s += sk2(TH3, '#F3D0BE', TH3[6] + 0.05, 0.4) + sk2(TH3, '#F8D9C8', TH3[6] - 0.2, 0);
      FS2.forEach(function (a) { s += sk2(a, '#E9B7A1', a[6] + 0.2, 0.7); });
      s += '<path d="' + PAL2 + '" fill="#EFC4AF"/>';
      FS2.forEach(function (a) { s += sk2(a, '#F8D9C8', a[6] - 0.2, 0); });
      s += '<path d="' + PAL2 + '" fill="#F8D9C8" transform="translate(-0.3 0)"/>';
    } else if (kind === 'a') {
      // ① 托底：掌心托在盏托下，四指并拢、柔和弧线，指尖微微上卷；拇指搭在托沿
      s += P('M-7 9 C-9.8 3 -11.4 -6 -9.8 -14 C-8 -22 -3.4 -28 2.4 -30.4 C8.6 -32 12 -27 11 -20.6 C10 -14 10.8 -4 6.8 9 Z');
      s += P('M-8.4 -4 C-12.4 -9 -13 -17 -9.4 -22.4 C-7.4 -25 -4.4 -23.4 -5.2 -20 C-6.2 -15.4 -5.6 -9.6 -4.4 -4 Z', gid2, 0.9);
      s += hi('M-9 -12 C-7 -20 -3 -26 1 -29', 2) + sh('M7.6 -2 C9 -9 8.4 -16 6 -22');
    } else if (kind === 'bs') {
      // ② 左手：宽而平的掌，从下方整个托住盏托
      s += P('M-7.6 8 C-12.4 3 -14 -4 -12.8 -11 C-11.4 -19 -5 -24.6 2 -25.4 C9.4 -26 13.6 -22 13.6 -15.6 C13.6 -8 11.6 0 7.6 8 Z');
      s += P('M-9.4 -5 C-13.4 -9.4 -13.4 -16 -10 -19.4 C-8 -21.4 -5.4 -19.8 -6.2 -17 C-7 -13.4 -6.4 -9 -5.2 -5 Z', gid2, 0.9);
      s += hi('M-10 -11 C-8 -17 -3 -22 2 -23.6', 2.2) + sh('M9.6 -2 C11.4 -8 11 -14 8.4 -19', 3.4);
    } else if (kind === 'bt') {
      // ② 右手：四指修长微分、弧线优雅，指尖轻触盏壁；拇指收在后面
      function fing(x0, y0, x1, y1, cx1, cy1, w) {
        var d = 'M' + x0 + ' ' + y0 + ' Q' + cx1 + ' ' + cy1 + ' ' + x1 + ' ' + y1;
        return '<path d="' + d + '" fill="none" stroke="' + EDGE + '" stroke-width="' + (w + 1.2) + '" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="#FAE3D6" stroke-width="' + w + '" stroke-linecap="round"/>';
      }
      s += P('M-5.2 9 C-7.4 3 -9.2 -3 -8.8 -9 L8.8 -9 C9 -3 7.2 3 5.2 9 Z');
      s += fing(-6, -9, -8.6, -29, -8.2, -19, 4.4) + fing(-2, -10, -2.6, -33, -2.6, -21, 4.6) + fing(2.2, -10, 3.4, -30, 3, -20, 4.4) + fing(6, -9, 9.6, -24, 7.8, -16, 3.8);
      s += P('M-8 -2 C-11 -6 -11 -12 -8.6 -15 C-6.6 -16 -5.6 -14 -6 -11 Z', gid2, 0.8);
      s += hi('M-4 -4 C-5 -9 -5 -12 -4 -14', 2);
    } else if (kind === 'c') {
      // ③ Q版圆手：短而圆润，指节合并成一团，小拇指一个圆润的小包
      s += P('M-6 7 C-9.2 2 -10.8 -5 -9.4 -11 C-7.8 -17.6 -3.4 -21 1 -21.4 C5.8 -21.8 10 -18 10.4 -12 C10.8 -5 8.8 2 6 7 Z');
      s += P('M-8.2 -5 C-11.6 -8.6 -11.6 -14 -9 -16.2 C-7 -17.4 -5.8 -15 -6.2 -12.4 Z', gid2, 0.9);
      s += L('M-5.6 -4 C-5 -9 -3.4 -14 -1.6 -18', EDGE, 0.8, 0.7) + hi('M-4 -14 C-2 -18 1 -19.6 3 -19.4', 2.4);
    } else if (kind === 'd') {
      // ④ 手背微曲：能看到手背弧线与指节，四指并拢自然下弯，拇指收在一侧
      s += P('M-7 9 C-10 2 -11 -6 -9.2 -13 C-7.6 -20 -3 -27 3 -29.6 C7.6 -31 10.4 -26.4 10 -20 C9.8 -13 10.4 -4 6.8 9 Z');
      s += L('M-8.4 -14 Q0 -19.4 9 -14', EDGE, 0.9, 0.85);
      s += L('M-6.8 -3 C-6 -10 -4.6 -17 -2 -25', EDGE, 0.9, 0.8);
      s += hi('M-3 -2 C-4.4 -9 -4.2 -13 -3.4 -15', 2.4) + hi('M0 -19 C2 -24 4 -27 6 -28', 1.8) + sh('M7.4 -4 C8.8 -10 8.6 -16 6.8 -22');
    } else if (kind === 'e') {
      // ⑤ 半藏袖中：只露出并拢的指节与指尖（手大部分在袖内，由袖口盖住）
      s += P('M-7 12 C-9.8 2 -11 -6 -9.6 -13 C-8.4 -20 -5 -24.4 0 -25 C6 -25.6 10.6 -21.6 10.8 -15.6 C11 -8 10.8 0 7 12 Z');
      s += L('M-8 -13.6 Q0 -18.4 8.8 -13.6', EDGE, 0.9, 0.8);
      s += hi('M-3 -16 C-1 -22 1 -26 4 -27.6', 2);
    } else if (kind === 'f') {
      // ⑥ 两线示意：修长但圆润，两条淡线分出三段指节，指尖浑圆
      s += P('M-5.4 9 C-6.8 3 -8.2 -4 -7.6 -12 C-7 -20 -4.2 -27 0.4 -31.6 C4.2 -33.8 7.6 -29.6 7.8 -23.6 C8.2 -15 7.8 -5 5.4 9 Z');
      s += L('M-2.6 -12 C-2.8 -19 -2.4 -26 -1.8 -30', EDGE, 0.8, 0.8) + L('M2.6 -12 C2.8 -18 3 -25 3.6 -29', EDGE, 0.8, 0.8);
      s += L('M-6.6 -2 C-5.6 -10 -4.8 -16 -3.6 -22', EDGE, 0.8, 0.8);
      s += hi('M-4.6 -4 C-5 -12 -4 -20 -2 -28', 2) + sh('M5.2 -2 C6.2 -9 6 -17 4.6 -24', 2.6);
    } else {
      var body = 'M-6.6 9 C-8.8 3 -11.2 -4 -10.4 -11 C-9.4 -19 -5 -26 0.6 -32.5 C5.2 -27 9.6 -20 10.4 -11 C11.2 -4 8.8 3 6.6 9 Z';
      s += P(body);
      s += L('M-7 -3 C-6 -11 -4.4 -18 -1.6 -26', EDGE, 0.9, 0.9) + hi('M-9 -9 C-7.6 -16 -5 -22 -2 -28', 2.2) + sh('M7.4 -2 C8.6 -8 7.6 -15 4.2 -23', 3);
    }
    return s + '</g>';
  }

  /* ---------- 衣身 ---------- */
  function robeBody(c, hem, opt) {
    opt = opt || {};
    var m = mats(c);
    var s = '';
    // 披帛（背后一段）
    // 长裙
    if (opt.skirt) {
      var by = hem - 40;
      s += '<path d="M-130 ' + by + ' L130 ' + by + ' L176 ' + (hem + 150) + ' C100 ' + (hem + 164) + ' -100 ' + (hem + 164) + ' -176 ' + (hem + 150) + ' Z" fill="' + m.skirt + '" stroke="#C9A19D" stroke-width="1.3" stroke-linejoin="round"/>';
      for (var k = -5; k <= 5; k++) s += '<path d="M' + r1(k * 22) + ' ' + (by + 6) + ' C' + r1(k * 26) + ' ' + (by + 90) + ' ' + r1(k * 30) + ' ' + (hem + 80) + ' ' + r1(k * 31.5) + ' ' + (hem + 154) + '" fill="none" stroke="#C9A19D" stroke-opacity="0.55" stroke-width="1"/>';
      s += '<path d="M-174 ' + (hem + 132) + ' C-100 ' + (hem + 146) + ' 100 ' + (hem + 146) + ' 174 ' + (hem + 132) + ' L176 ' + (hem + 150) + ' C100 ' + (hem + 164) + ' -100 ' + (hem + 164) + ' -176 ' + (hem + 150) + ' Z" fill="#F3D6D2" stroke="#C9A19D" stroke-width="1"/>';
      s += '<path d="M-168 ' + (hem + 141) + ' C-100 ' + (hem + 154) + ' 100 ' + (hem + 154) + ' 168 ' + (hem + 141) + '" fill="none" stroke="' + GOLD + '" stroke-width="1.3" stroke-dasharray="2.4 3.4"/>';
      // 鞋尖
      s += '<path d="M-64 ' + (hem + 156) + ' C-70 ' + (hem + 150) + ' -66 ' + (hem + 142) + ' -56 ' + (hem + 146) + ' C-46 ' + (hem + 152) + ' -34 ' + (hem + 158) + ' -30 ' + (hem + 160) + ' L-64 ' + (hem + 162) + ' Z" fill="#E6BFC3" stroke="#B98490" stroke-width="1"/>';
      s += '<path d="M64 ' + (hem + 156) + ' C70 ' + (hem + 150) + ' 66 ' + (hem + 142) + ' 56 ' + (hem + 146) + ' C46 ' + (hem + 152) + ' 34 ' + (hem + 158) + ' 30 ' + (hem + 160) + ' L64 ' + (hem + 162) + ' Z" fill="#E6BFC3" stroke="#B98490" stroke-width="1"/>';
    }
    // 褙子
    var rp = 'M-24 150 C-52 156 -84 164 -106 186 C-114 196 -115 206 -116 218 C-120 300 -132 ' + r1(hem * 0.78) + ' -146 ' + hem + ' L146 ' + hem + ' C132 ' + r1(hem * 0.78) + ' 120 300 116 218 C115 206 114 196 106 186 C84 164 52 156 24 150 C18 186 -18 186 -24 150 Z';
    s += '<path d="' + rp + '" fill="' + m.robe + '" stroke="' + SLEEVE_D + '" stroke-width="1.5" stroke-linejoin="round"/>';
    // 暗纹（缠枝小梅）
    var pat = [[-76, 330], [76, 332], [0, 386], [-104, 410], [104, 412], [-48, 450], [48, 452]];
    for (var i = 0; i < pat.length; i++) if (pat[i][1] < hem - 20) s += blossom(pat[i][0], pat[i][1], 9, '#D8E8E4', '#8FB1AC', '#B9D2CC');
    // 衣褶
    s += '<path d="M-70 250 C-74 320 -90 380 -102 ' + (hem - 10) + ' M70 250 C74 320 90 380 102 ' + (hem - 10) + ' M-40 300 C-44 360 -52 420 -58 ' + (hem - 10) + ' M40 300 C44 360 52 420 58 ' + (hem - 10) + '" fill="none" stroke="#7FA3A0" stroke-opacity="0.38" stroke-width="1.1" stroke-linecap="round"/>';
    s += '<path d="M-96 220 C-100 300 -112 360 -124 ' + (hem - 14) + '" fill="none" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2.4" stroke-linecap="round"/>';
    // 下摆滚边
    if (opt.skirt) {
      s += '<path d="M-146 ' + hem + ' L146 ' + hem + ' L148 ' + (hem - 14) + ' L-148 ' + (hem - 14) + ' Z" fill="url(#' + c.p + 'trim)" stroke="#B9A98C" stroke-width="1"/>';
      s += '<path d="M-140 ' + (hem - 7) + ' L140 ' + (hem - 7) + '" stroke="#D9B063" stroke-width="1" stroke-dasharray="2.4 3.2"/>';
    }
    // 领口：奶油色内襟 V
    s += '<path d="M-37 157 C-22 176 22 176 37 157 L0 268 Z" fill="#FFFBF2" stroke="#D2C3A6" stroke-width="1.1" stroke-linejoin="round"/>';
    s += '<path d="M-30 152 L0 250 M30 152 L0 250" stroke="#E8DCC4" stroke-width="1"/>';
    // 直领滚边：两条奶油色长带，向下微收
    var botX = 12, botY = opt.skirt ? hem - 14 : 440;
    s += '<path d="M-64 163 C-56 160 -47 158 -39 158 L-38 159 L' + (-botX + 4) + ' ' + botY + ' L' + (-botX - 12) + ' ' + botY + ' Z" fill="' + m.trim + '" stroke="#B9A98C" stroke-width="1.1" stroke-linejoin="round"/>';
    s += '<path d="M64 163 C56 160 47 158 39 158 L38 159 L' + (botX - 4) + ' ' + botY + ' L' + (botX + 12) + ' ' + botY + ' Z" fill="' + m.trim + '" stroke="#B9A98C" stroke-width="1.1" stroke-linejoin="round"/>';
    s += '<path d="M-46 160 L-14 ' + (botY - 6) + ' M46 160 L14 ' + (botY - 6) + '" stroke="#D9B063" stroke-width="1" stroke-dasharray="2.4 3.4" stroke-opacity="0.9"/>';
    // 腰间系带：藕粉丝绦、结与垂穗
    s += '<path d="M-100 266 C-50 280 50 280 100 266 L100 284 C50 298 -50 298 -100 284 Z" fill="#E6BCC3" stroke="#B98490" stroke-width="1.1" stroke-linejoin="round"/>';
    s += '<path d="M-94 272 C-50 284 50 284 94 272" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.2"/>';
    s += '<g transform="translate(0 282)"><path d="M0 0 C-22 -16 -34 -2 -22 8 C-12 14 -4 6 0 0 C4 6 12 14 22 8 C34 -2 22 -16 0 0 Z" fill="#E6BCC3" stroke="#B98490" stroke-width="1.1"/><circle r="5" fill="#C996A0" stroke="#B98490" stroke-width="0.8"/>';
    s += '<path d="M-2 4 C-10 24 -12 40 -16 58 M2 4 C10 24 12 40 16 58" fill="none" stroke="#E6BCC3" stroke-width="5" stroke-linecap="round"/><path d="M-2 4 C-10 24 -12 40 -16 58 M2 4 C10 24 12 40 16 58" fill="none" stroke="#B98490" stroke-width="1" stroke-linecap="round" stroke-opacity="0.7"/></g>';
    // 玉环绶（碧色圆环）
    if (opt.jade) {
      s += '<g transform="translate(-30 360)"><path d="M0 -14 L0 -2" stroke="#C996A0" stroke-width="2"/><circle cx="0" cy="12" r="13" fill="#9CC9B4" stroke="#4F8570" stroke-width="1.2"/><circle cx="0" cy="12" r="5" fill="#F7F2EA" stroke="#4F8570" stroke-width="1"/><path d="M-8 6 C-5 0 3 -2 8 2" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.8"/><path d="M0 25 C-4 36 -4 44 -6 52 M0 25 C4 36 4 44 6 52" fill="none" stroke="#E6BCC3" stroke-width="3" stroke-linecap="round"/></g>';
    }
    return s;
  }

  /* 披帛：沿手臂搭下，尾端飘垂 */
  function pibo(c, side, kind) {
    var m = mats(c); var sx = side;
    var s = '';
    var d = kind === 'stand' ?
      'M' + sx * 62 + ' 160 C' + sx * 104 + ' 196 ' + sx * 130 + ' 262 ' + sx * 118 + ' 330 C' + sx * 112 + ' 390 ' + sx * 124 + ' 440 ' + sx * 108 + ' 500' :
      'M' + sx * 62 + ' 160 C' + sx * 100 + ' 190 ' + sx * 122 + ' 250 ' + sx * 116 + ' 316 C' + sx * 112 + ' 360 ' + sx * 120 + ' 396 ' + sx * 110 + ' 428';
    s += '<path d="' + d + '" fill="none" stroke="#C98592" stroke-width="15" stroke-linecap="round" stroke-opacity="0.5"/>';
    s += '<path d="' + d + '" fill="none" stroke="' + m.pibo + '" stroke-width="12" stroke-linecap="round" stroke-opacity="0.92"/>';
    s += '<path d="' + d + '" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-opacity="0.55" transform="translate(-2 0)"/>';
    return s;
  }

  function figure(c, kind, opt) {
    opt = opt || {};
    var s = '';
    var m = mats(c);
    var hem = kind === 'stand' ? 500 : 440;
    s += robeBody(c, hem, { skirt: kind === 'stand', jade: false });
    var armS = 44;
    // 通用：肩顶与躯干同一片衣料，袖片只自腋下起算
    function sl(dFill, dStroke, folds) {
      var hi = c.raw('robeHi', '<linearGradient id="' + c.p + 'robeHi" gradientUnits="userSpaceOnUse" x1="112" y1="0" x2="182" y2="0"><stop offset="0" stop-color="#D6E7E3" stop-opacity="0"/><stop offset="1" stop-color="#D6E7E3" stop-opacity="0.95"/></linearGradient>');
      var o = '<path d="' + dFill + '" fill="' + m.robe + '"/><path d="' + dFill + '" fill="' + hi + '"/>';
      o += '<path d="' + dStroke + '" fill="none" stroke="' + SLEEVE_D + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>';
      if (folds) o += '<path d="' + folds + '" fill="none" stroke="#7FA3A0" stroke-width="1" stroke-opacity="0.45" stroke-linecap="round"/>';
      return o;
    }
    function hemTrim(d) {
      return '';
    }
    function cuffTrim(x1, y1, x2, y2) {
      return '';
    }
    if (kind === 'stand') {
      // 叉手礼：双手交叠于腹前，广袖自前臂垂落
      s += bigSleeve(-1, 350, 30, 84, c) + bigSleeve(1, 350, 30, 84, c);
      s += hand(c, -23, 362, 76, 'hold', 1.25) + hand(c, 23, 362, -76, 'hold', 1.25);
      s += cuffDrape(c, -1, 350, 30) + cuffDrape(c, 1, 350, 30);
    } else if (kind === 'holdCup' || kind === 'sit') {
      var y = kind === 'sit' ? 352 : 356;
      var cx = kind === 'sit' ? 32 : 58;
      var dr = kind === 'sit' ? 84 : 112;
      s += bigSleeve(-1, y, cx, dr, c);
      s += bigSleeve(1, y, cx, dr, c);
      if (kind === 'holdCup' && opt.cup !== false && window.WINE) {
        s += '<g transform="translate(-60 ' + (y - 70) + ') scale(1.2)">' + window.WINE.parts.taiZhan(c) + '</g>';
      }
      var hd = opt.hands || {};
      var HL = hd.l || { k: 'g6', rot: 74, sc: 1.3, dx: -1, dy: 0 }, HR = hd.r || HL;
      s += hand(c, -(cx - 7) - (HL.dx || 0), y + 12 + (HL.dy || 0), HL.rot, HL.k, HL.sc) + hand(c, (cx - 7) + (HR.dx || 0), y + 12 + (HR.dy || 0), -HR.rot, HR.k, HR.sc);
      s += cuffDrape(c, -1, y, cx) + cuffDrape(c, 1, y, cx);
    } else if (kind === 'pour') {
      var EW = { x: 150, y: 280, rot: -40, sc: 0.94 };
      var ra = EW.rot * Math.PI / 180, px = (193 - 72) * -EW.sc, py = (58 - 86) * EW.sc;
      var tipX = EW.x + px * Math.cos(ra) - py * Math.sin(ra), tipY = EW.y + px * Math.sin(ra) + py * Math.cos(ra);
      // 左臂（画面左）轻扶袖口于身前
      s += bigSleeve(-1, 332, 40, 86, c);
      s += hand(c, -33, 344, 74, 'hold', 1.2);
      s += cuffDrape(c, -1, 332, 40);
      // 右臂（画面右）抬起提注子：上臂外展，肘下前臂袖筒渐宽，袖口自然张开
      var pf = 'M106 186 C128 190 152 200 170 216 C186 232 198 258 206 286 C212 312 208 336 198 346 C172 354 140 348 124 330 C114 318 112 306 112 294 C120 272 122 250 114 238 C104 232 92 228 82 224 Z';
      var ps = 'M106 186 C128 190 152 200 170 216 C186 232 198 258 206 286 C212 312 208 336 198 346 C172 354 140 348 124 330 C114 318 112 306 112 294 C120 272 122 250 114 238 C104 232 92 228 82 224';
      s += sl(pf, ps, 'M186 246 C192 280 194 316 192 344 M198 266 C204 296 204 322 201 344 M170 300 C170 316 172 332 176 346');
      if (window.WINE) {
        s += '<g transform="translate(' + EW.x + ' ' + EW.y + ') rotate(' + EW.rot + ') scale(-' + EW.sc + ' ' + EW.sc + ') translate(-72 -86)">' + window.WINE.parts.ewerSolo(c) + '</g>';
      }
      // 右手自宽大袖口伸出握住壶柄：袖口为竖向椭圆开口(深青袖里)，手腕入口无缝，袖帘自前臂垂落
      s += '<ellipse cx="166" cy="279" rx="12" ry="27" fill="#86AAA5"/><ellipse cx="166" cy="279" rx="12" ry="27" fill="none" stroke="#6E948F" stroke-width="1.4"/>';
      s += hand(c, 174, 279, -96, 'hold', 1.3);
      var pcap = 'M172 254 C161 264 161 294 172 304 L186 312 C196 302 202 292 203 282 C200 270 194 258 186 250 Z';
      s += sl(pcap, 'M172 254 C161 264 161 294 172 304', 'M184 262 C188 280 188 296 188 308');
      if (opt.stream !== 0) {
        var L = opt.stream || 60;
        var sx = opt.streamX || r1(tipX), sy = opt.streamY || r1(tipY + 2);
        var sd = 'M' + sx + ' ' + sy + ' C' + (sx - 1) + ' ' + (sy + L * 0.3) + ' ' + (sx - 2) + ' ' + (sy + L * 0.7) + ' ' + (sx - 2) + ' ' + (sy + L);
        s += '<path d="' + sd + '" fill="none" stroke="#C99B4E" stroke-width="3.6" stroke-linecap="round" stroke-opacity="0.55"/>';
        s += '<path d="' + sd + '" fill="none" stroke="#F3DCA0" stroke-width="2" stroke-linecap="round"/>';
        s += '<path d="M' + (sx - 0.8) + ' ' + (sy + 3) + ' L' + (sx - 1.6) + ' ' + (sy + L * 0.5) + '" fill="none" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.8"/>';
      }
    } else if (kind === 'point') {
      s += bigSleeve(-1, 332, 40, 86, c);
      s += hand(c, -33, 344, 74, 'hold', 1.2);
      s += cuffDrape(c, -1, 332, 40);
      // 右臂抬起，掌心向前指向右上方：请看这里；广袖自肘下垂落
      // 前臂裸露一小截，袖口滑向肘部，堆在前臂中段并垂坠
      var RV = opt.raise || 0;
      var SKIN = '#F8D9C8', INT = '#86AAA5';
      function sleeveP(d, folds) { return sl(d + ' Z', d, folds); }
      if (RV === 1) {
        // ① 吊床式：袖口只是腕上一圈，布料自腕与臂下缘悬于两点之间，深U垂于肘下；褶自腕处向下辐射，肘内侧堆褶
        s += hand(c, 196, 209, 10, 'point', 1.6);
        s += sleeveP('M106 186 C126 188 146 200 162 222 C170 218 180 210 187 205 C193 211 199 211 205 205 C208 224 207 242 201 256 C207 282 205 312 195 338 C182 358 132 358 112 332 C104 314 108 286 106 262 C104 246 94 232 82 224',
          'M190 212 C186 250 178 296 166 342 M196 214 C196 254 192 296 186 346 M202 212 C206 250 205 296 198 340 M164 226 C170 238 178 244 186 246 M168 238 C176 250 184 258 190 262 M150 262 C148 296 146 326 148 350 M128 270 C124 300 124 330 128 346');
      } else if (RV === 4) {
        // ④ 仿真描摹：袖口滑到肘部堆褶，袖袋自肘下垂成深U、最低点在肘正下方，袖口朝下；
        //    露出的前臂套窄袖衬衣（浅奶青），手自衬衣袖口伸出
        s += '<path d="M180 240 C183 226 188 211 192 200 L203 201 C205 213 206 226 206 240 Z" fill="#EAF0EA" stroke="#B5CCC5" stroke-width="0.9" stroke-linejoin="round"/>';
        s += '<path d="M198 203 C201 214 203 226 203 240 L199 240 C199 228 198 214 196 203 Z" fill="#CFE0DA" opacity="0.6"/>';
        s += '<path d="M192.5 204 C196 206 200 206 203 204" fill="none" stroke="#B5CCC5" stroke-width="0.8"/>';
        s += hand(c, 197.5, 205, 10, 'point', 1.5);
        s += sleeveP('M106 186 C126 188 146 202 162 224 C168 227 174 231 180 233 C186 238 198 238 206 233 C214 242 216 260 211 278 C213 302 205 328 194 344 C186 358 170 362 156 357 C138 351 124 337 118 318 C112 300 110 280 106 262 C104 246 94 232 82 224',
          'M168 236 C174 246 184 251 192 251 M174 245 C182 255 194 259 203 257 M166 230 C171 238 177 243 184 243 M181 254 C177 292 173 328 169 360 M193 254 C193 292 191 326 185 358 M205 252 C210 286 208 320 199 348 M158 252 C154 292 152 328 155 356 M138 262 C134 296 134 326 140 348 M121 272 C118 298 120 324 126 340');
      } else if (RV === 2) {
        // ② 袖口滑向肘部：露一小段手腕，袖口斜压在前臂中段，下缘一线袖里；袖袋自肘下堆垂，最低点在肘下偏外
        s += '<path d="M184 228 C186 216 190 206 193 199 L201 200 C203 210 205 220 205 229 Z" fill="' + SKIN + '"/><path d="M199 201 C202 210 204 220 204 229 L199 229 C199 218 198 209 197 201 Z" fill="#EDBBA4" opacity="0.5"/>';
        s += hand(c, 197, 203, 10, 'point', 1.6);
        s += '<path d="M185 231 C191 237 199 237 205 230 C199 241 191 241 185 231 Z" fill="' + INT + '"/>';
        s += sleeveP('M106 186 C126 188 146 202 162 224 C170 228 178 232 185 231 C191 237 199 237 205 230 C212 248 214 272 208 292 C206 314 198 334 188 348 C176 364 146 362 126 346 C110 332 108 298 106 266 C104 248 94 232 82 224',
          'M168 238 C176 246 184 250 190 249 M172 248 C180 258 190 264 198 263 M186 240 C182 278 174 318 160 352 M196 242 C198 280 196 318 188 354 M204 240 C210 272 208 306 200 346 M120 262 C116 296 118 326 126 346');
      } else {
        // ③ V形悬垂：袖袋悬于腕与肩/腋两点之间，布料在两点间松垂成深V，最低点在肘下偏体侧；褶向V尖汇聚
        s += hand(c, 196, 209, 10, 'point', 1.6);
        s += sleeveP('M106 186 C126 188 146 200 162 222 C170 218 180 210 187 205 C193 211 199 211 205 205 C208 224 207 242 201 256 C208 284 203 318 186 346 C176 358 164 364 152 372 C138 362 120 342 112 318 C108 298 108 280 106 262 C104 246 94 232 82 224',
          'M190 212 C186 262 170 322 152 366 M198 214 C198 262 186 322 162 362 M204 214 C208 262 200 314 184 346 M112 250 C122 290 136 330 148 366 M130 262 C136 296 144 330 150 368 M164 226 C170 238 178 244 186 246 M168 238 C176 250 184 258 190 262');
      }
      if (RV === 0) {
      // 袖口内里（深青）→ 手（腕根在袖口内，被袖口前缘盖住，不露前臂）→ 袖身（顶沿为袖口前缘）
      s += '<ellipse cx="172" cy="209" rx="25" ry="8" fill="#86AAA5"/>';
      s += hand(c, 172.5, 213, 8, 'point', 1.6);
      var qf = 'M106 186 C126 188 138 194 149 205 C158 218 186 218 195 205 C203 240 205 300 198 340 C170 354 130 352 118 334 C118 300 104 262 82 224 Z';
      var qs = 'M106 186 C126 188 138 194 149 205 C158 218 186 218 195 205 C203 240 205 300 198 340 C170 354 130 352 118 334 C118 300 104 262 82 224';
      s += sl(qf, qs, 'M168 226 C172 262 174 300 170 338 M150 224 C152 262 152 300 148 340 M186 222 C192 256 194 296 188 334');
      }
      s += hemTrim('M176 338 C160 352 130 350 118 332');


    }
    return s;
  }

  var POUR_TIP = { x: 0, y: 0 };
  var BBOX = {
    stand: '-210 -245 420 940',
    holdCup: '-200 -245 400 585',
    sit: '-200 -245 400 585',
    pour: '-215 -245 430 680',
    point: '-200 -245 430 585'
  };

  function pose(c, name, opt) {
    opt = opt || {};
    var s = head(c, opt);
    // 头部叠在衣身之上（衣身先画）
    var body = figure(c, name, opt);
    var all = body + s;
    if (opt.flip) all = '<g transform="scale(-1 1)">' + all + '</g>';
    return all;
  }
  function svg(name, opt) {
    var c = ctx('sg' + name);
    return c.wrap(BBOX[name], pose(c, name, opt));
  }

  window.SONGGIRL = { ctx: ctx, head: head, pose: pose, svg: svg, bbox: BBOX, poses: ['stand', 'holdCup', 'pour', 'sit', 'point'] };
})();
