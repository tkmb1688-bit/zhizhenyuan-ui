# 智臻源 · Cobalt & Champagne Gold 全站交互 UI（229 页终验版）

基于 **Cobalt & Champagne Gold（深海钴蓝与香槟金 · 纯正浅色模式）** 设计规范完整重构的移动端原型系统，涵盖全部 **229 个页面（390 × 844）** 与 **353 张高清原图切片**，支持免登录**在线打开观看、可视化点选编辑/调色/改源码、以及单页与整包下载**。

## 在线地址

- **在线观看 / 交互 / 编辑 / 下载主入口**：https://tkmb1688-bit.github.io/zhizhenyuan-ui/
- **GitHub.dev 网页版 VS Code（直接修改全站源码）**：https://github.dev/tkmb1688-bit/zhizhenyuan-ui
- **全套 229 页完整源码一键下载（ZIP）**：https://github.com/tkmb1688-bit/zhizhenyuan-ui/archive/refs/heads/main.zip

## 核心能力说明

1. **在线打开观看与原图对照**
   - 首页总览支持按 **15 个母版家族** 或 **20 个业务模块** 切换浏览，支持快捷键 `/` 快速检索页码与标题。
   - 点击任意卡片进入 **Play 交互模式**：支持真实页面点击跳转、返回历史栈、快捷键 `←` / `→` 翻页、`C` 键并排开启 **353 张原图对照侧栏**、`H` 键高亮全页交互热区。
2. **在线修改（实时可见 · 自动保存）**
   - **总览页顶部「主题调色」**：实时调节 12 项 Cobalt & Champagne Gold 核心设计变量并生成/下载自定义 `theme.css`。
   - **Play 栏「在线编辑」（快捷键 `E`）**：
     - **点选编辑**：开启画布点改后，单击页面任意元素可改文字、字号、文字色、背景色、圆角、内边距或隐藏/显示，双击文本直接行内编辑，支持 30 步撤销与一键还原原版。
     - **主题配色**：页内实时调色与导出 `theme.css`。
     - **HTML 源码**：实时编辑当前页 `.phone-shell` 结构与页内 `<style>`，支持预览保存或直达 GitHub 提交修改。
   - **GitHub.dev 云端 IDE**：需要修改多个文件并持久提交回仓库时，直接点击「在线改代码」进入网页版 VS Code。
3. **在线下载**
   - **单页导出**（快捷键 `D`）：支持下载纯净 `frame_XXX.html` 源码版，或内联全部样式的单文件独立版 `frame_XXX_standalone.html`。
   - **已修改合集打包（.zip）**：一键将所有本地改过的页面与自定义 `theme.css` 打包下载为 `zhizhenyuan-ui-edits.zip`。
   - **全套完整包下载（.zip）**：包含全部 229 页 HTML（含 `001`–`229` 全量页面，含第 `131` 页电子质押合约详情）、本地离线 `.woff2` 字体、`105` 张无损切图、`229` 张 WebP 缩略图与 `353` 张 `_readonly_originals` 原图。

## 仓库目录结构

| 路径 | 说明 |
|---|---|
| `index.html` | 229 页模块画布总览、搜索、视图切换、主题调色与导出入口 |
| `pages/frame_001.html` ~ `frame_229.html` | 全部 229 个移动端页面 HTML |
| `theme.css` / `layout-components.css` | 全局 Cobalt & Champagne Gold 设计变量与公共组件样式 |
| `interaction-engine.js` | 全站路由、返回栈、Play 悬浮栏与原图对照引擎 |
| `studio-editor.js` | 在线点改、主题调色、源码编辑与纯前端 ZIP 导出工作台 |
| `assets/` | 离线 `.woff2` 字体（12）、无损切图（105）与 WebP 缩略图（229） |
| `_readonly_originals/` | 353 张原图对照切片（根目录已配置 `.nojekyll`） |
| `manifest.json` | 229 页与 15 母版家族完整映射清单 |
