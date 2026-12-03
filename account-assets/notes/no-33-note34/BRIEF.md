# 宋朝姑娘 No.33（文件夹 note34）制作说明

独立完成全套制作（文案、史实论断已定，勿改）。做完后把路径和自检结果报告给父代理，不要联系用户，不要打开/登录/操作小红书。不要改任何小工具代码。

## 目标
制作可直接交付的 8 张竖图 1080×1440，目录 `/workspace/xhs/note34/`（slide01.png–slide08.png），并写 meta.txt、追加 PUBLISHED.md。质量对齐最近一期 `/workspace/xhs/note33/` 与批准定稿姿 `/workspace/xhs/note24/slide01.png`（No.23 封面；或 note23/v5/slide01.png）。

## 期次与规则
- 系列标：宋朝姑娘 No.33（按 PUBLISHED.md 实际交付计数，不是文件夹名）
- 文件夹：note34
- 今日 2026-11-20（Asia/Shanghai）
- 选定标题：宋朝女子怎么吃早饭
- 备选（未采用，写入 meta）：宋朝姑娘五更已有粥、宋朝女子早晨喝什么
- 封面铺垫 st：宋朝女子怎么吃早饭（72px、字重 700、#3E4852）
- 封面最大字钩子 tt：先喝一碗粥（五字，要超大、清晰，至少相当于 No.23 封面大字的 1.3–1.5 倍，边距内；缩到约 300px 宽也能读清）
- 封面光圈：浅赭 #D7B49A（外沿 #A67A58 / #B58A68）。全页底仍为统一奶油色 #F7F2EA，只换人物背后大圆颜色。上一期 No.32 / note33 是丁香浅 #DCCEE8，严禁重复。不要接近：退红浅 #E8C4BE、浅琥珀 #E8C894、缃色浅 #EDE3C0、藕荷浅 #ECE3EC、雨过天青 #D7E6EF、竹青浅 #D4E5D0、天水碧浅 #E4EFEA。本期要明显更褐、更陶土/浅赭，像陶碗的暖色，不要粉、不要杏黄、不要紫。
- 挂载小工具：宋朝配色（不是「测测你是宋朝哪种女子」）。这是五篇回归的最后一篇 No.33，按交替规则挂配色。meta 里必须记明。正文邀请和发布提醒都只写这一款。不要改任何小工具代码。
- 气氛是早晨早饭：可用晨窗、浅日、热气/蒸汽，不要夜月/灯焰当主气氛（更早一期已是夜里点灯）。底色始终 #F7F2EA。

## 视觉与人物（必须严格遵守）
- 所有 8 页同一奶油底 #F7F2EA，布点底、双线框、梅花角落，布局复制 `/workspace/xhs/note33/src/build.mjs`。
- 宋朝女子角色必须出现在封面和每张解说主图（slide 2–8），永远复用 `/workspace/xhs/shared/songgirl_v2.js`。
- 姿势固定：与 note33/note32 相同，调用 `G.pose(c, 'sit', {})`。注意：在本模块里 'sit' 是批准的封面半身姿（正面、双手交叠于腰间红带之下），不是让她坐下。绝不举手、指点、手持碗/勺/饼、进食、倒水、坐下或换 holdCup/pour/point/stand。只变位置/比例和周围道具。
- 袖：素雅青广袖，无白/奶油色袖口滚边、无粉色里衣；袖直垂下；手腕从袖口上沿进入无缺口；手腕/手明显低于腰带。
- 手：已批准的 g6 平涂无描边手，柔和肤色，拇指在侧缘，有微弱拇指/食指分离；禁止爪、钳、手套、香肠、木手。
- 不要用器物替代人物。不要粗勒圆圈或占位图标。
- 器物要细致内联 SVG：细线、分层柔色/渐变、小装饰（梅花、窗格、浅日、热气、案几细节可点缀）。色盘：奶油/尘玫瑰/雅青/柔褐，可加浅赭、陶色和一缕蒸汽白，仍要与系列一致。
- 粥碗必须是宋意陶/瓷碗（圈足、口沿），不是现代马克杯、玻璃碗、不锈钢锅、塑料外卖盒。可见热气/蒸汽。糕或蒸饼用竹蒸笼/食盒，不要生日蛋糕、不要现代面包。汤瓶/执壶为宋意，不要保温壶、不是咖啡机。早市可点缀矮案、布帘，不要霓虹灯、推车冰箱、塑料棚。她绝不手持碗或进食。

