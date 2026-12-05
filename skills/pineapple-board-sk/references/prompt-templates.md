# 提示词总库：两级模块化流水线 × 十大母版 × 五类高密度成品板块（v3.0.0）

先读取 [prompt-schema.md](prompt-schema.md)（L2 视觉基因包、六层像素级施工单、ID-VCK 组件库、禁用空泛质量词、审稿双轨制）与 [reference-control.md](reference-control.md)。所有提示词按标准格式输出，支持**按整页/整组打包集中预审**。

---

## 一、七类受控任务路由（T01–T07）与两级模块化流水线
- **阶段 A（⑥-A 独立资产层）**：用 `T02 / T03 / T04 / T07` 与 `M00–M03` 准备纯净保真资产（三视图、爆炸图、主产品、暗房精修实拍、纯底线稿）；同构多组资产强制使用**槽位变量模板（Slot Template）**。
- **阶段 B（⑥-B 成品视觉板块层 `C01–C05`）**：将 `⑥-A 资产 + L2 视觉基因包 + ⑤ 视觉母版风格 + ② 已定稿精确文案` 喂给 Gemini（Nano Banana），生成自带平面设计感、工程标线与**锁定精确文字直出**的成品视觉板块。
  - **文字规则（精确锁词带字直出）**：`C01–C05` 成品板块必须带上已定稿的精确文字（主标题、模块标题、引线短标注、步骤说明及精简正文，全部放入英文双引号 `""`）连字带版一起生成，不再留空洞占位槽或画占位灰线；若局部文字有错别字或粘连，用 `T05` 局部修字。
  - **跨板块统一**：只锚定 `L2 视觉基因包 + ⑤ 视觉母版`（不强绑前一块板块），四边保持与母版一致的纯净底色渐隐，不整板重绘掉清晰度。
  - **防扭曲策略 ②（文字例外与几何保真例外拆分）**：视觉氛围/头图/旅程/原理演示整块带字直出；文字唯一例外仅限极精密的真实测试曲线坐标数值与大段超长表格（生图极易写错数字或糊字），严苛尺寸三视图与精密实拍属于几何保真例外——两者均由生图生成精装板块框架、编号大标题、标尺与窗口外短标注（文字照常直出），核心实拍/三视图或真实图表精确嵌回窗口。

---

## 二、P01–P10 展板原型视觉母版提示词库（五层叙事结构）

> 说明：以下母版仅针对氛围/结构型（`P01–P04`、`P06–P07`）；极简编辑型（`P05`、`P08–P10`）禁止生成花哨整张背景，直接用工作台矢量底板铺底，仅在局部需要渲染图或静物棚拍时调用下方对应 Prompt。实际使用时须将 `[L2 视觉基因包]` 的具体 HEX 色值、物理材质、布光公式与核心英文锚点展开写入。

