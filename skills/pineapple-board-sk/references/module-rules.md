# 模块专用规则

把相关条目追加到三段式通用模板；只加载当前需要的模块，不要求每页包含全部模块。

| 模块 | 正面要求 | 负面要求 | 补充英文 |
|---|---|---|---|
| 调研数据 | 主题插图/图标 + 已定稿标题与结论短句直出（配 `VCK-01/04/08`）；精确统计图表/大表按策略 ② 留窗嵌回 | 假条形比例、假坐标、虚构引语 | supporting research illustrations with exact quoted headings, micro spec frame, window reserved for editable charts, no fabricated statistical proportions |
| 用户画像 | 用服装、工具、姿态说明角色；角色、痛点、需求按定稿原文用双引号直出（配 `VCK-01/03/04`）；按主辅权重制作；标记证据状态 | 虚构履历、刻板印象、重复完整旅程 | compact persona, clear role cues, exact quoted persona labels, micro spec grid, no invented biographical details |
| 用户旅程 | 阶段按确认顺序，简洁连续路径；行为/问题/机会行按定稿原文直出并对齐（配 `VCK-01/02/05/06`）；编号与重点阶段一致 | 断裂、错序、所有节点高亮、复杂漫画 | ordered stages, continuous path, simplified action cues, exact quoted stage texts, step ruler bar, critical stage emphasis |
| 故事板 | 连续人物产品与事件；起因、压力、冲突、后果、继续；变化镜头；每幕配文按定稿原文直出（配 `VCK-01/02/05/06`） | 每幕同姿势、身份漂移、未定稿对白与多余小字、提前虚构方案 | continuous scenario, same character and product, varied framing, cause and consequence, exact quoted captions only |
| 设计目标 | 研究收束为方向和范围；少量图形（配 `VCK-01/04/07`）；不提前说明未定结构 | 空泛口号、未验证性能承诺 | research-to-design synthesis, scoped objectives, 1px key-value matrix, no unverified claims |
| 产品展示 | 忠实于已确认形态、材质、比例；明确视角；场景说明尺度（配 `VCK-01/02/03/07`） | 擅自改设计、多余部件、随机品牌 | faithful product presentation, preserve geometry and materials, drafting reticles and callout anchors |
| 结构原理 | 依据结构资料选择爆炸/剖面/序列；连接与运动逻辑一致；标注按定稿原文直出（配 `VCK-01/02/03/04/07`） | 虚构连接、结构矛盾、随机尺寸 | reference-based structure illustration, consistent components and connections, chamfered detail loupe, exact quoted callout labels |
| 验证 | 区分已实施与计划；展示测试条件/装置；真实结果用工具排入 | 假曲线、计划冒充实测、对照条件不同 | clear test setup, controlled variables, no fabricated results |
| 文创系列 | 保持主题、文化原型与系列一致；包装、三视图相互对应 | 文化乱搭、错误原型、效果图冒充刀模 | coherent cultural series, faithful reference features, consistent packaging views |

## 专项核查
- 多选题说明基数及多选口径；百分比不要求总和100%。比例条必须与数字对应。
- 画像不根据插画给人物编造年龄、收入或引语。非目标人群问卷不能直接证明专业人群画像。
- 旅程是流程定位，故事板是具体事件；两者允许呼应，不重复完整信息。
- 爆炸图的装配逻辑、三视图的对应关系通过原设计校核；生成图不是工程验证。
- 新设计探索与已确认产品表达分开；用户只要求渲染时不要替其重新设计。

## 1.1 真实展板案例引出的专项检查
- **机械轮组**：参考实测CAD/STL/Rhino模型优先决定可核实的外形、分段轮缘、开孔和连接；效果图不能用来虚构遮挡机构。保持不同模块、不同视角轮组来自同一个可核实的设计版本；无法保证时标待核实。
- **装配与缓冲**：区分上承托面/下承载底盘/缓冲连接的位置关系；仅表现已确认的结构，禁止靠机械装饰填充空缺。爆炸图须能对应拆分前后，未知内部机构不能补为已确定机械方案。
- **故事板与旅程**：旅程说明过程阶段，故事板说明一个具体事件的因果；保留角色与物件连续性，用户没有确认的“成功越障”不能插入受阻画面。
- **科学动作序列**：把文献原图、模型演示、AI概念解释分别注明，严格遵循真实资料动作与条件；门槛凸起、地面缝隙、线缆槽等不得混为同一情境。
- **调研统计**：记录样本、有效样本、分母与多选基数；没有依据的数据、图表比例、百分比不能由生成模型补全。
- **文创与包装**：真实文化原型需可回查；盲盒、礼盒、角色三视图要有跨模块一致的确认形态，技术刀模由准确尺寸/结构工具制作，不能把效果图当成刀模。
- **局部替换**：已确认文字、数字、人物数量、故事顺序、装饰与画幅默认为冻结（除非当前任务明确改动）；比对原图，不以“整体更美观”接受非目标区变化。
参考图逐图权限见 `reference-control.md`，提示词分类见 `prompt-schema.md`。

## 2.1 两级模块化与防扭曲分层策略（v3.0.0 精确锁词带字直出 + ID-VCK + 策略 ②）
- **整块成品板块带字带组件直出（C01–C05）**：适用于头图与洞察总览（C01）、用户旅程/故事板（C02）、机械原理演示（C04）与透视局部放大（C05）；均须先备齐 `⑥-A` 独立资产并词条化定稿文案，再结合 `L2 视觉基因包`、`⑤ 视觉母版` 与 **≥4 类 `ID-VCK` 视觉组件** 合成完整 `⑥-B` 成品板块图，将主标题、模块头、引线短标与精简词条用英文双引号 `""` 锁词直出。
- **精装框架 + 原图精准嵌回（防扭曲策略 ②）**：遇到严禁变形的**真实测试性能曲线坐标数值、大段超长表格**（文字例外），以及**严苛尺寸工程三视图、多步精密实拍对比**（几何保真例外）时，由生图生成精装板块框架、编号大标题、`VCK` 标尺装饰（窗口外标题与标尺文字照常直出），核心实拍/三视图或真实矢量图表在第 ⑦ 步精确嵌回窗口。

## 2.2 文案工业化词条化与真实性边界（v3.0.0 新增）
- **长句压缩为词条（防糊字、防甩回 HTML）**：第 ② 步定稿文案时，必须主动将长段散文式描述压缩为 **键值规格表（`MATERIAL / MECHANISM / PROCESS`）**、**引线短词条（4–10 字）** 与 **步进标尺短语**，严禁把大段报告体文字塞进单张生图，更严禁借口字多把标题/标注甩给外层 HTML。
- **骨架组件 vs 事实绑定组件**：`VCK-07/08`（同心圆靶标、十字准星、CMYK 色条、图号）属装饰骨架可按规范直接布设；`VCK-01–06`（引线、规格矩阵、特写窗）属事实绑定组件，尚无实测数值时只填核实结构名、材料名或型号代号，严禁为填满表格而编造假尺寸或假百分比。
