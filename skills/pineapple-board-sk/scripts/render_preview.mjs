#!/usr/bin/env node
/**
 * Render a clean, borderless board PNG preview from a built editor HTML or board JSON
 * using local Chrome or Edge headless mode, so Antigravity can visually inspect the output via read_file.
 * Usage: node scripts/render_preview.mjs <board.html|project.json> <output.png> [--width 1188] [--scale 2] [--page 0]
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function findBrowser() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('No headless Chromium browser (Chrome/Edge) found');
}

function loadProject(inputPath) {
  const raw = fs.readFileSync(inputPath, 'utf8');
  if (inputPath.toLowerCase().endsWith('.json')) {
    return JSON.parse(raw);
  }
  const m = raw.match(/<script[^>]*id="projectData"[^>]*>([\s\S]*?)<\/script>/i);
  if (!m) throw new Error('Could not find #projectData JSON inside HTML');
  return JSON.parse(m[1]);
}

function main() {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.error('Usage: node scripts/render_preview.mjs <board.html|project.json> <output.png> [--width 1188] [--scale 1] [--page 0]');
    process.exit(2);
  }
  const inputPath = path.resolve(args[0]);
  const outputPath = path.resolve(args[1]);
  const get = (flag, def) => {
    const idx = args.indexOf(flag);
    return idx >= 0 && args[idx + 1] ? Number(args[idx + 1]) : def;
  };
  const targetWidth = get('--width', 1188);
  const scale = get('--scale', 1);
  const pageIdx = get('--page', 0);

  const project = loadProject(inputPath);
  const pg = Array.isArray(project.pages) ? (project.pages[pageIdx] || project.pages[0]) : {
    id: 'p1', title: project.title || 'Board', width: project.width, height: project.height,
    background: project.background || '#ffffff', nodes: project.nodes || []
  };
  const normalizedProject = Array.isArray(project.pages)
    ? { ...project, activePageId: pg.id }
    : { schema: 2, id: project.id || 'p', title: project.title || 'Board', fontCss: project.fontCss || '', fontFamily: project.fontFamily || '', activePageId: 'p1', pages: [pg] };

  const targetHeight = Math.round(targetWidth * (pg.height / pg.width));
  const editorJs = fs.readFileSync(path.resolve(__dirname, '..', 'assets', 'editor.js'), 'utf8');
  // Create a clean headless preview HTML that reuses the exact SVG artwork() renderer from editor.js without editor chrome
  const previewHtml = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><style>
html,body{margin:0;padding:0;width:100vw;height:100vh;overflow:hidden;background:${pg.background || '#fff'};}
#viewport{position:fixed;inset:0;width:100vw;height:100vh;margin:0;padding:0;overflow:hidden;}
#paper{position:fixed!important;left:0!important;top:0!important;width:100vw!important;height:100vh!important;transform:none!important;margin:0!important;padding:0!important;}
#paper svg{width:100%!important;height:100%!important;display:block;}
.ui-hidden,#guideLayer,#gridLayer,#selectionLayer{display:none!important;}
</style></head><body>
<div class="ui-hidden">
<div id="tabs"></div><div id="tools"></div><div id="toolTitle"></div><div id="toolOptions"></div><div id="contextFields"></div>
<input id="cx"><input id="cy"><input id="cw"><input id="ch"><input id="cr"><button id="ratioLock"></button><input id="snap" type="checkbox"><button id="gridButton"></button>
<svg id="rulerX"></svg><svg id="rulerY"></svg><div id="canvasHint"></div><textarea id="inlineText" hidden></textarea>
<div id="propertyTitle"></div><div id="properties"></div><div id="layerCount"></div><input id="layerSearch"><div id="layerList"></div>
<button id="undo"></button><button id="redo"></button><button id="zoomLabel"></button><div id="dimensions"></div><div id="status"></div><div id="selectionInfo"></div>
<input id="imageFile"><input id="projectFile"><input id="foregroundPicker"><dialog id="modal"><div id="dialogTitle"></div><div id="dialogBody"></div><div id="dialogActions"></div></dialog><div id="printArea"></div>
</div>
<div id="viewport"><div id="paper"><svg id="board" xmlns="http://www.w3.org/2000/svg"></svg></div></div>
<script id="projectData" type="application/json">${JSON.stringify(normalizedProject).replace(/</g, '\\u003c')}</script>
<script>${editorJs}</script>
</body></html>`;

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pineapple-render-'));
  const tmpHtml = path.join(tmpDir, 'preview.html');
  fs.writeFileSync(tmpHtml, previewHtml, 'utf8');
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });

  const browser = findBrowser();
  const fileUrl = 'file:///' + tmpHtml.replace(/\\/g, '/');
  try {
    execFileSync(browser, [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--hide-scrollbars',
      `--window-size=${targetWidth},${targetHeight}`,
      `--force-device-scale-factor=${scale}`,
      `--screenshot=${outputPath}`,
      fileUrl
    ], { stdio: 'pipe', timeout: 30000 });
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  const stat = fs.statSync(outputPath);
  console.log(`Rendered preview (${targetWidth * scale}x${targetHeight * scale}px, ${Math.round(stat.size / 1024)} KB) -> ${outputPath}`);
}

main();