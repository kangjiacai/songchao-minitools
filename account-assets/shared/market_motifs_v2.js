/* 宋朝姑娘·市井买物器物（精细版 v2）——No.29 买东西篇。依赖 wine_motifs_v2.js。
 * 每个 part(c, …) 返回局部坐标 SVG 片段；着地点多为 (0,0)，向上为负 y。
 * 形制为文献与宋画意绘，非文物复原。货郎担据李嵩《货郎图》意绘，不作原作临摹。 */
(function () {
  var W = window.WINE, INK = '#3E4852', ROSE = '#C996A0', GOLD = '#D6AA78', CEL = '#5D7F7B';
  function r1(n) { return Math.round(n * 100) / 100; }
  function shadow(cx, cy, rx, ry, op) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + INK + '" opacity="' + (op || 0.12) + '"/>';
  }
  var uid = 0;

  /* 货郎担：长扁担 + 两端立式货架，悬挂匣、瓶、囊、梳、布条。origin 在担下着地中点。 */
  function huolangDan(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'hd' + uid;
    var wood = c.lg(id + 'w', 0, 0, 0, 1, [[0, '#E8D0A4'], [1, '#C4A06A']]);
    var dark = c.lg(id + 'd', 0, 0, 0, 1, [[0, '#D4B07A'], [1, '#8A6A42']]);
    var box = c.lg(id + 'b', 0, 0, 0, 1, [[0, '#F3E4C4'], [1, '#D4B888']]);
    var cloth = c.lg(id + 'c', 0, 0, 1, 0, [[0, '#E8C8C4'], [1, '#C996A0']]);
    var cel = c.lg(id + 't', 0, 0, 0, 1, [[0, '#D4E4DE'], [1, '#9BB8B0']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 4, 78, 6, 0.1);
    function rack(x, side) {
      var r = '';
      /* 开放式木架：四根细柱 + 三层隔板，正面镂空，切勿画成小楼 */
      r += '<path d="M' + (x - 13) + ' 0 L' + (x - 12.4) + ' -100" stroke="#7A5C3A" stroke-width="2.1" stroke-linecap="round"/>';
      r += '<path d="M' + (x + 13) + ' 0 L' + (x + 12.4) + ' -100" stroke="#7A5C3A" stroke-width="2.1" stroke-linecap="round"/>';
      r += '<path d="M' + (x - 9) + ' -8 L' + (x - 8.6) + ' -96" stroke="#8A6E4E" stroke-width="1.5" stroke-linecap="round" opacity="0.85"/>';
      r += '<path d="M' + (x + 9) + ' -8 L' + (x + 8.6) + ' -96" stroke="#8A6E4E" stroke-width="1.5" stroke-linecap="round" opacity="0.85"/>';
      /* 柱上高光 */
      r += '<path d="M' + (x - 13.4) + ' -4 L' + (x - 12.8) + ' -98" stroke="#E8D2AA" stroke-width="0.5" opacity="0.45"/>';
      var shelves = [-8, -40, -72, -100];
      for (var i = 0; i < shelves.length; i++) {
        var y = shelves[i];
        r += '<path d="M' + (x - 15) + ' ' + y + ' L' + (x + 15) + ' ' + y + ' L' + (x + 13) + ' ' + (y - 3.2) + ' L' + (x - 13) + ' ' + (y - 3.2) + ' Z" fill="' + wood + '" stroke="#7A5C3A" stroke-width="0.7"/>';
        r += '<path d="M' + (x - 12) + ' ' + (y - 3.4) + ' L' + (x + 12) + ' ' + (y - 3.4) + '" stroke="#FFF2D6" stroke-width="0.45" opacity="0.5"/>';
      }
      /* 顶上软布棚，不是尖屋顶 */
      r += '<path d="M' + (x - 18) + ' -100 Q' + x + ' -112 ' + (x + 18) + ' -100 L' + (x + 16) + ' -97 Q' + x + ' -106 ' + (x - 16) + ' -97 Z" fill="' + cloth + '" stroke="#B8848A" stroke-width="0.7"/>';
      r += '<path d="M' + (x - 12) + ' -102 Q' + x + ' -108 ' + (x + 12) + ' -102" fill="none" stroke="#FFF0F0" stroke-width="0.55" opacity="0.7"/>';
      /* 上层小匣 */
      r += '<rect x="' + (x - 12) + '" y="-94" width="10" height="7.5" rx="0.7" fill="' + box + '" stroke="#8A6E4E" stroke-width="0.55"/>';
      r += '<rect x="' + (x + 1) + '" y="-94" width="10" height="7.5" rx="0.7" fill="#E8C8B0" stroke="#8A6E4E" stroke-width="0.55"/>';
      r += '<path d="M' + (x - 10) + ' -91.5 h6 M' + (x + 3) + ' -91.5 h6" stroke="#C4A070" stroke-width="0.4"/>';
      /* 中层：瓶与罐 */
      r += '<path d="M' + (x - 11) + ' -48 C' + (x - 12) + ' -62 ' + (x - 7) + ' -66 ' + (x - 7) + ' -66 C' + (x - 3) + ' -66 ' + x + ' -62 ' + (x + 1) + ' -48 Z" fill="' + cel + '" stroke="#6A8A82" stroke-width="0.6"/>';
      r += '<ellipse cx="' + (x - 5) + '" cy="-66" rx="3.2" ry="1.3" fill="#E8F0EC" stroke="#6A8A82" stroke-width="0.5"/>';
      r += '<rect x="' + (x + 3) + '" y="-64" width="8" height="13" rx="1" fill="#E4C89A" stroke="#8A6E4E" stroke-width="0.55"/>';
      r += '<path d="M' + (x + 4) + ' -60 h6" stroke="#C4A070" stroke-width="0.4"/>';
      /* 下层：布卷、小盒 */
      r += '<path d="M' + (x - 12) + ' -16 Q' + (x - 12) + ' -32 ' + (x - 2) + ' -32 Q' + (x + 4) + ' -32 ' + (x + 4) + ' -16 Z" fill="' + cloth + '" stroke="#B8848A" stroke-width="0.6"/>';
      r += '<path d="M' + (x - 8) + ' -18 Q' + (x - 6) + ' -28 ' + (x + 1) + ' -26" fill="none" stroke="#FFF0F0" stroke-width="0.5" opacity="0.8"/>';
      r += '<rect x="' + (x + 5) + '" y="-30" width="9" height="11" rx="1" fill="#F0E0B8" stroke="#8A6E4E" stroke-width="0.55"/>';
      /* 外侧悬挂：囊、梳、布条 */
      var hx = x + side * 16;
      r += '<path d="M' + hx + ' -94 L' + hx + ' -84" stroke="#5A4A42" stroke-width="0.7"/>';
      r += '<path d="M' + (hx - 4.2) + ' -84 Q' + hx + ' -68 ' + (hx + 4.2) + ' -84 Z" fill="#C4A06A" stroke="#8A6E4E" stroke-width="0.5"/>';
      r += '<path d="M' + (hx + side * 5) + ' -70 L' + (hx + side * 5) + ' -60" stroke="#5A4A42" stroke-width="0.6"/>';
      r += '<path d="M' + (hx + side * 2) + ' -60 h' + (side * 7) + ' v7.5 h' + (-side * 7) + ' Z" fill="#EDE0C4" stroke="#8A6E4E" stroke-width="0.5"/>';
      r += '<path d="M' + (hx + side * 3.5) + ' -58 v5" stroke="#C4A070" stroke-width="0.4"/>';
      r += '<path d="M' + (x + side * 13) + ' -38 C' + (x + side * 22) + ' -34 ' + (x + side * 22) + ' -18 ' + (x + side * 13) + ' -14" fill="none" stroke="#C996A0" stroke-width="2.1" stroke-linecap="round"/>';
      r += '<path d="M' + (x + side * 15) + ' -36 C' + (x + side * 20) + ' -32 ' + (x + side * 20) + ' -20 ' + (x + side * 15) + ' -16" fill="none" stroke="#E8D0C8" stroke-width="0.55"/>';
      return r;
    }
    s += rack(-48, -1);
    s += rack(48, 1);
    /* 扁担：略弯的竹竿，带节 */
    s += '<path d="M-48 -72 Q-20 -80 0 -78 Q20 -80 48 -72" fill="none" stroke="#7A5C3A" stroke-width="3.3" stroke-linecap="round"/>';
    s += '<path d="M-46 -73 Q-20 -80.6 0 -78.6 Q20 -80.6 46 -73" fill="none" stroke="#E8D2AA" stroke-width="0.85" opacity="0.55"/>';
    s += '<ellipse cx="-24" cy="-76.6" rx="1.3" ry="2" fill="#8A6E4E"/>';
    s += '<ellipse cx="24" cy="-76.6" rx="1.3" ry="2" fill="#8A6E4E"/>';
    if (!opt.noSign) {
      s += '<path d="M0 -86 L0 -79" stroke="#5A4A42" stroke-width="0.7"/>';
      s += '<rect x="-8" y="-98" width="16" height="12" rx="1" fill="#8C4A44" stroke="#6A3030" stroke-width="0.7"/>';
      s += '<rect x="-6.5" y="-96.2" width="13" height="8.4" rx="0.6" fill="none" stroke="#E8C090" stroke-width="0.45"/>';
      s += '<text x="0" y="-89.2" text-anchor="middle" font-size="7.2" font-weight="700" fill="#F7E6C8" font-family="Noto Serif CJK SC, serif">货</text>';
    }
    return s;
  }

  /* 宅门：两扇木门微开，上挂半卷竹帘，石门槛。origin 在门槛中央着地。 */
  function door(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'dr' + uid;
    var wood = c.lg(id + 'w', 0, 0, 1, 0, [[0, '#E6CDA4'], [0.5, '#C9A675'], [1, '#B08958']]);
    var dark = c.lg(id + 'd', 0, 0, 0, 1, [[0, '#C4A06A'], [1, '#8A6A42']]);
    var wall = c.lg(id + 'l', 0, 0, 0, 1, [[0, '#EFE4D2'], [1, '#D8C8B0']]);
    var inner = c.lg(id + 'i', 0, 0, 0, 1, [[0, '#F6EFE0'], [1, '#E4D6C0']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 6, 52, 5, 0.1);
    /* 门墙与框 */
    s += '<path d="M-58 0 L-58 -128 L58 -128 L58 0 L50 0 L50 -118 L-50 -118 L-50 0 Z" fill="' + wall + '" stroke="#B8A488" stroke-width="0.8"/>';
    s += '<path d="M-50 0 L-50 -120 L50 -120 L50 0" fill="none" stroke="#7A5C3A" stroke-width="2.2"/>';
    s += '<path d="M-47 0 L-47 -117 L47 -117 L47 0" fill="none" stroke="#7A5C3A" stroke-width="1"/>';
    /* 门楣 */
    s += '<path d="M-56 -118 L56 -118 L50 -128 L-50 -128 Z" fill="' + wood + '" stroke="#7A5C3A" stroke-width="0.9" stroke-linejoin="round"/>';
    s += '<path d="M-48 -119.2 L48 -119.2" stroke="#FFF2D6" stroke-opacity="0.45" stroke-width="0.6"/>';
    /* 门内浅景：地面与远处墙，不要填成实心木块 */
    s += '<path d="M-44 0 L-44 -116 L44 -116 L44 0 Z" fill="' + inner + '"/>';
    s += '<path d="M-44 0 L44 0 L28 -36 L-28 -36 Z" fill="#E8DCC4" opacity="0.85"/>';
    s += '<path d="M-8 -116 L-6 -40 L6 -40 L8 -116" fill="#E4D8C0" opacity="0.7"/>';
    /* 左扇关闭 */
    s += '<path d="M-44 0 L-44 -116 L-4 -116 L-4 0 Z" fill="' + wood + '" stroke="#7A5C3A" stroke-width="0.85"/>';
    s += '<path d="M-38 -10 L-38 -106 M-24 -10 L-24 -106 M-12 -10 L-12 -106" stroke="#A88860" stroke-width="0.5" opacity="0.7"/>';
    s += '<path d="M-40 -8 L-8 -8" stroke="#FFF2D6" stroke-opacity="0.35" stroke-width="0.5"/>';
    s += '<circle cx="-10" cy="-56" r="3.1" fill="#C4A06A" stroke="#7A5C3A" stroke-width="0.6"/>';
    s += '<circle cx="-10" cy="-56" r="1.2" fill="#E8D2AA"/>';
    /* 右扇略向内斜开，露出门内 */
    s += '<path d="M6 2 L4 -114 L28 -110 L32 6 Z" fill="' + wood + '" stroke="#7A5C3A" stroke-width="0.85"/>';
    s += '<path d="M10 -4 L9 -100 M18 -2 L17 -96" stroke="#A88860" stroke-width="0.5" opacity="0.7"/>';
    s += '<circle cx="26" cy="-50" r="2.5" fill="#C4A06A" stroke="#7A5C3A" stroke-width="0.55"/>';
    /* 门楣下小小一卷竹帘，不要挡住门洞 */
    s += '<rect x="-16" y="-116" width="28" height="5" rx="2.2" fill="#C9A675" stroke="#8A6E4E" stroke-width="0.55"/>';
    for (var i = 0; i < 9; i++) {
      s += '<path d="M' + (-14 + i * 3.2) + ' -116 v5" stroke="#8A6E4E" stroke-width="0.4" opacity="0.6"/>';
    }
    /* 门槛石 */
    s += '<path d="M-50 0 L50 0 L44 8 L-44 8 Z" fill="#D8D0C0" stroke="#8A8478" stroke-width="0.8"/>';
    s += '<path d="M-40 1.6 L40 1.6" stroke="#F4F0E6" stroke-width="0.5" opacity="0.6"/>';
    return s;
  }

  /* 马头竹篮，盛时花。origin 在篮底着地。 */
  function flowerBasket(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'fb' + uid;
    var bam = c.lg(id + 'b', 0, 0, 0, 1, [[0, '#E8D8A8'], [1, '#B89A62']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 3, 16, 3.2, 0.1);
    /* 篮身 */
    s += '<path d="M-16 -4 C-18 -18 -14 -28 0 -28 C14 -28 18 -18 16 -4 Z" fill="' + bam + '" stroke="#8A6E4E" stroke-width="0.8"/>';
    s += '<ellipse cx="0" cy="-4" rx="16" ry="3.4" fill="#C4A878" stroke="#8A6E4E" stroke-width="0.7"/>';
    s += '<ellipse cx="0" cy="-28" rx="14" ry="3" fill="#F3E8C8" stroke="#8A6E4E" stroke-width="0.7"/>';
    for (var i = -2; i <= 2; i++) {
      s += '<path d="M' + (i * 5) + ' -5 Q' + (i * 4) + ' -16 ' + (i * 3.2) + ' -27" fill="none" stroke="#8A6E4E" stroke-width="0.45" opacity="0.7"/>';
    }
    s += '<path d="M-14 -16 H14 M-13 -10 H13" fill="none" stroke="#8A6E4E" stroke-width="0.4" opacity="0.55"/>';
    /* 提梁 */
    s += '<path d="M-12 -26 Q0 -48 12 -26" fill="none" stroke="#8A6E4E" stroke-width="1.4" stroke-linecap="round"/>';
    s += '<path d="M-11 -26.5 Q0 -46 11 -26.5" fill="none" stroke="#E8D2AA" stroke-width="0.5"/>';
    /* 花：杏/桃粉与叶 */
    s += W.blossom(-5, -34, 5.5, '#F6D5DA', '#C27E8B');
    s += W.blossom(5, -36, 6.2, '#F9E6E6', ROSE);
    s += W.blossom(0, -42, 4.6, '#ECCECE', ROSE);
    s += W.blossom(9, -30, 4.2, '#F6D5DA', '#C27E8B');
    s += '<path d="M-9 -30 C-14 -36 -12 -42 -8 -40" fill="#8FB08A" stroke="#5E7A5C" stroke-width="0.5"/>';
    s += '<path d="M8 -40 C12 -46 14 -40 10 -36" fill="#8FB08A" stroke="#5E7A5C" stroke-width="0.5"/>';
    return s;
  }

  /* 木梳 + 篦子，略斜放。origin 在桌面接触点。 */
  function combs(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'cb' + uid;
    var wood = c.lg(id + 'w', 0, 0, 1, 0, [[0, '#F0E0C0'], [1, '#C4A06A']]);
    var s = '';
    if (!opt.noShadow) s += shadow(2, 3, 16, 3, 0.1);
    /* 大木梳（横放，齿向下） */
    s += '<g transform="rotate(-18)">';
    s += '<path d="M-16 -10 Q0 -16 16 -10 L16 -4 Q0 -8 -16 -4 Z" fill="' + wood + '" stroke="#8A6E4E" stroke-width="0.7"/>';
    s += '<path d="M-10 -12 Q0 -15 10 -12" fill="none" stroke="#FFF2D6" stroke-width="0.5" opacity="0.6"/>';
    for (var i = -7; i <= 7; i++) {
      s += '<path d="M' + (i * 1.9) + ' -4 L' + (i * 1.9) + ' 8" stroke="#8A6E4E" stroke-width="0.55"/>';
    }
    s += '</g>';
    /* 细篦 */
    s += '<g transform="translate(10 -6) rotate(28)">';
    s += '<rect x="-9" y="-5" width="18" height="4.2" rx="1" fill="#E8D0A4" stroke="#8A6E4E" stroke-width="0.6"/>';
    for (var j = -6; j <= 6; j++) {
      s += '<path d="M' + (j * 1.15) + ' -1 L' + (j * 1.15) + ' 7" stroke="#8A6E4E" stroke-width="0.4"/>';
    }
    s += '</g>';
    return s;
  }

  /* 一串十字孔铜钱。origin 在串底。 */
  function coinString(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'cs' + uid;
    var cu = c.rg(id + 'c', '38%', '36%', '66%', [[0, '#E2D08A'], [0.45, '#C4A15A'], [1, '#8A7038']]);
    var s = '';
    if (!opt.noShadow) s += shadow(1, 3, 8, 2.4, 0.1);
    /* 穿绳微弯，钱币略错开，方孔要清楚，避免堆成糖葫芦 */
    s += '<path d="M0 -54 Q4 -28 0 2" fill="none" stroke="#5A4A42" stroke-width="0.85"/>';
    var coins = [[-1.2, -46], [2.2, -35], [-1.6, -24], [2.0, -13], [-1.0, -2]];
    for (var i = 0; i < coins.length; i++) {
      var ox = coins[i][0], y = coins[i][1];
      s += '<circle cx="' + ox + '" cy="' + y + '" r="6.4" fill="' + cu + '" stroke="#6E5828" stroke-width="0.75"/>';
      s += '<circle cx="' + ox + '" cy="' + y + '" r="5.4" fill="none" stroke="#E8D090" stroke-width="0.4" opacity="0.5"/>';
      s += '<rect x="' + (ox - 1.7) + '" y="' + (y - 1.7) + '" width="3.4" height="3.4" fill="#F4EBD4" stroke="#6E5828" stroke-width="0.5"/>';
      s += '<path d="M' + (ox - 3.2) + ' ' + (y - 2.8) + ' Q' + (ox - 1) + ' ' + (y - 4.2) + ' ' + (ox + 1.4) + ' ' + (y - 2.2) + '" fill="none" stroke="#FFF4C8" stroke-width="0.7" opacity="0.75"/>';
    }
    s += '<path d="M-2.2 2.4 Q0 6.5 2.2 2.4" fill="none" stroke="#5A4A42" stroke-width="1.05" stroke-linecap="round"/>';
    return s;
  }

  /* 青白瓷小碗，意绘。origin 在圈足着地。 */
  function porcelain(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'pc' + uid;
    var glaze = c.lg(id + 'g', 0, 0, 0, 1, [[0, '#F7FBFA'], [0.5, '#D5E6E2'], [1, '#A8C4BE']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 3, 12, 2.6, 0.1);
    s += '<path d="M-14 -4 C-13 6 13 6 14 -4 Z" fill="' + glaze + '" stroke="#6A8A82" stroke-width="0.8"/>';
    s += '<ellipse cx="0" cy="-4" rx="14.2" ry="3.4" fill="#F4F8F6" stroke="#6A8A82" stroke-width="0.8"/>';
    s += '<ellipse cx="0" cy="-4.2" rx="11" ry="2.2" fill="#E4EEEC" opacity="0.8"/>';
    s += '<path d="M-6 -6 Q-2 -8 3 -5.6" fill="none" stroke="#FFFFFF" stroke-width="0.8" opacity="0.7"/>';
    s += '<ellipse cx="0" cy="2" rx="5" ry="1.4" fill="none" stroke="#6A8A82" stroke-width="0.5"/>';
    return s;
  }

  /* 粉盒（小圆漆/木盒）。origin 在盒底。 */
  function powderBox(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'pb' + uid;
    var lac = c.lg(id + 'l', 0, 0, 0, 1, [[0, '#C46A6A'], [1, '#8C4044']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 3, 10, 2.4, 0.1);
    s += '<ellipse cx="0" cy="1" rx="11" ry="3.2" fill="#8C4044" stroke="#6A3030" stroke-width="0.6"/>';
    s += '<path d="M-11 1 L-11 -6 C-11 -10 11 -10 11 -6 L11 1 C11 4 -11 4 -11 1 Z" fill="' + lac + '" stroke="#6A3030" stroke-width="0.7"/>';
    s += '<ellipse cx="0" cy="-6" rx="11" ry="3.4" fill="#D48A88" stroke="#6A3030" stroke-width="0.7"/>';
    s += '<ellipse cx="0" cy="-6" rx="7" ry="2" fill="none" stroke="#E8C090" stroke-width="0.5"/>';
    s += W.blossom(0, -7, 3.2, '#F9E6E6', '#C27E8B', GOLD);
    return s;
  }

  /* 线板/针线：绕线的小木板与一束彩线。origin 在板底。 */
  function needleBoard(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'nb' + uid;
    var wood = c.lg(id + 'w', 0, 0, 1, 0, [[0, '#E8D0A4'], [1, '#C4A06A']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 3, 12, 2.6, 0.1);
    s += '<path d="M-13 0 L13 0 L11 -30 L-11 -30 Z" fill="' + wood + '" stroke="#8A6E4E" stroke-width="0.7" stroke-linejoin="round"/>';
    s += '<path d="M-8 -28 L8 -28" stroke="#FFF2D6" stroke-opacity="0.5" stroke-width="0.5"/>';
    var cols = ['#C996A0', '#5D7F7B', '#D6AA78', '#8C4A44'];
    for (var i = 0; i < 4; i++) {
      var y = -24 + i * 5.2;
      s += '<ellipse cx="0" cy="' + y + '" rx="8.5" ry="2.1" fill="none" stroke="' + cols[i] + '" stroke-width="1.7"/>';
    }
    /* 一枚斜插的针，让人认出是针线 */
    s += '<path d="M6 -28 L16 -46" stroke="#8A8A86" stroke-width="0.7" stroke-linecap="round"/>';
    s += '<circle cx="16.4" cy="-46.6" r="1.15" fill="none" stroke="#8A8A86" stroke-width="0.7"/>';
    return s;
  }

  /* 拓本/书册一小叠。origin 在册底。 */
  function rubbing(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'rb' + uid;
    var paper = c.lg(id + 'p', 0, 0, 0, 1, [[0, '#F7F0E0'], [1, '#E4D6B8']]);
    var s = '';
    if (!opt.noShadow) s += shadow(2, 3, 16, 3, 0.1);
    s += '<path d="M-16 2 L18 0 L20 -6 L-14 -4 Z" fill="#D8C8A0" stroke="#8A6E4E" stroke-width="0.6"/>';
    s += '<path d="M-18 0 L16 -2 L18 -26 L-16 -24 Z" fill="' + paper + '" stroke="#8A6E4E" stroke-width="0.7" stroke-linejoin="round"/>';
    s += '<path d="M-14 -4 L14 -6" stroke="#C4B090" stroke-width="0.5"/>';
    /* 暗示碑文竖栏，不写字 */
    s += '<path d="M-8 -8 V-20 M-3 -8 V-19 M2 -9 V-20 M7 -9 V-18" stroke="#5A4A42" stroke-width="0.55" opacity="0.55"/>';
    s += '<path d="M-16 -22 L16 -24" stroke="#FFF8EC" stroke-width="0.5" opacity="0.6"/>';
    return s;
  }

  /* 绣片：浅色织物上简单折枝纹。origin 在布心。 */
  function embroidery(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'em' + uid;
    var silk = c.lg(id + 's', 0, 1, 0, 0, [[0, '#E8D0D4'], [1, '#F8EEE8']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 14, 18, 3, 0.1);
    s += '<path d="M-20 12 L20 12 L18 -16 L-18 -16 Z" fill="' + silk + '" stroke="#C4A0A0" stroke-width="0.7" stroke-linejoin="round"/>';
    s += '<path d="M-16 8 L16 8 L15 -12 L-15 -12 Z" fill="none" stroke="#D8B8B8" stroke-width="0.45"/>';
    s += '<path d="M-6 4 C-2 -6 4 -8 8 0" fill="none" stroke="#5E7A5C" stroke-width="0.8" stroke-linecap="round"/>';
    s += W.blossom(2, -6, 4.2, '#F6D5DA', '#C27E8B');
    s += W.blossom(8, 0, 3.2, '#ECCECE', ROSE);
    s += '<path d="M-4 6 C-8 0 -6 -4 -2 -2" fill="#8FB08A" stroke="#5E7A5C" stroke-width="0.45"/>';
    return s;
  }

  /* 珠翠头面：一枚花形簪与珠。origin 在簪脚。 */
  function hairpin(c, opt) {
    opt = opt || {};
    /* 横放的花钗：短股 + 花头与珠，避免竖着像棒棒糖 */
    var s = '';
    if (!opt.noShadow) s += shadow(2, 4, 14, 2.2, 0.1);
    s += '<path d="M-22 0 L12 0" stroke="#C4A06A" stroke-width="1.5" stroke-linecap="round"/>';
    s += '<path d="M-22 1.8 L10 1.8" stroke="#C4A06A" stroke-width="1.15" stroke-linecap="round"/>';
    s += '<path d="M-22 0 L12 0" stroke="#F0E0B8" stroke-width="0.45"/>';
    s += window.WINE.blossom(16, -2, 7, '#F9E6E6', '#C996A0', '#D6AA78');
    s += '<circle cx="8" cy="-6" r="1.55" fill="#E8F0EC" stroke="#8AA0AC" stroke-width="0.4"/>';
    s += '<circle cx="10" cy="5" r="1.45" fill="#E8F0EC" stroke="#8AA0AC" stroke-width="0.4"/>';
    s += '<circle cx="22" cy="-8" r="1.4" fill="#E8F0EC" stroke="#8AA0AC" stroke-width="0.4"/>';
    return s;
  }

  /* 相国寺山门示意：两柱一间，素瓦顶，小匾。origin 在地面中点。切勿画成宫殿。 */
  function templeGate(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'tg' + uid;
    var wood = c.lg(id + 'w', 0, 0, 1, 0, [[0, '#E6CDA4'], [1, '#B08958']]);
    var tile = c.lg(id + 't', 0, 0, 0, 1, [[0, '#D0C8BC'], [1, '#8A8478']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 6, 48, 5, 0.1);
    s += '<path d="M-50 2 L50 2 L44 10 L-44 10 Z" fill="#D8D0C0" stroke="#8A8478" stroke-width="0.8"/>';
    /* 柱 */
    s += '<path d="M-28 2 L-26 -72 L-17 -72 L-15 2 Z" fill="' + wood + '" stroke="#7A5C3A" stroke-width="0.9"/>';
    s += '<path d="M15 2 L17 -72 L26 -72 L28 2 Z" fill="' + wood + '" stroke="#7A5C3A" stroke-width="0.9"/>';
    s += '<path d="M-25 0 L-24 -70" stroke="#FFF2D6" stroke-opacity="0.4" stroke-width="0.6"/>';
    s += '<path d="M18 0 L19 -70" stroke="#FFF2D6" stroke-opacity="0.4" stroke-width="0.6"/>';
    /* 阑额 + 匾 */
    s += '<path d="M-32 -66 H32 V-56 H-32 Z" fill="' + wood + '" stroke="#7A5C3A" stroke-width="0.8"/>';
    s += '<rect x="-20" y="-65" width="40" height="14" rx="0.8" fill="#8C4A44" stroke="#6A3030" stroke-width="0.7"/>';
    s += '<rect x="-17.5" y="-63" width="35" height="10" rx="0.5" fill="none" stroke="#E8C090" stroke-width="0.45"/>';
    s += '<text x="0" y="-54.6" text-anchor="middle" font-size="8" font-weight="700" fill="#F7E6C8" font-family="Noto Serif CJK SC, serif" letter-spacing="0.8">相国寺</text>';
    /* 微曲的两坡顶，避免又尖又陡的三角形 */
    s += '<path d="M-54 -68 Q0 -96 54 -68 L46 -64 Q0 -86 -46 -64 Z" fill="' + tile + '" stroke="#6A645C" stroke-width="0.9" stroke-linejoin="round"/>';
    s += '<path d="M-48 -69.5 Q0 -94.5 48 -69.5" fill="none" stroke="#6A645C" stroke-width="1.7" stroke-linecap="round"/>';
    s += '<path d="M-40 -70 Q0 -90 40 -70" fill="none" stroke="#E8E4DC" stroke-width="0.55" opacity="0.55"/>';
    s += '<path d="M-30 -72 Q0 -88 30 -72" fill="none" stroke="#6A645C" stroke-width="0.4" opacity="0.35"/>';
    /* 门洞 */
    s += '<path d="M-15 2 L-15 -56 L15 -56 L15 2 Z" fill="#EFE6D6" stroke="#7A5C3A" stroke-width="0.6"/>';
    s += '<path d="M-9 2 L-9 -50 L9 -50 L9 2 Z" fill="#D8CDB8" opacity="0.85"/>';
    return s;
  }

  /* 上门用的浅托盘，摆梳、碗、盒。origin 在盘底中央。 */
  function vendorTray(c, opt) {
    opt = opt || {};
    uid++;
    var id = 'vt' + uid;
    var wood = c.lg(id + 'w', 0, 0, 0, 1, [[0, '#E8D0A4'], [1, '#C4A06A']]);
    var s = '';
    if (!opt.noShadow) s += shadow(0, 4, 28, 4, 0.1);
    s += '<ellipse cx="0" cy="2" rx="30" ry="8" fill="' + wood + '" stroke="#8A6E4E" stroke-width="0.9"/>';
    s += '<ellipse cx="0" cy="0" rx="27" ry="6.5" fill="#F3E6C8" stroke="#8A6E4E" stroke-width="0.6"/>';
    s += '<ellipse cx="0" cy="0" rx="24" ry="5" fill="none" stroke="#C4A878" stroke-width="0.4" opacity="0.6"/>';
    return s;
  }

  window.MARKET = {
    parts: {
      huolangDan: huolangDan,
      door: door,
      flowerBasket: flowerBasket,
      combs: combs,
      coinString: coinString,
      porcelain: porcelain,
      powderBox: powderBox,
      needleBoard: needleBoard,
      rubbing: rubbing,
      embroidery: embroidery,
      hairpin: hairpin,
      templeGate: templeGate,
      vendorTray: vendorTray
    }
  };
})();
