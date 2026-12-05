#!/usr/bin/env node
/**
 * Generate a non-PPT, archetype-driven schema:2 board JSON scaffold for P01..P10.
 * Usage: node scripts/scaffold_archetype.mjs --archetype P01 --size A3-portrait --out board.json [--title "项目名称"]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SIZES = {
  'A3-portrait': { w: 297, h: 420 },
  'A3-landscape': { w: 420, h: 297 },
  'A1-portrait': { w: 594, h: 841 },
  'A1-landscape': { w: 841, h: 594 },
  'A2-portrait': { w: 420, h: 594 },
  'A2-landscape': { w: 594, h: 420 }
};

export const ARCHETYPES = {
  P01: '深浅双域破界型 (Split-Tone Breakthrough)',
  P02: '全出血暗调沉浸+双锚点交错型 (Full-Bleed Dark Dual-Anchor)',
  P03: '动态轨迹/弧线丝带串联型 (Kinetic Path / Ribbon Flow)',
  P04: '斜向对角/极大-极小反差型 (Diagonal & Macro-Micro Contrast)',
  P05: '战术非等宽模块栅格型 (Tactical Asymmetric Grid)',
  P06: '文创国风/主题图鉴叙事型 (Cultural & Illustrated Collage)',
  P07: '横版非对称压图穿插型 (Landscape Asymmetric Overlay)',
  P08: '瑞士编辑L型边栏/90°竖排字轨型 (Swiss Editorial L-Rail & Spine)',
  P09: '建筑纯白分析脊柱+满出血双翼型 (Analytical White Spine + Full-Bleed Wings)',
  P10: 'iF/红点极简编辑分栏+视觉证明链型 (iF/Red Dot Editorial Minimal)'
};

function r(v) { return +v.toFixed(1); }

export function createArchetypeProject({ archetype = 'P01', size = 'A3-portrait', title = '设计竞赛展板' } = {}) {
  const code = String(archetype).toUpperCase();
  if (!ARCHETYPES[code]) throw new Error(`Unknown archetype: ${archetype}. Expected P01..P10`);
  const dim = SIZES[size];
  if (!dim) throw new Error(`Unknown size: ${size}. Expected ${Object.keys(SIZES).join(', ')}`);

  const W = dim.w, H = dim.h;
  const s = W / 297; // typography & margin scale relative to A3 portrait width
  const m = r(18 * (Math.min(W, H) / 297));
  const nodes = [];
  const guides = [];
  let bg = '#F4F3EF';

  const add = (n) => { nodes.push({ visible: true, opacity: 1, rotation: 0, ...n }); };
  const gx = (pos) => guides.push({ id: `gx_${guides.length + 1}`, axis: 'x', position: r(pos) });
  const gy = (pos) => guides.push({ id: `gy_${guides.length + 1}`, axis: 'y', position: r(pos) });

  if (code === 'P01') {
    bg = '#F3F1EC';
    const splitY = H * 0.37;
    gx(m); gx(W * 0.62); gx(W - m); gy(splitY); gy(H * 0.64); gy(H * 0.84);
    add({ id: 'p01_dark_top', kind: 'rect', name: '上域暗调氛围区', x: 0, y: 0, w: W, h: r(splitY), color: '#141518', locked: true });
    add({ id: 'p01_spine_txt', kind: 'text', name: '90度竖排书脊元数据', x: r(-H * 0.14), y: r(H * 0.19), w: r(H * 0.3), h: r(8 * s), rotation: -90, text: `${title.toUpperCase()}  ·  COMPETITION BOARD  ·  ARCHETYPE P01`, fontSize: r(8.5 * s), color: '#A39E93', tracking: 1.5 });
    add({ id: 'p01_title', kind: 'text', name: '展示级主标题', x: m, y: r(14 * s), w: r(W * 0.44), h: r(34 * s), text: title, fontSize: r(48 * s), weight: 700, color: '#F4EFE6' });
    add({ id: 'p01_hero_zone', kind: 'roundrect', name: '跨界破出主视觉区(不可保留框)', x: r(W * 0.24), y: r(H * 0.14), w: r(W * 0.72), h: r(H * 0.28), color: '#C99B6D', opacity: 0.28, radius: 0 });
    add({ id: 'p01_mod_a', kind: 'rect', name: '非等宽左主图区(62%)', x: m, y: r(splitY + 28 * s), w: r((W - 2 * m) * 0.6), h: r(H * 0.16), color: '#D7D3CA' });
    add({ id: 'p01_mod_b', kind: 'rect', name: '非等宽右辅图区(38%)', x: r(m + (W - 2 * m) * 0.63), y: r(splitY + 28 * s), w: r((W - 2 * m) * 0.37), h: r(H * 0.12), color: '#C5C0B5' });
    add({ id: 'p01_strip_big', kind: 'rect', name: '纪实条带主帧(1大)', x: r(m + 42 * s), y: r(H * 0.65), w: r((W - 2 * m - 42 * s) * 0.56), h: r(H * 0.16), color: '#BDB7AC' });
    add({ id: 'p01_strip_sub', kind: 'rect', name: '纪实条带辅帧组(N小)', x: r(m + 44 * s + (W - 2 * m - 42 * s) * 0.56), y: r(H * 0.65), w: r((W - 2 * m - 42 * s) * 0.44 - 2 * s), h: r(H * 0.16), color: '#D4CFC5' });
    add({ id: 'p01_ortho_base', kind: 'line', name: '底部工程三视图基准线', x: m, y: r(H * 0.92), w: r(W - 2 * m), h: 0, stroke: '#5A554C', strokeWidth: 0.3, startMarker: 'tick', endMarker: 'tick' });
  } else if (code === 'P02') {
    bg = '#111316';
    gx(m); gx(W * 0.42); gx(W - m); gy(H * 0.44); gy(H * 0.78);
    add({ id: 'p02_top_env', kind: 'rect', name: '顶部全出血暗景渐隐区', x: 0, y: 0, w: W, h: r(H * 0.38), color: '#1E242B' });
    add({ id: 'p02_title', kind: 'text', name: '主标题区', x: m, y: r(14 * s), w: r(W * 0.44), h: r(32 * s), text: title, fontSize: r(48 * s), weight: 700, color: '#F2F4F7' });
    add({ id: 'p02_anchor1', kind: 'rect', name: '对角主锚点1(右上)', x: r(W * 0.38), y: r(H * 0.08), w: r(W * 0.58), h: r(H * 0.34), color: '#2F3A46' });
    add({ id: 'p02_anchor2', kind: 'rect', name: '对角主锚点2(左下)', x: m, y: r(H * 0.46), w: r(W * 0.54), h: r(H * 0.30), color: '#29323C' });
    add({ id: 'p02_detail_r', kind: 'rect', name: '右侧切角细节与反白线稿区', x: r(W * 0.58 + m * 0.4), y: r(H * 0.46), w: r(W * 0.34), h: r(H * 0.30), color: '#1D2229' });
    add({ id: 'p02_bottom_strip', kind: 'rect', name: '底部三视图反白线稿带', x: m, y: r(H * 0.81), w: r(W - 2 * m), h: r(H * 0.13), color: '#1A1E24' });
  } else if (code === 'P03') {
    bg = '#ECEAE4';
    gx(m); gx(W * 0.5); gx(W - m); gy(H * 0.42);
    add({ id: 'p03_ribbon', kind: 'polygon', name: '动态S型轨迹占位带', x: r(W * 0.08), y: r(H * 0.06), w: r(W * 0.84), h: r(H * 0.86), points: [[0.7, 0], [1, 0.08], [0.45, 0.52], [0.95, 0.92], [0.6, 1], [0.15, 0.55]], color: '#D8CFC2', opacity: 0.65 });
    add({ id: 'p03_title', kind: 'text', name: '主标题', x: m, y: r(14 * s), w: r(W * 0.48), h: r(32 * s), text: title, fontSize: r(48 * s), weight: 700, color: '#1D1D1B' });
    add({ id: 'p03_hero', kind: 'ellipse', name: '轨迹焦点主视觉区', x: r(W * 0.28), y: r(H * 0.18), w: r(W * 0.62), h: r(H * 0.28), color: '#C6B39A', opacity: 0.5 });
    add({ id: 'p03_step1', kind: 'rect', name: '轨迹挂接节点1', x: m, y: r(H * 0.48), w: r(W * 0.38), h: r(H * 0.14), color: '#CFCBC2' });
    add({ id: 'p03_step2', kind: 'rect', name: '轨迹挂接节点2', x: r(W * 0.54), y: r(H * 0.62), w: r(W * 0.38), h: r(H * 0.14), color: '#CFCBC2' });
    add({ id: 'p03_step3', kind: 'rect', name: '轨迹收束节点3', x: m, y: r(H * 0.78), w: r(W * 0.46), h: r(H * 0.13), color: '#C5C0B6' });
  } else if (code === 'P04') {
    bg = '#F2F0EB';
    gx(m); gx(W - m); gy(H * 0.58);
    add({ id: 'p04_title', kind: 'text', name: '左上紧凑标题', x: m, y: r(14 * s), w: r(W * 0.46), h: r(30 * s), text: title, fontSize: r(46 * s), weight: 700, color: '#1B1B19' });
    add({ id: 'p04_mega_hero', kind: 'rect', name: '极大主视觉区(占宽75%)', x: r(W * 0.14), y: r(H * 0.12), w: r(W * 0.78), h: r(H * 0.46), color: '#D3CEC4' });
    add({ id: 'p04_micro_1', kind: 'rect', name: '极小工艺细节1', x: m, y: r(H * 0.66), w: r(W * 0.22), h: r(H * 0.11), color: '#C6C1B7' });
    add({ id: 'p04_micro_2', kind: 'rect', name: '极小工艺细节2', x: r(m + W * 0.25), y: r(H * 0.66), w: r(W * 0.22), h: r(H * 0.11), color: '#C6C1B7' });
    add({ id: 'p04_micro_text', kind: 'rect', name: '右侧留白分析区', x: r(m + W * 0.52), y: r(H * 0.66), w: r(W * 0.36), h: r(H * 0.24), color: '#E4E0D8' });
  } else if (code === 'P05') {
    bg = '#15171A';
    gx(m); gx(W * 0.65); gx(W - m); gy(H * 0.44); gy(H * 0.72);
    add({ id: 'p05_title', kind: 'text', name: '战术标题区', x: m, y: r(12 * s), w: r(W * 0.58), h: r(28 * s), text: title, fontSize: r(46 * s), weight: 700, color: '#F0F2F5' });
    add({ id: 'p05_65', kind: 'rect', name: '65%主图模块', x: m, y: r(H * 0.14), w: r((W - 2 * m) * 0.64), h: r(H * 0.28), color: '#24282E', stroke: '#FF5A26', strokeWidth: 0.35 });
    add({ id: 'p05_35', kind: 'rect', name: '35%核心数据模块', x: r(m + (W - 2 * m) * 0.66), y: r(H * 0.14), w: r((W - 2 * m) * 0.34), h: r(H * 0.28), color: '#1E2227', stroke: '#3B424C', strokeWidth: 0.25 });
    add({ id: 'p05_30', kind: 'rect', name: '30%结构图模块', x: m, y: r(H * 0.45), w: r((W - 2 * m) * 0.32), h: r(H * 0.25), color: '#1E2227', stroke: '#3B424C', strokeWidth: 0.25 });
    add({ id: 'p05_70', kind: 'rect', name: '70%系统交互与场景模块', x: r(m + (W - 2 * m) * 0.34), y: r(H * 0.45), w: r((W - 2 * m) * 0.66), h: r(H * 0.25), color: '#24282E', stroke: '#3B424C', strokeWidth: 0.25 });
    add({ id: 'p05_bot', kind: 'rect', name: '底部技术标尺带', x: m, y: r(H * 0.73), w: r(W - 2 * m), h: r(H * 0.20), color: '#1B1E23' });
  } else if (code === 'P06') {
    bg = '#F6F1E7';
    gx(m); gx(W * 0.26); gx(W - m);
    add({ id: 'p06_vtitle', kind: 'text', name: '竖排国风主标题', x: r(W - m - 30 * s), y: r(18 * s), w: r(28 * s), h: r(H * 0.42), writingMode: 'vertical', text: title, fontSize: r(48 * s), weight: 700, color: '#2B211B' });
    add({ id: 'p06_top_row', kind: 'rect', name: '顶部轻盈阵列区', x: m, y: r(18 * s), w: r(W * 0.62), h: r(H * 0.14), color: '#E6DCCD' });
    add({ id: 'p06_center', kind: 'rect', name: '中部叠层图鉴核心区', x: r(W * 0.12), y: r(H * 0.24), w: r(W * 0.66), h: r(H * 0.44), color: '#DDD1BF' });
    add({ id: 'p06_bottom', kind: 'rect', name: '底部衍生应用与色卡带', x: m, y: r(H * 0.74), w: r(W - 2 * m), h: r(H * 0.18), color: '#EAE1D2' });
  } else if (code === 'P07') {
    bg = '#16181C';
    gx(m); gx(W * 0.62); gx(W - m); gy(H * 0.72);
    add({ id: 'p07_bg_type', kind: 'text', name: '底层超大展示标题(被主体局部遮挡)', x: m, y: r(12 * s), w: r(W * 0.85), h: r(50 * s), text: title.toUpperCase(), fontSize: r(56 * s), weight: 700, color: '#E86C3A', opacity: 0.9 });
    add({ id: 'p07_hero_overlay', kind: 'rect', name: '65%主视觉压图区(压在标题前方)', x: r(W * 0.28), y: r(H * 0.08), w: r(W * 0.66), h: r(H * 0.62), color: '#39404A', opacity: 0.88 });
    add({ id: 'p07_left_copy', kind: 'rect', name: '左侧35%窄排字区', x: m, y: r(H * 0.36), w: r(W * 0.22), h: r(H * 0.30), color: '#22262C' });
    add({ id: 'p07_bottom_strip', kind: 'rect', name: '底部24%草图与微距信息带', x: m, y: r(H * 0.74), w: r(W - 2 * m), h: r(H * 0.20), color: '#20242A' });
  } else if (code === 'P08') {
    bg = '#FFFFFF';
    const railW = W * 0.17, topH = H * 0.12;
    gx(railW); gy(topH);
    add({ id: 'p08_l_left', kind: 'rect', name: '瑞士L型左竖边栏', x: 0, y: 0, w: r(railW), h: H, color: '#F0DF35' });
    add({ id: 'p08_l_top', kind: 'rect', name: '瑞士L型顶横边栏', x: 0, y: 0, w: W, h: r(topH), color: '#F0DF35' });
    add({ id: 'p08_spine', kind: 'text', name: '90度竖排书脊元数据', x: r(-H * 0.2), y: r(H * 0.52), w: r(H * 0.55), h: r(8 * s), rotation: -90, text: `${title.toUpperCase()}  ·  SWISS GRID EXHIBITION  ·  2026`, fontSize: r(9.5 * s), weight: 600, color: '#111111', tracking: 1.4 });
    add({ id: 'p08_title', kind: 'text', name: '顶栏极简大字', x: r(railW + 8 * s), y: r(6 * s), w: r(W - railW - 16 * s), h: r(topH - 8 * s), text: title, fontSize: r(46 * s), weight: 700, color: '#111111' });
    add({ id: 'p08_inner_field', kind: 'rect', name: '内部0px视窗主视觉域', x: r(railW), y: r(topH), w: r(W - railW), h: r(H - topH), color: '#191919' });
  } else if (code === 'P09') {
    bg = '#FFFFFF';
    const col1 = W * 0.37, spineW = W * 0.24, g = 1.2;
    gx(col1); gx(col1 + spineW);
    add({ id: 'p09_left_top', kind: 'rect', name: '左翼满出血渲染1', x: 0, y: 0, w: r(col1 - g), h: r(H * 0.52), color: '#3B2828' });
    add({ id: 'p09_left_bot', kind: 'rect', name: '左翼满出血渲染2', x: 0, y: r(H * 0.52 + g), w: r(col1 - g), h: r(H * 0.48 - g), color: '#2B3A33' });
    add({ id: 'p09_spine_title', kind: 'text', name: '纯白分析脊柱·标题', x: r(col1 + 6 * s), y: r(12 * s), w: r(spineW - 12 * s), h: r(24 * s), text: title, fontSize: r(28 * s), weight: 700, color: '#181818' });
    add({ id: 'p09_spine_plan', kind: 'rect', name: '纯白分析脊柱·平剖线稿区', x: r(col1 + 6 * s), y: r(H * 0.36), w: r(spineW - 12 * s), h: r(H * 0.58), color: '#F2F2F0', stroke: '#222222', strokeWidth: 0.2 });
    add({ id: 'p09_right_hero', kind: 'rect', name: '右翼满出血大鸟瞰', x: r(col1 + spineW + g), y: 0, w: r(W - col1 - spineW - g), h: r(H * 0.66), color: '#4A2E2E' });
    add({ id: 'p09_right_bot', kind: 'rect', name: '右翼满出血局部研究', x: r(col1 + spineW + g), y: r(H * 0.66 + g), w: r(W - col1 - spineW - g), h: r(H * 0.34 - g), color: '#2F3438' });
  } else if (code === 'P10') {
    bg = '#F6F5F0';
    const splitX = W >= H ? W * 0.54 : W * 0.58;
    gx(m); gx(splitX); gx(W - m);
    add({ id: 'p10_proof_1', kind: 'rect', name: '视觉证明1·轮廓主图(0px直角)', x: m, y: m, w: r(splitX - m - 8 * s), h: r(H * 0.38), color: '#E4E2DA' });
    add({ id: 'p10_proof_2', kind: 'rect', name: '视觉证明2·材质微距', x: m, y: r(m + H * 0.38 + 2.5), w: r((splitX - m - 8 * s) * 0.49), h: r(H * 0.24), color: '#DDDAD0' });
    add({ id: 'p10_proof_3', kind: 'rect', name: '视觉证明3·透视拆解', x: r(m + (splitX - m - 8 * s) * 0.51), y: r(m + H * 0.38 + 2.5), w: r((splitX - m - 8 * s) * 0.49), h: r(H * 0.24), color: '#D3CFC4' });
    add({ id: 'p10_proof_4', kind: 'rect', name: '视觉证明4·实景环境', x: m, y: r(m + H * 0.62 + 5), w: r(splitX - m - 8 * s), h: r(H - 2 * m - H * 0.62 - 5), color: '#CBC7BC' });
    add({ id: 'p10_title_bold', kind: 'text', name: '粗体产品名', x: r(splitX + 4 * s), y: m, w: r(W - splitX - m - 4 * s), h: r(22 * s), text: title, fontSize: r(44 * (Math.min(W, H) / 297)), weight: 700, color: '#141413' });
    add({ id: 'p10_title_light', kind: 'text', name: '细体品类副题', x: r(splitX + 4 * s), y: r(m + 24 * (Math.min(W, H) / 297)), w: r(W - splitX - m - 4 * s), h: r(14 * s), text: 'Industrial Design Concept', fontSize: r(20 * (Math.min(W, H) / 297)), weight: 400, color: '#4B4A46' });
    add({ id: 'p10_rule_1', kind: 'line', name: '1px极细规格分隔线', x: r(splitX + 4 * s), y: r(H * 0.52), w: r(W - splitX - m - 4 * s), h: 0, stroke: '#CBC8C0', strokeWidth: 0.28 });
    add({ id: 'p10_tag', kind: 'text', name: '0px直角细线标签', x: r(splitX + 4 * s), y: r(H * 0.56), w: r(52 * s), h: r(9 * s), text: 'Product Design', fontSize: r(10.5 * (Math.min(W, H) / 297)), align: 'center', color: '#222220', bgStroke: '#222220', bgStrokeWidth: 0.25, bgRadius: 0, padding: 1.5 });
  }

  return {
    schema: 2,
    id: `scaffold-${code.toLowerCase()}`,
    title: `${title} (${code})`,
    activePageId: 'page-1',
    meta: {
      archetype: code,
      archetypeName: ARCHETYPES[code],
      size,
      antiPptChecklist: {
        noThreeEqualHorizontalShelves: true,
        noEqual2x2RoundedCards: true,
        heroToSecondaryAreaRatioMin2_5: true,
        noAntSizedTypography: true,
        modularImageGenRequired: true
      }
    },
    pages: [
      {
        id: 'page-1',
        title: `${code} 布局骨架`,
        width: W,
        height: H,
        background: bg,
        guides,
        nodes
      }
    ]
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const get = (flag, def) => {
    const idx = args.indexOf(flag);
    return idx >= 0 && args[idx + 1] ? args[idx + 1] : def;
  };
  const archetype = get('--archetype', 'P01');
  const size = get('--size', archetype === 'P07' || archetype === 'P09' ? 'A3-landscape' : 'A3-portrait');
  const title = get('--title', '设计竞赛展板');
  const out = get('--out', `${archetype}_${size}.json`);

  const project = createArchetypeProject({ archetype, size, title });
  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(project, null, 2), 'utf8');
  console.log(`Scaffolded ${archetype} (${size}) -> ${out} [${project.pages[0].nodes.length} nodes]`);
}