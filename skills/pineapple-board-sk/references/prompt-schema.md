# 可控提示词结构、视觉基因包与六层像素级施工单规范（v3.0.0）

## 要求 1：先锁定「L2 项目视觉基因包（Style DNA Pack）」
在 **④ 视觉系统** 确认后，必须先生成并冻结一份项目级 `Style DNA Pack`，后续同一项目/同系列所有模块的 Prompt 必须直接展开引用其中的具体词条，**严禁写“风格同上”**：
- **色彩锁定（带色值与占比）**：主色（`#HEX`，约 60%）+ 辅助色（`#HEX`，约 30%）+ 唯一强调色（`#HEX`，≤10%）。
- **材质与渲染媒介**：精确到物理表面（如“哑光阳极氧化铝、丝绒珠光涂层、手工宣纸纤维”），禁止空写“高级感/精致/大气”。
- **统一物理布光公式**：锁定单一光源方向、色温与阴影硬度（如“左侧 45° 柔光箱主光 + 极细轮廓逆光 + 柔和接触影”），防止跨图光影打架。
- **核心英文锚点串（≤25 词）**：固定不变的风格基座短语，跨模块复用。
- **项目级统一禁用项**：列出明确冲突风格与禁用色。

---

## 要求 2：正面提示词「六层像素级美术指导施工单结构」，禁用空泛堆词
由于 Nano Banana 不会主动脑补细节，正面提示词必须按以下 **6 层结构** 从高权重到低权重写死全部画面元素：
1. **画幅、归属与媒介定位**：明确模块编号/功能、图片区真实宽高比（非图文总框比例）与媒介（如棚拍静物、等轴测爆炸图、平面矢量纹样、纪实暗房摄影）。
2. **核心视觉锚点（Visual Anchor）**：先交代唯一主体、形态结构、动作/视角与占画幅比例；有参考图时明确写清哪些几何/外观冻结不变。
3. **空间分区构图（Zones）**：明确主体与辅助区的方位占比（左上/中央/右上/右下/底边）及四边无缝渐隐安全边。
4. **高密度工业设计视觉组件排布层（ID-VCK，v3.0.0 强制新增）**：
   - **`⑥-B` 成品视觉板块（`C01–C05`）**：必须逐方位写死勾选的 **≥4 类 `VCK-01` 至 `VCK-08` 组件**（编号图头、切角特写窗、靶心 45° 引线、微缩 1px 规格矩阵、动力学矢量箭头、步进标尺、5% 靶标网格、CMYK 色标条），并把第 ② 步词条化定稿的精确文字用英文双引号 `""` 包裹直接渲染；**严禁留空白占位槽，严禁把文字/标尺甩给外层 HTML**。
   - **`⑥-A` 纯净独立资产（`M01–M03`、纯产品棚拍、纯氛围母版）**：本层写明保持 100% 干净无字、无引线与排字呼吸留白。
5. **材质、色彩与基因包注入**：展开写入已锁定的材质质感、HEX 色值与装饰克制度。
6. **物理布光与镜头参数**：描述具体光线方向、景深、镜头焦段或渲染透视（如 `85mm studio lens` / 正交三视图无透视畸变）。

> **明确禁词**：禁止使用无信息量的空泛质量词（如 `masterpiece`、`8k`、`hyper-detailed`、`best quality`、`海报级完成度`、`超高细节`），一律替换为可观察的工艺、光影或制图组件描述。

---

## 要求 3：系列资产强制使用「槽位变量模板（Slot Template）」
凡同一展板或跨页存在 `≥ 2` 个同构模块（如文物系列海报、盲盒角色、卡牌组、多工况场景、方案对比），禁止每次从零重写，必须采用：
- **固定骨架（占 75%–85%）**：保持句式、构图比例、布光、色彩基因、勾选 `VCK` 组件方位与留白规则 100% 一致；
- **显式变量槽（占 15%–25%）**：仅用 `【主体/文物名】`、`【核心特征/动作】`、`【局部点缀色】` 替换，并附替换清单表，确保系列一眼同源。

---

