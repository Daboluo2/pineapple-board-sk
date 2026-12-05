#!/usr/bin/env node
/**
 * Validate a board model (v1 single-page or v2 multi-page) and build a 100% self-contained HTML editor.
 * Usage: node scripts/build_editor.mjs <project.json> <output.html>
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const KINDS = new Set([
  'text', 'image', 'rect', 'roundrect', 'ellipse',
  'triangle', 'diamond', 'polygon', 'line', 'arrow'
]);
const ID_RE = /^[A-Za-z0-9_-]+$/;
const isNum = v => typeof v === 'number' && Number.isFinite(v);
const isEmbeddedImg = v => typeof v === 'string' && v.startsWith('data:image/');

function requireCond(cond, msg) {
  if (!cond) throw new Error(msg);
}

function validatePageNodes(page) {
  requireCond(page && typeof page === 'object', 'Page must be an object');
  requireCond(typeof page.id === 'string' && page.id.length > 0, 'Missing page id');
  requireCond(isNum(page.width) && page.width >= 50 && isNum(page.height) && page.height >= 50, 'Page dimensions must be finite and >= 50 mm');
  requireCond(Array.isArray(page.nodes), 'Missing nodes array');

  const ids = new Set();
  for (const n of page.nodes) {
    requireCond(n && typeof n === 'object', 'Node must be an object');
    requireCond(typeof n.id === 'string' && ID_RE.test(n.id) && !ids.has(n.id), `Invalid or duplicate node id: ${n?.id}`);
    ids.add(n.id);
  }
  for (let i = 0; i < page.nodes.length; i++) {
    const n = page.nodes[i];
    const prefix = `Element ${i + 1} (${n.id}): `;
    if (n.parentId) {
      requireCond(ids.has(n.parentId), `${prefix}unknown parentId ${n.parentId}`);
    }
    if (n.kind === 'group') continue;
    requireCond(KINDS.has(n.kind), `${prefix}unknown kind ${n.kind}`);
    requireCond(['x', 'y', 'w', 'h'].every(k => isNum(n[k])), `${prefix}invalid geometry`);
    requireCond(
      (n.kind === 'line' || n.kind === 'arrow')
        ? (n.w >= 0 && n.h >= 0 && (n.w > 0 || n.h > 0))
        : (n.w > 0 && n.h > 0),
      `${prefix}invalid size`
    );
    for (const k of ['rotation', 'opacity', 'strokeWidth', 'radius', 'weight', 'fadeSize', 'chamferSize', 'slantOffset']) {
      if (n[k] !== undefined) requireCond(isNum(n[k]), `${prefix}invalid ${k}`);
    }
    if (n.opacity !== undefined) requireCond(n.opacity >= 0 && n.opacity <= 1, `${prefix}opacity must be 0-1`);
    if (n.strokeWidth !== undefined) requireCond(n.strokeWidth >= 0, `${prefix}negative strokeWidth`);
    if (n.radius !== undefined) requireCond(n.radius >= 0, `${prefix}negative radius`);
    if (n.kind === 'text') {
      requireCond(typeof n.text === 'string', `${prefix}missing text`);
      requireCond(isNum(n.fontSize) && n.fontSize > 0, `${prefix}invalid fontSize`);
      requireCond(isNum(n.leading ?? 1.3) && (n.leading ?? 1.3) > 0, `${prefix}invalid leading`);
    }
    if (n.kind === 'image') {
      requireCond(isEmbeddedImg(n.src), `${prefix}embed image data URI first`);
      requireCond(['contain', 'cover'].includes(n.fit ?? 'contain'), `${prefix}invalid image fit`);
      if (n.clipPoints !== undefined) {
        requireCond(
          Array.isArray(n.clipPoints) && n.clipPoints.length >= 3 &&
          n.clipPoints.every(p => Array.isArray(p) && p.length === 2 && isNum(p[0]) && isNum(p[1])),
          `${prefix}invalid clipPoints`
        );
      }
    }
    if (n.points !== undefined) {
      requireCond(
        Array.isArray(n.points) && n.points.length >= 3 && n.points.length <= 100 &&
        n.points.every(p => Array.isArray(p) && p.length === 2 && isNum(p[0]) && isNum(p[1])),
        `${prefix}invalid polygon points`
      );
    }
  }
}

export function validateProject(project) {
  requireCond(project && typeof project === 'object', 'Project must be an object');
  requireCond(typeof project.id === 'string' && project.id.length > 0, 'Missing project id');
  requireCond(typeof project.title === 'string', 'Missing project title');
  if (Array.isArray(project.pages)) {
    requireCond(project.pages.length > 0, 'Missing pages');
    const pageIds = new Set();
    let count = 0;
    for (const p of project.pages) {
      requireCond(!pageIds.has(p?.id), `Duplicate page id: ${p?.id}`);
      pageIds.add(p.id);
      validatePageNodes(p);
      count += p.nodes.filter(n => n.kind !== 'group').length;
    }
    requireCond(pageIds.has(project.activePageId), 'Invalid activePageId');
    return count;
  }
  validatePageNodes({ ...project, id: project.id });
  return project.nodes.length;
}

export function auditBoard(project) {
  const pages = Array.isArray(project.pages) ? project.pages : [{ ...project, id: project.id || 'p1' }];
  const errors = [];
  const isMinimalEditorial = /^(P08|P09|P10)$/i.test(project.meta?.archetype || '');

  for (const p of pages) {
    const scale = Math.min(p.width, p.height) / 297;
    const minBody = +(9.5 * scale).toFixed(1);
    const minSpine = +(8.0 * scale).toFixed(1);
    const minHero = +(44 * scale).toFixed(1);
    const minSection = +(16 * scale).toFixed(1);
    const allNodes = p.nodes || [];
    const textNodes = allNodes.filter(n => n.kind === 'text');
    const imgNodes = allNodes.filter(n => n.kind === 'image');
    const pageArea = p.width * p.height;

    const hasArtHero = imgNodes.some(n => /主标题|art[-_ ]?title|hero[-_ ]?title|C01/i.test(n.name || n.id || ''));
    const hasArtSub = imgNodes.some(n => /小标题|章节|模块标题|section[-_ ]?title|sub[-_ ]?title|C0[2-5]/i.test(n.name || n.id || ''));

    // Dim 1 & 2: Body floor, spine floor, section header floor
    let maxPt = 0;
    const bodyPts = [];
    const secPts = [];
    for (const t of textNodes) {
      if (t.fontSize > maxPt) maxPt = t.fontSize;
      const isSpine = Math.abs(t.rotation || 0) === 90 || t.writingMode === 'vertical';
      const label = `${t.name || ''} ${t.id || ''}`;
      const txt = String(t.text || '').trim();
      const isTinyBadge = t.w <= 10 && t.h <= 10;
      const isSectionHeader = !isSpine && !isTinyBadge && txt.length <= 48 &&
        (/章节|模块标题|section|heading|fig\.?/i.test(label) || /^(0[1-9]|FIG\.?\s*0?[1-9])\b/i.test(txt)) &&
        !/主标题|hero|图注|说明|caption/i.test(label);

      if (isSpine) {
        if (t.fontSize < minSpine) {
          errors.push(`[TYPOGRAPHY ERROR] Page "${p.id}" spine "${t.name || t.id}" is ${t.fontSize}pt (< ${minSpine}pt spine floor)`);
        }
      } else if (t.fontSize < minBody) {
        errors.push(`[TYPOGRAPHY ERROR] Page "${p.id}" node "${t.name || t.id}" is ${t.fontSize}pt (< ${minBody}pt ant-text floor)`);
      }

      if (isSectionHeader) {
        secPts.push(t.fontSize);
        if (!hasArtSub && t.fontSize < minSection) {
          errors.push(`[SECTION HEADER ERROR] Page "${p.id}" section header "${t.name || t.id}" is ${t.fontSize}pt (< ${minSection}pt floor)`);
        }
      } else if (!isSpine && !isTinyBadge && t.fontSize < 15 * scale) {
        bodyPts.push(t.fontSize);
      }
    }

    // Dim 3: Hero floor & 4.5:2:1 hierarchy ratio
    if (!hasArtHero && textNodes.length > 0 && maxPt < minHero) {
      errors.push(`[HERO FLOOR ERROR] Page "${p.id}" max text is ${maxPt}pt (< ${minHero}pt poster hero floor and no art-title/C01 plate found)`);
    }
    if (bodyPts.length > 0) {
      bodyPts.sort((a, b) => a - b);
      const medianBody = bodyPts[Math.floor(bodyPts.length / 2)];
      if (!hasArtHero && maxPt / medianBody < 4.0) {
        errors.push(`[HIERARCHY RATIO ERROR] Page "${p.id}" hero:body ratio is ${(maxPt / medianBody).toFixed(2)}:1 (< 4.0:1)`);
      }
      if (!hasArtSub && secPts.length > 0) {
        const minSec = Math.min(...secPts);
        if (minSec / medianBody < 1.5) {
          errors.push(`[HIERARCHY RATIO ERROR] Page "${p.id}" section:body ratio is ${(minSec / medianBody).toFixed(2)}:1 (< 1.5:1)`);
        }
      }
    }

    // Dim 4: Visual density & dead-void flat solid rectangles
    const imgArea = imgNodes.reduce((acc, n) => acc + n.w * n.h, 0);
    const imgRatio = imgArea / pageArea;
    const minImgRatio = isMinimalEditorial ? 0.25 : 0.65;
    if (imgRatio < minImgRatio) {
      errors.push(`[VISUAL DENSITY ERROR] Page "${p.id}" image/plate coverage is ${(imgRatio * 100).toFixed(1)}% (< ${Math.round(minImgRatio * 100)}% minimum for ${isMinimalEditorial ? 'minimal editorial' : 'v3.0 composed-plate'} boards)`);
    }
    if (!isMinimalEditorial) {
      for (const r of allNodes.filter(n => n.kind === 'rect' && !n.gradient)) {
        const rArea = r.w * r.h;
        if (rArea / pageArea >= 0.30) {
          const covered = imgNodes.some(im => {
            const ox = Math.max(0, Math.min(r.x + r.w, im.x + im.w) - Math.max(r.x, im.x));
            const oy = Math.max(0, Math.min(r.y + r.h, im.y + im.h) - Math.max(r.y, im.y));
            return (ox * oy) / rArea >= 0.50;
          });
          if (!covered) {
            errors.push(`[DEAD VOID ERROR] Page "${p.id}" solid flat rect "${r.name || r.id}" covers ${((rArea / pageArea) * 100).toFixed(1)}% (>= 30%) without master/plate imagery`);
          }
        }
      }
      // Dim 5: Anti-decoupled HTML text guard (P01-P07 must bake titles/callouts/specs into plates)
      const nonSpineTexts = textNodes.filter(t => !(Math.abs(t.rotation || 0) === 90 || t.writingMode === 'vertical'));
      if (nonSpineTexts.length > 6) {
        errors.push(`[DECOUPLED HTML TEXT ERROR] Page "${p.id}" has ${nonSpineTexts.length} non-spine HTML text nodes (> 6 max for P01-P07; render titles/callouts/specs inside C01-C05 plates instead of decoupling to HTML)`);
      }
    }
  }
  return errors;
}

export const auditTypography = auditBoard;

export function buildEditor(project, outputPath, { strict = false } = {}) {
  const count = validateProject(project);
  const issues = auditBoard(project);
  for (const w of issues) console.warn(strict ? w : w.replace('ERROR]', 'AUDIT WARNING]'));
  if (strict && issues.length > 0) {
    throw new Error(`Strict 4D board audit failed with ${issues.length} issue(s):\n${issues.join('\n')}`);
  }
  const assetsDir = path.resolve(__dirname, '..', 'assets');
  const shell = fs.readFileSync(path.join(assetsDir, 'editor-shell.html'), 'utf8');
  const css = fs.readFileSync(path.join(assetsDir, 'editor.css'), 'utf8');
  const js = fs.readFileSync(path.join(assetsDir, 'editor.js'), 'utf8');

  const safeJson = JSON.stringify(project).replace(/</g, '\\u003c');
  const html = shell
    .replace('<link rel="stylesheet" href="editor.css">', `<style>${css}</style>`)
    .replace('<script src="editor.js"></script>', `<script>${js}</script>`)
    .replace('__BOARD_PROJECT__', safeJson);

  fs.mkdirSync(path.dirname(path.resolve(outputPath)), { recursive: true });
  fs.writeFileSync(outputPath, html, 'utf8');
  return count;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const strict = args.includes('--strict');
  const positional = args.filter(a => a !== '--strict');
  if (positional.length < 2) {
    console.error('Usage: node scripts/build_editor.mjs <project.json> <output.html> [--strict]');
    process.exit(2);
  }
  try {
    const project = JSON.parse(fs.readFileSync(positional[0], 'utf8'));
    const count = buildEditor(project, positional[1], { strict });
    console.log(`Created editor: ${count} editable elements -> ${positional[1]}`);
  } catch (err) {
    console.error(`Invalid board project: ${err.message}`);
    process.exit(2);
  }
}