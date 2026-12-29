#!/usr/bin/env node
/**
 * Generate print-friendly IBM Carbon A4 exam study-material PDFs for Modules 1–5.
 * Reads live TypeScript data directly from src/data/ — zero hand-typed content.
 *
 * Usage:
 *   node scripts/pdf-notes/generate.mjs
 *
 * Outputs:
 *   scripts/pdf-notes/html/module-{1..5}-notes.html
 *   public/notes/module-{1..5}-notes.pdf
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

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

// HTML escaping
function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Extract balanced {...} starting at openIdx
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

// Replace \cmd{arg} or \cmd{a}{b} with balanced brace support
function replaceCmd(str, cmd, fn, arity = 1) {
  let out = '';
  let i = 0;
  while (i < str.length) {
    const idx = str.indexOf(cmd, i);
    if (idx === -1) { out += str.slice(i); break; }
    // Ensure command boundary (not prefix of a longer command)
    const after = str[idx + cmd.length] || '';
    if (after !== '{' && /[a-zA-Z]/.test(after)) {
      out += str.slice(i, idx + cmd.length);
      i = idx + cmd.length;
      continue;
    }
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

// Clean readable LaTeX -> HTML/Unicode formatter (for exam print clarity)
function formatMath(raw) {
  let s = String(raw ?? '').trim();
  s = s.replace(/^\$\$|\$\$$/g, '').replace(/^\$|\$$/g, '');
  // Handle bmatrix/pmatrix cleanly
  s = s.replace(/\\begin\{[bp]matrix\}([\s\S]*?)\\end\{[bp]matrix\}/g, (_, body) => {
    const rows = body.split(/\\\\/).map((r) => r.trim().replace(/\s*&\s*/g, '  ')).filter(Boolean);
    return '[ ' + rows.join('  ;  ') + ' ]';
  });
  // Balanced-brace command unwrapping (multiple passes for nested formulas)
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
    '\\arg\\min': 'arg min', '\\arg\\max': 'arg max', '\\qquad': '    ', '\\quad': '  ',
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
  // Sort longest keys first so \leftarrow beats \le, \top beats \to, etc.
  for (const [k, v] of Object.entries(map).sort((a, b) => b[0].length - a[0].length)) {
    s = s.split(k).join(v);
  }
  // Subscripts & superscripts
  let out = esc(s);
  out = out.replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>');
  out = out.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>');
  out = out.replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>');
  out = out.replace(/\^([A-Za-z0-9ᵀ+\-]+)/g, '<sup>$1</sup>');
  return out;
}

// Inline markdown formatter for body text
function formatInline(text) {
  let s = esc(text);
  // Inline code
  s = s.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  // Bold
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // Display/inline $...$ math
  s = s.replace(/\$\$([^$]+)\$\$/g, (_, m) => `<span class="inline-math">${formatMath(m)}</span>`);
  s = s.replace(/\$([^$]+)\$/g, (_, m) => `<span class="inline-math">${formatMath(m)}</span>`);
  return s;
}

// Parse structured deepDive text into cards, headings, bullet lists, and pipeline strips
function renderDeepDive(deepDive) {
  if (!deepDive) return '';
  const blocks = String(deepDive).split(/\n\n+/).map((b) => b.trim()).filter(Boolean);
  return blocks.map((block) => {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    const hasBullets = lines.some((l) => l.startsWith('•') || l.startsWith('- '));
    const isNumberedCard = /^\d+\.\s/.test(lines[0]);
    const isPipeline = lines.length === 1 && (lines[0].match(/→/g) || []).length >= 3;

    if (isPipeline) {
      const steps = lines[0].split('→').map((p) => p.trim()).filter(Boolean);
      return `<div class="pipeline-strip">${steps.map((st) => `<span class="pipe-step">${formatInline(st)}</span>`).join('<span class="pipe-arrow">→</span>')}</div>`;
    }

    if (hasBullets) {
      const heading = isNumberedCard || (!lines[0].startsWith('•') && !lines[0].startsWith('- ')) ? lines.shift() : null;
      const items = lines.map((l) => l.replace(/^[•\-]\s*/, ''));
      return `<div class="dd-card">
        ${heading ? `<div class="dd-heading">${formatInline(heading)}</div>` : ''}
        <ul class="dd-list">
          ${items.map((it) => `<li>${formatInline(it)}</li>`).join('\n')}
        </ul>
      </div>`;
    }

    return `<p class="dd-para">${lines.map((l) => formatInline(l)).join('<br/>')}</p>`;
  }).join('\n');
}

