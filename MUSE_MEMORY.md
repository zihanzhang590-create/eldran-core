# MUSE_MEMORY.md — 《红玫瑰与白荆棘》Muse 长期记忆与作业铁律

## 0. 每次新对话强制启动协议
1. 执行任何任务前，必须先读取 `zihanzhang590-create/eldran-core` 仓库根目录下的 `MUSE_MEMORY.md` 与 `manifest.json`，恢复项目全貌与最新 Commit 账本。
2. 每次完成新素材推送或代码/世界书发版后，必须同步更新 `eldran-core/manifest.json`（填入新 Commit SHA、仓库状态、更新日期与变更摘要），再向用户回执。
3. 严禁把任何图片、音频或大体积二进制文件推送到 `eldran-core`（本仓仅放纯文本代码与 JSON，总大小永久保持 < 5MB）。

---

## 1. 仓库分流与 jsDelivr 50MB 红线
- 全项目采用**“代码仓 + 多素材分仓 + 锁 Commit SHA + 四线 CDN”**架构，规避 jsDelivr 对超 50MB 仓库 `@main` 分支返回 403 的限制。
- **分仓扩容硬规则**：
  - `music-links`、`eldran-assets-2`：已冻结，禁止再写入新图。
  - `eldran-assets-3`：已存 NAI 5·B 445 张 + 40 张实景，接近安全红线，原则上不再塞大批量新图。
  - `eldran-assets-4`：当前主收图分仓（存放 `locations/`）。
  - 任何素材分仓总大小逼近 **42–45MB** 时，必须主动新建下一个分仓 `eldran-assets-5` 并登记进 `manifest.json`。
- **四线 CDN 顺序（固定）**：
  1. `https://testingcf.jsdelivr.net/gh/<owner>/<repo>@<40位SHA>/<path>`（默认首跳）
  2. `https://fastly.jsdelivr.net/gh/<owner>/<repo>@<40位SHA>/<path>`
  3. `https://cdn.jsdelivr.net/gh/<owner>/<repo>@<40位SHA>/<path>`
  4. `https://raw.githubusercontent.com/<owner>/<repo>/<40位SHA>/<path>`

---

## 2. 场景/建筑/节庆/门店实景生图硬规范
1. **输出格式**：严格 **960×540（16:9 横屏）WebP**，单张体积严格控制在 **≤ 90KB**。
2. **统一画风**：日式西幻史诗 RPG 厚涂精绘 / 高水准动画电影背景质感，通透光影、高密度建筑与自然细节（参考 `eldran-assets-2/locations/bld_gwen_shop.webp`、`eldran-assets-3/locations/shop_cafe.webp`）。
3. **构图禁区**：
   - 纯场景/建筑全景或沉浸室内景深视角；
   - **严禁前景人物正脸特写或人物遮挡画面主体**；
   - **严禁任何文字、字母、Logo、水印、边框或 UI 元素**。
4. **昼夜成对锁定铁律**：
   - 凡昼夜双态（`<id>.webp` 与 `<id>_night.webp`），必须**锁定完全一致的镜头机位、建筑结构与地貌轮廓**，仅切换天色、自然光/星月/极光及室内外灯火/萤火/壁炉光影，确保前端 19:00–05:59 自动切夜景零割裂。
   - 地下溶洞、地下暗市、地牢、深海与永夜魔境固有场景仅出 1 张单态图，不生成 `_night`。

---

## 3. 素材推送回执标准格式（每次推送必须提供）
推送完成后必须向用户返回以下 4 项完整信息（方便直接转交代码侧 AI 写入路由）：
1. 推送仓库名（如 `zihanzhang590-create/eldran-assets-4`）及该仓库当前总占用体积（MB）；
2. **完整 40 位 Commit SHA**；
3. 校验摘要：总张数、确认全部 `960×540 WebP`、最大单张 KB 数及是否全部验通 HTTP 200；
4. 锁定该 Commit SHA 的 `https://testingcf.jsdelivr.net/gh/...` 完整直链列表（纯代码块一键复制）。

---

## 4. `eldran-core` 云端热更新发版 SOP
当用户将代码侧 AI 输出的新版 `core.js` / `hb.js` / `st.js` / `bt.js` / `cc.js` / `worldbook.json` 交给你发版时，按以下顺序执行：
1. 将对应更新文件提交至 `zihanzhang590-create/eldran-core` 的 `main` 分支；
2. 同步更新 `manifest.json` 中的 `version`、`tag`、`updated_at`、各模块版本号、`worldbook_entries` 与 `changelog`；
3. 为最新提交打上对应 **Git Tag**（格式严格为 `vX.Y.Z`，例如 `v6.7.0`，供前端通过 `data.jsdelivr.com/v1/packages/gh/zihanzhang590-create/eldran-core` 无延迟发现新版，绕开 `@main` 12–24 小时 CDN 缓存）；
4. 核验 `https://testingcf.jsdelivr.net/gh/zihanzhang590-create/eldran-core@<tag>/manifest.json` 返回 200 且内容正确后，向用户汇报发版成功。

---

## 5. 当前活跃进度备忘
- 当前正式版本：`V6.6.8`（全卡 222 张实景 · 511 条世界书 · 252 位 NPC 1,027 张三画风立绘由 dsh 维护）。
- 已完成任务：`eldran-assets-4` 已建，分批（A→E）生成并推送 73 处场景共 139 张 960×540 WebP 实景已传（A 批三大新族群秘境 30 张、B 批旧漏画大地标 26 张、C 批旧城内建筑与六大工艺圣地 42 张、D 批七大满阶终局奇观 13 张、E 批帝国十四名门庄园 28 张），总 commit `a662a00422d26196e0a5b602b60fd18abcf194bb`。
