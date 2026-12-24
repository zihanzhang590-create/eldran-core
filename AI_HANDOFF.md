# AI_HANDOFF.md — 《红玫瑰与白荆棘》SillyTavern 工程交接手册（V7.0.2）

- 当前版本：`V7.0.2`（`ver 72` / `data-v 7020` / `pv 7020` / 战斗 `V3.12.2`）
- 世界书：`红玫瑰与白荆棘_世界书_V7.0.2完整版.json`（**562 条**，UID 0–561；常驻 6 条：UID 1/5/14/17/154/531）
- 全卡实景：**381 张**（含 `eldran-assets-4@a662a004...` 139 张艾大陆实景 + `2a4d5ac2...` 20 张维涅齐亚实景）＋ **3 张 1600×900 高清舆图底图**（艾尔德兰重绘版 `106f4692...` + 世界总览/维涅齐亚 `2a4d5ac2...`）
- 代码仓文件：`manifest.json`、`core.js`、`hb.js`、`st.js`、`bt.js`、`cc.js`、`cc.css`、`worldbook.json`
- 世界书热更保护规则：必须保留 `UID 121`、`UID >= 9000` 及含 `[自建]` 的玩家私有条目，采用酒馆助手 v4 `updateWorldbookWith` 并执行写后回读校验。
- 角色数值红线：全员严格按 UID 1/5 公式计算 HP/MP/EXP，未达门槛技能与副职一律砍除；括号内多标签统一使用中点 `·`，严禁用竖线 `｜`。
- 繁体兼容：`core.js` 内置 `_eldT2S`（1438 组繁简/异体映射，已补 `窪→洼`、`術→术`、`虯→虬`、`鬆→松`、`縴→纤`、`憑→凭`）。
- 已知分仓 40 位 Commit SHA：
  - `music-links`: `c9cddd373940744eb74690450d0744428c80daeb`
  - `eldran-assets-2`: `626695d8bf0e066b84de960be73967a5d9af6aed`
  - `eldran-assets-3`: 风B `c7ae52fc1e3e6e23a233a8f5985a7657d69fe4ce` / 节庆 `a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9` / 沙海+私产夜 `5cafc9816b6a270855687a82d55bfa83ea582725` / 门店昼夜 `5a960ab1bdcb6423247672e070c66232a6a48a51`
  - `eldran-assets-4`: 实景139张 `a662a00422d26196e0a5b602b60fd18abcf194bb` / 12新角色立绘60张 `4624aed046c16ec7846411c0cb83fcb8b638ff0b` / 维涅齐亚20实景+2图 `2a4d5ac23ecd63572a09b015742de4a6f4f7e945` / 艾大陆重绘版图 `106f4692afea8549213c83d9000cbbe606e207b2`

- 创作者注释自动同步（V6.7.1 起内置于 `core.js`）：每次发版只需在 `manifest.json` 的 `changelog` 数组最前面新增对象 `{ "version": "X.Y.Z", "date": "YYYY-MM-DD", "title": "简短标题", "highlights": ["...", "..."] }`，玩家拉取新版 `core.js` 后会自动把带版本号的更新日志无损追加至角色卡「创作者注释」顶部并刷新 `character_version`。

- 全员立绘：**264 位 NPC / 1,087 张立绘**（12 位新角色全 5 变体锁 `eldran-assets-4@4624aed0...`）；10 位维涅齐亚新 NPC 立绘暂留空（阵营 `'v'` 碧蓝金安全兜底无 404）；`UID 531` 为方案 A 防重名常驻防火墙（`preventRecursion + excludeRecursion`）。

- V7.0.2 核心特性与零正则兼容架构：`core.js` 扩展 GAL 对话括号长度至 64 字、新增旅者状态栏周一结算领钱提醒条，并在 `_eldFoldBare` 原生折叠第 8 类资产【魔巢】（`.eld-ac-lair`）与【独立门店】（`.eld-ac-retail`），26 条正则零结构改动（`min_shell_ver: 67`）；`st.js` 实装魔巢全套政务/8奇观与化外自治领去人族化法典（含旧存档无损迁移）；`cc.js` 新增栏D（独立商店资产）与全魔物/半魔物/纯兽魔巢开局。

