# 宋朝姑娘 · 账号资产包

小红书账号「宋朝姑娘」（系列名亦作「宋朝姑娘生活说明书」）的精简可库存资产。

整理日期：2026-12-03（Asia/Shanghai）。源文件均用复制，未移动、未改写 `/workspace/xhs`、`/workspace/wardrobe-art-trial`、`/workspace/wardrobe-handoff`，也未改动当时的只读对照 `/workspace/wardrobe-review-latest`。本包现放在本仓库的 `account-assets/`。

本包只收**可再发布、可再制作的定稿**，不收整夹工作区。源工作区 `/workspace/xhs` 约 762M，后期单期迭代备份即可超过 100M；本包体积约 152M。

## 目录结构

```
account-assets/
├── README.md                 ← 本说明
├── PUBLISHED.md              ← 发布/交付序号原文（自 /workspace/xhs/PUBLISHED.md）
├── notes/                    ← No.01–No.45 每期一个文件夹，只放定稿
│   ├── no-01-note01/         … no-45-note46/
│   └── no-43-note44-alt/     ← No.43 定稿（呵手点梅妆）
├── pose-library/             ← 锁定姿势（呵手 / 捧碗 / 凭阑）+ 人脸母版
├── template-v3/              ← 笔记制作模板 v3：src + assets + 四张样张
├── shared/                   ← 人物与器物共享脚本（songgirl_v2 及 motifs）
├── character/                ← 衣橱人物手绘母版与分区换色定稿
└── docs/                     ← 不含凭证的交接说明
```

文件夹命名规则：`notes/no-XX-noteYY`，`XX` 是发布序号，`YY` 是原制作文件夹号。两者从 No.03 起并不连续（见下表）。

## 每期定稿对应关系（No.01–No.45）

标题以各期 `meta.txt` 为准。有 `sheet.png` 或 `contact-sheet.png` 的已一并收入（联系表，非翻页图）。规划稿：No.30–37 收 `BRIEF.md`（原在 `/workspace/xhs/note3x_BRIEF.md`），No.38 起收 `PLAN.md`。

