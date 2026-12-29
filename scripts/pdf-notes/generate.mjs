#!/usr/bin/env node
/**
 * Generate concise, print-friendly IBM Carbon A4 exam study PDFs for Modules 1–5.
 * Format per topic: Topic -> Brief Explanation -> Diagram -> Example/Code -> Output.
 * Reads live TypeScript data directly from src/data/ — zero hand-typed content.
 *
 * Usage:
 *   node scripts/pdf-notes/generate.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { SIMPLE_NOTES } from './simpleNotes.mjs';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const HTML_DIR = path.join(__dirname, 'html');
const PDF_DIR = path.join(ROOT, 'public/notes');

const CHROME_CANDIDATES = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
];

function findChrome() {
  for (const p of CHROME_CANDIDATES) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Could not find Google Chrome / Chromium executable for headless PDF generation.');
}

// Lightweight on-the-fly TypeScript CommonJS loader for src/data/*
const cache = new Map();
function resolveTsModule(specifier, fromDir) {
  let target;
  if (specifier.startsWith('@/')) {
    target = path.join(ROOT, 'src', specifier.slice(2));
  } else if (specifier.startsWith('.')) {
    target = path.resolve(fromDir, specifier);
  } else {
    return require(specifier);
  }
  const candidates = [target, `${target}.ts`, `${target}.tsx`, path.join(target, 'index.ts')];
  const file = candidates.find((c) => fs.existsSync(c) && fs.statSync(c).isFile());
  if (!file) throw new Error(`Cannot resolve module "${specifier}" from ${fromDir}`);
  return loadTs(file);
}

function loadTs(filePath) {
  const abs = path.resolve(filePath);
  if (cache.has(abs)) return cache.get(abs).exports;
  const source = fs.readFileSync(abs, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
    fileName: abs,
  });
  const mod = { exports: {} };
  cache.set(abs, mod);
  const fn = new Function('exports', 'require', 'module', '__filename', '__dirname', transpiled.outputText);
  fn(mod.exports, (spec) => resolveTsModule(spec, path.dirname(abs)), mod, abs, path.dirname(abs));
  return mod.exports;
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function readBraced(str, openIdx) {
  let depth = 0;
  for (let i = openIdx; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') {
      depth--;
      if (depth === 0) return [str.slice(openIdx + 1, i), i];
    }
  }
  return [str.slice(openIdx + 1), str.length - 1];
}

function replaceCmd(str, cmd, fn, arity = 1) {
  let out = '';
  let i = 0;
  while (i < str.length) {
    const idx = str.indexOf(cmd, i);
    if (idx === -1) { out += str.slice(i); break; }
    const after = str[idx + cmd.length] || '';
    if (after !== '{') {
      out += str.slice(i, idx + cmd.length);
      i = idx + cmd.length;
      continue;
    }
    out += str.slice(i, idx);
    let pos = idx + cmd.length;
    const args = [];
    for (let a = 0; a < arity; a++) {
      while (str[pos] === ' ') pos++;
      if (str[pos] !== '{') { args.push(''); break; }
      const [content, end] = readBraced(str, pos);
      args.push(content);
      pos = end + 1;
    }
    out += fn(...args);
    i = pos;
  }
  return out;
}

function formatMath(raw) {
  let s = String(raw ?? '').trim();
  s = s.replace(/^\$\$|\$\$$/g, '').replace(/^\$|\$$/g, '');
  s = s.replace(/\\begin\{[bp]matrix\}([\s\S]*?)\\end\{[bp]matrix\}/g, (_, body) => {
    const rows = body.split(/\\\\/).map((r) => r.trim().replace(/\s*&\s*/g, '  ')).filter(Boolean);
    return '[ ' + rows.join(' ; ') + ' ]';
  });
  for (let i = 0; i < 4; i++) {
    s = replaceCmd(s, '\\frac', (a, b) => `(${a}) / (${b})`, 2);
    s = replaceCmd(s, '\\sqrt', (a) => `√(${a})`, 1);
    s = replaceCmd(s, '\\text', (a) => a, 1);
    s = replaceCmd(s, '\\mathbf', (a) => a, 1);
    s = replaceCmd(s, '\\boldsymbol', (a) => a, 1);
    s = replaceCmd(s, '\\mathrm', (a) => a, 1);
    s = replaceCmd(s, '\\mathcal', (a) => a, 1);
    s = replaceCmd(s, '\\mathbb', (a) => a, 1);
    s = replaceCmd(s, '\\bar', (a) => `${a}\u0304`, 1);
    s = replaceCmd(s, '\\overline', (a) => `${a}\u0304`, 1);
    s = replaceCmd(s, '\\hat', (a) => `${a}\u0302`, 1);
    s = replaceCmd(s, '\\tilde', (a) => `${a}\u0303`, 1);
  }
  const map = {
    '\\rightarrow': '→', '\\leftarrow': '←', '\\Rightarrow': '⇒', '\\implies': '⇒',
    '\\leftrightarrow': '↔', '\\varepsilon': 'ε', '\\epsilon': 'ε', '\\boldsymbol': '',
    '\\arg\\min': 'arg min', '\\arg\\max': 'arg max', '\\qquad': '  ', '\\quad': ' ',
    '\\partial': '∂', '\\lambda': 'λ', '\\approx': '≈', '\\equiv': '≡', '\\mapsto': '↦',
    '\\notin': '∉', '\\subset': '⊂', '\\alpha': 'α', '\\delta': 'δ', '\\Delta': 'Δ',
    '\\theta': 'θ', '\\sigma': 'σ', '\\Sigma': 'Σ', '\\times': '×', '\\infty': '∞',
    '\\vdots': '⋮', '\\cdots': '⋯', '\\ldots': '…', '\\dots': '…', '\\beta': 'β',
    '\\gamma': 'γ', '\\omega': 'ω', '\\cdot': '·', '\\left': '', '\\right': '',
    '\\land': '∧', '\\nabla': '∇', '\\top': 'ᵀ', '\\sum': 'Σ', '\\eta': 'η',
    '\\rho': 'ρ', '\\tau': 'τ', '\\phi': 'φ', '\\chi': 'χ', '\\leq': '≤', '\\geq': '≥',
    '\\neq': '≠', '\\sim': '~', '\\iff': '⇔', '\\lor': '∨', '\\neg': '¬', '\\exp': 'exp',
    '\\max': 'max', '\\min': 'min', '\\log': 'log', '\\pm': '±', '\\mp': '∓',
    '\\le': '≤', '\\ge': '≥', '\\ne': '≠', '\\in': '∈', '\\to': '→', '\\ln': 'ln',
    '\\mu': 'μ', '\\pi': 'π', '\\;': ' ', '\\,': ' ', '\\!': '', '\\ ': ' ',
    '\\{': '{', '\\}': '}', '\\|': '‖', '\\%': '%', '\\_': '_',
  };
  for (const [k, v] of Object.entries(map).sort((a, b) => b[0].length - a[0].length)) {
    s = s.split(k).join(v);
  }
  let out = esc(s);
  out = out.replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>');
  out = out.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>');
  out = out.replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>');
  out = out.replace(/\^([A-Za-z0-9ᵀ+\-]+)/g, '<sup>$1</sup>');
  return out;
}

