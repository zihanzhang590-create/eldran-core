# MUSE_MEMORY.md — 《红玫瑰与白荆棘》Muse 长期记忆与作业铁律（V6.7.1 基线）

## 0. 每次新对话强制启动协议
1. 执行任务前先读取 `zihanzhang590-create/eldran-core` 的 `MUSE_MEMORY.md` 与 `manifest.json`。
2. 每次推图或发版后必须同步更新 `manifest.json` 的 40 位 Commit SHA、日期、状态与更新摘要。
3. `eldran-core` 仅放纯文本代码与 JSON（严禁推图片或音频）。

## 1. 分仓状态（V6.7.0 已同步）
- `music-links`（冻结）：`c9cddd373940744eb74690450d0744428c80daeb`（40 位已核验）
- `eldran-assets-2`（冻结）：`626695d8bf0e066b84de960be73967a5d9af6aed`
- `eldran-assets-3`（近红线）：风B `c7ae52fc1e3e6e23a233a8f5985a7657d69fe4ce` / 节庆 `a6161bbb43eb6729bc8ca7a66d96f6396d5f04e9` / 沙海与私产夜 `5cafc9816b6a270855687a82d55bfa83ea582725` / 门店昼夜 `5a960ab1bdcb6423247672e070c66232a6a48a51`
- `eldran-assets-4`（active）：**139 张全部上传完毕**，总 commit `a662a00422d26196e0a5b602b60fd18abcf194bb`（A `eb7366b2` / B `1eb83af6` / C `686ff846` / D `07eaee69` / E `a662a004`）
- 单仓逼近 42–45MB 时自动新建 `eldran-assets-5`。

## 2. 场景实景硬规范
- 统一 `960×540` WebP、单张 `≤ 90KB`；纯场景无人脸无文字；昼夜同机位锁定；地下/永夜仅出单态图。

## 3. 待办参考（后续可按需排期）
- 新角色立绘（dsh 侧）：露西尔、克里斯汀、空条馄饨、莎拉、娜娜、尼希尔、蜜铃、铃薇、雪糯、米霜、青芽、铃露。

## 4. `manifest.json` 创作者注释自动同步规范（V6.7.1 起）
- 每次发版更新 `manifest.json` 时，务必在 `changelog[0]` 写清 `version`、`date`、`title` 与 `highlights` 数组；玩家端 `core.js` 会自动按此字段把带版本号的更新说明无损追加到本地角色卡的「创作者注释」最顶部并更新版本号。