| 发布序号 | 本包目录 | 源定稿位置 | 标题 | 交付/发布日 | 定稿是否齐全 |
| --- | --- | --- | --- | --- | --- |
| No.01 | `notes/no-01-note01` | `xhs/note01/` 根目录 | 宋朝女孩的一天｜从五更到焚香 | （索引未标日期） | 8 张 + meta |
| No.02 | `notes/no-02-note02` | `xhs/note02/` 根目录 | 唐宋妆容区别｜1图看懂浓艳vs素雅 | （索引未标日期） | 8 张 + meta |
| No.03 | `notes/no-03-note05` | `xhs/note05/` 根目录 | 宋朝女子的香事｜从香球到香篆 | （索引未标日期） | 8 张 + meta |
| No.04 | `notes/no-04-note04` | `xhs/note04/` 根目录 | 宋朝女子爱簪花｜从相国寺到「一年景」 | 2026-10-18 | 8 张 + meta |
| No.05 | `notes/no-05-note06` | `xhs/note06/` 根目录 | 宋朝女子玩什么｜斗草秋千打马 | 2026-10-19 | 8 张 + meta |
| No.06 | `notes/no-06-note07` | `xhs/note07/` 根目录 | 宋朝女子怎么喝茶｜点茶到茶百戏 | 2026-10-20 | 8 张 + meta |
| No.07 | `notes/no-07-note08` | `xhs/note08/` 根目录 | 宋朝女子怎么插花｜胆瓶疏枝 | 2026-10-21 | 8 张 + meta |
| No.08 | `notes/no-08-note09` | `xhs/note09/` 根目录 | 宋朝女子穿什么｜褙子抹胸旋裙 | 2026-10-22 | 8 张 + meta |
| No.09 | `notes/no-09-note03` | `xhs/note03/` 根目录 | 宋词配色｜5组宋式配色卡附色值 | 2026-10-23 | 8 张 + meta |
| No.10 | `notes/no-10-note11` | `xhs/note11/` 根目录 | 宋朝女子怎么挂画｜四闲之一 | 2026-10-24 | 8 张 + meta |
| No.11 | `notes/no-11-note12` | `xhs/note12/` 根目录 | 宋朝女子怎么过冬｜暖炉会 | 2026-10-30 | 8 张 + meta |
| No.12 | `notes/no-12-note13` | `xhs/note13/` 根目录 | 宋朝女子怎么梳头｜高髻花冠 | 2026-10-31 | 8 张 + meta |
| No.13 | `notes/no-13-note14` | `xhs/note14/` 根目录 | 宋朝女子怎么读书｜赌书泼茶 | 2026-11-01 | 8 张 + meta |
| No.14 | `notes/no-14-note15` | `xhs/note15/` 根目录 | 宋朝女子怎么养猫｜聘狸奴 | 2026-11-02 | 8 张 + meta |
| No.15 | `notes/no-15-note16` | `xhs/note16/` 根目录 | 宋朝女子吃什么｜夜市与鱼羹 | 2026-11-03 | 8 张 + meta |
| No.16 | `notes/no-16-note17` | `xhs/note17/` 根目录 | 宋朝女子怎么洗澡｜香水行与肥皂团 | 2026-11-04 | 8 张 + meta |
| No.17 | `notes/no-17-note18` | `xhs/note18/` 根目录 | 宋朝女子怎么过元宵｜灯市与闹蛾 | 2026-11-05 | 8 张 + meta |
| No.18 | `notes/no-18-note19` | `xhs/note19/` 根目录 | 宋朝女子怎么用扇｜团扇与折叠扇 | 2026-11-06 | 8 张 + meta |
| **No.19** | `notes/no-19-note20` | `xhs/note20/meta.txt` 仅此一件 | 宋朝女子怎么做女红｜绣画与缂丝 | 2026-11-07 | **缺全部定稿图**，仅有 meta（见下） |
| No.20 | `notes/no-20-note21` | `xhs/note21/` 根目录 | 宋朝女子怎么弹琴｜古琴与琴事 | 2026-11-08 | 8 张 + meta |
| No.21 | `notes/no-21-note22` | `xhs/note22/` 根目录 | 宋朝女子怎么出门｜檐子与盖头 | 2026-11-09 | 8 张 + meta |
| No.22 | `notes/no-22-note23` | `xhs/note23/` 根目录 | 宋朝女子怎么喝酒｜注子与小酒 | 2026-11-10 | 8 张 + meta |
| No.23 | `notes/no-23-note24` | `xhs/note24/` 根目录 | 宋朝女子怎么下厨｜吴氏中馈录 | 2026-11-11 | 8 张 + meta + sheet |
| No.24 | `notes/no-24-note25` | `xhs/note25/` 根目录 | 宋朝女子怎么写信｜花笺与尺牍 | 2026-11-12 | 8 张 + meta + sheet |
| No.25 | `notes/no-25-note26` | `xhs/note26/` 根目录 | 一句宋词就是一组配色 | 2026-11-12 | 8 张 + meta + sheet |
| No.26 | `notes/no-26-note27` | `xhs/note27/` 根目录 | 宋朝人睡觉枕瓷器，不硌吗？ | 2026-11-13 | 8 张 + meta + sheet |
| No.27 | `notes/no-27-note28` | `xhs/note28/` 根目录 | 宋朝就有牙刷了？ | 2026-11-14 | 8 张 + meta + sheet |
| No.28 | `notes/no-28-note29` | **`xhs/note29/revised/`** | 宋朝姑娘坐椅子没规矩？ | 2026-11-15 | 8 张 + meta + copy.txt + sheet |
| No.29 | `notes/no-29-note30` | `xhs/note30/` 根目录 | 宋朝女子怎么买东西 | 2026-11-16 | 8 张 + meta + sheet |
| No.30 | `notes/no-30-note31` | `xhs/note31/` 根目录 | 宋朝女子怎么避暑 | 2026-11-17 | 8 张 + meta + BRIEF + sheet |
| No.31 | `notes/no-31-note32` | `xhs/note32/` 根目录 | 宋朝女子怎么点灯 | 2026-11-18 | 8 张 + meta + BRIEF + sheet |
| No.32 | `notes/no-32-note33` | `xhs/note33/` 根目录 | 宋朝女子怎么照镜子 | 2026-11-19 | 8 张 + meta + BRIEF + sheet |
| No.33 | `notes/no-33-note34` | `xhs/note34/` 根目录 | 宋朝女子怎么吃早饭 | 2026-11-20 | 8 张 + meta + BRIEF + sheet |
| No.34 | `notes/no-34-note35` | `xhs/note35/` 根目录 | 宋朝女子怎么回娘家 | 2026-11-21 | 8 张 + meta + BRIEF + sheet |
| No.35 | `notes/no-35-note36` | `xhs/note36/` 根目录 | 宋朝女子怎么熏衣 | 2026-11-22 | 8 张 + meta + BRIEF + sheet |
| No.36 | `notes/no-36-note37` | `xhs/note37/` 根目录 | 宋朝女子霜后要把菜腌进瓮 | 2026-11-23 | 8 张 + meta + BRIEF + sheet |
| No.37 | `notes/no-37-note38` | `xhs/note38/` 根目录 | 宋朝女子天冷要先把衣裳装绵 | 2026-11-24 | 8 张 + meta + BRIEF + sheet |
| No.38 | `notes/no-38-note39` | **`xhs/note39/final-v2/`** | 宋朝女子天冷要先搽面药 | 2026-11-25 | 8 张 + meta + PLAN + sheet |
| No.39 | `notes/no-39-note40` | `xhs/note40/` 根目录 | 宋朝女子睡前要灌一只脚婆 | 2026-11-26 | 8 张 + meta + PLAN + sheet |
| No.40 | `notes/no-40-note41` | **`xhs/note41/final-v2/`** | 宋朝女子用纸帐把风挡住 | 2026-11-27 | 8 张 + meta + PLAN + sheet |
| No.41 | `notes/no-41-note42` | `xhs/note42/` 根目录 | 宋朝女子把豆蔻连梢煎熟水 | 2026-11-28 | 8 张 + meta + PLAN + contact-sheet |
| No.42 | `notes/no-42-note43` | `xhs/note43/` 根目录 | 宋朝女子用金斗把冬衣熨平 | 2026-11-29 | 8 张 + meta + PLAN + contact-sheet |
| No.43 | `notes/no-43-note44-alt` | **`xhs/note44-alt/`** | 宋朝女子呵手点梅妆 | 2026-11-30 | 8 张 + meta + PLAN + contact-sheet |
| No.44 | `notes/no-44-note45` | `xhs/note45/` 根目录 | 宋朝女子冬至先供一碗馄饨 | 2026-12-01 | 8 张 + meta + PLAN + contact-sheet |
| No.45 | `notes/no-45-note46` | `xhs/note46/` 根目录 | 宋朝女子凭阑看一场雪 | 2026-12-02 | 8 张 + meta + PLAN + contact-sheet |