### P01｜深浅双域破界型母版（Split-Tone Breakthrough）
- **参考图清单**：`[布局草图]`｜角色：布局位置参考｜优先级：中｜禁止借用：矩形色块与边框。
- **【正面提示词】** 为 `[项目主题]` 的 `[画幅方向]` 竞赛展板生成“深浅双域破界型”视觉母版底图（图片区全幅比例 `[如 297:420]`）。画面上 38% 区域呈现与 `[主题环境]` 相关的低明度暗调实景氛围，在纵深 36%–42% 处以自然光线渐变过渡至下 62% 的纯净暖灰白纸面底色（`#F3F1EC`）；下域与左上标题区保留大面积干净无干扰排字负空间，仅在边缘点缀 5% 不透明度的极细产品拓扑等高线暗纹，绝不渲染矩形占位框或独立产品；注入 `[L2 视觉基因包：主辅色 HEX、物理表面质感]`；采用 `[L2 统一物理布光公式]`，呈现平静克制的摄影级景深虚化。
- **【负面提示词】** 改变既定分区比例；矩形占位框、圆角卡片底板、等分表格、水平生硬黑条、伪文字、随机数字、强行画入完整产品；`[L2 禁用风格与禁用色]`。
- **【英文补充提示词】** Split-tone exhibition board visual master, `[L2 core English anchor]`, upper 38% moody low-key contextual atmosphere transitioning smoothly into lower 62% clean matte off-white ground (#F3F1EC), subtle 5% contour watermark at edges only, zero text, no labels, no callout numbers, generous negative space for editable typography.

### P02｜全出血暗调沉浸 + 双锚点交错型母版（Full-Bleed Dark Dual-Anchor）
- **参考图清单**：`[产品外观图]`｜角色：光线色温参考｜优先级：中｜禁止借用：直接复制整机；`[布局草图]`｜角色：双锚点位置参考｜优先级：中｜禁止借用：色块边框。
- **【正面提示词】** 为 `[项目主题]` 的 `[画幅方向]` 展板生成“全出血暗调沉浸”视觉母版底图（全幅比例 `[如 297:420]`）。整体为深炭灰至哑光石墨黑（`#131416`）连续基底，顶部 35% 满出血融入 `[使用环境]` 暗调电影感体积光氛围并向下柔和渐隐；右上与中下偏左预留两处柔光承托区，左上主标题与右侧排字区保持干净暗部负空间，无任何边框与色块；按 `[L2 视觉基因包]` 仅使用单一强调色（`#HEX`，≤8% 面积）做微弱边缘光晕与 0.5pt 精密坐标暗纹；遵循 `[L2 统一物理布光公式]` 与中长焦柔和景深。
- **【负面提示词】** 虚构产品主体；大面积死黑无层次、俗气霓虹网格、圆角矩形卡片、高亮色块压迫排字区、伪文字；`[L2 禁用风格与禁用色]`。
- **【英文补充提示词】** Full-bleed dark exhibition board master, `[L2 core English anchor]`, cinematic low-key environmental top backdrop fading into matte charcoal graphite ground (#131416), subtle radial light pockets at upper-right and lower-left, single disciplined accent glow (<8%), zero text, no labels, no callout numbers, generous negative space for editable typography.

### P03｜动态轨迹 / 弧线丝带串联型母版（Kinetic Path / Ribbon Flow）
- **参考图清单**：`[产品侧面轮廓图]`｜角色：曲率动势参考｜优先级：中｜禁止借用：整机轮廓剪影。
- **【正面提示词】** 为 `[项目主题]` 的 `[画幅方向]` 展板生成“动态轨迹串联型”视觉母版底图（全幅比例 `[如 297:420]`）。一条源于产品流线曲率的单股优雅空气动力学流体丝带，在 `[L2 主底色 #HEX]` 连续哑光背景上从上部向中下部形成 S 型连续穿行，伴随 2–3 条极细等距速度标线；轨迹中段与两侧留出宽阔干净的主视觉与图文负空间，无方框或分割线；注入 `[L2 材质表面如丝绒哑光涂层、HEX 色值]`；按 `[L2 统一物理布光公式]` 呈现柔和漫射渐变。
- **【负面提示词】** 抄袭产品整机剪影；多条交叉杂乱彩带、PPT 弧形箭头、圆角卡片、伪文字；`[L2 禁用风格与禁用色]`。
- **【英文补充提示词】** Kinetic flow exhibition board master, `[L2 core English anchor]`, single sculptural aerodynamic ribbon path sweeping in a disciplined S-curve across a clean matte ground, fine velocity hairlines echoing curvature, zero text, no labels, no callout numbers, generous negative space for editable typography.

### P04｜斜向对角 / 极大-极小尺度反差型母版（Diagonal & Macro-Micro Contrast）
- **参考图清单**：`[地貌/环境参考]`｜角色：中段透视与光影参考｜优先级：中｜禁止借用：无关杂物。
- **【正面提示词】** 为 `[项目主题]` 生成“斜向对角尺度反差型”视觉母版底图（全幅比例 `[如 297:420]`）。画面中段铺设一条沿 30° 微斜透视延伸的 `[地貌/台面介质]` 柔焦氛围带，向上下两端自然渐隐融入干净的 `[L2 主底色 #HEX]`；中央预留超大尺度单一主体承载空间，四角与底边保持极度平整干净的微缩三视图与排字负空间；注入 `[L2 材质与色值]`；按 `[L2 统一物理布光公式]` 保持柔和地面接触光影。
- **【负面提示词】** 杂乱背景物体；平均分割网格色块、过强暗角、矩形边框、伪文字；`[L2 禁用风格与禁用色]`。
- **【英文补充提示词】** Diagonal perspective exhibition board master, `[L2 core English anchor]`, subtle 30-degree receding contextual horizon plane across mid-canvas fading smoothly into pristine neutral perimeter margins, expansive central hero pocket, zero text, no labels, no callout numbers, generous negative space for editable typography.

### P06｜文创国风 / 主题图鉴叙事型母版（Cultural & Illustrated Collage）
- **参考图清单**：`[核心文创/IP 原图]`｜角色：色彩与纹样母题参考｜优先级：高｜禁止借用：篡改原 IP 造型或文字。
- **【正面提示词】** 为 `[项目主题]` 的文创/包装展板生成“东方艺术纸肌理”视觉母版底图（全幅比例 `[如 297:420]`）。全幅呈现细腻温润的 `[L2 纸张材质如手工宣纸纤维]` 表面（`#HEX`），仅在左上角与底边以极低饱和度水彩晕染与半透明古典纹样暗纹轻盈围合，中央 75% 区域及竖排标题区保持干净透亮的负空间；严格沿用 `[L2 传统单色系 HEX]`，采用柔和漫射自然平光，无镜面炫光与现代科技光效。
- **【负面提示词】** 篡改参考文物或 IP 形态；喜庆大红大金渐变、生硬网页卡片框、满屏高饱和印花、伪书法假汉字；`[L2 禁用风格与禁用色]`。
- **【英文补充提示词】** Cultural creative exhibition board master, `[L2 core English anchor]`, fine handmade cotton paper texture with delicate low-opacity traditional motif ink-wash accents softly framing margins only, 75% clean breathable central field, zero text, no labels, no callout numbers, generous negative space for editable typography.

### P07｜横版非对称压图穿插型母版（Landscape Asymmetric Overlay）
- **参考图清单**：`[横版布局草图]`｜角色：65/35 左右分区参考｜优先级：中｜禁止借用：框线。
- **【正面提示词】** 为 `[项目主题]` 的横版（A3 / 16:9）展板生成“非对称电影级压图穿插型”视觉母版底图。构图呈 65/35 左右非对称明暗分布：主视觉一侧铺设宽银幕质感的 `[工作室影棚/作业场地]` 纵深光影，另一侧自然过渡至干净低干扰排字负空间，底部 24% 预留平缓暗调渐隐收口区以便叠加线稿与微距带；注入 `[L2 材质与 HEX 色值]`；按 `[L2 统一物理布光公式]` 保持柔和电影感纵深。
- **【负面提示词】** 横版四宫格平均切分、PPT 顶栏大色条、圆角矩形框、杂乱抢镜背景、伪文字；`[L2 禁用风格与禁用色]`。
- **【英文补充提示词】** Widescreen landscape exhibition board master, `[L2 core English anchor]`, asymmetric 65/35 studio lighting stage transitioning cleanly into quiet typographic negative space, subtle dark anchoring band along bottom 24%, zero text, no labels, no callout numbers, generous negative space for editable typography.

### P09 / P10 局部专用｜满出血建筑渲染 & iF 极简静物棚拍
- **P09 满出血建筑渲染**：严格依据 `[CAD/Rhino 截图]` 几何，在阴天漫射或低角度长阴影下统一 `[单一主材色 #HEX]` 表现建筑/空间摄影画面，边缘自然延展适合 0px 直角裁切，无文字无边框。英文兜底：`exhibition key visual, architectural editorial rendering faithful to reference geometry, calm overcast light, edge-to-edge frameless, zero text, no labels, no callout numbers`。
- **P10 iF 极简静物棚拍**：严格依据 `[已定稿产品外观图]`，置于无缝 `[#FFFFFF / #C8C9CB / #F4F3EE]` 影棚台面，以 `[L2 统一物理布光公式]` 与 `85mm` 棚拍微距/3/4 视角展现 `[L2 物理材质表面]` 与轻盈接触影，四周留足纯净呼吸白边。英文兜底：`commercial product mockup presentation, studio tabletop photography, grounded contact shadow, faithful geometry, zero text, no labels, no callout numbers, generous negative space for editable typography`。

---

## 三、阶段 A：独立资产高级化与系列槽位模板（M00–M03）

### M00｜定制海报级艺术主标题（NanoBanana 专用）
- **【正面提示词】** 为 `[项目主题]` 展板单独生成定制艺术主标题平面视觉层（图片区比例 `[如 3:1]`）。在 100% 纯净均匀单色 `[#131416 深炭黑 / #FFFFFF 纯白]` 背景上，居中或左对齐排布精确文字 `"[精确主标题]"`（可选极简副标 `"[英文短标]"`），采用 `[定制几何无衬线 / 金属斜切 / 建筑衬线]` 极粗字形并带有微弱 `[L2 材质高光/倒角质感]`；四周保留干净纯色余量以便抠底，严禁生成任何额外小字、方框或产品物体。
- **【负面提示词】** 错别字、笔画残缺、额外编造小号假字、背景杂乱纹理、圆角矩形底板、多余图标或产品。
- **【英文补充提示词】** `bespoke display typography lockup reading "[EXACT TEXT]", isolated on 100% pure uniform solid background`, `[L2 core English anchor]`, bold geometric lettering with subtle surface sheen, clean cutout ready, strictly no extra gibberish text, no boxes.

### M01｜工坊/模型实拍过程图「杂志纪实暗房精修」
- **【正面提示词】** 对 `[原始工坊实拍照片]` 进行工业设计纪实暗房调色与背景降噪精修（保持原图宽高比）。严格冻结原图中制作者手部动作、工具与 `[油泥/泡沫模型]` 的真实表面肌理和造型轮廓；用 `[L2 低饱和暖灰/冷静单色]` 统一全图色温，温和压暗杂乱桌面边缘、塑料反光与背景杂物形成自然柔焦暗角，柔和顶光聚焦于手部与模型雕塑曲面，呈设计工作室纪录片剧照质感。
- **【负面提示词】** 改变模型外形比例、抹平油泥刮痕肌理、重绘扭曲手指、强行抠图换假背景、新增文字水印。
- **【英文补充提示词】** Editorial documentary color-grading and background tonal cleanup of source workshop photo, `[L2 core English anchor]`, strictly preserve exact hand posture, tools, and true clay/foam geometry, muted unified film tone, softened dark perimeter, zero text, no labels, no callout numbers.

### M02｜产品主视觉「无框棚拍重打光 + 无缝融底」
- **【正面提示词】** 严格依据 `[成品模型原图]` 的精确外轮廓、曲面转折与 `[材质颜色]`，生成无框棚拍重打光成品图（图片区比例 `[如 16:9]`）。将产品置于与 `[L2 主底色 #HEX]` 完全一致的无缝无限背景棚内，四周留出充足纯净单色余量以便羽化；注入 `[L2 物理材质与统一物理布光公式]`，以清晰轮廓逆光勾勒特征转折线并配柔和接触投影，无任何矩形边界或杂色背景。
- **【负面提示词】** 更改模型造型或凹槽位置、可见矩形深浅边界、假漂浮无接触影、过度塑料反光、伪文字。
- **【英文补充提示词】** `commercial product mockup presentation, studio tabletop photography, grounded contact shadow`, `[L2 core English anchor]`, faithful geometry and surface texture on seamless uniform backdrop matching board ground, generous negative space for editable typography, zero text, no labels, no callout numbers.

### M03｜草图 / 线稿 / 三视图「纯底精密工程线稿提取」
- **【正面提示词】** 将 `[原始草图/CAD 视图]` 忠实转换为展板专用的高精微纯线稿层（保持原图比例）。严格沿用原图所有结构轮廓线与曲面拓扑等参线，区分外轮廓主线与内部构造辅线粗细，呈 `[L2 单色线稿色 #HEX]` 技术图纸质感，背景彻底净化为 100% 纯净单色（`#FFFFFF` 或 `#000000`）零灰底脏斑，无透视畸变，不添加任何未授权数字或标注文字。
- **【负面提示词】** 灰脏纸底残留、矩形边框、线条抖动断裂、重绘改变产品轮廓、编造假尺寸数字。
- **【英文补充提示词】** `orthographic front side back turnaround sheet, flat neutral studio lighting, no perspective distortion`, `isolated on 100% pure solid #FFFFFF/#000000 backdrop, crisp silhouette edges, clean cutout ready`, faithful contours, zero text, no labels, no callout numbers.

### 系列同构资产「槽位变量模板（Slot Template）」示例
> 同板/跨页存在 ≥2 个同构模块时，锁定 80% 固定骨架，仅替换变量槽并附清单表：
- **固定骨架**：`[画幅比例 4:5] 商业产品静物展示，画面中央展示【主体/文物名】，保留参考图精确外形与比例，突出【核心特征/动作】，主体四周保留 30% 干净留白，采用 [L2 材质/HEX 色值] 与 [L2 统一布光公式]，辅以克制的【局部点缀色】光影呼应，85mm 棚拍镜头。`
- **变量替换表**：`| 编号 | 【主体/文物名】 | 【核心特征/动作】 | 【局部点缀色】 |`

---

## 四、阶段 B：像素级带字带组件成品视觉板块提示词库（C01–C05，v3.0.0 核心交付层）

> **铁律**：每套 `C01–C05` 必须同时绑定 **`⑥-A 资产参考` + `L2 视觉基因包` + `⑤ 视觉母版` + `② 词条化定稿精确文案` + `≥4 类 ID-VCK 工业制图组件`**；全部拟渲染文字须用英文双引号 `""` 逐条写明，**必须连字带制图组件一起直出，严禁留空洞占位槽，严禁剥离到外层 HTML**；文字唯一例外为极精密的真实测试曲线坐标数值与大段超长表格（生图极易写错数字或糊字），严苛三视图与精密实拍属于几何保真例外，均按 **防扭曲策略 ②** 留精装嵌回窗口（窗口外标题、编号、短标注及 VCK 组件照常直出）。

### C01｜头图 + 艺术主标题 + 洞察信息板 + 底部动线带（Hero Banner & Insight Plate）
- **必选 ID-VCK 组合**：`VCK-01`（左侧编号主标题与顶规细线）+ `VCK-03/04`（右侧 2×2 洞察键值矩阵与引线）+ `VCK-07`（主体后方 5% 靶标同心圆）+ `VCK-08`（底边微缩 CMYK/HEX 色条与图号）
- **参考图清单**：`[⑥-A 产品/场景主资产]`｜角色：产品与人物动作唯一权威｜优先级：最高｜禁止借用：原图杂乱背景；`[⑤ 视觉母版]`｜角色：底色、强调色与线框基因权威｜优先级：高｜禁止借用：具体布局方框。
- **【正面提示词】** `[1.画幅与媒介]` 生成 `[项目主题]` 展板顶部的“C01 头图与洞察总览成品视觉板块”（图片区比例 `[如 16:9 或 4:3]`）。`[2.核心锚点]` 中央置入参考图①的 `[产品与人物场景]` 并保持几何动作绝对不变，做无缝空气感边缘渐隐融入 `[L2 主底色 #HEX]`。`[3.空间分区]` 左侧占 32% 为标题与动线导览区，中央 38% 为主视觉区，右侧 30% 为洞察规格区，底边 12% 为贯通动线带。`[4.ID-VCK 组件排布与锁字]` 左上配置 `VCK-01` 定制艺术主标题 `"[精确主标题]"`、醒目等宽副题 `"[精确副标题]"`、顶部 `0.5pt` 标尺细线与一排极细单色功能场景线框小图标；中央主体后方叠加 `VCK-07` 5% 不透明度同心圆与十字准星；右侧配置半透明极细 `1px` 线框 2×2 洞察矩阵（`VCK-03/04`），框内清晰渲染 `01–04` 编号、线性图标与锁定词条 `"[01 短标题：精简要点]"` 等；底部贯通 `VCK-08` 微缩 HEX 色标条、图号 `"PLATE C01"`、低对比超大英文水印词 `"[3 个核心动词]"` 与工程剖面轨迹线，四边保持与母版一致的纯净渐隐安全边。`[5-6.材质布光]` 注入 `[L2 材质、HEX 色值与统一物理布光]`。
- **【负面提示词】** 改变参考产品结构或人物动作；PPT 大圆角纯色卡片框、空白占位槽、光秃无制图细节裸图、错别字、笔画粘连、乱码伪字、未经授权编造的假数据与假百分比；`[L2 禁用风格与禁用色]`。
- **【英文补充提示词】** `exhibition key visual`, `indexed bold numeric header with crisp title, tiny monospace English subtitle and 0.5pt top drafting rule`, `micro technical specification table with 1px horizontal hairlines rendering exact quoted key-value specs`, `faint 5% opacity concentric drafting reticles and registration crosshairs (+)`, `tiny edge CMYK/HEX color registration swatch micro-bar and plate index tag`, `[L2 core English anchor]`, bespoke display typography lockup reading `"[EXACT TITLE]"`, hero product scene seamlessly faded at center, right clean 2x2 1px hairline insight grid rendering `"[EXACT INSIGHT TEXTS]"`, subtle oversized watermark keywords and engineering track along bottom, accurate crisp rendering of exact quoted typography, zero gibberish or invented text, no PPT rounded cards.

### C02｜用户旅程 / 故事板成品板块（Journey & Storyboard Plate）
- **必选 ID-VCK 组合**：`VCK-01`（左上编号模块大标题）+ `VCK-02`（痛点幕局部放大细节窗）+ `VCK-05`（贯穿五幕的强调色动态虚线轨迹与警示矢量）+ `VCK-06`（底部五幕步序对齐轴与行首图标矩阵）
- **参考图清单**：`[⑥-A 人物/产品参考]`｜角色：角色服装与产品型号唯一权威｜优先级：最高｜禁止借用：单调机位；`[⑤ 视觉母版]`｜角色：底色与强调色权威｜优先级：高｜禁止借用：无关装饰。
- **【正面提示词】** `[1.画幅与媒介]` 生成 `[项目主题]` 的“C02 用户旅程/故事板成品视觉板块”（图片区比例 `[如 3:1]`）。`[2.核心锚点]` 横向展开 `01` 至 `05` 五个连续阶段场景插画/渲染（对应 `"[阶段 1–5 精确名称]"`），保持同一角色与产品外观连续且景别有近景/中景变化。`[3.空间分区]` 顶部 15% 为标题栏，中段 52% 为五幕连续故事带，底部 33% 为对齐的词条矩阵。`[4.ID-VCK 组件排布与锁字]` 左上角渲染 `VCK-01` 粗体编号模块大标题 `"[如：01 / 用户旅程图 USER JOURNEY]"` 与 `0.5pt` 顶线；中段施以 `VCK-05` 虚线轨迹弧线串联五幕节点，痛点核心幕（第 `[04]` 幕）施加淡色高亮竖带、醒目 `[L2 强调色 #HEX]` 警示矢量符号与 `VCK-02` 八角切角局部细节特写窗；下方渲染 `VCK-06` 精密步序标尺与左侧 `用户行为 / 主要问题 / 设计机会` 行首图标，右侧逐列清晰渲染**已锁定的精确中文词条**（逐格用英文双引号 `""` 列出），四边保持与母版一致的纯净底色。`[5-6.材质布光]` 遵循 `[L2 材质、HEX 色值与统一布光]`。
- **【负面提示词】** 角色或产品跨格变形、每幕同角度僵硬复制；PPT 厚重黑框卡片、空白占位槽、错别字、笔画粘连、乱码伪字、未经授权编造内容；`[L2 禁用风格与禁用色]`。
- **【英文补充提示词】** Sequential user journey exhibition plate, `indexed bold numeric header with crisp title`, `chamfered octagonal magnification loupe inset on pain-point stage`, `perspective-aligned dashed trajectory curve and accent warning vector`, `bottom horizontal step ruler bar (01-05) with precision tick marks`, `[L2 core English anchor]`, bold header reading `"[EXACT HEADER]"`, 5 continuous scenario stages with consistent character and product geometry, clean row-header icons below accurately rendering exact quoted per-stage texts `"[EXACT STAGE TEXTS]"`, accurate crisp rendering of exact quoted typography, zero gibberish or invented text.

### C03｜连续动作 / 工艺序列成品板块（Action & Process Sequence Plate）
- **必选 ID-VCK 组合**：`VCK-01`（顶部编号模块头与工程框角）+ `VCK-03`（帧上斜向 45° 靶心引线与短标注）+ `VCK-05`（强调色动作弧线箭头与 `»` 串联符）+ `VCK-06`（底部 `01–05` 精密步序标尺）+ `VCK-08`（右缘比例尺与图号 `PLATE C03`）
- **参考图清单**：`[⑥-A 4–5 帧连续动作或工坊实拍原图]`｜角色：动作、手势与模型几何唯一权威｜优先级：最高｜禁止借用：篡改外形；`[⑤ 视觉母版]`｜角色：底纹、折线框与强调色权威｜优先级：高｜禁止借用：其他板块内容。
- **【正面提示词】** `[1.画幅与媒介]` 生成 `[项目主题]` 的“C03 连续动作/工艺序列成品视觉板块”（图片区比例 `[如 3.2:1]`）。`[2-3.锚点与分区]` 顶部 14% 为图头区，中段 58% 按时序排布 `[4/5]` 帧连续动作/工艺帧，底部 28% 为步序标尺与词条说明。`[4.ID-VCK 组件排布与锁字]` 顶部排布 `VCK-01` 粗体编号模块头 `"[如：02 / 工艺与动作序列]"` 配极细工程框角；中段若为标准渲染动作序列，将参考图①各帧统一调色无缝融入 `[L2 主底色 #HEX]`，帧间以 `VCK-05` 双箭头 `»` 串联并叠加 `[L2 强调色 #HEX]` 弧形动作箭头，图上引出 `VCK-03` 靶心 45° 细引线与锁定短标注（如 `"[动作标注1]"`）；底部配 `VCK-06` 横贯全宽的 `01` 至 `05` 精密步序标尺线并清晰渲染**精确步骤标题与词条**（如 `"[01 步骤名：说明]"`），右缘点缀 `VCK-08` 微缩刻度与 `"PLATE C03"`。若为防扭曲的**精密实拍/严苛对比区（策略 ②）**，则生成精装工程框架、`VCK-01/03/06/08` 及标题/步序文字，窗口内部保留纯净无变形窗口以便工作台精确嵌回原实拍。`[5-6.材质布光]` 遵循 `[L2 视觉基因包]`。
- **【负面提示词】** 篡改原照片手势或模型轮廓、帧序颠倒；PPT 圆角黑框拼贴、空白占位槽、光秃无标注裸图、错别字、笔画粘连、乱码伪字；`[L2 禁用风格与禁用色]`。
- **【英文补充提示词】** Sequential action or workshop process exhibition plate, `indexed bold numeric header with crisp title`, `orthographic 45-degree leader callout lines with target dot anchors`, `perspective-aligned accent motion arcs and double chevrons`, `bottom horizontal step ruler bar (01-05) with precision tick marks`, `tiny edge scale ticks and plate index tag`, `[L2 core English anchor]`, bold numbered header reading `"[EXACT HEADER]"`, 4-5 sequential frames accurately rendering quoted callout labels and bottom 01-05 step labels `"[EXACT STEP LABELS]"`, strictly faithful to source action and geometry, accurate crisp rendering of exact quoted typography, zero gibberish or invented text.

### C04｜主体渲染 + 原理拆解 / 双态对比成品板块（Hero Render + Principle Plate）
- **必选 ID-VCK 组合**：`VCK-01`（顶部编号大标题）+ `VCK-02` 或 `VCK-06`（右侧双态对比框 `STATE A ↔ STATE B`）+ `VCK-03`（连杆与结构靶心引线标注）+ `VCK-04`（右下微缩 `1px` 规格参数矩阵）+ `VCK-07`（左侧主体背后 5% 同心圆与正交轴线）
- **参考图清单**：`[⑥-A 主体渲染/正视图]`、`[⑥-A CAD/连杆/剖面参考]`｜角色：几何与连接关系唯一权威｜优先级：最高｜禁止借用：未证实内构；`[⑤ 视觉母版]`｜角色：底色与科技折线风格权威｜优先级：高｜禁止借用：其他模块图文。
- **【正面提示词】** `[1.画幅与媒介]` 生成 `[项目主题]` 的“C04 主体渲染与原理拆解成品视觉板块”（图片区比例 `[如 2.4:1]`）。`[2-3.锚点与分区]` 顶部 14% 为编号图头；左侧 48% 放置参考图①的高精主体渲染；右侧 52% 以精密科技折线与微切角框分为上下两区。`[4.ID-VCK 组件排布与锁字]` 顶部渲染 `VCK-01` 编号大标题 `"[如：01 / 核心结构原理]"` 与等宽英文副标；左侧主体背后衬以 `VCK-07` 极淡 5% 工程同心圆、十字准星（`+`）与正交投影轴线；右上区忠实表达参考图②的连杆原理与 `VCK-06` 双态对比关系（附 `STATE A ↔ STATE B` 箭头与 `VCK-03` 靶心引线精确标注 `"[部件A]" / "[自然态]" / "[形变态]"`）；右下区嵌置 `VCK-04` 极细 `1px` 横线微缩技术规格表，清晰渲染已核实键值词条（如 `"[MATERIAL]" / "[MECHANISM]"` 等，**超精密真实测试曲线仍遵循策略 ② 留窗后期嵌回**）。`[5-6.材质布光]` 全版遵循 `[L2 视觉基因包]` 物理材质与统一布光。
- **【负面提示词】** 凭空编造未提供的铰链齿轮弹簧、结构穿模、编造假测试曲线或假数值；PPT 圆角框、光秃裸图、错别字、乱码伪字；`[L2 禁用风格与禁用色]`。
- **【英文补充提示词】** `exploded view, vertically aligned mechanical principle and hero render exhibition plate`, `indexed bold numeric header with crisp title`, `orthographic 45-degree leader callout lines with target dot anchors`, `micro technical specification table with 1px horizontal hairlines rendering exact quoted key-value specs`, `faint 5% opacity concentric drafting reticles and registration crosshairs (+)`, `[L2 core English anchor]`, bold header reading `"[EXACT HEADER]"`, right stacked principle and dual-state comparison framed by chamfered technical brackets accurately rendering exact quoted labels and micro specs `"[EXACT PRINCIPLE TEXTS]"`, strictly faithful to CAD reference geometry, zero invented parts, zero gibberish text.

### C05｜局部放大镜 + 力流 / 结构透视标注成品板块（Callout Zoom & Force-Path Plate）
- **必选 ID-VCK 组合**：`VCK-01`（左上编号图头）+ `VCK-02`（右侧八角切角局部放大镜窗与视锥连线）+ `VCK-03`（3–5 条靶心折线标注框）+ `VCK-04`（左下/右下局部材料工艺微缩表）+ `VCK-05`（透视受力传导矢量箭头与接触波纹）+ `VCK-07`（5% 工程微网格背景）
- **参考图清单**：`[⑥-A 结构三维主体]`、`[⑥-A 关键局部放大细节图]`｜角色：结构外观与细节唯一权威｜优先级：最高｜禁止借用：无关环境；`[⑤ 视觉母版]`｜角色：底色、网格与强调色权威｜优先级：高｜禁止借用：其他构图。
- **【正面提示词】** `[1.画幅与媒介]` 生成 `[项目主题]` 的“C05 局部放大与力流透视成品视觉板块”（图片区比例 `[如 2.6:1]`）。`[2-3.锚点与分区]` 左侧 55% 为主体三维结构渲染（外围非核心壳体轻盈半透明虚化以突出内部核心机构），右侧 45% 为细节放大与规格标注区。`[4.ID-VCK 组件排布与锁字]` 左上配置 `VCK-01` 编号图头 `"[如：03 / 结构透视与力流]"`；背景铺设 `VCK-07` 极淡 5% 工程坐标微网格；主体叠加 `VCK-05` 清晰发光的 `[L2 强调色 #HEX]` 受力传导箭头与地面接触波纹；右侧以 `VCK-02` 带精密工程框线的八角切角放大镜窗口展示参考图②关键细节并用虚线视锥连回主体；围绕关键结构引出 3–5 条 `VCK-03` 带靶心圆点的 45° 精密折线标注标签框，框内直接渲染锁定名称（如 `"[上承托平台]"`、`"[转角缓冲连接]"`）；右下角落配置 `VCK-04` `1px` 极细局部材料工艺微缩规格表（精确双引号词条），四边与母版无缝渐隐衔接。`[5-6.材质布光]` 采用 `[L2 统一物理布光公式]`。
- **【负面提示词】** 改变结构造型、模糊锯齿放大、错误乱指的标注引线、编造假力学数据；PPT 卡片框、光秃裸图、错别字、笔画粘连、乱码伪字；`[L2 禁用风格与禁用色]`。
- **【英文补充提示词】** Structural force-path and detail zoom exhibition plate, `indexed bold numeric header with crisp title`, `chamfered octagonal magnification loupe inset connected to hero by dashed projection cone`, `orthographic 45-degree leader callout lines with target dot anchors and 1px framed quoted labels`, `micro technical specification table with 1px horizontal hairlines`, `perspective-aligned accent vector force arrows`, `faint 5% opacity orthogonal drafting coordinate grid`, `[L2 core English anchor]`, left 3D assembly with ghosted outer shell, right zoom loupe magnifying exact reference detail, callout tags and micro specs accurately rendering exact quoted labels `"[EXACT CALLOUT LABELS]"`, faithful geometry, accurate crisp rendering of exact quoted typography, zero gibberish or invented text.