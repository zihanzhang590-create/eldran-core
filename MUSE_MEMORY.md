# MUSE_MEMORY.md — 《红玫瑰与白荆棘》Muse 长期记忆与作业铁律（V7.0.2 基线）

## 0. 每次新对话强制启动协议
1. 执行任务前先读取 `zihanzhang590-create/eldran-core` 的 `MUSE_MEMORY.md` 与 `manifest.json`。
2. 每次推图或发版后必须同步更新 `manifest.json` 的 40 位 Commit SHA、日期、状态与更新摘要。
3. `eldran-core` 仅放纯文本代码与 JSON（严禁推图片或音频）。

## 1. 分仓状态（V6.7.0 已同步）
- `music-links`（冻结）：`c9cddd373940744eb74690450d0744428c80daeb`（40 位已核验）
- `eldran-assets-2`（冻结）：`626695d8bf0e066b84de960be73967a5d9af6aed`
- `eldran-assets-3`（近红线）：风B `c7ae52fc1e3e6e23a233a8f5985a7657d69fe4ce` / 节庆 `a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9` / 沙海与私产夜 `5cafc9816b6a270855687a82d55bfa83ea582725` / 门店昼夜 `5a960ab1bdcb6423247672e070c66232a6a48a51`
- `eldran-assets-4`（active，约 16MB）：实景 139 张 `a662a00422d26196e0a5b602b60fd18abcf194bb`（A–E 批）＋ **12 位新 NPC 立绘 60 张（NAI5Full 风A24/风B24/经典12）`4624aed046c16ec7846411c0cb83fcb8b638ff0b`**
- 单仓逼近 42–45MB 时自动新建 `eldran-assets-5`。

## 2. 场景实景与人物立绘硬规范
- **场景实景（Muse）**：统一 `960×540` WebP、单张 `≤ 90KB`；纯场景无人脸无文字；昼夜同机位锁定；地下/永夜仅出单态图。
- **人物立绘（DSH · NAI5Full）**：保持**完整全身构图（`full body`, head to toe，站姿清晰展露全身）**，背景可随角色气质自由发挥。

## 3. 待办参考（后续可按需排期）
- ✅ 12 位新角色立绘已于 V6.7.2 全部补齐上线（全员 264 位 / 1,087 张立绘，单人 ×5 满配，锁 `eldran-assets-4@4624aed046c16ec7846411c0cb83fcb8b638ff0b`）。

## 4. `manifest.json` 创作者注释自动同步规范（V6.7.1 起）
- 每次发版更新 `manifest.json` 时，务必在 `changelog[0]` 写清 `version`、`date`、`title` 与 `highlights` 数组；玩家端 `core.js` 会自动按此字段把带版本号的更新说明无损追加到本地角色卡的「创作者注释」最顶部并更新版本号。

## 5. V6.7.2 架构基线
- `worldbook.json` 531 条（UID 0–530，仅 5 条常驻；UID 13 拆出 UID 524–526，新增 UID 527–530）。
- 26 条正则零改动，`manifest.json` 含全模块 SHA-256，100% 向下兼容 `min_shell_ver: 67` 存量热更底包。


## 6. V7.0.0「镜海白城 · 维涅齐亚」基线（2026-12-24）
- `eldran-assets-4` 新增 20 张维涅齐亚昼夜实景（`locations/ven_*.webp`）＋ 2 张 1600×900 地图底图（`maps/world_atlas_overview.webp` / `maps/venizia_map.webp`），锁 Commit `2a4d5ac23ecd63572a09b015742de4a6f4f7e945`（当前总仓约 17.7MB，充裕）。
- `worldbook.json` 561 条（UID 0–560；常驻 6 条，含 `UID 531` 全量 274 人防重名防火墙 `preventRecursion + excludeRecursion`；`UID 532–560` 为维涅齐亚 29 条 0 常驻扩展；东方彼岸严格留白）。
- 10 位维涅齐亚新 NPC（切莱丝特/比安卡/索蕾娅/佩特拉/缪琳/洛蕾塔/瓦妮莎/珂赛特/娜塔莎/洛伦佐）立绘待后续 DSH 跑图补齐，当前代码已安全留空无破图。