### 需要特别说明的几期

- **No.19 / note20**：`PUBLISHED.md` 记 2026-11-07 已作为 No.19 交付，但磁盘上 `xhs/note20/` 只剩 `meta.txt`（91 字节），不见 slide01–08。本包如实只收 meta，**不要重做 No.19、不要复用 note20 这个文件夹号**。
- **No.28 / note29**：根目录原版标题是「宋朝人吃饭还跪着吗」（通用家具科普）。正式定稿在 `revised/`，标题改为「宋朝姑娘坐椅子没规矩？」，与 `PUBLISHED.md` 一致。本包只收 revised。
- **No.38 / note39**：定稿在 `final-v2/`。第 8 张以 2026-11-25 19:38 的 `slide08-revised.png`（「妆奁里的冬日」，去掉硬接上期装绵）为准，在本包中已命名为 `slide08.png`。未收入根目录旧 8 张，也未收入 `redesign-v1`–`v5`。
- **No.40 / note41**：按用户意见重做镜头与排版后，定稿在 `final-v2/`（女主只出现在第 1、2、6、8 张）。根目录首版与 `final/`、`final-v3` 未收入。`PLAN.md` 原在 `note41/` 根目录，一并拷入本期文件夹。
- **No.43 / note44-alt**：定稿是「呵手点梅妆」。原 `xhs/note44/`「秋后新糊窗纸」已交付过，但因出处偏男诗人书斋与寺院、且缺少女子自己会做这件事的材料，Jiacai 决定不发；原包未覆盖、也**不进入本资产包**。勿把 note44 当作 No.43。
- **No.41 起根目录与 `final/` 同步**：抽查 note42、note43、note44-alt、note45、note46 的 slide01–08、meta、联系表，根目录与 `final/` 字节一致。本包按 `PUBLISHED.md` 取根目录交付件，不重复拷 `final/`。

