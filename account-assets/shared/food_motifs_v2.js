/* 宋朝姑娘·饮食器物（精细版 v2）——No.23 下厨篇。依赖 wine_motifs_v2.js（WINE.ctx / blossom / fall / steam / disc）。
 * 每个 part(c) 返回局部坐标的 SVG 片段。 */
(function () {
  var W = window.WINE, INK = '#3E4852', ROSE = '#C996A0', BLUSH = '#ECCECE', GOLD = '#D6AA78';
  function celGrad(c) { return c.lg('cel', 0, 0, 1, 0, [[0, '#C3DAD5'], [0.35, '#F2F8F5'], [0.7, '#C9DED9'], [1, '#98B8B3']]); }
  function shadow(cx, cy, rx, ry, op) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + INK + '" opacity="' + (op || 0.12) + '"/>'; }

  /* 蒸笼：两层竹笼 + 笼盖，局部 0..120 × 0..112 */
  function steamer(c, opt) {
    opt = opt || {};
    var bam = c.lg('bam', 0, 0, 1, 0, [[0, '#B9925F'], [0.25, '#E6CB98'], [0.6, '#D8B47C'], [1, '#A47E4C']]);
    var lid = c.lg('lid', 0, 0, 0, 1, [[0, '#EFD9AE'], [1, '#CDA770']]);
    var s = shadow(60, 108, 56, 4);
    function tier(y, h) {
      var o = '<path d="M8 ' + y + ' L112 ' + y + ' L112 ' + (y + h) + ' C112 ' + (y + h + 6) + ' 8 ' + (y + h + 6) + ' 8 ' + (y + h) + ' Z" fill="' + bam + '" stroke="#7A5C3A" stroke-width="1"/>';
      o += '<path d="M8 ' + (y + 3) + ' C8 ' + (y + 8) + ' 112 ' + (y + 8) + ' 112 ' + (y + 3) + '" fill="none" stroke="#8E6B42" stroke-width="1.1"/>';
      o += '<path d="M8 ' + (y + h - 3) + ' C8 ' + (y + h + 3) + ' 112 ' + (y + h + 3) + ' 112 ' + (y + h - 3) + '" fill="none" stroke="#8E6B42" stroke-width="1.1"/>';
      for (var i = 0; i < 9; i++) { var x = 16 + i * 11; o += '<path d="M' + x + ' ' + (y + 7) + ' L' + x + ' ' + (y + h - 2) + '" stroke="#FFF2D6" stroke-opacity="0.32" stroke-width="0.8"/>'; }
      o += '<path d="M14 ' + (y + 6) + ' L14 ' + (y + h - 1) + '" stroke="#FFF6E2" stroke-opacity="0.7" stroke-width="2.2" stroke-linecap="round"/>';
      return o;
    }
    s += tier(74, 26);
    s += tier(46, 26);
    // 盖
    s += '<path d="M6 46 C6 30 30 20 60 20 C90 20 114 30 114 46 C114 50 6 50 6 46 Z" fill="' + lid + '" stroke="#7A5C3A" stroke-width="1"/>';
    for (var k = 0; k < 7; k++) { var a = -60 + k * 20; s += '<path d="M60 22 L' + (60 + Math.sin(a * Math.PI / 180) * 54).toFixed(1) + ' 46" stroke="#A9834F" stroke-opacity="0.45" stroke-width="0.8"/>'; }
    s += '<path d="M14 40 C24 30 40 25 58 24" fill="none" stroke="#FFF8E8" stroke-opacity="0.75" stroke-width="2" stroke-linecap="round"/>';
    s += '<rect x="50" y="15" width="20" height="7" rx="3" fill="#B38A57" stroke="#7A5C3A" stroke-width="0.9"/>';
    if (opt.steam !== false) s += W.parts.steam(40, 14, 26, 5) + W.parts.steam(62, 10, 34, 6) + W.parts.steam(84, 14, 24, 5);
    return s;
  }

  /* 粽子：三角粽，箬叶 + 细绳，局部中心 0,0 宽约 56 */
  function zongzi(c, rot) {
    var lf = c.lg('zz', 0, 0, 1, 1, [[0, '#B9D3A6'], [0.5, '#8DB27F'], [1, '#5F8A5C']]);
    var lf2 = c.lg('zz2', 0, 0, 1, 0, [[0, '#A7C796'], [1, '#6E9868']]);
    var s = '<g transform="rotate(' + (rot || 0) + ')">';
    s += shadow(0, 22, 28, 3.4, 0.14);
    s += '<path d="M-28 20 L0 -26 L28 20 Q0 26 -28 20 Z" fill="' + lf + '" stroke="#4D6E49" stroke-width="1.1" stroke-linejoin="round"/>';
    s += '<path d="M0 -26 L-6 21 Q-17 22 -28 20 Z" fill="' + lf2 + '" opacity="0.55"/>';
    s += '<path d="M-4 -16 L-10 18 M6 -12 L12 18 M-14 0 L-18 18" stroke="#E8F2DE" stroke-opacity="0.55" stroke-width="0.8"/>';
    s += '<path d="M-18 6 C-6 9 8 9 18 4 M-12 -4 C-4 -2 6 -2 12 -6" fill="none" stroke="#F4E6C8" stroke-width="2.2" stroke-linecap="round"/>';
    s += '<path d="M-18 6 C-6 9 8 9 18 4" fill="none" stroke="#B9946A" stroke-width="0.7"/>';
    s += '<path d="M-2 -24 L-4 -16" stroke="#EAF3E2" stroke-opacity="0.8" stroke-width="1.6" stroke-linecap="round"/>';
    return s + '</g>';
  }

  /* 青瓷盘 + 象眼块雪花酥，局部 0..140 × 0..62 */
  function xuehuaPlate(c, n) {
    var pl = c.lg('plate', 0, 0, 0, 1, [[0, '#F3F8F5'], [1, '#B9D2CC']]);
    var pc = c.lg('piece', 0, 0, 0, 1, [[0, '#FFF7E6'], [1, '#EAD2A6']]);
    var s = shadow(70, 56, 64, 4.4);
    s += '<path d="M6 40 C10 52 34 58 70 58 C106 58 130 52 134 40 Z" fill="' + celGrad(c) + '" stroke="#5D7F7B" stroke-width="1"/>';
    s += '<ellipse cx="70" cy="40" rx="64" ry="12" fill="' + pl + '" stroke="#5D7F7B" stroke-width="1"/>';
    s += '<ellipse cx="70" cy="40" rx="52" ry="8.6" fill="none" stroke="#9BBAB4" stroke-width="0.7" stroke-opacity="0.8"/>';
    // 象眼块（菱形），两层堆叠
    var P = n === 'few' ? [[52, 36], [86, 36], [70, 26]] : [[34, 38], [62, 40], [90, 39], [108, 36], [48, 28], [78, 29], [62, 18]];
    P.forEach(function (p, i) {
      var x = p[0], y = p[1];
      s += '<path d="M' + (x - 15) + ' ' + y + ' L' + x + ' ' + (y - 6) + ' L' + (x + 15) + ' ' + y + ' L' + x + ' ' + (y + 6) + ' Z" fill="' + pc + '" stroke="#B98F5C" stroke-width="0.8" stroke-linejoin="round"/>';
      s += '<path d="M' + (x - 15) + ' ' + y + ' L' + (x - 15) + ' ' + (y + 4) + ' L' + x + ' ' + (y + 10) + ' L' + (x + 15) + ' ' + (y + 4) + ' L' + (x + 15) + ' ' + y + ' L' + x + ' ' + (y + 6) + ' Z" fill="#DDBF8B" stroke="#B98F5C" stroke-width="0.7" stroke-linejoin="round"/>';
      s += '<path d="M' + (x - 9) + ' ' + (y - 1) + ' L' + (x - 1) + ' ' + (y - 4) + '" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.8" stroke-linecap="round"/>';
      s += '<circle cx="' + (x + 4) + '" cy="' + (y + 1) + '" r="0.8" fill="#FFFFFF"/><circle cx="' + (x - 3) + '" cy="' + (y + 2) + '" r="0.6" fill="#FFFFFF"/><circle cx="' + (x + 8) + '" cy="' + (y - 1) + '" r="0.6" fill="#FFFFFF"/>';
    });
    return s;
  }

  /* 碗 + 沙团（糯米团，切开露赤豆沙），局部 0..110 × 0..78 */
  function shatuanBowl(c) {
    var bw = c.lg('bowl', 0, 0, 1, 0, [[0, '#C3DAD5'], [0.4, '#F4F9F6'], [1, '#9FBDB7']]);
    var tu = c.rg('tuan', '40%', '35%', '70%', [[0, '#FFFFFF'], [1, '#EDE4D6']]);
    var s = shadow(55, 74, 40, 3.6);
    s += '<path d="M14 40 C16 62 34 72 55 72 C76 72 94 62 96 40 Z" fill="' + bw + '" stroke="#5D7F7B" stroke-width="1"/>';
    s += '<path d="M44 72 L42 76 L68 76 L66 72" fill="#CFE1DB" stroke="#5D7F7B" stroke-width="0.9"/>';
    s += '<path d="M24 54 C40 60 70 60 86 54" fill="none" stroke="#7FA3A0" stroke-opacity="0.6" stroke-width="0.8"/>';
    s += W.blossom(55, 60, 4.2, '#F4CBD1', '#C27E8B');
    s += '<ellipse cx="55" cy="40" rx="41" ry="8" fill="#E6F0EC" stroke="#5D7F7B" stroke-width="1"/>';
    // 三个团子
    s += '<circle cx="40" cy="34" r="13" fill="' + tu + '" stroke="#C9B89C" stroke-width="0.9"/>';
    s += '<circle cx="68" cy="34" r="13" fill="' + tu + '" stroke="#C9B89C" stroke-width="0.9"/>';
    s += '<circle cx="54" cy="24" r="13" fill="' + tu + '" stroke="#C9B89C" stroke-width="0.9"/>';
    // 切开的一个露豆沙
    s += '<path d="M44 24 A10 10 0 0 0 64 24 Z" fill="#8E4F45"/><path d="M47 25 A7 6 0 0 0 61 25 Z" fill="#A9625A"/>';
    s += '<path d="M44 24 L64 24" stroke="#F5EDE1" stroke-width="1.6"/>';
    s += '<circle cx="35" cy="29" r="3" fill="#FFFFFF" opacity="0.8"/><circle cx="63" cy="29" r="3" fill="#FFFFFF" opacity="0.8"/><circle cx="49" cy="17" r="2.6" fill="#FFFFFF" opacity="0.8"/>';
    return s;
  }

  /* 茄子，局部中心 0,0 长约 80 */
  function eggplant(c, rot) {
    var eg = c.lg('egg', 0, 0, 1, 1, [[0, '#B79AB8'], [0.45, '#86688C'], [1, '#5E4766']]);
    var s = '<g transform="rotate(' + (rot || 0) + ')">';
    s += '<path d="M-26 -6 C-40 4 -38 28 -18 32 C2 36 26 24 38 6 C44 -4 36 -12 26 -8 C14 -4 6 -14 -6 -12 C-14 -11 -20 -10 -26 -6 Z" fill="' + eg + '" stroke="#4E3A55" stroke-width="1"/>';
    s += '<path d="M-28 6 C-26 18 -14 24 0 22" fill="none" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2.6" stroke-linecap="round"/>';
    s += '<path d="M24 -10 C30 -16 40 -16 44 -10 C40 -4 34 0 28 -2 C26 -6 30 -2 22 -4 Z" fill="#7FA36F" stroke="#4D6E49" stroke-width="0.9"/>';
    s += '<path d="M38 -14 C42 -22 48 -24 52 -24" fill="none" stroke="#5F8A5C" stroke-width="2.6" stroke-linecap="round"/>';
    return s + '</g>';
  }

  /* 蟹，局部中心 0,0 宽约 80 */
  function crab(c) {
    var sh = c.rg('crab', '45%', '35%', '70%', [[0, '#F2C29C'], [1, '#C8784F']]);
    var s = shadow(0, 26, 34, 3.4, 0.12);
    var legs = '';
    [-1, 1].forEach(function (k) {
      for (var i = 0; i < 4; i++) {
        var y = -2 + i * 7;
        legs += '<path d="M' + (k * 20) + ' ' + y + ' Q' + (k * 34) + ' ' + (y - 6) + ' ' + (k * (40 + i * 2)) + ' ' + (y + 10) + '" fill="none" stroke="#B9683F" stroke-width="3" stroke-linecap="round"/>';
      }
      legs += '<path d="M' + (k * 16) + ' -10 Q' + (k * 26) + ' -24 ' + (k * 22) + ' -32" fill="none" stroke="#B9683F" stroke-width="3.6" stroke-linecap="round"/>';
      legs += '<path d="M' + (k * 22) + ' -32 C' + (k * 14) + ' -40 ' + (k * 30) + ' -46 ' + (k * 32) + ' -36 C' + (k * 30) + ' -34 ' + (k * 26) + ' -34 ' + (k * 24) + ' -38 Z" fill="#D88A5E" stroke="#9E5634" stroke-width="0.9"/>';
    });
    s += legs;
    s += '<path d="M-26 0 C-26 -14 -12 -18 0 -18 C12 -18 26 -14 26 0 C26 12 14 20 0 20 C-14 20 -26 12 -26 0 Z" fill="' + sh + '" stroke="#9E5634" stroke-width="1"/>';
    s += '<path d="M-14 -2 C-8 4 8 4 14 -2 M-6 8 C-2 10 2 10 6 8" fill="none" stroke="#A8603C" stroke-opacity="0.6" stroke-width="0.9"/>';
    s += '<path d="M-18 -8 C-12 -13 -4 -14 2 -14" fill="none" stroke="#FFF2E2" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round"/>';
    s += '<circle cx="-6" cy="-19" r="2" fill="' + INK + '"/><circle cx="6" cy="-19" r="2" fill="' + INK + '"/>';
    return s;
  }

  /* 五香糕 / 方糕：一小叠白糕，局部中心 0,0 */
  function gao(c) {
    var t = c.lg('gaoT', 0, 0, 0, 1, [[0, '#FFFDF7'], [1, '#F1E6D2']]);
    var f = c.lg('gaoF', 0, 0, 0, 1, [[0, '#F3E8D4'], [1, '#DDC9A6']]);
    var s = shadow(0, 20, 40, 3.6, 0.12);
    function block(x, y) {
      var o = '<path d="M' + (x - 18) + ' ' + y + ' L' + (x + 4) + ' ' + (y - 8) + ' L' + (x + 24) + ' ' + y + ' L' + (x + 2) + ' ' + (y + 8) + ' Z" fill="' + t + '" stroke="#BFA57F" stroke-width="0.8"/>';
      o += '<path d="M' + (x - 18) + ' ' + y + ' L' + (x + 2) + ' ' + (y + 8) + ' L' + (x + 2) + ' ' + (y + 20) + ' L' + (x - 18) + ' ' + (y + 12) + ' Z" fill="' + f + '" stroke="#BFA57F" stroke-width="0.8"/>';
      o += '<path d="M' + (x + 2) + ' ' + (y + 8) + ' L' + (x + 24) + ' ' + y + ' L' + (x + 24) + ' ' + (y + 12) + ' L' + (x + 2) + ' ' + (y + 20) + ' Z" fill="#E4D2B0" stroke="#BFA57F" stroke-width="0.8"/>';
      o += W.blossom(x + 3, y, 3.2, '#F4CBD1', '#C27E8B');
      return o;
    }
    s += block(-20, 2) + block(16, 4) + block(-2, -10);
    return s;
  }

  /* 线装书（摊开），局部 0..130 × 0..70 */
  function book(c, title) {
    var pg = c.lg('page', 0, 0, 0, 1, [[0, '#FFFBF2'], [1, '#EFE2CB']]);
    var s = shadow(65, 66, 62, 4);
    s += '<path d="M4 18 C24 12 46 12 65 20 L65 62 C46 54 24 54 4 60 Z" fill="' + pg + '" stroke="#A88A63" stroke-width="1"/>';
    s += '<path d="M126 18 C106 12 84 12 65 20 L65 62 C84 54 106 54 126 60 Z" fill="' + pg + '" stroke="#A88A63" stroke-width="1"/>';
    s += '<path d="M65 20 L65 62" stroke="#C9AE86" stroke-width="1.4"/>';
    // 竖排字行
    for (var i = 0; i < 6; i++) {
      var x = 76 + i * 8;
      s += '<path d="M' + x + ' ' + (22 - i * 0.6) + ' L' + x + ' ' + (50 - i * 0.2) + '" stroke="#7A6A5A" stroke-opacity="0.55" stroke-width="1.4" stroke-dasharray="3 2.2"/>';
      var x2 = 14 + i * 8;
      s += '<path d="M' + x2 + ' ' + (20 - (5 - i) * 0.6) + ' L' + x2 + ' ' + (48 - (5 - i) * 0.2) + '" stroke="#7A6A5A" stroke-opacity="0.55" stroke-width="1.4" stroke-dasharray="3 2.2"/>';
    }
    s += '<rect x="102" y="22" width="12" height="18" fill="#C9564B" opacity="0.8" rx="1.5"/>';
    s += '<path d="M105 26 h6 M105 30 h6 M105 34 h6" stroke="#FFF2E8" stroke-width="0.9"/>';
    return s;
  }

  /* 笔 + 砚 */
  function brushInk(c) {
    var s = shadow(30, 18, 30, 3, 0.1);
    s += '<path d="M6 8 C6 2 54 2 54 8 L54 14 C54 20 6 20 6 14 Z" fill="#5A5C62" stroke="#3A3C42" stroke-width="0.9"/>';
    s += '<ellipse cx="30" cy="8" rx="20" ry="3.6" fill="#2F3238"/><ellipse cx="24" cy="7.4" rx="6" ry="1.2" fill="#FFFFFF" opacity="0.2"/>';
    s += '<path d="M44 -4 L76 -14" stroke="#9C7A52" stroke-width="3" stroke-linecap="round"/><path d="M40 -2.6 L46 -4.6" stroke="#2F3238" stroke-width="3.6" stroke-linecap="round"/>';
    return s;
  }

  /* 灶台 + 铁釜（锅上坐蒸笼），局部 0..170 × 0..150 */
  function stove(c) {
    var br = c.lg('brick', 0, 0, 0, 1, [[0, '#E3CDB0'], [1, '#C7A985']]);
    var top = c.lg('stTop', 0, 0, 0, 1, [[0, '#EEDDC4'], [1, '#D9C2A0']]);
    var fire = c.rg('fire', '50%', '70%', '70%', [[0, '#FFE6A8'], [0.5, '#F2A65A'], [1, '#C9564B', 0.0]]);
    var s = shadow(85, 148, 82, 4.4);
    s += '<path d="M8 76 L162 76 L162 146 L8 146 Z" fill="' + br + '" stroke="#8E7050" stroke-width="1"/>';
    for (var r = 0; r < 4; r++) {
      var y = 90 + r * 14; s += '<path d="M8 ' + y + ' L162 ' + y + '" stroke="#A88A66" stroke-opacity="0.35" stroke-width="0.8"/>';
      for (var k = 0; k < 6; k++) { var x = 20 + k * 28 + (r % 2) * 14; if (x < 160) s += '<path d="M' + x + ' ' + (y - 14) + ' L' + x + ' ' + y + '" stroke="#A88A66" stroke-opacity="0.28" stroke-width="0.8"/>'; }
    }
    s += '<path d="M2 70 L168 70 L162 80 L8 80 Z" fill="' + top + '" stroke="#8E7050" stroke-width="1"/>';
    // 灶门
    s += '<path d="M66 146 L66 120 C66 106 104 106 104 120 L104 146 Z" fill="#5A4636" stroke="#3E3026" stroke-width="1"/>';
    s += '<ellipse cx="85" cy="134" rx="16" ry="12" fill="' + fire + '"/>';
    s += '<path d="M76 142 C78 132 84 130 82 122 C88 128 92 134 90 142 Z" fill="#F7C774" opacity="0.9"/>';
    // 铁釜 + 蒸笼
    s += '<path d="M30 70 C32 58 54 52 85 52 C116 52 138 58 140 70 Z" fill="#4E5157" stroke="#33363B" stroke-width="1"/>';
    s += '<path d="M40 62 C56 57 74 56 92 56" fill="none" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="1.6"/>';
    s += '<g transform="translate(37 -4) scale(0.8)">' + steamer(c) + '</g>';
    return s;
  }

  /* 砧板 + 小刀 + 葱 */
  function board(c) {
    var wd = c.lg('wood', 0, 0, 0, 1, [[0, '#E7CFA6'], [1, '#C6A372']]);
    var s = shadow(50, 30, 50, 3.4, 0.12);
    s += '<ellipse cx="50" cy="22" rx="48" ry="10" fill="' + wd + '" stroke="#8A6E4E" stroke-width="1"/>';
    s += '<path d="M2 22 L2 27 C2 33 98 33 98 27 L98 22" fill="#B48E5E" stroke="#8A6E4E" stroke-width="1"/>';
    s += '<ellipse cx="50" cy="22" rx="36" ry="6.6" fill="none" stroke="#B9966A" stroke-opacity="0.5" stroke-width="0.7"/>';
    // 葱段
    for (var i = 0; i < 5; i++) s += '<rect x="' + (18 + i * 9) + '" y="17" width="6" height="7" rx="2.4" fill="' + (i % 2 ? '#BFD9A8' : '#E9F2DA') + '" stroke="#7FA36F" stroke-width="0.6"/>';
    s += '<path d="M66 18 L92 10 L94 13 L68 21 Z" fill="#D8DEE0" stroke="#7D8890" stroke-width="0.8"/><path d="M92 10 L102 6" stroke="#6B4E33" stroke-width="3" stroke-linecap="round"/>';
    return s;
  }

  /* 小物：橘子+松针、笋+薄荷、鹅（樱桃叶）、鱼 —— 局部中心 0,0 约 70 宽 */
  function orangePine(c) {
    var o = c.rg('orange', '38%', '34%', '70%', [[0, '#FBD59A'], [1, '#E3954E']]);
    var s = shadow(0, 26, 34, 3, 0.12);
    // 松针铺底
    for (var i = 0; i < 16; i++) { var a = -150 + i * 8; var r = 30 + (i % 3) * 4; s += '<path d="M0 18 L' + (Math.cos(a * Math.PI / 180) * r).toFixed(1) + ' ' + (18 + Math.sin(a * Math.PI / 180) * r * 0.3 + 6).toFixed(1) + '" stroke="#6F9468" stroke-width="1.3" stroke-linecap="round"/>'; }
    s += '<circle cx="-12" cy="6" r="15" fill="' + o + '" stroke="#B96E33" stroke-width="0.9"/>';
    s += '<circle cx="14" cy="8" r="13" fill="' + o + '" stroke="#B96E33" stroke-width="0.9"/>';
    s += '<circle cx="-17" cy="0" r="3.6" fill="#FFFFFF" opacity="0.55"/><circle cx="10" cy="3" r="3" fill="#FFFFFF" opacity="0.55"/>';
    s += '<path d="M-12 -9 C-10 -14 -4 -16 2 -15 C-2 -11 -8 -10 -12 -9 Z" fill="#7FA36F" stroke="#4D6E49" stroke-width="0.7"/>';
    s += '<circle cx="-12" cy="-9" r="1.4" fill="#6B4E33"/><circle cx="14" cy="-5" r="1.2" fill="#6B4E33"/>';
    return s;
  }
  function shootMint(c) {
    var sh = c.lg('shoot', 0, 0, 1, 0, [[0, '#C9B28A'], [0.5, '#EBDDBE'], [1, '#B59A6E']]);
    var s = shadow(0, 28, 30, 3, 0.12);
    s += '<path d="M-14 28 C-18 10 -10 -14 4 -32 C10 -14 18 8 14 28 Z" fill="' + sh + '" stroke="#8E7050" stroke-width="0.9"/>';
    s += '<path d="M-14 24 C-4 16 6 16 14 22 M-12 12 C-2 4 6 4 12 10 M-8 0 C-2 -6 4 -6 8 -2 M-4 -12 C0 -16 4 -16 6 -12" fill="none" stroke="#9C7E54" stroke-width="0.9"/>';
    s += '<path d="M-14 28 L14 28" stroke="#F6EEDC" stroke-width="1.4"/>';
    // 薄荷叶
    function leaf(x, y, r) { return '<path transform="translate(' + x + ' ' + y + ') rotate(' + r + ')" d="M0 0 C6 -6 16 -6 22 0 C16 6 6 6 0 0 Z" fill="#8DB27F" stroke="#4D6E49" stroke-width="0.8"/><path transform="translate(' + x + ' ' + y + ') rotate(' + r + ')" d="M2 0 L19 0" stroke="#D6E8C8" stroke-width="0.7"/>'; }
    s += leaf(14, 20, -30) + leaf(16, 26, 10) + leaf(-30, 22, -10);
    return s;
  }
  function cherryLeaves(c) {
    var s = shadow(0, 24, 30, 3, 0.1);
    function leaf(x, y, r, sc) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + sc + ')"><path d="M0 0 C8 -10 26 -10 36 0 C26 10 8 10 0 0 Z" fill="#9CC08A" stroke="#4D6E49" stroke-width="0.9"/><path d="M2 0 L33 0 M12 0 L18 -5 M20 0 L26 -5 M12 0 L18 5 M20 0 L26 5" fill="none" stroke="#DCEBD0" stroke-width="0.7"/></g>'; }
    s += leaf(-30, 10, -20, 1) + leaf(-12, 18, -50, 0.9) + leaf(-4, 6, 10, 0.95);
    s += '<path d="M-30 10 C-40 2 -40 -10 -34 -18" fill="none" stroke="#6B4E33" stroke-width="1.4"/>';
    s += '<circle cx="-34" cy="-20" r="5" fill="#D9606A" stroke="#A6404A" stroke-width="0.8"/><circle cx="-24" cy="-22" r="5" fill="#E06E75" stroke="#A6404A" stroke-width="0.8"/>';
    s += '<circle cx="-35.5" cy="-21.5" r="1.4" fill="#FFFFFF" opacity="0.8"/><circle cx="-25.5" cy="-23.5" r="1.4" fill="#FFFFFF" opacity="0.8"/>';
    s += '<path d="M-34 -25 C-32 -32 -28 -34 -26 -36 M-24 -27 C-25 -32 -26 -34 -26 -36" fill="none" stroke="#6B4E33" stroke-width="0.9"/>';
    return s;
  }
  function fish(c) {
    var f = c.lg('fish', 0, 0, 0, 1, [[0, '#9FB6B6'], [0.5, '#DDE8E6'], [1, '#F6F9F8']]);
    var s = shadow(0, 20, 34, 3, 0.1);
    s += '<path d="M-34 0 C-22 -16 12 -16 24 -2 L38 -12 C36 -4 36 4 38 12 L24 2 C12 16 -22 16 -34 0 Z" fill="' + f + '" stroke="#5D7F7B" stroke-width="1"/>';
    s += '<circle cx="-24" cy="-3" r="2" fill="' + INK + '"/><circle cx="-24.6" cy="-3.6" r="0.6" fill="#FFFFFF"/>';
    s += '<path d="M-16 -8 C-18 -2 -18 2 -16 8" fill="none" stroke="#5D7F7B" stroke-width="0.9"/>';
    for (var i = 0; i < 4; i++) s += '<path d="M' + (-8 + i * 7) + ' -5 q3 5 0 10" fill="none" stroke="#7FA3A0" stroke-opacity="0.6" stroke-width="0.7"/>';
    // 油滴
    s += '<path d="M6 -26 C2 -20 2 -16 6 -15 C10 -16 10 -20 6 -26 Z" fill="#F3D27E" stroke="#C99B4E" stroke-width="0.8"/>';
    s += '<path d="M16 -34 C13 -29 13 -26 16 -25 C19 -26 19 -29 16 -34 Z" fill="#F3D27E" stroke="#C99B4E" stroke-width="0.8"/>';
    return s;
  }

  /* 圆章版（disc 240×240） */
  function discWrap(id, c1, c2, inner) {
    var c = W.ctx(id);
    var s = W.parts.disc(c, c1, c2);
    c.raw('cl', '<clipPath id="' + c.p + 'cl"><circle cx="120" cy="120" r="108"/></clipPath>');
    s += '<g clip-path="url(#' + c.p + 'cl)"><path d="M6 176 C46 156 90 182 140 168 C184 156 214 164 236 152 L236 240 L6 240 Z" fill="#FFFFFF" opacity="0.2"/></g>';
    s += inner(c);
    return c.wrap('0 0 240 240', s);
  }
  function sprig(x, y, k) {
    return '<path d="M' + x + ' ' + y + ' C' + (x + 30 * k) + ' ' + (y + 6) + ' ' + (x + 58 * k) + ' ' + (y + 2) + ' ' + (x + 86 * k) + ' ' + (y - 12) + '" fill="none" stroke="#5A4A42" stroke-width="2.2" stroke-linecap="round"/>' +
      W.blossom(x, y, 8, '#F9E6E6', ROSE) + W.blossom(x + 44 * k, y + 4, 7, BLUSH, ROSE) + W.blossom(x + 86 * k, y - 12, 7.6, '#F9E6E6', ROSE) + W.blossom(x + 66 * k, y - 2, 4.6, BLUSH, ROSE);
  }
  var discs = {
    dXuehua: function () { return discWrap('dx', '#FBF3E4', '#E8C9A0', function (c) { return sprig(44, 58, 1) + '<g transform="translate(30 96) scale(1.3)">' + xuehuaPlate(c) + '</g>' + W.fall(184, 70, 30, 0.34) + W.fall(52, 178, -20, 0.28, '#F8D6DA'); }); },
    dZongzi: function () { return discWrap('dz', '#E7F1EE', '#A4C3BE', function (c) { return sprig(196, 52, -1) + '<g transform="translate(92 128) scale(1.35)">' + zongzi(c, -8) + '</g><g transform="translate(152 140) scale(1.15)">' + zongzi(c, 10) + '</g>' + W.fall(50, 100, 40, 0.3, '#F8D6DA') + W.fall(196, 190, 80, 0.26); }); },
    dShatuan: function () { return discWrap('ds', '#FBEFEF', '#E6B9BF', function (c) { return sprig(44, 54, 1) + '<g transform="translate(54 84) scale(1.2)">' + shatuanBowl(c) + '</g>' + W.parts.steam(110, 96, 30, 5) + W.parts.steam(130, 92, 36, 6) + W.fall(190, 70, -30, 0.3) + W.fall(46, 170, 60, 0.26, '#F8D6DA'); }); },
    dCrab: function () { return discWrap('dc', '#FBF3E4', '#E8C9A0', function (c) { return '<g transform="translate(120 130) scale(1.5)">' + crab(c) + '</g>' + W.fall(50, 70, 30, 0.3, '#F8D6DA') + W.fall(196, 186, -40, 0.26); }); },
    dEgg: function () { return discWrap('de', '#EFE8F0', '#C9B3C9', function (c) { return '<g transform="translate(110 128) scale(1.45)">' + eggplant(c, -14) + '</g>' + W.fall(54, 74, 30, 0.3, '#F8D6DA') + W.fall(190, 190, -40, 0.26); }); },
    dGao: function () { return discWrap('dg', '#FBEFEF', '#E6B9BF', function (c) { return sprig(44, 54, 1) + '<g transform="translate(118 134) scale(1.5)">' + gao(c) + '</g>' + W.fall(196, 76, -30, 0.3) + W.fall(52, 182, 60, 0.26, '#F8D6DA'); }); },
    dShoot: function () { return discWrap('dt', '#F1EEDF', '#D9CBA3', function (c) { return '<g transform="translate(120 122) scale(1.6)">' + shootMint(c) + '</g>'; }); },
    dCherry: function () { return discWrap('dy', '#EEF4E6', '#BFD3AC', function (c) { return '<g transform="translate(132 124) scale(1.7)">' + cherryLeaves(c) + '</g>'; }); },
    dFish: function () { return discWrap('df', '#E7F1EE', '#A4C3BE', function (c) { return '<g transform="translate(116 128) scale(1.7)">' + fish(c) + '</g>'; }); },
    dOrange: function () { return discWrap('do', '#FBF3E4', '#E8C9A0', function (c) { return '<g transform="translate(120 120) scale(1.8)">' + orangePine(c) + '</g>'; }); }
  };
  window.FOOD = { parts: { steamer: steamer, zongzi: zongzi, xuehuaPlate: xuehuaPlate, shatuanBowl: shatuanBowl, eggplant: eggplant, crab: crab, gao: gao, book: book, brushInk: brushInk, stove: stove, board: board, orangePine: orangePine, shootMint: shootMint, cherryLeaves: cherryLeaves, fish: fish }, discs: discs };
  for (var k in discs) window.FOOD[k] = discs[k];
})();
