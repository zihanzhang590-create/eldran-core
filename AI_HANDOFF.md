# V7.3.0 最新基线速记（2026-12-26）
- 版本：`7.3.0`（`ver 76` / `data-v 7300` / 战斗 `V3.13.1` / 世界书 `621` 条 UID 0–620 / `UID 531` 304 人 / 0 正则变动 `min_shell_ver: 67`）
- 实装：审判庭全仓更名、PC/全端自定义 UI 缩放（80%–160%）、帝都七圣·龙之子（全女完璧）＋7 座环城庄园（14 张昼夜实景锁 `eldran-assets-4@bc733588db1498cfa39e9400596be5258af57908`，舆图直显＋帝国邻领集成）、地狱五族全套专属技、Bug #5 `core.js` 子模块 RAM+IDB 自愈与旧捏人 iframe 原地升级、`UID 383/159/bt/core` 补全全部 13 个新种族。
- 待后续 DSH 补图：11 位炼狱女 NPC + 7 位帝都圣·龙之子女 NPC（提示词已存档 `/home/antigravity/v730_prompts/dsh_v730_holy_dragon_children_7.md`）。

# V7.2.0 最新基线速记（2026-12-25）
- 版本：`7.2.0`（`ver 74` / `data-v 7200` / 战斗 `V3.13.0` / 世界书 `606` 条 UID 0–605 / 0 正则变动 `min_shell_ver: 67`）
- Muse V7.2.0 炼狱 32 图锁 `eldran-assets-4@c8964200d64d21ce4faae2969c6fbe6b3f395947`；11 位炼狱女 NPC 立绘待后续 DSH 补齐。

# AI_HANDOFF.md — 《红玫瑰与白荆棘》SillyTavern 工程交接手册（V7.1.0）

- 当前版本：`V7.1.0`（`ver 73` / `data-v 7100` / `pv 7100` / 战斗 `V3.12.2`）
- 世界书：`红玫瑰与白荆棘_世界书_V7.1.0完整版.json`（**576 条**，UID 0–575；常驻 7 条含玩家档案 UID 121；UID 531 防重名防火墙已覆全卡 286 位具名 NPC）
- 全卡实景：**419 张实景 + 15 张岁时庆典大景 + 3 张 1600×900 高清重绘舆图**（含 V7.1.0 Muse 45 张全境昼夜/总览/庆典/地牢/沙漠建筑/魔巢私产）
- 全员立绘：**286 位具名 NPC / 1,197 张三画风立绘（全卡 0 留空 100% 大圆满！）**
- 代码仓文件：`manifest.json`、`core.js`、`hb.js`、`st.js`、`bt.js`、`cc.js`、`cc.css`、`worldbook.json`
- 世界书热更保护规则：必须保留 `UID 121`、`UID >= 9000` 及含 `[自建]` 的玩家私有条目，采用酒馆助手 v4 `updateWorldbookWith` 并执行写后回读校验。
- 角色数值红线：全员严格按 UID 1/5 公式计算 HP/MP/EXP，未达门槛技能与副职一律砍除；括号内多标签统一使用中点 `·`，严禁用竖线 `｜`。
- 繁体兼容：`core.js` 内置 `_eldT2S`（1438 组繁简/异体映射）。
- 已知分仓 40 位 Commit SHA：
  - `music-links`: `c9cddd373940744eb74690450d0744428c80daeb`
  - `eldran-assets-2`: `626695d8bf0e066b84de960be73967a5d9af6aed`
  - `eldran-assets-3`: 风B `c7ae52fc1e3e6e23a233a8f5985a7657d69fe4ce` / 节庆 `a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9` / 沙海+私产夜 `5cafc9816b6a270855687a82d55bfa83ea582725` / 门店昼夜 `5a960ab1bdcb6423247672e070c66232a6a48a51`
  - `eldran-assets-4`: 实景139张 `a662a00422d26196e0a5b602b60fd18abcf194bb` / 维涅齐亚20实景+2图 `2a4d5ac23ecd63572a09b015742de4a6f4f7e945` / 艾大陆重绘版图 `106f4692afea8549213c83d9000cbbe606e207b2` / V7.1.0 45张实景+庆典 `cdd703f58eddc1ed4c628d6ab652cbe2c939c0ea` / 全量34人170张立绘 `e2a7a7f3ebb9b0be7bb8ff5bab207381621c76a1`

- 创作者注释自动同步（V6.7.1 起内置于 `core.js`）：每次发版只需在 `manifest.json` 的 `changelog` 数组最前面新增对象 `{ "version": "X.Y.Z", "date": "YYYY-MM-DD", "title": "简短标题", "highlights": ["...", "..."] }`，玩家拉取新版 `core.js` 后会自动把带版本号的更新日志无损追加至角色卡「创作者注释」顶部并刷新 `character_version`。

- V7.1.0 核心特性与零正则架构：东海 6 位可招募女船员 + 沙漠五村民俗扩充与 5 妹 + 2 大沙漠节庆 + 黄金剧本沙漠商队大亨 + 6–9 阶终局地牢（Lv.45–95+，舆图与工坊升级为九大地牢）+ Bug #7 多资产同域邻领隔离 + Bug #8 魔巢/门店双列网格精致折叠卡；26 条正则零结构改动（`min_shell_ver: 67`），存量热更底包无需重导 PNG。