function formatInline(text) {
  let s = esc(text);
  s = s.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\$\$([^$]+)\$\$/g, (_, m) => `<span class="inline-math">${formatMath(m)}</span>`);
  s = s.replace(/\$([^$]+)\$/g, (_, m) => `<span class="inline-math">${formatMath(m)}</span>`);
  return s;
}

function shorten(text, max = 165) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const trimmed = clean.slice(0, max).replace(/\s+\S*$/, '').replace(/[,;:\-–—]+$/, '').trim();
  return `${trimmed}…`;
}

// Balanced 2-line label wrapper for SVG concept-flow diagram nodes
function wrapLabel(label, maxChars = 19) {
  const words = label.split(/\s+/).filter(Boolean);
  if (label.length <= maxChars || words.length <= 1) return [label];
  let bestIdx = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const l1 = words.slice(0, i).join(' ');
    const l2 = words.slice(i).join(' ');
    const diff = Math.abs(l1.length - l2.length);
    if (diff < bestDiff) { bestDiff = diff; bestIdx = i; }
  }
  const line1 = words.slice(0, bestIdx).join(' ').replace(/[,;:\-]+$/, '');
  const line2 = words.slice(bestIdx).join(' ').replace(/[,;:\-]+$/, '');
  return [line1, line2];
}