## 工程管线
以 `/workspace/xhs/note33/` 为模板：
- 建 `/workspace/xhs/note34/src/`
- package.json 复制 note33；node_modules 软链到 `/workspace/xhs/note29/src/node_modules`
- 拷贝并改写 build.mjs：OUT 改为 `/workspace/xhs/note34`；封面 kick/st/tt/三个底部图标（dBowl / dSteamer / dEwer）；脚本加载 wine_motifs_v2.js、songgirl_v2.js、breakfast_motifs_v2.js、scenes.js
- Chrome：`/usr/bin/google-chrome`，字体 Noto Serif/Sans CJK SC 已安装
- 新建 `/workspace/xhs/shared/breakfast_motifs_v2.js`（风格对齐 mirror / lamp / food 器物：细致层次、着地点 (0,0)向上为负 y、opt.noShadow、形制为文献与宋画意绘非文物复原）。不改 food_motifs_v2.js。
- 器物函数：porridgeBowl（带热气的陶/瓷碗，分 celadon / pottery / plain，粥色 pale / brown / bean）、steamer、gao、soupEwer、lowTable、morningStall、morningWindow、paleSun、foodBox、homeStove、sandzi、faintLamp、snackDish、steamWisp。
- scenes.js 导出 window.SCENES，封面 cover + 底图标 dBowl / dSteamer / dEwer，内页 intro / hangzhou / kaifeng / seasonal / home / limits / end
- 渲染后裁 inspect、生成 sheet.png、cover_thumb.png

## 各页文案（已定，勿改史实与措辞）
1. 封面：kick 宋朝姑娘 No.33；st 宋朝女子怎么吃早饭；tt 先喝一碗粥。浅赭光圈，姑娘居中（批准姿），一侧热气粥碗在矮案上，一侧蒸笼/糕；晨窗、浅日。底部三图标：粥碗、蒸笼、汤瓶。她不手持碗。
2. n:2 早晨常常先对着一碗粥 / 导读 / intro
3. n:3 临安早市，冬天卖肉粥 / 临安 / hangzhou（两碗并置暗示肉粥/素粥，不妄写配料）
4. n:4 汴京五更，酒店也卖粥饭 / 汴京 / kaifeng（灯盏极弱地点一下，不要夜景整页）
5. n:5 冬粥夏粥，街上会换名目 / 时令 / seasonal（冬日粥碗 vs 夏日馓子/豆子粥；不把义粥写成薏粥，不臆造配料）
6. n:6 不必人人出门去买 / 家常 / home（灶与粥碗 vs 食盒点心；不要出门逛街动态姿）
7. n:7 不是处处都是同一碗粥 / 补充 / limits（精致早市碗盘 vs 更简单家用粥碗，不要贫富讽刺漫画）
8. n:8 她就这样开始一顿早饭 / 总结 / end（较小光圈，左右呼应粥碗与点心）

## 史实边界
- 依据《梦粱录》卷十三「天晓诸人出市」「铺席」与《东京梦华录》卷三「天晓诸人入市」。
- 不要把「洗面水」写成本期重点；不要改写「义粥」为「薏粥」；不要臆造五味肉粥、七宝素粥配料；不要把「二十文」换成今天的价钱，也不要写成「一碗粥二十文」。
- 不要写成每个宋朝女子都上街买早饭；保留家里煮、托人带回、乡间自煮的层次。
- 不要与 No.15 夜市鱼羹、No.23 下厨抢主题。不要用李清照/朱淑真硬凑早饭。

## meta / 发布
- 正文、话题、配乐、发布提醒、挂载提醒见 `/workspace/xhs/note34/meta.txt`（正文邀请只写「宋朝配色」）。
- 在 `/workspace/xhs/PUBLISHED.md` 末尾追加，不要改早先条目：
  - No.33 note34 宋朝女子怎么吃早饭（早市粥、点心与见成饮食） (2026-11-20)
  - 下一期应为 No.34；文件夹用 note35。

## 成功标准
- 8 张成图光洁，角色姿势正确，封面大字清晰，器物细致且符合宋意粥碗/蒸笼/汤瓶，不是现代餐具
- meta.txt 与 PUBLISHED.md 已写好，工具名称正确（宋朝配色）
- 报告：各成图绝对路径、inspect 路径、仍存在的视觉问题（如有）、标题/钩子/光圈色/工具
