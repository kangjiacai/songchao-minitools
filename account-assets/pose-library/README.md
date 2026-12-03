# 姿势库（锁定姿势）

本目录只收锁定姿势的母版、整张定色图、换色蒙版和人脸对照，不含临时 raw 与中间检查图。

| 目录 | 姿势 | 首次用于 | 出图应使用 |
| --- | --- | --- | --- |
| `heshou/` | 呵手：双手捧在颏下呵气 | No.43 呵手点梅妆 | `figure-winter-baked.png`（纸底用 `figure-winter-baked-on-paper.png`） |
| `pengwan/` | 捧碗：双手在身前捧碗、微低头看碗 | No.44 冬至馄饨 | 同上，`figure-winter-baked.png` |
| `pinglan/` | 凭阑：曾锁定的凭阑全身定色 | 为 No.45 预备 | 见下方说明 |
| `_refs/` | 衣橱人物人脸／上半身角度母版 | 各期脸部对照 | `master-face-front.jpg`、`master-face-angle.jpg`、`master-face-sit.jpg`、`master-upper.jpg` |

## 使用注意

- 呵手、捧碗采用**整张定色**，不能按六件套（褙子／内衫／中衣／裙／腰带／履）做亮度残差换色。双手会挡住开襟，分件蒙版容易在胸口失败。
- `heshou/figure-winter.png` 及配套 `mask-*.png` 是一次失败的分件上色结果（块状内衫、脏边、手边破洞），仅作备查，**不要再用于出图**。`figure-master.png` 是姿势干净的线描／分层母版。
- No.45《凭阑看一场雪》封面最终采用构图 D 的全身四分之三侧立远眺，按该期色盘另行整张定色，**没有复用** `pinglan/figure-winter-baked.png`。本库仍保留凭阑锁定图，供对照或以后使用。No.45 封面用图的分层资产在原制作目录里仍标明「待补」，未打进本资产包。

本包未收入原库 `_raw/`（糊窗纸等已废弃选题的临时生成图），以及各姿势目录里的 `*-raw-*.jpg`、`heshou-720-naive.png`、过程 inspect 图。