### 索引里有、但不作为已发布定稿收入的内容

- **储备未发 `note10`**《宋朝女子过七夕｜磨喝乐与乞巧楼》：因与 No.05 内容重叠较多，被 No.09（宋词配色 / note03）替换，索引标明慎用。制作包仍在 `/workspace/xhs/note10/`，本包不收。
- **2026-10-25～10-28**：无新笔记包存档。
- **2026-10-29**：定时任务失败（当时无可用用量），未交付。

## 姿势库

见 `pose-library/README.md`。摘要：

- `heshou/`：呵手，No.43 新造。出图用整张定色 `figure-winter-baked.png`，不要用失败的分件上色 `figure-winter.png`。
- `pengwan/`：捧碗，No.44 新造。同样整张定色，分层资产在原制作记录里标明「待补」。
- `pinglan/`：凭阑锁定定色图予以保留。但 No.45 封面最终按构图 D 另做全身四分之三侧立远眺，**没有复用**该文件。
- `_refs/`：衣橱人物正面／侧面／坐姿脸部与上半身母版，供对脸。

已去掉原库 `_raw/`（含已废弃「糊窗纸」选题的临时生成图）以及各姿势下的 `*-raw-*.jpg`、`heshou-720-naive.png`、过程 inspect 图。

## 制作模板 v3 用法要点

路径：`template-v3/`，源为 `/workspace/xhs/template-v3-trial`。

- **画布**：1080×1440。`src/build.mjs` 用 Chrome / puppeteer 以 `deviceScaleFactor: 2` 截出 2160×2880，再 Lanczos 缩回 1080×1440，得到 `sample01`–`sample04`。
- **页面结构**（`src/slide01.html`–`slide04.html` + `theme.css`）：封面大字、结构说明、对比、收束四类样张。左上账号期号、右下 `1/8`–`8/8` 页码。后期笔记封面期号放大至 56px。
- **纸色**：模板 v3 纸地为 `#F5E5CE`（宣纸底 + 细密纸纹）。更早笔记与《宋式衣橱》brief 里常用奶油色 `#F7F2EA`，两者不要混用在同一期。
- **字体**：标题衬线 `Noto Serif CJK SC` / `Source Han Serif SC`，期号与页码无衬线 `Noto Sans CJK SC`。
- **人物着色**：`src/paint_figure.py` 按锁定衣橱人物做亮度残差换色（褙子／内衫／中衣／裙／腰带／履六件套 + 蒙版），再软边抠到纸色。样张色盘来自陆游《卜算子·咏梅》。呵手、捧碗等双手挡住开襟的姿势**不要走这套管线**，应改用姿势库里的整张定色图。
- **资产**：`assets/figure.png`、`figure-winter.png`、`figure-winter-on-paper.png` 及 `mask-*.png`。
- **样张**：只收 `sample01-cover.png` … `sample04-closing.png` 和 `sheet.png`。未收体积更大的 `_render-*.png` 中间检查图和 `inspect/` 缩略图。
- **路径限制（使用前必改）**：`src/build.mjs` 与 `paint_figure.py` 仍写死原路径 `/workspace/xhs/template-v3-trial`，并且 `build.mjs` 引用了 `/workspace/xhs/note41/src/node_modules/puppeteer-core`（本包不收 `node_modules`）。在新位置渲染前需要改根路径并自行提供 puppeteer。本包未改这些源码。

后期笔记（约 No.41 起）即按此 v3 代码出图：女主多出现在第 1、2、8 张（封面大、中景、收束小），第 3–7 张常为无人的结构／对比／示意图；每期挂载小工具「宋式衣橱」。

## 人物手绘母版

`character/song-wardrobe-character-trial-02-illustration.jpg` 是 Jiacai 于 2026-11-25 10:32（Asia/Shanghai）认可的精细二维线描淡彩母版（720×1280）。

`character/color-tests/` 是在该母版上做的两组分区换色验证（A 淡天水青／米杏，B 黛蓝／浅灰藕），含 `recolor_regions.py`、色稿 A/B、三列对照图和分区蒙版。说明见 `character/color-tests/说明.md`。这是整张二维图的换色验证，**不能当作已经可单件换装的部件库**。

