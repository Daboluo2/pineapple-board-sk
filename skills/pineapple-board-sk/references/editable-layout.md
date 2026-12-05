# 可编辑工作台与工程化脚本（v3.0.0）

默认交付 **100% 自包含离线 HTML 文件**（不依赖外部 CSS/JS/网络字体或 CDN），用户打开即可自由编辑、撤销重做、导出 SVG / 150dpi & 300dpi PNG / JSON / 打印 PDF。

> **v3.0.0 工作台职责分轨边界**：
> - **`P01–P07`（像素级成品板块路线）**：工作台仅作多块 `C01–C05` 成品图的 6 向羽化无缝合版画布、策略 ② 唯一例外（精密曲线/大表/三视图与实拍窗）嵌回容器与导出器；严禁把标题、引线、参数框剥离到外层 HTML。`build_editor.mjs --strict` 强制检查图片覆盖率 `≥ 65%` 且外层非书脊 HTML 文字节点 `≤ 6` 个。
> - **`P08–P10`（极简编辑路线，保持不变）**：继续支持纯净纸底、矢量细线与自由排字，`--strict` 保持 `≥ 25%` 覆盖率豁免且不限制 HTML 文字节点数。

## 一、v2.0 新增 Node.js 零依赖工具链
1. **原型脚手架**：
   `node scripts/scaffold_archetype.mjs --archetype P01 --size A3-portrait --out board.json --title "项目名"`
   生成符合 `P01–P10` 黄金比例、非对称骨架与反 PPT 检查标记的 `schema: 2` 初始工程 JSON。
2. **HTML 构建器（主路径）**：
   `node scripts/build_editor.mjs <project.json> <output.html>`
   （保留 `python scripts/build_editor.py` 兼容，两者校验规则一致）。
3. **Antigravity 无头渲染预览器（视觉自检必备）**：
   `node scripts/render_preview.mjs <board.html|project.json> <preview.png> [--width 1188] [--scale 1] [--page 0]`
   自动调用本机 Chrome/Edge 无头模式输出纯画布无边框 PNG，供 Agent 立即使用 `read_file` 实看审图。

## 二、v2.0 SVG 引擎新增排版与视觉能力（完全兼容 v1 JSON）
- **图片 6 向羽化蒙版**：`fade`: `'none' | 'left' | 'right' | 'top' | 'bottom' | 'radial' | 'edges'`（四边高斯模糊羽化），`fadeSize`: `0.05–0.85`。
- **高级裁切视窗**：`clipShape`: `'rect' | 'ellipse' | 'chamfer' | 'slant-l' | 'slant-r' | 'polygon'`，配合 `chamferSize`、`slantOffset` 或归一化 `clipPoints: [[x,y], ...]`，以及可选 `stroke` / `strokeWidth` 描边。
- **非破坏性图片调色滤镜**：`filter` 支持 CSS 滤镜字符串（如 `"grayscale(0.58) contrast(1.12) brightness(0.92) sepia(0.14)"`）或对象 `{brightness, contrast, saturate, grayscale, sepia, hueRotate}`，内置 3 套工作台快捷预设。
- **编辑级字体排版**：
  - `writingMode: 'vertical'`（直排/国风书脊）；
  - `noFill: true` + `stroke` / `strokeWidth`（空心描边超大背景展示字）；
  - `uppercase: true`、`italic: true`；
  - `bgColor` / `bgStroke` / `bgStrokeWidth` / `bgRadius`（0px 直角 1px 细线标签或短色条）。
- **精密工程标线（`line` / `arrow`）**：
  - `dash`（如 `"1.6 1.2"` 虚线）；
  - `startMarker` / `endMarker`: `'none' | 'arrow' | 'dot' | 'ring' | 'tick'`（靶心圆点、空心圆环、尺寸端线、精密箭头）。
- **多停靠点透明渐变（`gradient`）**：支持 `stops: [{offset, color, opacity}]` 或 `fromOpacity` / `toOpacity`，用于纯矢量深浅渐隐遮罩。

## 三、编辑与交付边界
- 工作台支持多页签（`schema: 2` `pages`）、图层显隐/锁定/编组、画布内双击改字、裁切框拖拽、SVG/PNG 导出与打印。
- 浏览器 `localStorage` 仅作临时防丢暂存，跨设备保留请使用右上角「保存网页」或导出完整布局 JSON。