function renderStyles(modNum, modTitle) {
  return `
  <style>
    @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');

    @page {
      size: A4;
      margin: 18mm 14mm 17mm 14mm;
      @top-left {
        content: "DS-201 · MODULE 0${modNum}";
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 7.5pt;
        font-weight: 600;
        color: #0f62fe;
        border-bottom: 0.75pt solid #d0d0d0;
        padding-bottom: 3pt;
        margin-bottom: 6pt;
      }
      @top-right {
        content: "${modTitle.replace(/"/g, '\\"')}";
        font-family: 'IBM Plex Sans', -apple-system, sans-serif;
        font-size: 7.5pt;
        color: #525252;
        border-bottom: 0.75pt solid #d0d0d0;
        padding-bottom: 3pt;
        margin-bottom: 6pt;
      }
      @bottom-left {
        content: "DI Notes — Exam Study Material  ·  ds-svu.vercel.app";
        font-family: 'IBM Plex Sans', -apple-system, sans-serif;
        font-size: 7pt;
        color: #6f6f6f;
        border-top: 0.5pt solid #e0e0e0;
        padding-top: 3pt;
      }
      @bottom-right {
        content: "Page " counter(page) " of " counter(pages);
        font-family: 'IBM Plex Mono', ui-monospace, monospace;
        font-size: 7pt;
        color: #525252;
        border-top: 0.5pt solid #e0e0e0;
        padding-top: 3pt;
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
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #161616;
      font-family: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 9pt;
      line-height: 1.45;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    /* Cover Page */
    .cover {
      width: 210mm;
      height: 296mm;
      padding: 24mm 20mm 20mm 24mm;
      border-left: 8mm solid #0f62fe;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
      background: #ffffff;
    }
    .cover-eyebrow {
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      font-size: 10pt;
      font-weight: 600;
      color: #0f62fe;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 10pt;
    }
    .cover-course {
      font-size: 12pt;
      color: #525252;
      font-weight: 500;
      margin-bottom: 4pt;
    }
    .cover-title {
      font-size: 32pt;
      font-weight: 700;
      color: #161616;
      line-height: 1.1;
      margin: 8pt 0 10pt;
      letter-spacing: -0.02em;
    }
    .cover-subtitle {
      font-size: 13pt;
      color: #0f62fe;
      font-weight: 500;
      line-height: 1.4;
      margin: 0 0 16pt;
    }
    .cover-desc {
      font-size: 10pt;
      color: #393939;
      line-height: 1.55;
      max-width: 155mm;
      margin: 0 0 22pt;
    }
    .cover-meta-row {
      display: flex;
      gap: 10pt;
      flex-wrap: wrap;
      margin-bottom: 24pt;
    }
    .meta-badge {
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      font-size: 8.5pt;
      padding: 4pt 9pt;
      border: 1pt solid #d0d0d0;
      background: #f4f4f4;
      color: #161616;
      border-radius: 2pt;
    }
    .meta-badge.primary {
      border-color: #0f62fe;
      background: #edf5ff;
      color: #0043ce;
      font-weight: 600;
    }
    .cover-topics-title {
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      font-size: 8.5pt;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #525252;
      margin-bottom: 8pt;
      border-bottom: 1pt solid #0f62fe;
      padding-bottom: 4pt;
    }
    .cover-topics-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 9.5pt;
    }
    .cover-topics-table td {
      padding: 6.5pt 6pt;
      border-bottom: 0.5pt solid #e0e0e0;
      vertical-align: top;
    }
    .cover-topics-table td.num {
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      font-weight: 700;
      color: #0f62fe;
      width: 14mm;
    }
    .cover-topics-table td.time {
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      font-size: 8pt;
      color: #6f6f6f;
      text-align: right;
      width: 22mm;
    }
    .cover-footer {
      border-top: 1pt solid #e0e0e0;
      padding-top: 12pt;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      font-size: 9pt;
      color: #525252;
    }
    .cover-footer strong { color: #161616; }
    .cover-url {
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      color: #0f62fe;
      font-weight: 600;
    }

    /* Section Breaks */
    .page-break { page-break-before: always; }

    /* TOC */
    .section-title {
      font-size: 18pt;
      font-weight: 700;
      color: #161616;
      border-bottom: 2.5pt solid #0f62fe;
      padding-bottom: 5pt;
      margin: 0 0 12pt;
    }
    .toc-list { width: 100%; border-collapse: collapse; margin-top: 8pt; }
    .toc-list td {
      padding: 7pt 6pt;
      border-bottom: 0.5pt solid #e0e0e0;
      font-size: 9.5pt;
    }
    .toc-list tr.toc-special td {
      background: #f4f4f4;
      font-weight: 600;
    }
    .toc-num {
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      font-weight: 700;
      color: #0f62fe;
      width: 18mm;
    }
    .toc-meta {
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      font-size: 8pt;
      color: #6f6f6f;
      text-align: right;
    }

    /* Topic Header */
    .topic-header {
      border-top: 3.5pt solid #0f62fe;
      background: #f4f4f4;
      padding: 10pt 12pt;
      margin-bottom: 10pt;
      break-inside: avoid;
    }
    .topic-kicker {
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      font-size: 8pt;
      font-weight: 700;
      color: #0f62fe;
      text-transform: uppercase;
      margin-bottom: 3pt;
    }
    .topic-title {
      font-size: 17pt;
      font-weight: 700;
      margin: 0 0 3pt;
      color: #161616;
      line-height: 1.18;
    }
    .topic-subtitle {
      font-size: 9pt;
      color: #393939;
      margin: 0;
    }

    /* Subheadings */
    h3.subhead {
      font-size: 9.5pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #0f62fe;
      margin: 11pt 0 5pt;
      border-bottom: 0.75pt solid #d0e2ff;
      padding-bottom: 2pt;
      break-after: avoid;
    }

    /* Objectives */
    .objectives-box {
      background: #edf5ff;
      border-left: 3pt solid #0f62fe;
      padding: 8pt 11pt;
      margin-bottom: 9pt;
      break-inside: avoid;
    }
    .objectives-box ul {
      margin: 4pt 0 0;
      padding-left: 14pt;
      font-size: 8.6pt;
    }
    .objectives-box li { margin-bottom: 2.5pt; }

    /* Hook */
    .hook-box {
      border: 0.75pt solid #e0e0e0;
      border-left: 3pt solid #007d79;
      padding: 7pt 10pt;
      background: #fafafa;
      margin-bottom: 9pt;
      font-size: 8.5pt;
      break-inside: avoid;
    }
    .hook-box p { margin: 3pt 0; }

    /* Pillars */
    .pillars-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6pt;
      margin-bottom: 9pt;
    }
    .pillar-card {
      border: 0.75pt solid #d0d0d0;
      padding: 6.5pt 8.5pt;
      background: #ffffff;
      break-inside: avoid;
    }
    .pillar-title {
      font-weight: 700;
      font-size: 8.7pt;
      color: #161616;
      margin-bottom: 2pt;
    }
    .pillar-desc { font-size: 8.1pt; color: #393939; line-height: 1.4; }

    /* Deep Dive Cards */
    .dd-card {
      border: 0.6pt solid #e0e0e0;
      background: #fafafa;
      padding: 6pt 9pt;
      margin-bottom: 5.5pt;
      break-inside: avoid;
    }
    .dd-heading {
      font-weight: 700;
      font-size: 8.7pt;
      color: #161616;
      margin-bottom: 3pt;
    }
    .dd-list { margin: 0; padding-left: 13pt; font-size: 8.2pt; color: #262626; }
    .dd-list li { margin-bottom: 1.8pt; }
    .dd-para { font-size: 8.3pt; color: #262626; margin: 0 0 5pt; }
    .pipeline-strip {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 3pt;
      margin: 6pt 0;
      padding: 6pt;
      background: #f4f4f4;
      border: 0.6pt solid #d0d0d0;
      break-inside: avoid;
    }
    .pipe-step {
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      font-size: 7.4pt;
      padding: 2pt 5pt;
      border: 0.6pt solid #0f62fe;
      background: #ffffff;
      color: #0043ce;
    }
    .pipe-arrow { color: #0f62fe; font-weight: 700; font-size: 8pt; }

    /* Equations */
    .eq-box {
      background: #edf5ff;
      border: 0.75pt solid #a6c8ff;
      border-left: 3pt solid #0f62fe;
      padding: 5.5pt 9pt;
      margin-bottom: 4.5pt;
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      font-size: 8.4pt;
      color: #161616;
      break-inside: avoid;
      overflow-wrap: anywhere;
    }
    .inline-math { font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 8.2pt; }
    .inline-code {
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      font-size: 7.9pt;
      background: #f4f4f4;
      padding: 0.5pt 3pt;
      border: 0.4pt solid #d0d0d0;
      border-radius: 2pt;
    }

    /* Code Blocks */
    .code-wrap {
      border: 0.75pt solid #c6c6c6;
      margin-bottom: 7pt;
      break-inside: avoid;
    }
    .code-header {
      background: #e0e0e0;
      padding: 3.5pt 8pt;
      font-size: 8pt;
      font-weight: 700;
      color: #161616;
    }
    pre.code-block {
      margin: 0;
      padding: 6pt 8pt;
      background: #f4f4f4;
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      font-size: 7.1pt;
      line-height: 1.38;
      color: #161616;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      word-break: break-word;
    }
    pre.output-block {
      margin: 0;
      padding: 5pt 8pt;
      background: #defbe6;
      border-top: 0.75pt solid #24a148;
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      font-size: 7.0pt;
      line-height: 1.35;
      color: #0e6027;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }

    /* Mistakes Table */
    table.mistakes-tbl {
      width: 100%;
      border-collapse: collapse;
      font-size: 7.8pt;
      margin-bottom: 8pt;
    }
    table.mistakes-tbl th {
      background: #161616;
      color: #ffffff;
      text-align: left;
      padding: 4pt 6pt;
      font-weight: 600;
      font-size: 7.5pt;
    }
    table.mistakes-tbl td {
      padding: 4pt 6pt;
      border-bottom: 0.5pt solid #d0d0d0;
      vertical-align: top;
    }
    table.mistakes-tbl tr { break-inside: avoid; }
    table.mistakes-tbl tr:nth-child(even) td { background: #fafafa; }

    /* Summary Box */
    .summary-box {
      border: 0.75pt solid #0f62fe;
      background: #f4f4f4;
      padding: 7pt 10pt;
      margin-top: 7pt;
      break-inside: avoid;
    }
    .summary-box ul { margin: 4pt 0 0; padding-left: 14pt; font-size: 8.2pt; }
    .summary-box li { margin-bottom: 2pt; }

    /* Checklist */
    .checklist-item {
      display: flex;
      gap: 7pt;
      padding: 3.5pt 0;
      border-bottom: 0.4pt solid #e0e0e0;
      font-size: 8.3pt;
      break-inside: avoid;
    }
    .chk-box {
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      color: #0f62fe;
      font-weight: 700;
      flex-shrink: 0;
    }

    /* Question Bank */
    .q-card {
      border: 0.6pt solid #d0d0d0;
      border-left: 2.5pt solid #0f62fe;
      padding: 6pt 9pt;
      margin-bottom: 6pt;
      background: #ffffff;
      break-inside: avoid;
    }
    .q-head { font-weight: 700; font-size: 8.5pt; margin-bottom: 3pt; color: #161616; }
    .q-meta {
      font-family: 'IBM Plex Mono', ui-monospace, monospace;
      font-size: 7.2pt;
      color: #0f62fe;
      margin-bottom: 2pt;
    }
    .q-ans { font-size: 7.9pt; color: #393939; margin-top: 3pt; }
    .q-ans ul { margin: 2pt 0 0; padding-left: 13pt; }
    .q-ans li { margin-bottom: 1.5pt; }
  </style>`;
}