同一母版也已出现在仓库 `kangjiacai/songchao-minitools` 的 `apps/song-wardrobe/art/source/` 下。

未收入 `song-wardrobe-character-trial-01.jpg`：那是被否决的偏写实写真试稿，不得当作正式母版。几何 SVG 人物同样不收。

## 与 GitHub 仓库 `kangjiacai/songchao-minitools` 的关系

本包是**账号笔记与人物制作资产**，已作为补充内容放在本仓库 `account-assets/`；小工具源码不要在本包里再复制一份。

本地只读对照（未改动）在 `/workspace/wardrobe-review-latest`，远程为 `https://github.com/kangjiacai/songchao-minitools.git`。仓库现有结构：

| 仓库路径 | 内容 |
| --- | --- |
| `apps/songci-color/` | 小工具「宋朝配色」 |
| `apps/songchao-quiz/` | 小工具「测测你是宋朝哪种女子」 |
| `apps/song-wardrobe/` | 小工具「宋式衣橱」（上架名；不要写成「宋氏衣橱」） |
| `apps/song-wardrobe/art/listing/icon-512-v4.png` | 衣橱上架图标 512，仓库已有定稿 |
| `apps/song-wardrobe/art/listing/cover-1080x1440-v5-b.png` | 衣橱上架封面 1080×1440，仓库已有定稿 |
| `apps/song-wardrobe/art/source/song-wardrobe-character-trial-02-illustration.jpg` | 与本包 `character/` 同一母版 |
| `docs/handoff/INVENTORY.md` | 交接盘点（本包 `docs/HANDOFF-INVENTORY.md` 同源） |
| `tools/minitool-zip-builder/` | 打包工具，本包不重复收 |

笔记与工具的挂载关系（据 `PUBLISHED.md`）：早期两款工具曾交替挂载；自 No.39（2026-11-26）起每期挂载「宋式衣橱」。

## 明确排除了什么

### 安全（严禁）

- 任何登录二维码、授权码、`credentials.json`、token、session、`login.log`、cli-logs
- `/home/box/.skillhub-upload-songchao` 整个目录
- `/workspace/xhs/minitool` 下的 `auth-qr.png`、`login.log`、`session`、preview 登录码
- `/workspace` 根目录的 `xhs-qr-*.png`、`xhs_login_*.png`
- 密钥、cookie、`.openId` / `userId` 凭证

`docs/HANDOFF-INVENTORY.md` 是 2026-11-24 的只读交接盘点，文中**列举了上述凭证路径以便排除**，并不包含凭证内容本身。

### 体积与过程稿（不收）

- `/workspace/xhs` 整夹（762M）及各期 `src/`、`assets/`、`comps/`、`inspect/`、`raw/`、`staging/`、`_render-*.png`、`backup-*`、`node_modules`
- No.38 的 `redesign-v1`–`v5`、根目录旧 8 张；No.40 的首版根目录 / `final/` / `final-v3`
- 已废弃的 No.43 原包 `xhs/note44/`（秋后新糊窗纸）
- 储备未发的 `note10`（七夕，与 No.05 重叠）
- note23 的 `v2`–`v5`、`sim`；note24 的 `old_pose`；note27 的 `slide01_v1.png`；note29 根目录未改稿；封面缩略图 `cover_thumb.png`
- 模板 v3 的 `_render-*.png` 与 `inspect/`
- 姿势库 `_raw/` 与各姿势 raw / naive / 过程 inspect
- 大型 zip（含 `wardrobe-handoff` 下三个交接 zip）、`node_modules`、`.log`

### 范围外账号与产品

- 抖音素材（`/workspace/deliver`、ep02/ep03/ep04 等）及 `/workspace/account-package.md`（那是抖音号的）
- 「你可能不知道」账号资产（如 `ykbd-minitool` / `/workspace/xhs_ai`）
- 三款小工具的 `pkg/` 源码（仓库 `apps/` 已有，不必重复）

## 入库位置

本包已放在本仓库 `account-assets/`。三款小工具源码仍只在 `apps/`，这里不重复收录。登录凭证、二维码和抖音素材都没有放进来。