## 要求 4：英文补充提示词「核心语义锚定 + 功能术语 + ID-VCK 组件兜底」
英文补充段不再是中文的臃肿直译，须遵守三条硬规则：
1. **中英语义严格一致**：不得在英文段偷偷引入中文未提及的新物体、新材质或新结构。
2. **前置功能术语与 ID-VCK 组件术语兜底**：按模块类型与勾选组件嵌入图像模型高识别度的专业术语：

| 类型 / 组件 | 强制优先选用的英文功能术语 |
| --- | --- |
| 爆炸图 / 拆解结构 | `exploded view, vertically aligned packaging/mechanical layers, clear component separation` |
| 三视图 / 角色设定 | `orthographic front side back turnaround sheet, flat neutral studio lighting, no perspective distortion` |
| 实物 / 礼盒展示 | `commercial product mockup presentation, studio tabletop photography, grounded contact shadow` |
| 展陈 / KV 空间 | `exhibition key visual, pop-up booth installation display, spatial depth` |
| 定制艺术标题（M00） | `bespoke display typography lockup reading "EXACT TEXT", isolated on 100% pure uniform solid background` |
| 透明 / 抠底素材（M03） | `isolated on 100% pure solid #FFFFFF/#000000 backdrop, crisp silhouette edges, clean cutout ready` |
| **VCK-01 编号图头** | `indexed bold numeric header with crisp title, tiny monospace English subtitle and 0.5pt top drafting rule` |
| **VCK-02 切角特写窗** | `chamfered octagonal magnification loupe inset connected to hero by dashed projection cone` |
| **VCK-03 靶心引线** | `orthographic 45-degree leader callout lines with target dot anchors and 1px framed quoted labels` |
| **VCK-04 微缩规格表** | `micro technical specification table with 1px horizontal hairlines rendering exact quoted key-value specs` |
| **VCK-05 动力学矢量** | `perspective-aligned accent vector force arrows, rotational motion arcs and dashed trajectory indicators` |
| **VCK-06 步进标尺** | `bottom horizontal step ruler bar (01-05) with precision tick marks, double chevrons and dual-state badges` |
| **VCK-07 制图靶标网格** | `faint 5% opacity concentric drafting reticles, registration crosshairs (+), orthogonal alignment hairlines` |
| **VCK-08 印前微元数据** | `tiny edge CMYK/HEX color registration swatch micro-bar, graphic scale ticks and plate index tag` |

3. **文字渲染规则（v3.0.0 精确锁词直出）**：
   - **`⑥-B` 成品视觉板块（`C01–C05`）及定制艺术字（`M00`）**：须将全部已锁定的精确中/英文标题、标注、步骤与规格词条放进英文双引号 `""`，并写明 `accurate crisp rendering of exact quoted typography, zero gibberish or invented text`；
   - **`⑥-A` 纯净独立资产（`M01–M03`、纯产品棚拍、纯氛围母版）**：继续写明 `zero text, no labels, no callout numbers, generous negative space`。

---

## 要求 5：负面提示词「审稿双轨制」
1. **对外展示（过第 20 条预审关卡）**：在聊天中完整输出【参考图清单】+【勾选 ID-VCK 组件】+【锁定文案清单】+【正面提示词】+【负面提示词】+【英文补充提示词】，其中【负面提示词】写清三类拦截项：
   - **结构与事实越界**（如改变参考模型比例、虚构内部机械/刀模线、人物手指/特征漂移、编造假尺寸数字）；
   - **版式与文字病灶**（如 PPT 大圆角纯色卡片框、空白占位灰线框、光秃秃无制图细节的裸图、错别字、笔画粘连、乱码伪字与额外多余小字）；
   - **风格漂移项**（来自 L2 视觉基因包的禁用风格与禁用色）。
2. **实际在 Nano Banana 执行时**：不把长串“不要 X、避免 Y”原样堆砌到末尾，而是把关键避坑项转译为正向环境描述，仅在句末按类型保留 1 句简短硬禁令：
   - `C01–C05` / `M00`：`Render only the exact quoted text, no extra or invented text, no PPT rounded cards, no altered product geometry.`
   - `⑥-A` 纯净独立资产：`Strictly no rendered text, no frames, no borders, no altered product geometry.`

---

