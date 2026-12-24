# AI_HANDOFF.md — 《红玫瑰与白荆棘》SillyTavern 工程交接手册（V7.0.0）

- 当前版本：`V7.0.0`（`ver 70` / `data-v 7000` / `pv 7000` / 战斗 `V3.12.2`）
- 世界书：`红玫瑰与白荆棘_世界书_V7.0.0完整版.json`（**561 条**，UID 0–560；仅 5 条常驻：UID 1/5/14/17/154）
- 全卡实景：**381 张**（含 `eldran-assets-4@a662a00422d26196e0a5b602b60fd18abcf194bb` 全套 139 张 A–E 批）
- 代码仓文件：`manifest.json`、`core.js`、`hb.js`、`st.js`、`bt.js`、`cc.js`、`cc.css`、`worldbook.json`
- 世界书热更保护规则：必须保留 `UID 121`、`UID >= 9000` 及含 `[自建]` 的玩家私有条目，采用酒馆助手 v4 `updateWorldbookWith` 并执行写后回读校验。
- 角色数值红线：全员严格按 UID 1/5 公式计算 HP/MP/EXP，未达门槛技能与副职一律砍除；括号内多标签统一使用中点 `·`，严禁用竖线 `｜`。
- 繁体兼容：`core.js` 内置 `_eldT2S`（1438 组繁简/异体映射，已补 `窪→洼`、`術→术`、`虯→虬`、`鬆→松`、`縴→纤`、`憑→凭`）。
- 已知分仓 40 位 Commit SHA：
  - `music-links`: `c9cddd373940744eb74690450d0744428c80daeb`
  - `eldran-assets-2`: `626695d8bf0e066b84de960be73967a5d9af6aed`
  - `eldran-assets-3`: 风B `c7ae52fc1e3e6e23a233a8f5985a7657d69fe4ce` / 节庆 `a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9` / 沙海+私产夜 `5cafc9816b6a270855687a82d55bfa83ea582725` / 门店昼夜 `5a960ab1bdcb6423247672e070c66232a6a48a51`
  - `eldran-assets-4`: 实景139张 `a662a00422d26196e0a5b602b60fd18abcf194bb` / 12新角色立绘60张 `4624aed046c16ec7846411c0cb83fcb8b638ff0b`

- 创作者注释自动同步（V6.7.1 起内置于 `core.js`）：每次发版只需在 `manifest.json` 的 `changelog` 数组最前面新增对象 `{ "version": "X.Y.Z", "date": "YYYY-MM-DD", "title": "简短标题", "highlights": ["...", "..."] }`，玩家拉取新版 `core.js` 后会自动把带版本号的更新日志无损追加至角色卡「创作者注释」顶部并刷新 `character_version`。

- V7.0.0 全员立绘：**264 位 NPC / 1,087 张立绘**（12 位新角色全 5 变体锁 `eldran-assets-4@4624aed0...`）；`manifest.json` 全模块附 `sha256` 与 `size`，0 正则改动无缝兼容 `min_shell_ver: 67` 存量热更底包。

- V7.0.0 双轨构建与防污染规范：`manifest.json` 已为全部模块附带 `sha256` 与 `size` 校验字段；`core.js` 保持内嵌最新 `_ELD_HB_GZ`/`_ELD_ST_GZ`，100% 向下兼容 `min_shell_ver: 67` 存量热更底包，无需重导 PNG。

- V7.0.0 镜海白城·维涅齐亚 20 张昼夜实景 + 2 张 1600×900 地图底图锁 `eldran-assets-4@2a4d5ac23ecd63572a09b015742de4a6f4f7e945`；10 位维涅齐亚新 NPC 立绘暂留空（阵营 `'v'` 碧蓝金安全兜底无 404）；`UID 531` 为方案 A 防重名常驻防火墙（`preventRecursion + excludeRecursion`）。