## 7. V7.0.2 体验与版图大焕新基线（2026-12-24）
- `eldran-assets-4` 新增 Muse 全新重绘艾尔德兰主大陆底图 `maps/eldran_world_map_v7.webp`（1600×900 WebP，442,590B），锁 Commit `106f4692afea8549213c83d9000cbbe606e207b2`（较旧 3.56MB PNG 体积直降 88%，88 节点零偏移校验通过；当前总仓约 18.2MB）。
- `worldbook.json` 562 条（UID 0–561；常驻仍维持 6 条；新增 `UID 561` 魔物专属领地【魔巢】规则，更新 `UID 443` 化外自治领去人族化法典、`UID 450` 第 8 满阶奇观【太古魔渊王座】、`UID 282` 周一领钱提醒口径）。
- 26 条正则零变动（`min_shell_ver: 67`），`core.js` 原生折叠【魔巢】与【独立门店】状态栏卡，存量热更底包无需重导 PNG。

## 8. V7.1.0 大圆满基线（2026-12-25）
- `eldran-assets-4` 新增：
  - Muse 45 张实景（`locations/` 38 张 + `locations_fest/` 7 张，960×540 WebP ≤90KB）：锁 Commit `cdd703f58eddc1ed4c628d6ab652cbe2c939c0ea`。
  - DSH 全量 34 位 NPC 170 张三画风满配立绘（原 12 位 + 维涅齐亚 10 位 + V7.1.0 东海/沙漠/王陵 12 位，全员 ×5，640×936 WebP ≤90KB）：锁 Commit `e2a7a7f3ebb9b0be7bb8ff5bab207381621c76a1`。
  - 全卡实景跃升至 **419 张实景 + 15 张庆典大景 + 3 张高清重绘舆图**；全卡立绘跃升至 **286 位 / 1,197 张（0 留空 100% 大圆满）**。
- `worldbook.json` **576 条**（UID 0–575；常驻保持 7 条含 UID 121；UID 531 防重名防火墙扩至 **286 位**）；新增东海 6 妹、沙漠 5 妹、7 阶王陵圣女、6–9 阶终局地牢与 2 大沙漠节庆。




## 9. V7.2.0「炽渊炼狱 / 赤狱下界」基线（2026-12-25）
- `eldran-assets-4` 新增 Muse 32 张纯红黑灰暗美术（1 张 `maps/inferno_map.webp` 1600×900 + 28 张炽潮/晦冥双态 `locations/` + 3 张 `locations_fest/fest_inf_*.webp`）：锁 Commit `c8964200d64d21ce4faae2969c6fbe6b3f395947`（全卡跃升至 **447 实景 + 18 庆典 + 4 张 1600×900 舆图**）。
- `worldbook.json` **606 条**（UID 0–605；常驻严格维持 7 条含 UID 121；`UID 576–605` 全部 0 常驻可经手账「🔥 炽渊炼狱域」一键休眠/唤醒；`UID 531` 防重名防火墙扩至 **297 位**）。
- 新增 11 位炽渊炼狱女性 NPC（赫卡蒂娅/贝洛娜/维尔加/赛芙琳/绯黛/冥织/烬灯/莫莉亚/灰笠/刻尔维娅/鸦瞳）立绘待后续 DSH 批次补齐（当前已安全留空无破图，提示词包已留档于 `v720_prompts/`）。
- 战斗引擎升级 **V3.13.0**：实装曜角太古真魔（1.8× EXP）、下界四族（2.0× EXP）、独立超阶【狱】前缀六职神兵（×2.15/80% 免疫地狱虚弱）、对大陆魔族血脉压制、生来狠克圣裔（含三道不超标闸门）、死亡坠狱与五维声望（0 正则变动）。

- **V7.2.1 触发词精修热更（2026-12-25）**：解除 `UID 562–573 / 575 / 595–605` 共 24 条 `AND_ANY` 次级词误锁，为维涅齐亚/东海/沙漠/炼狱全部 NPC 与规则补全小地标与自然口语触发词（42/42 实测 100% 命中、0 误触，`worldbook.ver = 7.2.1` 自动触发热更无损同步）。

## V7.3.0 帝都七圣·龙之子庄园（2026-12-26 · Commit `bc733588db1498cfa39e9400596be5258af57908`）
- 14 张 `960×540` 昼夜双态圣庄实景（最大 88,710 B，全部位于 `eldran-assets-4@main/locations/`）：
  `est_sdc_red`, `est_sdc_white`, `est_sdc_black`, `est_sdc_frostfire`, `est_sdc_thunderfire`, `est_sdc_frostbolt`, `est_sdc_abyss`（及对应 `_night.webp`）。