## 要求 6：参考图角色、不可越界红线与批量集中预审
- **参考图清单必填格式**：`文件名｜角色（几何/外观/风格/布局）｜权威范围｜优先级｜禁止借用项`。
- **布局草图参考**严禁被模型渲染成色块框或边线；**真实文物原型、CAD/Rhino 几何、实拍工坊动作**高于一切审美美化；不确定内构时只标待核实，不得“脑补补全”。
- **批量集中预审（减少打断）**：保留第 20 条强制预审闸门，但默认按**整页或整组成品板块**打包展示全部待用标准 Prompt，交由用户在外部 Gemini（Nano Banana）生成并回传至项目目录（如 `plates/`）。

---

## 要求 7：高颗粒度可执行 Prompt 明细标准（面向外部 Gemini / Nano Banana 直出）
输出任何模块的生图 Prompt 时，禁止只给 3–5 句抽象概括，必须展开以下 **7 个维度** 的全部细节，确保用户复制即可直接出图：
1. **模块定位与版面身份**：写明归属第几张展板、具体区域位置、目标比例，以及“紧凑型板块而非独立大展板”的边界。
2. **完整视觉基因与强调色克制边界**：写明底色/主色/辅色/强调色的 HEX 与占比，明确规定强调色（如安全橙）仅限痛点、受力点、接触点或中心介入节点，严禁大面积染色。
3. **标题层级与编号系统（`VCK-01`）**：写明编号、中文主/模块标题、极小等宽英文副标与精确双引号文本。
4. **勾选 ID-VCK 组件明细与反图文剥离边界（v3.0.0 强制）**：明确列出 `C01–C05` 勾选的 **≥4 类 `VCK` 组件**（含方位、切角窗视锥、45° 靶心引线、1px 规格表、动力学箭头、步进标尺），严禁留空白框交由外层 HTML 拼字。
5. **逐节点/逐区域图标语义与精确文字直出**：写清线性图标具体图形与**已定稿的精确双引号文字 `""`**（仅超精密测试曲线/大表格按策略 ② 留嵌回窗口，严禁编造假数值或乱码）。
6. **制图暗纹与边缘元数据（`VCK-07/08`）**：写明 5% 极淡同心圆/十字准星/工程轨线及边缘 CMYK/HEX 色标条、图号角标。
7. **硬性禁区（不剧透、不 PPT 化）**：禁止 PPT 大圆角纯色卡片、空白占位槽、光秃裸图与未核实结构。

---

## 标准输出模板（每次出 Prompt 统一格式）
```markdown
### 模块名称（编号 / 归属展板 / 图片区目标宽高比）
- **用途与落位**：用于【展板 X · 区域位置】，承担【视觉锚点 / 支撑证据 / 衍生展示】
- **继承视觉基因**：引用 L2《项目视觉基因包 vX》（色值 / 光影 / 媒介）
- **参考图清单**：
  - `文件名`｜角色：几何唯一权威｜优先级：最高｜禁止借用：背景杂物与原灯光
- **勾选 ID-VCK 组件（`⑥-B` 必填 ≥4 类，`⑥-A` 写无）**：`VCK-01`（顶部左）+ `VCK-02`（右侧切角窗）+ `VCK-03`（主视图引线）+ `VCK-04`（右下微缩规格表）+ `VCK-07`（背景靶标网格）
- **锁定文案清单**：逐条 `"原文"`｜层级（主标题/模块标题/短标注/规格键值/步骤）｜落位｜字数
- **【正面提示词】** [1.画幅与媒介定位] + [2.核心主体与冻结条件 / 系列变量槽] + [3.空间分区构图] + [4.ID-VCK 视觉组件逐方位排布 + 双引号锁定精确文字（⑥-A 资产写干净无字排字禁入区）] + [5.展开后的材质与 HEX 色值] + [6.统一物理布光与镜头透视]。
- **【负面提示词】** [结构/事实越界与禁编假数项]；[PPT圆角卡片/空白占位槽/光秃裸图/错乱伪字病灶]；[本项目禁用风格与脏色]。
- **【英文补充提示词】** [模块英文功能兜底术语], [所选 ID-VCK 组件英文制图术语], [固定视觉基因英文锚点], [核心主体与材质/光影一致表达], [C01–C05：exact quoted typography 锁字约束 / ⑥-A：无字硬约束]。
```