function buildModuleHtml(moduleMeta, lessons, questionBank) {
  const mNum = moduleMeta.moduleNumber;
  const allEquations = [];
  const allChecklist = [];

  for (const l of lessons) {
    const eqs = l.technicalExplanation?.equations || [];
    if (eqs.length) allEquations.push({ topic: `${l.topicNumber} ${l.title}`, eqs });
    for (const o of l.objectives || []) {
      allChecklist.push({ topic: l.topicNumber, text: o });
    }
  }

  const coverHtml = `
  <section class="cover">
    <div>
      <div class="cover-course">Introduction to Data Science (DS-201)</div>
      <div class="cover-eyebrow">Module 0${mNum} · Exam Study Material</div>
      <h1 class="cover-title">${esc(moduleMeta.title)}</h1>
      <p class="cover-subtitle">${esc(moduleMeta.subtitle)}</p>
      <p class="cover-desc">${esc(moduleMeta.description)}</p>
      <div class="cover-meta-row">
        <span class="meta-badge primary">${lessons.length} Topics</span>
        <span class="meta-badge">${esc(moduleMeta.difficulty)}</span>
        <span class="meta-badge">Est. ${esc(moduleMeta.estimatedHours)}</span>
        <span class="meta-badge">${(questionBank?.partAQuestions?.length || 0) + (questionBank?.partBQuestions?.length || 0) + (questionBank?.partCQuestions?.length || 0)} Practice Qs</span>
      </div>
      <div class="cover-topics-title">Topics Included</div>
      <table class="cover-topics-table">
        ${lessons.map((l) => `
          <tr>
            <td class="num">${esc(l.topicNumber)}</td>
            <td><strong>${esc(l.title)}</strong></td>
            <td class="time">~${l.estimatedMinutes} min</td>
          </tr>`).join('')}
      </table>
    </div>
    <div class="cover-footer">
      <div>
        <strong>DI Notes — Exam Study Material</strong><br/>
        Print-friendly A4 Edition · IBM Carbon Design
      </div>
      <div class="cover-url">https://ds-svu.vercel.app</div>
    </div>
  </section>`;

  const tocHtml = `
  <section>
    <h2 class="section-title">Table of Contents</h2>
    <table class="toc-list">
      ${lessons.map((l) => `
        <tr>
          <td class="toc-num">${esc(l.topicNumber)}</td>
          <td>${esc(l.title)}<br/><span style="font-size:7.8pt;color:#6f6f6f;">${esc(l.subtitle)}</span></td>
          <td class="toc-meta">${esc(l.difficulty)} · ~${l.estimatedMinutes}m</td>
        </tr>`).join('')}
      <tr class="toc-special">
        <td class="toc-num">REF</td>
        <td>Module 0${mNum} Formula Sheet</td>
        <td class="toc-meta">${allEquations.reduce((s, g) => s + g.eqs.length, 0)} equations</td>
      </tr>
      <tr class="toc-special">
        <td class="toc-num">CHK</td>
        <td>Rapid-Revision Checklist</td>
        <td class="toc-meta">${allChecklist.length} checkpoints</td>
      </tr>
      ${questionBank ? `
      <tr class="toc-special">
        <td class="toc-num">QB</td>
        <td>Practice Question Bank (Part A, B${questionBank.partCQuestions?.length ? ', C' : ''})</td>
        <td class="toc-meta">${(questionBank.partAQuestions?.length || 0)} A · ${(questionBank.partBQuestions?.length || 0)} B${questionBank.partCQuestions?.length ? ` · ${questionBank.partCQuestions.length} C` : ''}</td>
      </tr>` : ''}
    </table>
  </section>`;

  const topicsHtml = lessons.map((l) => {
    const eqs = l.technicalExplanation?.equations || [];
    const bullets = l.technicalExplanation?.bulletPoints || [];
    return `
    <section class="page-break">
      <div class="topic-header">
        <div class="topic-kicker">Module 0${mNum} · Topic ${esc(l.topicNumber)} · ${esc(l.difficulty)} · ~${l.estimatedMinutes} min</div>
        <h2 class="topic-title">${esc(l.title)}</h2>
        <p class="topic-subtitle">${esc(l.subtitle)}</p>
      </div>

      <div class="objectives-box">
        <strong style="font-size:8pt;color:#0043ce;text-transform:uppercase;font-family:'IBM Plex Mono',monospace;">Learning Objectives</strong>
        <ul>${(l.objectives || []).map((o) => `<li>${formatInline(o)}</li>`).join('')}</ul>
      </div>

      <div class="hook-box">
        <p><strong>${esc(l.hook?.title || 'Why It Matters')}:</strong> ${formatInline(l.hook?.story || '')}</p>
        ${l.hook?.analogy ? `<p><strong>Analogy:</strong> ${formatInline(l.hook.analogy)}</p>` : ''}
      </div>

      <h3 class="subhead">Core Concept &amp; Key Pillars</h3>
      <p style="font-size:8.6pt;margin:0 0 6pt;"><strong>${esc(l.coreConcept?.headline || '')}</strong> — ${formatInline(l.coreConcept?.explanation || '')}</p>
      <div class="pillars-grid">
        ${(l.coreConcept?.keyPillars || []).map((p) => `
          <div class="pillar-card">
            <div class="pillar-title">${esc(p.title)}</div>
            <div class="pillar-desc">${formatInline(p.description)}</div>
          </div>`).join('')}
      </div>

      <h3 class="subhead">${esc(l.technicalExplanation?.title || 'Technical Deep Dive')}</h3>
      ${renderDeepDive(l.technicalExplanation?.deepDive)}
      ${bullets.length ? `<ul class="dd-list" style="margin-bottom:7pt;">${bullets.map((b) => `<li>${formatInline(b)}</li>`).join('')}</ul>` : ''}

      ${eqs.length ? `
        <h3 class="subhead">Key Equations</h3>
        ${eqs.map((e) => `<div class="eq-box">${formatMath(e)}</div>`).join('')}
      ` : ''}

      ${(l.codeExamples || []).length ? `
        <h3 class="subhead">Python Examples &amp; Verified Outputs</h3>
        ${l.codeExamples.map((ex, i) => `
          <div class="code-wrap">
            <div class="code-header">Example ${esc(l.topicNumber)}.${i + 1}: ${esc(ex.title)}</div>
            <pre class="code-block">${esc(ex.code)}</pre>
            ${ex.output ? `<pre class="output-block"><strong>Output:</strong>\n${esc(ex.output)}</pre>` : ''}
          </div>`).join('')}
      ` : ''}

      ${(l.commonMistakes || []).length ? `
        <h3 class="subhead">Common Mistakes to Avoid</h3>
        <table class="mistakes-tbl">
          <thead><tr><th style="width:28%;">Mistake</th><th style="width:36%;">Why It Hurts</th><th style="width:36%;">Correction</th></tr></thead>
          <tbody>
            ${l.commonMistakes.map((mk) => `
              <tr>
                <td><strong>${formatInline(mk.mistake)}</strong></td>
                <td>${formatInline(mk.why)}</td>
                <td>${formatInline(mk.correction)}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      ` : ''}

      <div class="summary-box">
        <strong style="font-size:8pt;color:#0043ce;text-transform:uppercase;font-family:'IBM Plex Mono',monospace;">Key Takeaways — Topic ${esc(l.topicNumber)}</strong>
        <ul>${(l.summary?.takeaways || []).map((t) => `<li>${formatInline(t)}</li>`).join('')}</ul>
      </div>
    </section>`;
  }).join('\n');

  const formulaHtml = `
  <section class="page-break">
    <h2 class="section-title">Module 0${mNum} Formula Sheet</h2>
    <p style="font-size:8.6pt;color:#525252;margin:0 0 10pt;">All key equations collected from Topics ${esc(lessons[0]?.topicNumber)}–${esc(lessons[lessons.length - 1]?.topicNumber)} for rapid exam review.</p>
    ${allEquations.length ? allEquations.map((g) => `
      <h3 class="subhead">${esc(g.topic)}</h3>
      ${g.eqs.map((e) => `<div class="eq-box">${formatMath(e)}</div>`).join('')}
    `).join('') : '<p style="font-size:8.8pt;color:#525252;">This foundational module focuses on conceptual frameworks, roles, and Python tooling rather than symbolic formulas.</p>'}
  </section>`;

  const checklistHtml = `
  <section class="page-break">
    <h2 class="section-title">Rapid-Revision Checklist</h2>
    <p style="font-size:8.6pt;color:#525252;margin:0 0 10pt;">Check off every objective before sitting the Module 0${mNum} exam.</p>
    ${allChecklist.map((c) => `
      <div class="checklist-item">
        <span class="chk-box">☐</span>
        <span><strong style="font-family:'IBM Plex Mono',monospace;font-size:7.6pt;color:#0f62fe;">[${esc(c.topic)}]</strong> ${formatInline(c.text)}</span>
      </div>`).join('')}
  </section>`;

  const renderQList = (items, label) => {
    if (!items?.length) return '';
    return `
      <h3 class="subhead">${esc(label)} (${items.length} Questions)</h3>
      ${items.map((q) => `
        <div class="q-card">
          <div class="q-meta">Q${q.questionNumber} · Part ${esc(q.part)} · ${q.marks} Marks · ${esc(q.topicTag || '')}</div>
          <div class="q-head">${formatInline(q.question)}</div>
          ${q.modelAnswer ? `
            <div class="q-ans">
              ${q.modelAnswer.shortSummary ? `<div><strong>Answer:</strong> ${formatInline(q.modelAnswer.shortSummary)}</div>` : ''}
              ${q.modelAnswer.keyPoints?.length ? `<ul>${q.modelAnswer.keyPoints.map((kp) => `<li>${formatInline(kp)}</li>`).join('')}</ul>` : ''}
            </div>` : ''}
        </div>`).join('')}`;
  };

  const qbHtml = questionBank ? `
  <section class="page-break">
    <h2 class="section-title">Practice Question Bank — Module 0${mNum}</h2>
    ${renderQList(questionBank.partAQuestions, 'Part A — Short Answer (3 Marks)')}
    ${renderQList(questionBank.partBQuestions, 'Part B — Long Answer / Worked (14 Marks)')}
    ${questionBank.partCQuestions?.length ? `
      <h3 class="subhead">Part C — Additional Titles (${questionBank.partCQuestions.length})</h3>
      <ul class="dd-list">${questionBank.partCQuestions.map((q) => `<li><strong>Q${q.questionNumber}:</strong> ${formatInline(q.question)}</li>`).join('')}</ul>` : ''}
  </section>` : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>DS-201 Module 0${mNum}: ${esc(moduleMeta.title)}</title>
  ${renderStyles(mNum, moduleMeta.title)}
</head>
<body>
  ${coverHtml}
  ${tocHtml}
  ${topicsHtml}
  ${formulaHtml}
  ${checklistHtml}
  ${qbHtml}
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
    const qbPath = path.join(ROOT, `src/data/questionBanks/module${m}.ts`);
    const qbMod = fs.existsSync(qbPath) ? loadTs(qbPath) : {};
    const questionBank = qbMod[`module${m}QuestionBank`];

    const html = buildModuleHtml(moduleMeta, lessons, questionBank);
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

    const sizeKB = (fs.statSync(pdfPath).size / 1024).toFixed(1);
    console.log(`Generated module-${m}-notes.pdf (${sizeKB} KB, ${lessons.length} topics)`);
  }
}

main();
