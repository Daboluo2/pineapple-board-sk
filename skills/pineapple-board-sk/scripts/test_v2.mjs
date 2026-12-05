#!/usr/bin/env node
/**
 * Automated verification suite for pineapple-board-sk v3.0.0:
 * 1. Scaffolds all 10 archetypes (P01..P10) and builds self-contained HTML
 * 2. Verifies zero external CSS/JS dependencies & valid embedded projectData
 * 3. Verifies backward compatibility with legacy v1 single-page JSON
 * 4. Negative --strict tests: catches ant-text, weak section header, bad hierarchy ratio, dead-void rect, <65% image coverage, and >6 decoupled HTML text nodes on P01-P07
 * 5. Positive --strict tests: compliant v3.0.0 composed-plate board (>=65% coverage, <=6 HTML text) + P10 minimal editorial exemption (>=25% coverage, unlimited HTML text)
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createArchetypeProject, ARCHETYPES } from './scaffold_archetype.mjs';
import { buildEditor } from './build_editor.mjs';

const DUMMY_PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pineapple-v21-test-'));

try {
  // 1. All 10 archetypes (draft scaffold build)
  for (const code of Object.keys(ARCHETYPES)) {
    const size = (code === 'P07' || code === 'P09') ? 'A3-landscape' : 'A3-portrait';
    const proj = createArchetypeProject({ archetype: code, size, title: `Test ${code}` });
    const outHtml = path.join(tmpDir, `${code}.html`);
    const count = buildEditor(proj, outHtml);
    assert.ok(count >= 4, `${code} should have >=4 elements`);
    const html = fs.readFileSync(outHtml, 'utf8');
    assert.ok(!html.includes('href="editor.css"'), `${code} must inline CSS`);
    assert.ok(!html.includes('src="editor.js"'), `${code} must inline JS`);
    assert.ok(html.includes('id="projectData"'), `${code} must embed projectData`);
    console.log(`[PASS] ${code} (${size}) -> ${count} elements`);
  }

  // 2. Legacy v1 single-page JSON compatibility
  const legacyV1 = {
    id: 'legacy-v1-test',
    title: 'Legacy V1 Board',
    width: 420,
    height: 297,
    background: '#ffffff',
    nodes: [
      { id: 't1', kind: 'text', name: 'Title', x: 20, y: 20, w: 120, h: 20, text: 'Legacy', fontSize: 20 },
      { id: 'r1', kind: 'rect', name: 'Accent', x: 20, y: 50, w: 80, h: 40, color: '#223344' }
    ]
  };
  const v1Count = buildEditor(legacyV1, path.join(tmpDir, 'legacy_v1.html'));
  assert.equal(v1Count, 2);
  console.log('[PASS] Legacy v1 single-page JSON compatibility');

  // 3. Negative --strict test (MUST fail on all 4 audit dimensions)
  const badBoard = {
    schema: 2,
    id: 'bad-strict-board',
    title: 'Bad Board',
    activePageId: 'p1',
    pages: [{
      id: 'p1', title: 'Bad', width: 297, height: 420, background: '#ffffff',
      nodes: [
        { id: 'bg', kind: 'rect', name: 'DeadVoid', x: 0, y: 0, w: 297, h: 220, color: '#111111' },
        { id: 'h1', kind: 'text', name: '主标题', x: 20, y: 20, w: 150, h: 20, text: 'Too Small Hero', fontSize: 24 },
        { id: 's1', kind: 'text', name: '模块标题01', x: 20, y: 60, w: 120, h: 12, text: '01 / Weak Section', fontSize: 8.2 },
        { id: 'b1', kind: 'text', name: '正文', x: 20, y: 90, w: 120, h: 15, text: 'Ant-sized body text', fontSize: 7.0 }
      ]
    }]
  };
  const badOut = path.join(tmpDir, 'bad_strict.html');
  assert.throws(
    () => buildEditor(badBoard, badOut, { strict: true }),
    (err) => {
      const m = err.message;
      assert.ok(m.includes('TYPOGRAPHY ERROR'), 'must catch ant-sized body');
      assert.ok(m.includes('SECTION HEADER ERROR'), 'must catch weak section header');
      assert.ok(m.includes('HERO FLOOR ERROR'), 'must catch weak hero title');
      assert.ok(m.includes('HIERARCHY RATIO ERROR'), 'must catch weak hierarchy ratio');
      assert.ok(m.includes('VISUAL DENSITY ERROR'), 'must catch <25% image coverage');
      assert.ok(m.includes('DEAD VOID ERROR'), 'must catch >=30% dead-void solid rect');
      return true;
    }
  );
  assert.ok(!fs.existsSync(badOut), 'strict failure must NOT write HTML file');
  console.log('[PASS] Negative --strict 4D audit blocked all 6 violations cleanly');

  // 3B. Negative --strict test (v3.0.0 Anti-decoupled HTML text & 65% density on P01)
  const decoupledBoard = {
    schema: 2,
    id: 'decoupled-strict-board',
    title: 'Decoupled HTML Board',
    activePageId: 'p1',
    meta: { archetype: 'P01' },
    pages: [{
      id: 'p1', title: 'Decoupled', width: 297, height: 420, background: '#F3F1EC',
      nodes: [
        { id: 'img_only', kind: 'image', name: 'Bare Hero', x: 18, y: 18, w: 261, h: 190, src: DUMMY_PNG, fit: 'cover' },
        { id: 't_hero', kind: 'text', name: '主标题', x: 18, y: 215, w: 200, h: 25, text: 'Bare Hero', fontSize: 48, weight: 700 },
        { id: 't_s1', kind: 'text', name: '模块标题01', x: 18, y: 245, w: 120, h: 12, text: '01 / Part', fontSize: 18, weight: 700 },
        { id: 't_b1', kind: 'text', name: 'b1', x: 18, y: 265, w: 120, h: 15, text: 'Copy 1', fontSize: 10.5 },
        { id: 't_b2', kind: 'text', name: 'b2', x: 18, y: 285, w: 120, h: 15, text: 'Copy 2', fontSize: 10.5 },
        { id: 't_b3', kind: 'text', name: 'b3', x: 18, y: 305, w: 120, h: 15, text: 'Copy 3', fontSize: 10.5 },
        { id: 't_b4', kind: 'text', name: 'b4', x: 18, y: 325, w: 120, h: 15, text: 'Copy 4', fontSize: 10.5 },
        { id: 't_b5', kind: 'text', name: 'b5', x: 18, y: 345, w: 120, h: 15, text: 'Copy 5', fontSize: 10.5 },
        { id: 't_b6', kind: 'text', name: 'b6', x: 18, y: 365, w: 120, h: 15, text: 'Copy 6', fontSize: 10.5 }
      ]
    }]
  };
  const decoupledOut = path.join(tmpDir, 'decoupled_strict.html');
  assert.throws(
    () => buildEditor(decoupledBoard, decoupledOut, { strict: true }),
    (err) => {
      const m = err.message;
      assert.ok(m.includes('VISUAL DENSITY ERROR') && m.includes('65%'), 'must catch <65% coverage on P01');
      assert.ok(m.includes('DECOUPLED HTML TEXT ERROR'), 'must catch >6 non-spine HTML text nodes on P01');
      return true;
    }
  );
  console.log('[PASS] Negative --strict v3.0.0 blocked decoupled HTML text & <65% coverage cleanly');

  // 4. Positive --strict test (Compliant v3.0.0 Composed Plate board, >=65% coverage, <=6 HTML text)
  const goodBoard = {
    schema: 2,
    id: 'good-strict-board',
    title: 'Good v3.0 Board',
    activePageId: 'p1',
    meta: { archetype: 'P01' },
    pages: [{
      id: 'p1', title: 'Good', width: 297, height: 420, background: '#F3F1EC',
      nodes: [
        { id: 'c01_plate', kind: 'image', name: 'C01 头图与洞察成品板块', x: 0, y: 0, w: 297, h: 165, src: DUMMY_PNG, fit: 'cover' },
        { id: 'c03_plate', kind: 'image', name: 'C03 工艺序列成品板块', x: 18, y: 175, w: 261, h: 120, src: DUMMY_PNG, fit: 'cover' },
        { id: 'c05_plate', kind: 'image', name: 'C05 局部放大与力流透视成品板块', x: 18, y: 300, w: 261, h: 105, src: DUMMY_PNG, fit: 'cover' },
        { id: 'hero_t', kind: 'text', name: '主标题', x: 18, y: 20, w: 140, h: 30, text: '流线塑形', fontSize: 48, weight: 700 },
        { id: 'body_1', kind: 'text', name: '底部署名', x: 18, y: 408, w: 180, h: 10, text: 'TEAM 01 · INDUSTRIAL DESIGN', fontSize: 10.5 }
      ]
    }]
  };
  const goodCount = buildEditor(goodBoard, path.join(tmpDir, 'good_strict.html'), { strict: true });
  assert.equal(goodCount, 5);
  console.log('[PASS] Positive --strict compliant v3.0.0 board passed');

  // 5. Positive --strict test (P10 Minimal Editorial Exemption)
  const p10Board = {
    schema: 2,
    id: 'p10-strict-board',
    title: 'P10 Minimal Board',
    activePageId: 'p1',
    meta: { archetype: 'P10' },
    pages: [{
      id: 'p1', title: 'P10', width: 420, height: 297, background: '#F6F5F0',
      nodes: [
        { id: 'p10_bg_panel', kind: 'rect', name: 'Warm Paper Field', x: 0, y: 0, w: 420, h: 297, color: '#F6F5F0' },
        { id: 'p10_img1', kind: 'image', name: 'Hero Studio Shot', x: 18, y: 18, w: 210, h: 260, src: DUMMY_PNG, fit: 'cover' },
        { id: 'p10_hero', kind: 'text', name: 'Product Name', x: 245, y: 24, w: 155, h: 30, text: 'AURA DIFFUSER', fontSize: 46, weight: 700 },
        { id: 'p10_body', kind: 'text', name: 'Editorial Copy', x: 245, y: 90, w: 155, h: 60, text: 'Minimalist ultrasonic diffuser crafted in anodized aluminum.', fontSize: 10.5 }
      ]
    }]
  };
  const p10Count = buildEditor(p10Board, path.join(tmpDir, 'p10_strict.html'), { strict: true });
  assert.equal(p10Count, 4);
  console.log('[PASS] Positive --strict P10 minimal editorial exemption passed');
  console.log('ALL V3.0.0 TESTS PASSED');
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}