// Generate a crisp inline SVG concept-flow diagram from the topic's key pillars
function renderConceptDiagram(lesson) {
  const pillars = (lesson.coreConcept?.keyPillars || []).slice(0, 4);
  if (pillars.length === 0) return '';
  const n = pillars.length;
  const W = 700;
  const H = 86;
  const gap = 22;
  const boxW = (W - gap * (n - 1) - 16) / n;
  const colors = ['#0f62fe', '#007d79', '#6929c4', '#24a148'];

  const nodes = pillars.map((p, i) => {
    const x = 8 + i * (boxW + gap);
    const label = String(p.title || '').replace(/^\d+\.\s*/, '').trim();
    const lines = wrapLabel(label, 19);
    const line1 = lines[0];
    const line2 = lines[1] || '';
    const arrow = i < n - 1
      ? `<line x1="${x + boxW + 2}" y1="${H / 2 + 2}" x2="${x + boxW + gap - 5}" y2="${H / 2 + 2}" stroke="#0f62fe" stroke-width="1.8" />
         <polygon points="${x + boxW + gap - 7},${H / 2 - 2.5} ${x + boxW + gap - 1},${H / 2 + 2} ${x + boxW + gap - 7},${H / 2 + 6.5}" fill="#0f62fe" />`
      : '';
    return `
      <rect x="${x}" y="12" width="${boxW}" height="${H - 24}" rx="4" fill="#f4f4f4" stroke="${colors[i % 4]}" stroke-width="1.4" />
      <rect x="${x}" y="12" width="${boxW}" height="5" fill="${colors[i % 4]}" />
      <text x="${x + boxW / 2}" y="${line2 ? 41 : 49}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.2" font-weight="700" fill="#161616">${esc(line1)}</text>
      ${line2 ? `<text x="${x + boxW / 2}" y="56" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.6" font-weight="500" fill="#393939">${esc(line2)}</text>` : ''}
      ${arrow}`;
  }).join('');

  return `
    <div class="diagram-box">
      <div class="diagram-label">CONCEPT FLOW DIAGRAM</div>
      <svg viewBox="0 0 ${W} ${H}" width="100%" xmlns="http://www.w3.org/2000/svg">${nodes}</svg>
    </div>`;
}

function renderStyles(modNum, modTitle) {
  return `
  <style>
    @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');

    @page {
      size: A4;
      margin: 15mm 13mm 14mm 13mm;
      @top-left {
        content: "DS-201 · MODULE 0${modNum} (QUICK NOTES)";
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 7pt; font-weight: 600; color: #0f62fe;
        border-bottom: 0.6pt solid #d0d0d0; padding-bottom: 2pt;
      }
      @top-right {
        content: "${modTitle.replace(/"/g, '\\"')}";
        font-family: 'IBM Plex Sans', sans-serif;
        font-size: 7pt; color: #525252;
        border-bottom: 0.6pt solid #d0d0d0; padding-bottom: 2pt;
      }
      @bottom-left {
        content: "DI Notes — Concise Exam Sheet · ds-svu.vercel.app";
        font-family: 'IBM Plex Sans', sans-serif;
        font-size: 6.8pt; color: #6f6f6f;
        border-top: 0.5pt solid #e0e0e0; padding-top: 2pt;
      }
      @bottom-right {
        content: "Page " counter(page) " of " counter(pages);
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 6.8pt; color: #525252;
        border-top: 0.5pt solid #e0e0e0; padding-top: 2pt;
      }
    }

    @page :first {
      margin: 0;
      @top-left { content: none; border: none; }
      @top-right { content: none; border: none; }
      @bottom-left { content: none; border: none; }
      @bottom-right { content: none; border: none; }
    }

    * { box-sizing: border-box; }
    body {
      margin: 0; padding: 0; background: #fff; color: #161616;
      font-family: 'IBM Plex Sans', -apple-system, 'Segoe UI', Roboto, sans-serif;
      font-size: 9pt; line-height: 1.46;
      -webkit-print-color-adjust: exact; print-color-adjust: exact;
    }

    /* Cover + Quick TOC on 1 page */
    .cover {
      width: 210mm; height: 296mm;
      padding: 22mm 18mm 18mm 22mm;
      border-left: 7mm solid #0f62fe;
      display: flex; flex-direction: column; justify-content: space-between;
      page-break-after: always;
    }
    .cover-course { font-size: 11pt; color: #525252; font-weight: 500; }
    .cover-eyebrow {
      font-family: 'IBM Plex Mono', monospace; font-size: 9.5pt; font-weight: 600;
      color: #0f62fe; letter-spacing: 0.08em; text-transform: uppercase; margin: 6pt 0;
    }
    .cover-title { font-size: 30pt; font-weight: 700; line-height: 1.1; margin: 6pt 0 8pt; }
    .cover-subtitle { font-size: 12pt; color: #0f62fe; font-weight: 500; margin: 0 0 14pt; }
    .cover-meta-row { display: flex; gap: 8pt; flex-wrap: wrap; margin-bottom: 18pt; }
    .meta-badge {
      font-family: 'IBM Plex Mono', monospace; font-size: 8pt; padding: 3pt 8pt;
      border: 0.8pt solid #d0d0d0; background: #f4f4f4; border-radius: 2pt;
    }
    .meta-badge.primary { border-color: #0f62fe; background: #edf5ff; color: #0043ce; font-weight: 600; }
    .toc-title {
      font-family: 'IBM Plex Mono', monospace; font-size: 8pt; text-transform: uppercase;
      color: #0f62fe; border-bottom: 1.2pt solid #0f62fe; padding-bottom: 3pt; margin-bottom: 6pt;
    }
    .toc-table { width: 100%; border-collapse: collapse; font-size: 9.2pt; }
    .toc-table td { padding: 6pt 5pt; border-bottom: 0.5pt solid #e0e0e0; }
    .toc-table td.num { font-family: 'IBM Plex Mono', monospace; font-weight: 700; color: #0f62fe; width: 13mm; }
    .toc-table td.time { font-family: 'IBM Plex Mono', monospace; font-size: 7.6pt; color: #6f6f6f; text-align: right; }
    .cover-footer {
      border-top: 0.8pt solid #e0e0e0; padding-top: 10pt;
      display: flex; justify-content: space-between; font-size: 8.5pt; color: #525252;
    }
    .cover-url { font-family: 'IBM Plex Mono', monospace; color: #0f62fe; font-weight: 600; }

    /* Topic Block — clean 1 page per topic whenever possible */
    .topic-section { page-break-before: always; }
    .topic-header {
      border-top: 3pt solid #0f62fe; background: #f4f4f4;
      padding: 7pt 10pt; margin-bottom: 7pt; break-inside: avoid;
    }
    .topic-kicker {
      font-family: 'IBM Plex Mono', monospace; font-size: 7.2pt;
      font-weight: 700; color: #0f62fe; text-transform: uppercase;
    }
    .topic-title { font-size: 14.5pt; font-weight: 700; margin: 2pt 0 1pt; line-height: 1.15; }
    .topic-sub { font-size: 8.1pt; color: #525252; margin: 0; }

    .label {
      font-family: 'IBM Plex Mono', monospace; font-size: 7.2pt; font-weight: 700;
      text-transform: uppercase; letter-spacing: 0.04em; color: #0f62fe;
      margin: 7pt 0 3pt; border-bottom: 0.6pt solid #d0e2ff; padding-bottom: 1.5pt;
      break-after: avoid;
    }
    .explain { font-size: 8.8pt; color: #262626; margin: 0 0 6pt; line-height: 1.48; }

    .pillars-grid {
      display: grid; grid-template-columns: 1fr 1fr; gap: 5.5pt; margin-bottom: 7pt;
    }
    .pillar {
      border: 0.6pt solid #d0d0d0; border-left: 2.5pt solid #0f62fe;
      padding: 5pt 8pt; background: #fafafa; break-inside: avoid;
      display: flex; flex-direction: column; justify-content: flex-start;
    }
    .pillar-t { font-weight: 700; font-size: 8.3pt; color: #161616; margin-bottom: 2pt; }
    .pillar-d { font-size: 7.9pt; color: #393939; line-height: 1.38; }

    /* Diagram */
    .diagram-box {
      border: 0.6pt solid #d0d0d0; background: #ffffff;
      padding: 6pt 7pt 4pt; margin: 6pt 0 7pt; break-inside: avoid;
    }
    .diagram-label {
      font-family: 'IBM Plex Mono', monospace; font-size: 6.7pt;
      font-weight: 600; color: #6f6f6f; letter-spacing: 0.06em; margin-bottom: 3pt;
    }

    /* Key Definitions Box */
    .defs-box {
      border: 0.6pt solid #d0d0d0; border-left: 2.5pt solid #6929c4;
      background: #fafafa; padding: 5pt 8pt; margin-bottom: 6pt; break-inside: avoid;
    }
    .defs-box ul { margin: 0; padding-left: 11pt; font-size: 7.9pt; line-height: 1.4; color: #262626; }
    .defs-box li { margin-bottom: 2pt; }
    .defs-box li:last-child { margin-bottom: 0; }
    .defs-box strong { color: #161616; }

    /* Example / Real-world snippet */
    .example-box {
      border: 0.6pt solid #d0d0d0; border-left: 2.5pt solid #007d79;
      background: #fafafa; padding: 5.5pt 9pt; font-size: 8.2pt;
      color: #262626; margin-bottom: 6pt; line-height: 1.44; break-inside: avoid;
    }

    /* Compact 2-column equation grid */
    .eq-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5pt; margin-bottom: 6pt; align-items: stretch; }
    .eq-box {
      background: #edf5ff; border: 0.6pt solid #a6c8ff; border-left: 2.5pt solid #0f62fe;
      padding: 5.5pt 8pt; font-family: 'IBM Plex Mono', monospace;
      font-size: 7.7pt; line-height: 1.45; color: #161616;
      display: block; overflow-wrap: anywhere; break-inside: avoid;
    }

    /* Code */
    .code-wrap { border: 0.7pt solid #c6c6c6; margin-bottom: 6.5pt; break-inside: avoid; }
    .code-head {
      background: #e0e0e0; padding: 3.5pt 8pt;
      font-size: 7.9pt; font-weight: 700; color: #161616;
    }
    pre.code {
      margin: 0; padding: 6pt 8pt; background: #f4f4f4;
      font-family: 'IBM Plex Mono', monospace; font-size: 7.3pt; line-height: 1.42;
      white-space: pre-wrap; overflow-wrap: anywhere; color: #161616;
    }
    pre.out {
      margin: 0; padding: 4.5pt 8pt; background: #defbe6;
      border-top: 0.7pt solid #24a148;
      font-family: 'IBM Plex Mono', monospace; font-size: 7.2pt; line-height: 1.38;
      white-space: pre-wrap; overflow-wrap: anywhere; color: #0e6027;
    }

    .takeaway-box {
      background: #f4f4f4; border-left: 2.5pt solid #0f62fe;
      padding: 5.5pt 9pt; font-size: 8.1pt; line-height: 1.42; margin-top: 6pt; break-inside: avoid;
    }
    .takeaway-box ul { margin: 2pt 0 0; padding-left: 12pt; }
    .takeaway-box li { margin-bottom: 1.2pt; }
    .inline-code { font-family: 'IBM Plex Mono', monospace; font-size: 7.5pt; background: #f4f4f4; padding: 0 2.5pt; border-radius: 2pt; }
    .inline-math { font-family: 'IBM Plex Mono', monospace; font-size: 7.6pt; }

    /* Final Formula Sheet Page */
    .sheet-title {
      font-size: 16pt; font-weight: 700; border-bottom: 2pt solid #0f62fe;
      padding-bottom: 4pt; margin: 0 0 8pt;
    }
  </style>`;
}

function buildModuleHtml(moduleMeta, lessons) {
  const mNum = moduleMeta.moduleNumber;
  const allEquations = lessons
    .filter((l) => (l.technicalExplanation?.equations || []).length > 0)
    .map((l) => ({ topic: `${l.topicNumber} ${l.title}`, eqs: l.technicalExplanation.equations }));

  const coverHtml = `
  <section class="cover">
    <div>
      <div class="cover-course">Introduction to Data Science (DS-201)</div>
      <div class="cover-eyebrow">Module 0${mNum} · Concise Exam Notes</div>
      <h1 class="cover-title">${esc(moduleMeta.title)}</h1>
      <p class="cover-subtitle">${esc(moduleMeta.subtitle)}</p>
      <div class="cover-meta-row">
        <span class="meta-badge primary">${lessons.length} Topics</span>
        <span class="meta-badge">${esc(moduleMeta.difficulty)}</span>
        <span class="meta-badge">Quick Revision Format</span>
      </div>
      <div class="toc-title">Table of Contents</div>
      <table class="toc-table">
        ${lessons.map((l) => `
          <tr>
            <td class="num">${esc(l.topicNumber)}</td>
            <td><strong>${esc(l.title)}</strong></td>
            <td class="time">~${l.estimatedMinutes} min</td>
          </tr>`).join('')}
        ${allEquations.length ? `
          <tr>
            <td class="num">REF</td>
            <td><strong>Quick Formula Sheet</strong></td>
            <td class="time">${allEquations.reduce((s, g) => s + g.eqs.length, 0)} formulas</td>
          </tr>` : ''}
      </table>
    </div>
    <div class="cover-footer">
      <div><strong>DI Notes — Concise Exam Study Sheet</strong><br/>Topic · Explanation · Diagram · Code Example</div>
      <div class="cover-url">https://ds-svu.vercel.app</div>
    </div>
  </section>`;

  const topicsHtml = lessons.map((l) => {
    const simple = SIMPLE_NOTES[l.topicNumber];
    const pillars = (l.coreConcept?.keyPillars || []).slice(0, 4);
    const eqs = (l.technicalExplanation?.equations || []).slice(0, 4);
    const examples = (l.codeExamples || []).slice(0, 2);
    const takeaways = (l.summary?.takeaways || []).slice(0, 3);

    return `
    <section class="topic-section">
      <div class="topic-header">
        <div class="topic-kicker">Module 0${mNum} · Topic ${esc(l.topicNumber)} · ${esc(l.difficulty)}</div>
        <h2 class="topic-title">${esc(l.title)}</h2>
        <p class="topic-sub">${esc(l.subtitle)}</p>
      </div>

      <div class="label">In Simple Words</div>
      <p class="explain">${simple ? `<strong>${esc(simple.plain)}</strong>` : `${esc(l.coreConcept?.headline || '')}: ${formatInline(l.coreConcept?.explanation || '')}`}</p>

      ${simple?.defs?.length ? `
        <div class="label">Key Definitions</div>
        <div class="defs-box">
          <ul>
            ${simple.defs.map(([term, def]) => `<li><strong>${esc(term)}:</strong> ${esc(def)}</li>`).join('')}
          </ul>
        </div>` : ''}

      ${pillars.length ? `
        <div class="pillars-grid">
          ${pillars.map((p) => `
            <div class="pillar">
              <div class="pillar-t">${esc(p.title)}</div>
              <div class="pillar-d">${formatInline(shorten(p.description, 165))}</div>
            </div>`).join('')}
        </div>` : ''}

      ${renderConceptDiagram(l)}

      <div class="label">Real-Life Example</div>
      <div class="example-box">
        ${simple ? esc(simple.example) : `<strong>${esc(l.hook?.title || 'Example')}:</strong> ${formatInline(shorten(l.hook?.story || '', 320))}`}
      </div>

      ${simple?.trick ? `
        <div class="takeaway-box" style="margin-top:0;margin-bottom:6pt;background:#edf5ff;border-left-color:#0043ce;">
          <strong style="color:#0043ce;font-family:'IBM Plex Mono',monospace;font-size:7pt;text-transform:uppercase;">Easy Memory Trick:</strong> ${esc(simple.trick)}
        </div>` : ''}

      ${eqs.length ? `
        <div class="label">Key Equations</div>
        <div class="eq-grid">
          ${eqs.map((e) => `<div class="eq-box">${formatMath(e)}</div>`).join('')}
        </div>` : ''}

      ${examples.length ? `
        <div class="label">Code Example${examples.length > 1 ? 's' : ''}</div>
        ${examples.map((ex, i) => `
          <div class="code-wrap">
            <div class="code-head">${esc(l.topicNumber)}.${i + 1} · ${esc(ex.title)}</div>
            <pre class="code">${esc(ex.code)}</pre>
            ${ex.output ? `<pre class="out">Output: ${esc(ex.output)}</pre>` : ''}
          </div>`).join('')}` : ''}

      ${takeaways.length ? `
        <div class="takeaway-box">
          <strong style="color:#0043ce;font-family:'IBM Plex Mono',monospace;font-size:7pt;text-transform:uppercase;">Quick Takeaways</strong>
          <ul>${takeaways.map((t) => `<li>${formatInline(t)}</li>`).join('')}</ul>
        </div>` : ''}
    </section>`;
  }).join('\n');

  const formulaHtml = allEquations.length ? `
  <section class="topic-section">
    <h2 class="sheet-title">Module 0${mNum} Quick Formula Sheet</h2>
    ${allEquations.map((g) => `
      <div class="label">${esc(g.topic)}</div>
      <div class="eq-grid">
        ${g.eqs.map((e) => `<div class="eq-box">${formatMath(e)}</div>`).join('')}
      </div>`).join('')}
  </section>` : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>DS-201 Module 0${mNum} Quick Notes</title>
  ${renderStyles(mNum, moduleMeta.title)}
</head>
<body>
  ${coverHtml}
  ${topicsHtml}
  ${formulaHtml}
</body>
</html>`;
}

function main() {
  const chrome = findChrome();
  fs.mkdirSync(HTML_DIR, { recursive: true });
  fs.mkdirSync(PDF_DIR, { recursive: true });
  const { courseConfig } = loadTs(path.join(ROOT, 'src/data/courseData.ts'));

  for (let m = 1; m <= 5; m++) {
    const moduleMeta = courseConfig.modules.find((x) => x.moduleNumber === m);
    const lessonMod = loadTs(path.join(ROOT, `src/data/lessons/module${m}/index.ts`));
    const lessons = lessonMod[`module${m}LessonList`];
    const html = buildModuleHtml(moduleMeta, lessons);
    const htmlPath = path.join(HTML_DIR, `module-${m}-notes.html`);
    const pdfPath = path.join(PDF_DIR, `module-${m}-notes.pdf`);
    fs.writeFileSync(htmlPath, html, 'utf8');

    execFileSync(chrome, [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--no-pdf-header-footer',
      `--print-to-pdf=${pdfPath}`,
      `file://${htmlPath}`,
    ], { stdio: 'pipe' });

    console.log(`Generated module-${m}-notes.pdf (${(fs.statSync(pdfPath).size / 1024).toFixed(1)} KB, ${lessons.length} topics)`);
  }
}

main();
