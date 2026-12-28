# 菠萝展板 SK（pineapple-board-sk · v3.1.0）

面向 **Antigravity + Gemini（Nano Banana）** 的工业设计与竞赛展板插件，采用「像素级美术指导」模式与内置 8 大高密度工业设计视觉组件库（ID-VCK），聚焦展板规划、提示词施工单、参考图控制与成图审阅验收。

> 说明：自 `v3.1.0` 起，**可编辑网页工作台与配套脚本（`assets/editor*`、`scripts/*`、`references/editable-layout.md`）已暂时移除**（本地另有完整备份），当前仓库只保留规则、模板、组件库、提示词与审阅验收规范。

## 核心特性
- **两级模块化生产流**：`⑥-A 独立资产 → ⑥-B 带字带组件直出成品视觉板块（C01–C05）→ ⑦ 整板拼合与交付`。
- **内置 ID-VCK 视觉组件库（`VCK-01`–`VCK-08`）**：编号图头、八角切角特写窗、靶心 45° 引线、1px 微缩规格矩阵、动力学矢量箭头、步进标尺、5% 靶标网格、印前 CMYK/HEX 色标条；`P01–P07` 板块强制勾选 ≥4 类直出。
- **10 大展板排列原型（`P01–P10`）**：涵盖深浅双域、暗调双锚点、动态轨迹、斜向尺度反差、战术栅格、国风图鉴、横版压图，并保留 `P08–P10`（瑞士网格 / 建筑纯白脊柱 / iF 极简证明链）极简编辑路线。
- **默认审阅与修改口径**：默认不代开 Google Flow、不自动执行整板整合，只输出高颗粒度三段式生图 Prompt、审阅意见与局部修改方案，配合 9 项红线逐项验收。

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
    │   └── icon.svg
    └── references/
        ├── composed-module-plates.md
        ├── impeccable-integration.md
        ├── layout-archetypes.md
        ├── layout-principles.md
        ├── module-rules.md
        ├── project-state.md
        ├── prompt-schema.md
        ├── prompt-templates.md
        ├── reference-control.md
        ├── review-output.md
        └── visual-planning.md
```

## 安装方法（Windows）
将仓库克隆或解压至 Antigravity 插件目录：
```powershell
git clone <你的仓库地址> "$env:USERPROFILE\.gemini\config\plugins\pineapple-board-sk"
```
安装完成后，在 Antigravity 的 **Customizations（自定义）** 页面启用 `菠萝展板 SK` 即可（无需重启，下一轮对话自动生效）。

## v3.1.0 核心变更
1. **暂时移除可编辑网页与配套脚本**：移除了 `editor-shell.html`、`editor.css`、`editor.js`、`board-editor.html`、`editable-layout.md` 及 `scripts/` 下全部网页构建、预览、原型脚手架与测试脚本，并同步清理规则与文档引用。
2. **同步本地精简版 `SKILL.md`**：补齐“默认不代开 Google Flow”“PPT 与展板任务默认只做审阅与修改、不自动整合”以及对话框内直接内嵌展示参考图等执行规则。
3. **移除外部运行依赖**：当前插件为纯规则/参考资料/提示词包，不再依赖 Node.js、Python 或 Chrome/Edge 无头环境。
