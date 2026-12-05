# 菠萝展板 SK（pineapple-board-sk · v3.0.0）

面向 **Antigravity + Gemini（Nano Banana）** 的工业设计与竞赛展板插件，采用「像素级美术指导」模式与内置 8 大高密度工业设计视觉组件库（ID-VCK），彻底解决传统生图空洞线框草图与图文剥离问题。

## 核心特性
- **两级模块化生产流**：`⑥-A 独立资产 → ⑥-B 带字带组件直出成品视觉板块（C01–C05）→ ⑦ 无缝合版`。
- **内置 ID-VCK 视觉组件库（`VCK-01`–`VCK-08`）**：编号图头、八角切角特写窗、靶心 45° 引线、1px 微缩规格矩阵、动力学矢量箭头、步进标尺、5% 靶标网格、印前 CMYK/HEX 色标条；`P01–P07` 板块强制勾选 ≥4 类直出，严禁图文外移 HTML。
- **10 大展板排列原型（`P01–P10`）**：涵盖深浅双域、暗调双锚点、动态轨迹、斜向尺度反差、战术栅格、国风图鉴、横版压图，并保留 `P08–P10`（瑞士网格 / 建筑纯白脊柱 / iF 极简证明链）极简编辑路线。
- **自包含离线可编辑 HTML 工作台**：支持 6 向羽化蒙版、高级裁切、SVG/PNG 导出与打印；`build_editor.mjs --strict` 对 `P01–P07` 强制校验覆盖率 `≥ 65%` 与反图文剥离硬阻断。
- **无头渲染实看闭环**：通过本机 Chrome / Edge 无头导出真实画布截图，配合 9 项红线逐项验收。

## 目录结构
```text
pineapple-board-sk/
├── plugin.json
├── assets/logo.svg
├── README.md
├── CHANGELOG.md
├── .gitignore
└── skills/pineapple-board-sk/
    ├── SKILL.md
    ├── agents/openai.yaml
    ├── assets/
    │   ├── editor-shell.html
    │   ├── editor.css
    │   └── editor.js
    ├── references/
    │   ├── composed-module-plates.md
    │   ├── editable-layout.md
    │   ├── layout-archetypes.md
    │   ├── layout-principles.md
    │   ├── module-rules.md
    │   ├── project-state.md
    │   ├── prompt-schema.md
    │   ├── prompt-templates.md
    │   ├── reference-control.md
    │   ├── review-output.md
    │   └── visual-planning.md
    └── scripts/
        ├── build_editor.mjs
        ├── build_editor.py
        ├── render_preview.mjs
        ├── scaffold_archetype.mjs
        └── test_v2.mjs
```

## 安装方法（Windows）
将仓库克隆或解压至 Antigravity 插件目录：
```powershell
git clone <你的仓库地址> "$env:USERPROFILE\.gemini\config\plugins\pineapple-board-sk"
```
安装完成后，在 Antigravity 的 **Customizations（自定义）** 页面启用 `菠萝展板 SK` 即可（无需重启，下一轮对话自动生效）。

## 依赖说明
- **Node.js**：用于运行 `scripts/scaffold_archetype.mjs`、`scripts/build_editor.mjs` 与 `scripts/test_v2.mjs`（零外部 npm 依赖，内置原生标准库即可执行）。
- **Chrome 或 Microsoft Edge**（可选，仅 `scripts/render_preview.mjs` 无头截图需要）：自动检测系统默认安装路径的 `chrome.exe` 或 `msedge.exe`。
- **Python 3**（可选）：仅当使用兼容脚本 `scripts/build_editor.py` 时需要，零第三方库依赖。

## v3.0.0 核心变更
1. **角色逆向重构**：从“总编审”升级为“像素级工业设计美术指导”，六层施工单明确各方位组件与双引号精确锁字。
2. **ID-VCK 8 大组件硬配额**：`P01–P07` 板块必须勾选 ≥4 类组件直出，并区分装饰骨架与事实绑定组件，严禁编造假数值。
3. **工作台 `--strict` 升级**：`P01–P07` 成品覆盖率门槛由 25% 提升至 65%，并新增外层非书脊 HTML 文字节点 `≤ 6` 个的防图文剥离硬阻断（`P08–P10` 保持 25% 极简豁免不变）。
