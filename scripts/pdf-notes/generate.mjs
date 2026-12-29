#!/usr/bin/env node
/**
 * Generate print-friendly IBM Carbon A4 exam study PDFs for Modules 1-5.
 * Full exam-study scope per topic: objectives -> plain-English -> definitions ->
 * pillars -> diagram -> example/trick -> deep dive -> equations -> code ->
 * mistakes -> takeaways. Module end: formula sheet (every topic), rapid-revision
 * checklist, practice questions (Part A/B with model-answer points, Part C titles).
 * Reads live TypeScript data from src/data/ — content is not hand-typed here.
 *
 * Usage: node scripts/pdf-notes/generate.mjs [--module N]
 * Chrome/Chromium: CHROME_PATH env, else common paths incl. Playwright cache.
 * Two-pass: pass 1 measures topic start pages, pass 2 prints contents page numbers.
 */
import fs from 'node:fs';
import os from 'node:os';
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

function findChrome() {
  const candidates = [process.env.CHROME_PATH].filter(Boolean);
  // Playwright browser cache (Linux/macOS)
  for (const base of [path.join(os.homedir(), '.cache/ms-playwright'),
                      path.join(os.homedir(), 'Library/Caches/ms-playwright')]) {
    try {
      for (const entry of fs.readdirSync(base).sort().reverse()) {
        if (!entry.startsWith('chromium')) continue;
        for (const rel of ['chrome-linux64/chrome', 'chrome-linux/chrome',
                           'chrome-mac/Chromium.app/Contents/MacOS/Chromium',
                           'chrome-headless-shell-linux64/chrome-headless-shell']) {
          candidates.push(path.join(base, entry, rel));
        }
      }
    } catch { /* cache absent */ }
  }
  candidates.push(
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium', '/usr/bin/chromium-browser');
  for (const p of candidates) if (fs.existsSync(p)) return p;
  throw new Error('No Chrome/Chromium found. Install Chrome or set CHROME_PATH.');
}

// ---------- TypeScript data loader ----------
const cache = new Map();
function resolveTsModule(specifier, fromDir) {
  let target;
  if (specifier.startsWith('@/')) target = path.join(ROOT, 'src', specifier.slice(2));
  else if (specifier.startsWith('.')) target = path.resolve(fromDir, specifier);
  else return require(specifier);
  const file = [target, `${target}.ts`, `${target}.tsx`, path.join(target, 'index.ts')]
    .find((c) => fs.existsSync(c) && fs.statSync(c).isFile());
  if (!file) throw new Error(`Cannot resolve module "${specifier}" from ${fromDir}`);
  return loadTs(file);
}
function loadTs(filePath) {
  const abs = path.resolve(filePath);
  if (cache.has(abs)) return cache.get(abs).exports;
  const transpiled = ts.transpileModule(fs.readFileSync(abs, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
    fileName: abs,
  });
  const mod = { exports: {} };
  cache.set(abs, mod);
  new Function('exports', 'require', 'module', '__filename', '__dirname', transpiled.outputText)(
    mod.exports, (spec) => resolveTsModule(spec, path.dirname(abs)), mod, abs, path.dirname(abs));
  return mod.exports;
}

// ---------- text helpers ----------
function esc(str) {
  return String(str ?? '')
    .replace(/…/g, '...') // source range ellipses -> plain dots; no truncation anywhere
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ---------- LaTeX -> typeset HTML math ----------
const SYMBOLS = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', varepsilon: 'ε',
  eta: 'η', theta: 'θ', lambda: 'λ', Lambda: 'Λ', mu: 'μ', pi: 'π', rho: 'ρ', sigma: 'σ',
  Sigma: 'Σ', tau: 'τ', phi: 'φ', varphi: 'φ', chi: 'χ', omega: 'ω', Omega: 'Ω', ell: 'ℓ',
  sum: 'Σ', prod: '∏', int: '∫', infty: '∞', partial: '∂', nabla: '∇',
  times: '×', cdot: '·', pm: '±', mp: '∓', le: '≤', leq: '≤', ge: '≥', geq: '≥',
  ne: '≠', neq: '≠', approx: '≈', equiv: '≡', sim: '∼', propto: '∝',
  in: '∈', notin: '∉', subset: '⊂', forall: '∀', exists: '∃', mid: '∣', perp: '⊥',
  to: '→', rightarrow: '→', leftarrow: '←', Rightarrow: '⇒', Leftarrow: '⇐',
  Longrightarrow: '⟹', implies: '⇒', iff: '⇔', mapsto: '↦', leftrightarrow: '↔',
  land: '∧', lor: '∨', neg: '¬', top: 'ᵀ', dots: '...', ldots: '...', cdots: '⋯', vdots: '⋮',
  quad: ' ', qquad: '  ', arg: 'arg', min: 'min', max: 'max', log: 'log', ln: 'ln',
  exp: 'exp', sin: 'sin', cos: 'cos', tan: 'tan', det: 'det', lim: 'lim',
};
const BLACKBOARD = { R: 'ℝ', N: 'ℕ', Z: 'ℤ', Q: 'ℚ', C: 'ℂ', E: '𝔼', P: 'ℙ' };
const ACCENTS = { bar: '̄', overline: '̄', hat: '̂', tilde: '̃', vec: '⃗', dot: '̇' };

function parseMath(s) {
  let i = 0;
  function parseGroup() { // assumes s[i] === '{'
    i++;
    const inner = parseUntil('}');
    if (s[i] === '}') i++;
    return inner;
  }
  function parseArg() {
    while (s[i] === ' ') i++;
    if (s[i] === '{') return parseGroup();
    if (s[i] === '\\') return parseCommand();
    const ch = s[i] ?? '';
    i++;
    return esc(ch);
  }
  function parseCommand() {
    i++; // backslash
    let name = '';
    while (i < s.length && /[a-zA-Z]/.test(s[i])) name += s[i++];
    if (!name) { // escaped char: \{ \} \% \, \; \| \\ etc.
      const ch = s[i] ?? '';
      i++;
      if (ch === ',' || ch === ';' || ch === ' ') return ' ';
      if (ch === '!') return '';
      if (ch === '|') return '‖';
      return esc(ch);
    }
    if (name === 'frac' || name === 'dfrac' || name === 'tfrac') {
      const num = parseArg(); const den = parseArg();
      return `<span class="frac"><span class="frac-num">${num}</span><span class="frac-den">${den}</span></span>`;
    }
    if (name === 'binom') {
      const a = parseArg(); const b = parseArg();
      return `<span class="binom">(</span><span class="frac frac-plain"><span class="frac-num">${a}</span><span class="frac-den">${b}</span></span><span class="binom">)</span>`;
    }
    if (name === 'sqrt') {
      let root = '';
      if (s[i] === '[') { const end = s.indexOf(']', i); root = s.slice(i + 1, end); i = end + 1; }
      const body = parseArg();
      return `<span class="sqrt">${root ? `<sup class="sqrt-root">${esc(root)}</sup>` : ''}√<span class="sqrt-body">${body}</span></span>`;
    }
    if (name === 'text' || name === 'mathrm' || name === 'operatorname') {
      return `<span class="math-text">${parseArg()}</span>`;
    }
    if (name === 'mathbf' || name === 'boldsymbol' || name === 'bm') {
      return `<strong class="math-bold">${parseArg()}</strong>`;
    }
    if (name === 'mathcal' || name === 'mathit') return `<em>${parseArg()}</em>`;
    if (name === 'mathbb') {
      const raw = parseArg().replace(/<[^>]+>/g, '');
      return esc([...raw].map((c) => BLACKBOARD[c] || c).join(''));
    }
    if (ACCENTS[name]) return `${parseArg()}${ACCENTS[name]}`;
    if (name === 'left' || name === 'right' || name === 'big' || name === 'Big' || name === 'bigg') return '';
    if (name === 'begin') {
      const env = parseArg().replace(/<[^>]+>/g, '');
      const endTag = `\\end{${env}}`;
      const end = s.indexOf(endTag, i);
      const body = end === -1 ? s.slice(i) : s.slice(i, end);
      i = end === -1 ? s.length : end + endTag.length;
      const rows = body.split(/\\\\/).map((r) => r.trim()).filter(Boolean)
        .map((r) => `<tr>${r.split('&').map((c) => `<td>${parseMath(c.trim())}</td>`).join('')}</tr>`).join('');
      const cls = env.startsWith('p') ? 'matrix matrix-paren' : 'matrix matrix-bracket';
      return `<table class="${cls}"><tbody>${rows}</tbody></table>`;
    }
    if (name === 'end') { parseArg(); return ''; }
    if (SYMBOLS[name] !== undefined) return SYMBOLS[name];
    return `<span class="math-text">${esc(name)}</span>`; // unknown: name only, never a backslash
  }
  function parseUntil(stop) {
    let out = '';
    while (i < s.length && s[i] !== stop) {
      const ch = s[i];
      if (ch === '\\') out += parseCommand();
      else if (ch === '{') out += parseGroup();
      else if (ch === '_' || ch === '^') {
        i++;
        const arg = parseArg();
        out += ch === '_' ? `<sub>${arg}</sub>` : `<sup>${arg}</sup>`;
      } else if (ch === '$') i++;
      else { out += esc(ch); i++; }
    }
    return out;
  }
  return parseUntil(null);
}

function formatMath(raw) {
  const s = String(raw ?? '').trim().replace(/^\$\$|\$\$$/g, '').replace(/^\$|\$$/g, '');
  return `<span class="math">${parseMath(s)}</span>`;
}

function formatInline(text) {
  // Protect code spans first, then $math$, then bold.
  const parts = String(text ?? '').split(/(`[^`]+`|\$\$[^$]+\$\$|\$[^$]+\$)/g);
  return parts.map((part) => {
    if (part.startsWith('`')) return `<code class="inline-code">${esc(part.slice(1, -1))}</code>`;
    if (part.startsWith('$')) return formatMath(part);
    return esc(part).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }).join('');
}

// ---------- code wrapping: copy-valid Python ----------
function wrapCodeLine(line, limit = 94) {
  if (line.length <= limit) return [line];
  const indent = line.match(/^\s*/)[0];
  const contIndent = indent + '    ';
  const out = [];
  let rest = line;
  let first = true;
  while (rest.length > limit) {
    const budget = limit;
    // find break point: last comma/space outside quotes within budget
    let inS = null; let depth = 0; let best = -1;
    for (let j = 0; j < Math.min(rest.length, budget); j++) {
      const c = rest[j];
      if (inS) { if (c === inS && rest[j - 1] !== '\\') inS = null; continue; }
      if (c === '"' || c === "'") inS = c;
      else if ('([{'.includes(c)) depth++;
      else if (')]}'.includes(c)) depth--;
      else if ((c === ',' || c === ' ') && j > indent.length + 8) best = j;
    }
    if (best === -1) break; // cannot break safely; leave long (CSS wraps visually)
    const head = rest.slice(0, best + 1).replace(/\s+$/, '');
    const tail = rest.slice(best + 1).replace(/^\s+/, '');
    // Inside brackets: implicit continuation is valid. Otherwise backslash.
    out.push(depth > 0 || head.endsWith(',') && depth > 0 ? head : (depth > 0 ? head : head + ' \\'));
    rest = contIndent + tail;
    first = false;
  }
  out.push(rest);
  return out;
}
function wrapCode(code) {
  return String(code ?? '').split('\n').flatMap((l) => wrapCodeLine(l)).join('\n');
}

// ---------- diagram: numbered pillar cards, no false sequence arrows ----------
function wrapLabel(label, maxChars = 22) {
  const words = label.split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if (cur && (cur + ' ' + w).length > maxChars) { lines.push(cur); cur = w; }
    else cur = cur ? cur + ' ' + w : w;
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
}
function renderConceptDiagram(lesson) {
  const pillars = (lesson.coreConcept?.keyPillars || []).slice(0, 4);
  if (!pillars.length) return '';
  const n = pillars.length;
  const W = 700; const H = 78; const gap = 14;
  const boxW = (W - gap * (n - 1) - 16) / n;
  const colors = ['#0f62fe', '#007d79', '#6929c4', '#198038'];
  const nodes = pillars.map((p, idx) => {
    const x = 8 + idx * (boxW + gap);
    const label = String(p.title || '').replace(/^\d+\.\s*/, '').trim();
    const lines = wrapLabel(label);
    const startY = 40 - (lines.length - 1) * 8;
    const texts = lines.map((ln, li) =>
      `<text x="${x + boxW / 2}" y="${startY + li * 15}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="${li === 0 ? 700 : 500}" fill="#161616">${esc(ln)}</text>`).join('');
    return `
      <rect x="${x}" y="10" width="${boxW}" height="${H - 20}" rx="4" fill="#f4f4f4" stroke="${colors[idx % 4]}" stroke-width="1.3" />
      <rect x="${x}" y="10" width="${boxW}" height="5" fill="${colors[idx % 4]}" />
      <circle cx="${x + 13}" cy="26" r="8" fill="${colors[idx % 4]}" />
      <text x="${x + 13}" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#ffffff">${idx + 1}</text>
      ${texts}`;
  }).join('');
  return `<div class="diagram-box"><div class="diagram-label">KEY PILLARS AT A GLANCE</div>
    <svg viewBox="0 0 ${W} ${H}" width="100%" xmlns="http://www.w3.org/2000/svg">${nodes}</svg></div>`;
}

// ---------- deep dive structured rendering ----------
function renderDeepDive(text) {
  const raw = String(text ?? '').trim();
  if (!raw) return '';
  const blocks = raw.split(/\n\s*\n/);
  const html = [];
  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    // pipeline line: A -> B -> C (arrows, no leading bullet/number)
    if (lines.length === 1 && (lines[0].match(/→/g) || []).length >= 2 && !/^[•\d]/.test(lines[0])) {
      const steps = lines[0].split('→').map((s) => s.trim()).filter(Boolean);
      html.push(`<div class="pipeline">${steps.map((s) => `<span class="pipe-step">${formatInline(s)}</span>`).join('<span class="pipe-arrow">→</span>')}</div>`);
      continue;
    }
    let listOpen = false;
    for (const line of lines) {
      const numbered = line.match(/^(\d+)\.\s+([^:]{3,90}):\s*(.*)$/);
      const bullet = line.match(/^[•\-]\s+(.*)$/);
      if (numbered && !bullet) {
        if (listOpen) { html.push('</ul>'); listOpen = false; }
        html.push(`<h4 class="dd-head"><span class="dd-num">${numbered[1]}</span> ${formatInline(numbered[2])}</h4>`);
        if (numbered[3]) html.push(`<p class="body-text">${formatInline(numbered[3])}</p>`);
      } else if (bullet) {
        if (!listOpen) { html.push('<ul class="dd-list">'); listOpen = true; }
        const item = bullet[1];
        const labelled = item.match(/^([^:]{2,60}):\s+(.*)$/);
        html.push(labelled
          ? `<li><strong>${formatInline(labelled[1])}:</strong> ${formatInline(labelled[2])}</li>`
          : `<li>${formatInline(item)}</li>`);
      } else {
        if (listOpen) { html.push('</ul>'); listOpen = false; }
        if ((line.match(/→/g) || []).length >= 2) {
          const steps = line.split('→').map((s) => s.trim()).filter(Boolean);
          html.push(`<div class="pipeline">${steps.map((s) => `<span class="pipe-step">${formatInline(s)}</span>`).join('<span class="pipe-arrow">→</span>')}</div>`);
        } else {
          html.push(`<p class="body-text">${formatInline(line)}</p>`);
        }
      }
    }
    if (listOpen) html.push('</ul>');
  }
  return html.join('\n');
}

// ---------- styles ----------
function renderStyles(modNum, modTitle) {
  return `
  <style>
    @font-face { font-family: 'IBM Plex Sans'; font-weight: 400; src: url('../fonts/IBMPlexSans-Regular.ttf'); }
    @font-face { font-family: 'IBM Plex Sans'; font-weight: 600; src: url('../fonts/IBMPlexSans-SemiBold.ttf'); }
    @font-face { font-family: 'IBM Plex Sans'; font-weight: 700; src: url('../fonts/IBMPlexSans-Bold.ttf'); }
    @font-face { font-family: 'IBM Plex Sans'; font-weight: 400; font-style: italic; src: url('../fonts/IBMPlexSans-Italic.ttf'); }
    @font-face { font-family: 'IBM Plex Sans'; font-weight: 500; src: url('../fonts/IBMPlexSans-SemiBold.ttf'); }
    @font-face { font-family: 'IBM Plex Mono'; font-weight: 500; src: url('../fonts/IBMPlexMono-SemiBold.ttf'); }
    @font-face { font-family: 'IBM Plex Mono'; font-weight: 400; src: url('../fonts/IBMPlexMono-Regular.ttf'); }
    @font-face { font-family: 'IBM Plex Mono'; font-weight: 600; src: url('../fonts/IBMPlexMono-SemiBold.ttf'); }
    @page {
      size: A4; margin: 15mm 13mm 14mm 13mm;
      @top-left { content: "DS-201 · MODULE 0${modNum} · EXAM STUDY NOTES";
        font-family: 'IBM Plex Mono', monospace; font-size: 7pt; font-weight: 600; color: #0f62fe;
        border-bottom: 0.6pt solid #d0d0d0; padding-bottom: 2pt; }
      @top-right { content: "${modTitle.replace(/"/g, '\\"')}";
        font-family: 'IBM Plex Sans', sans-serif; font-size: 7pt; color: #525252;
        border-bottom: 0.6pt solid #d0d0d0; padding-bottom: 2pt; }
      @bottom-left { content: "Data Science Notes — Exam Study Material · ds-svu.vercel.app";
        font-family: 'IBM Plex Sans', sans-serif; font-size: 7pt; color: #6f6f6f;
        border-top: 0.5pt solid #e0e0e0; padding-top: 2pt; }
      @bottom-right { content: "Page " counter(page) " of " counter(pages);
        font-family: 'IBM Plex Mono', monospace; font-size: 7pt; color: #525252;
        border-top: 0.5pt solid #e0e0e0; padding-top: 2pt; }
    }
    @page :first { margin: 0;
      @top-left { content: none; border: none; } @top-right { content: none; border: none; }
      @bottom-left { content: none; border: none; } @bottom-right { content: none; border: none; } }
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff; color: #161616;
      font-family: 'IBM Plex Sans', -apple-system, 'Segoe UI', Roboto, sans-serif;
      font-size: 10pt; line-height: 1.5;
      -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    h2, h3, h4 { break-after: avoid; }

    /* Cover: light ink, filled page */
    .cover { width: 210mm; height: 296mm; padding: 20mm 18mm 16mm 20mm;
      border-left: 3.5mm solid #0f62fe; background: linear-gradient(180deg, #f4f8ff 0, #ffffff 55mm);
      display: flex; flex-direction: column; page-break-after: always; }
    .cover-course { font-size: 11pt; color: #525252; font-weight: 500; }
    .cover-eyebrow { font-family: 'IBM Plex Mono', monospace; font-size: 9.5pt; font-weight: 600;
      color: #0f62fe; letter-spacing: 0.08em; text-transform: uppercase; margin: 6pt 0; }
    .cover-title { font-size: 29pt; font-weight: 700; line-height: 1.12; margin: 6pt 0 8pt; }
    .cover-subtitle { font-size: 12.5pt; color: #0043ce; font-weight: 500; margin: 0 0 10pt; }
    .cover-desc { font-size: 10.5pt; color: #393939; line-height: 1.55; margin: 0 0 12pt; max-width: 155mm; }
    .cover-meta-row { display: flex; gap: 8pt; flex-wrap: wrap; margin-bottom: 16pt; }
    .meta-badge { font-family: 'IBM Plex Mono', monospace; font-size: 8.5pt; padding: 3pt 8pt;
      border: 0.8pt solid #c6c6c6; background: #ffffff; border-radius: 2pt; }
    .meta-badge.primary { border-color: #0f62fe; background: #edf5ff; color: #0043ce; font-weight: 600; }
    .toc-title { font-family: 'IBM Plex Mono', monospace; font-size: 8.5pt; text-transform: uppercase;
      color: #0f62fe; border-bottom: 1.2pt solid #0f62fe; padding-bottom: 3pt; margin-bottom: 4pt; }
    .toc-table { width: 100%; border-collapse: collapse; font-size: 9.8pt; }
    .toc-table td { padding: 5.5pt 5pt; border-bottom: 0.5pt solid #e0e0e0; vertical-align: top; }
    .toc-table td.num { font-family: 'IBM Plex Mono', monospace; font-weight: 700; color: #0f62fe; width: 14mm; }
    .toc-table td.pg { font-family: 'IBM Plex Mono', monospace; font-size: 9pt; color: #393939; text-align: right; width: 16mm; }
    .toc-table td.time { font-family: 'IBM Plex Mono', monospace; font-size: 8pt; color: #6f6f6f; text-align: right; width: 18mm; }
    .howto { margin-top: 14pt; border: 0.7pt solid #a6c8ff; background: #f4f8ff; padding: 9pt 12pt; font-size: 9.5pt; line-height: 1.55; }
    .howto strong { color: #0043ce; }
    .cover-footer { margin-top: auto; border-top: 0.8pt solid #e0e0e0; padding-top: 10pt;
      display: flex; justify-content: space-between; font-size: 9pt; color: #525252; }
    .cover-url { font-family: 'IBM Plex Mono', monospace; color: #0f62fe; font-weight: 600; white-space: nowrap; margin-left: 12pt; }

    .topic-section { page-break-before: always; }
    .topic-header { border-top: 3pt solid #0f62fe; background: #f4f4f4;
      padding: 8pt 11pt; margin-bottom: 8pt; break-inside: avoid; }
    .topic-kicker { font-family: 'IBM Plex Mono', monospace; font-size: 7.8pt;
      font-weight: 700; color: #0f62fe; text-transform: uppercase; }
    .topic-title { font-size: 16pt; font-weight: 700; margin: 2pt 0 2pt; line-height: 1.15; }
    .topic-sub { font-size: 9.3pt; color: #525252; margin: 0; line-height: 1.45; }
    .label { font-family: 'IBM Plex Mono', monospace; font-size: 8pt; font-weight: 700;
      text-transform: uppercase; letter-spacing: 0.04em; color: #0f62fe;
      margin: 10pt 0 4pt; border-bottom: 0.6pt solid #d0e2ff; padding-bottom: 2pt; break-after: avoid; }
    .body-text, .explain { font-size: 10pt; color: #262626; margin: 0 0 6pt; line-height: 1.55; }
    .objectives { margin: 0 0 4pt; padding-left: 14pt; font-size: 9.8pt; line-height: 1.5; }
    .objectives li { margin-bottom: 2.5pt; }

    .pillars-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6pt; margin-bottom: 8pt; align-items: stretch; }
    .pillar { border: 0.6pt solid #d0d0d0; border-left: 2.5pt solid #0f62fe;
      padding: 6pt 9pt; background: #fafafa; break-inside: avoid; height: 100%; }
    .pillar-t { font-weight: 700; font-size: 9.3pt; margin-bottom: 2pt; }
    .pillar-d { font-size: 9pt; color: #393939; line-height: 1.45; }

    .diagram-box { border: 0.6pt solid #d0d0d0; padding: 7pt 8pt 4pt; margin: 6pt 0 8pt; break-inside: avoid; }
    .diagram-label { font-family: 'IBM Plex Mono', monospace; font-size: 7.2pt;
      font-weight: 600; color: #6f6f6f; letter-spacing: 0.06em; margin-bottom: 3pt; }

    .defs-box { border: 0.6pt solid #d0d0d0; border-left: 2.5pt solid #6929c4;
      background: #fafafa; padding: 6pt 10pt; margin-bottom: 7pt; break-inside: avoid; }
    .defs-box ul { margin: 0; padding-left: 12pt; font-size: 9.3pt; line-height: 1.5; }
    .defs-box li { margin-bottom: 2.5pt; }
    .example-box { border: 0.6pt solid #d0d0d0; border-left: 2.5pt solid #007d79;
      background: #fafafa; padding: 7pt 10pt; font-size: 9.6pt; margin-bottom: 7pt; line-height: 1.52; break-inside: avoid; }
    .trick-box { background: #edf5ff; border-left: 2.5pt solid #0043ce;
      padding: 7pt 10pt; font-size: 9.6pt; line-height: 1.52; margin-bottom: 7pt; break-inside: avoid; }
    .box-tag { color: #0043ce; font-family: 'IBM Plex Mono', monospace; font-size: 7.5pt;
      text-transform: uppercase; font-weight: 700; }

    .dd-head { font-size: 10.8pt; font-weight: 700; margin: 9pt 0 3pt; color: #161616; }
    .dd-num { display: inline-block; background: #0f62fe; color: #fff; border-radius: 50%;
      width: 13pt; height: 13pt; line-height: 13pt; text-align: center;
      font-family: 'IBM Plex Mono', monospace; font-size: 8pt; vertical-align: 1pt; }
    .dd-list { margin: 0 0 6pt; padding-left: 14pt; font-size: 9.8pt; line-height: 1.52; }
    .dd-list li { margin-bottom: 2.5pt; }
    .pipeline { display: flex; flex-wrap: wrap; align-items: center; gap: 4pt;
      background: #f4f4f4; border: 0.6pt solid #d0d0d0; padding: 7pt 9pt; margin: 6pt 0 8pt; break-inside: avoid; }
    .pipe-step { background: #fff; border: 0.7pt solid #0f62fe; color: #0043ce; font-weight: 600;
      font-size: 8.8pt; padding: 2.5pt 7pt; border-radius: 2pt; }
    .pipe-arrow { color: #0f62fe; font-weight: 700; }

    /* Typeset math */
    .math { font-family: 'IBM Plex Sans', sans-serif; font-size: 10pt; }
    .math sub, .math sup { font-size: 72%; }
    .math-text { font-style: normal; }
    .frac { display: inline-flex; flex-direction: column; text-align: center;
      vertical-align: middle; margin: 0 2pt; font-size: 92%; }
    .frac-num { border-bottom: 0.8pt solid #161616; padding: 0 4pt 1pt; }
    .frac-den { padding: 1pt 4pt 0; }
    .frac-plain .frac-num { border-bottom: none; }
    .binom { font-size: 130%; vertical-align: middle; }
    .sqrt-body { border-top: 0.8pt solid #161616; padding: 0 2pt; }
    .sqrt-root { font-size: 65%; margin-right: -4pt; }
    table.matrix { display: inline-table; border-collapse: collapse; vertical-align: middle; margin: 0 3pt; }
    table.matrix td { padding: 1pt 5pt; text-align: center; font-size: 9.3pt; }
    table.matrix-bracket { border-left: 1.2pt solid #161616; border-right: 1.2pt solid #161616; }
    table.matrix-paren { border-left: 1.2pt solid #161616; border-right: 1.2pt solid #161616; border-radius: 6pt; }

    .eq-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6pt; margin-bottom: 7pt; align-items: stretch; }
    .eq-box { background: #edf5ff; border: 0.6pt solid #a6c8ff; border-left: 2.5pt solid #0f62fe;
      padding: 7pt 10pt; font-size: 9.8pt; line-height: 1.6; break-inside: avoid; height: 100%;
      display: flex; align-items: center; flex-wrap: wrap; }

    .code-wrap { border: 0.7pt solid #c6c6c6; margin-bottom: 8pt; }
    .code-head { background: #e0e0e0; padding: 4pt 9pt; font-size: 9pt; font-weight: 700; break-after: avoid; }
    .code-desc { padding: 5pt 9pt 0; font-size: 9.3pt; color: #393939; line-height: 1.5; }
    pre.code { margin: 0; padding: 7pt 9pt; background: #f4f4f4;
      font-family: 'IBM Plex Mono', monospace; font-size: 8.6pt; line-height: 1.45;
      white-space: pre-wrap; overflow-wrap: break-word; word-break: normal; }
    pre.out { margin: 0; padding: 6pt 9pt; background: #defbe6; border-top: 0.7pt solid #198038;
      font-family: 'IBM Plex Mono', monospace; font-size: 8.6pt; line-height: 1.42;
      white-space: pre-wrap; overflow-wrap: break-word; color: #0e6027; }

    .mistake { border: 0.6pt solid #d0d0d0; border-left: 2.5pt solid #da1e28;
      padding: 6pt 10pt; margin-bottom: 6pt; break-inside: avoid; background: #fffafa; }
    .mistake-t { font-weight: 700; font-size: 9.6pt; }
    .mistake p { margin: 2pt 0; font-size: 9.4pt; line-height: 1.5; color: #393939; }
    .mistake .fix { color: #0e6027; }

    .takeaway-box { background: #f4f4f4; border-left: 2.5pt solid #0f62fe;
      padding: 7pt 11pt; font-size: 9.6pt; line-height: 1.52; margin-top: 8pt; break-inside: avoid; }
    .takeaway-box ul { margin: 3pt 0 0; padding-left: 13pt; }
    .takeaway-box li { margin-bottom: 2pt; }
    .inline-code { font-family: 'IBM Plex Mono', monospace; font-size: 8.8pt;
      background: #f4f4f4; padding: 0 3pt; border-radius: 2pt; }

    .sheet-title { font-size: 17pt; font-weight: 700; border-bottom: 2pt solid #0f62fe;
      padding-bottom: 5pt; margin: 0 0 10pt; }
    .checklist { margin: 0; padding-left: 0; list-style: none; font-size: 9.8pt; line-height: 1.55; }
    .checklist li { margin-bottom: 4pt; padding-left: 16pt; position: relative; break-inside: avoid; }
    .checklist li::before { content: "☐"; position: absolute; left: 0; color: #0f62fe; }
    .practice-q { margin-bottom: 9pt; break-inside: avoid; }
    .practice-q .q { font-weight: 600; font-size: 10pt; line-height: 1.5; }
    .practice-q .meta { font-family: 'IBM Plex Mono', monospace; font-size: 7.8pt; color: #6f6f6f; }
    .practice-q ul { margin: 3pt 0 0; padding-left: 14pt; font-size: 9.5pt; line-height: 1.52; color: #262626; }
    .practice-q li { margin-bottom: 2pt; }
    .answer-label { font-family: 'IBM Plex Mono', monospace; font-size: 7.5pt; font-weight: 700;
      color: #0e6027; text-transform: uppercase; }
  </style>`;
}

// ---------- module HTML ----------
function buildModuleHtml(moduleMeta, lessons, questionBank, pageNumbers = {}) {
  const mNum = moduleMeta.moduleNumber;
  const pg = (key) => pageNumbers[key] ? `<td class="pg">p. ${pageNumbers[key]}</td>` : '<td class="pg"></td>';
  const formulaGroups = lessons.map((l) => ({
    topic: `${l.topicNumber} ${l.title}`,
    eqs: l.technicalExplanation?.equations || [],
    defs: SIMPLE_NOTES[l.topicNumber]?.defs || [],
  }));

  const coverHtml = `
  <section class="cover">
    <div>
      <div class="cover-course">Introduction to Data Science (DS-201)</div>
      <div class="cover-eyebrow">Module 0${mNum} · Exam Study Notes</div>
      <h1 class="cover-title">${esc(moduleMeta.title)}</h1>
      <p class="cover-subtitle">${esc(moduleMeta.subtitle)}</p>
      <p class="cover-desc">${esc(moduleMeta.description)}</p>
      <div class="cover-meta-row">
        <span class="meta-badge primary">${lessons.length} Topics</span>
        <span class="meta-badge">${esc(moduleMeta.difficulty)}</span>
        <span class="meta-badge">${esc(moduleMeta.estimatedHours)}</span>
        <span class="meta-badge">Objectives · Deep Dive · Code · Practice</span>
      </div>
      <div class="toc-title">Contents</div>
      <table class="toc-table">
        ${lessons.map((l) => `<tr>
            <td class="num">${esc(l.topicNumber)}</td>
            <td><strong>${esc(l.title)}</strong></td>
            <td class="time">~${l.estimatedMinutes} min</td>${pg(l.topicNumber)}
          </tr>`).join('')}
        <tr><td class="num">REF</td><td><strong>Formula Sheet — All Topics</strong></td><td class="time"></td>${pg('formula')}</tr>
        <tr><td class="num">REF</td><td><strong>Rapid-Revision Checklist</strong></td><td class="time"></td>${pg('revision')}</tr>
        <tr><td class="num">EXAM</td><td><strong>Practice Questions with Model Answers</strong></td><td class="time"></td>${pg('practice')}</tr>
      </table>
      <div class="howto"><strong>How to use these notes:</strong> read each topic top to bottom once
        (objectives first), redo the code examples by hand, then test yourself with the practice
        questions at the end. The formula sheet and checklist are your last-day revision pages.
        Interactive versions with animations live at ds-svu.vercel.app.</div>
    </div>
    <div class="cover-footer">
      <div><strong>Data Science Notes — Exam Study Material</strong><br/>${esc(moduleMeta.keyOutcome || '')}</div>
      <div class="cover-url">https://ds-svu.vercel.app</div>
    </div>
  </section>`;

  const topicsHtml = lessons.map((l) => {
    const simple = SIMPLE_NOTES[l.topicNumber];
    const pillars = (l.coreConcept?.keyPillars || []).slice(0, 4);
    const eqs = l.technicalExplanation?.equations || [];
    const examples = (l.codeExamples || []).slice(0, 2);
    const mistakes = (l.commonMistakes || []).slice(0, 4);
    const takeaways = l.summary?.takeaways || [];
    return `
    <section class="topic-section">
      <div class="topic-header">
        <div class="topic-kicker">Module 0${mNum} · Topic ${esc(l.topicNumber)} · ${esc(l.difficulty)} · ~${l.estimatedMinutes} min</div>
        <h2 class="topic-title">${esc(l.topicNumber)} ${esc(l.title)}</h2>
        <p class="topic-sub">${esc(l.subtitle)}</p>
      </div>

      ${l.objectives?.length ? `<div class="label">Learning Objectives</div>
        <ul class="objectives">${l.objectives.map((o) => `<li>${formatInline(o)}</li>`).join('')}</ul>` : ''}

      <div class="label">In Simple Words</div>
      <p class="explain">${simple ? `<strong>${esc(simple.plain)}</strong>` : ''}</p>
      <p class="body-text"><strong>${esc(l.coreConcept?.headline || '')}</strong> ${formatInline(l.coreConcept?.explanation || '')}</p>

      ${simple?.defs?.length ? `<div class="label">Key Definitions</div>
        <div class="defs-box"><ul>
          ${simple.defs.map(([term, def]) => `<li><strong>${esc(term)}:</strong> ${formatInline(def)}</li>`).join('')}
        </ul></div>` : ''}

      ${pillars.length ? `<div class="label">Key Pillars</div>
        <div class="pillars-grid">${pillars.map((p) => `
          <div class="pillar"><div class="pillar-t">${esc(p.title)}</div>
          <div class="pillar-d">${formatInline(p.description)}</div></div>`).join('')}
        </div>${renderConceptDiagram(l)}` : ''}

      <div class="label">Real-Life Example</div>
      <div class="example-box">${simple ? esc(simple.example)
        : `<strong>${esc(l.hook?.title || 'Example')}:</strong> ${formatInline(l.hook?.story || '')}`}</div>
      ${simple?.trick ? `<div class="trick-box"><span class="box-tag">Easy Memory Trick:</span> ${esc(simple.trick)}</div>` : ''}

      <div class="label">Deep Dive — ${esc(l.technicalExplanation?.title || 'Technical Explanation')}</div>
      ${renderDeepDive(l.technicalExplanation?.deepDive)}
      ${l.technicalExplanation?.bulletPoints?.length ? `<ul class="dd-list">
        ${l.technicalExplanation.bulletPoints.map((b) => `<li>${formatInline(b)}</li>`).join('')}</ul>` : ''}

      ${eqs.length ? `<div class="label">Key Equations</div>
        <div class="eq-grid">${eqs.map((e) => `<div class="eq-box">${formatMath(e)}</div>`).join('')}</div>` : ''}

      ${examples.length ? `<div class="label">Worked Code Examples</div>
        ${examples.map((ex, i) => `
          <div class="code-wrap">
            <div class="code-head">${esc(l.topicNumber)}.${i + 1} · ${esc(ex.title)}</div>
            ${ex.description ? `<div class="code-desc">${formatInline(ex.description)}</div>` : ''}
            <pre class="code">${esc(wrapCode(ex.code))}</pre>
            ${ex.output ? `<pre class="out">Output:\n${esc(ex.output)}</pre>` : ''}
          </div>`).join('')}` : ''}

      ${mistakes.length ? `<div class="label">Common Mistakes to Avoid</div>
        ${mistakes.map((mk) => `<div class="mistake">
          <div class="mistake-t">${formatInline(mk.mistake)}</div>
          <p><strong>Why it hurts:</strong> ${formatInline(mk.why)}</p>
          <p class="fix"><strong>Do this instead:</strong> ${formatInline(mk.correction)}</p>
        </div>`).join('')}` : ''}

      ${takeaways.length ? `<div class="takeaway-box">
        <span class="box-tag">Topic Takeaways</span>
        <ul>${takeaways.map((t) => `<li>${formatInline(t)}</li>`).join('')}</ul></div>` : ''}
    </section>`;
  }).join('\n');

  const formulaHtml = `
  <section class="topic-section">
    <h2 class="sheet-title">Module 0${mNum} Formula Sheet</h2>
    <p class="body-text">Every topic in this module, in order. Topics without equations list their key definitions instead.</p>
    ${formulaGroups.map((g) => `
      <h3 class="label">${esc(g.topic)}</h3>
      ${g.eqs.length
        ? `<div class="eq-grid">${g.eqs.map((e) => `<div class="eq-box">${formatMath(e)}</div>`).join('')}</div>`
        : `<div class="defs-box"><ul>${g.defs.map(([t, d]) => `<li><strong>${esc(t)}:</strong> ${formatInline(d)}</li>`).join('')}</ul></div>`}
    `).join('')}
  </section>`;

  const revisionHtml = `
  <section class="topic-section">
    <h2 class="sheet-title">Rapid-Revision Checklist</h2>
    <p class="body-text">Tick each line only when you can explain it aloud without looking.</p>
    ${lessons.map((l) => `
      <h3 class="label">${esc(l.topicNumber)} ${esc(l.title)}</h3>
      <ul class="checklist">
        ${(l.summary?.takeaways || []).slice(0, 3).map((t) => `<li>${formatInline(t)}</li>`).join('')}
        ${SIMPLE_NOTES[l.topicNumber]?.trick ? `<li>Memory trick: ${esc(SIMPLE_NOTES[l.topicNumber].trick)}</li>` : ''}
      </ul>`).join('')}
  </section>`;

  const renderPractice = (qs, partLabel) => qs.length ? `
    <h3 class="label">${partLabel}</h3>
    ${qs.map((q) => `
      <div class="practice-q">
        <div class="q">${q.questionNumber}. ${formatInline(q.question)}
          <span class="meta">[${q.marks} marks · ${esc(q.topicTag)}]</span></div>
        ${q.modelAnswer?.shortSummary ? `<p class="body-text" style="margin:3pt 0 0;"><span class="answer-label">Model answer:</span> ${formatInline(q.modelAnswer.shortSummary)}</p>` : ''}
        ${q.modelAnswer?.keyPoints?.length ? `<ul>${q.modelAnswer.keyPoints.slice(0, 5).map((k) => `<li>${formatInline(k)}</li>`).join('')}</ul>` : ''}
        ${q.modelAnswer?.detailedExplanation ? `<p class="body-text" style="margin-top:3pt;">${formatInline(q.modelAnswer.detailedExplanation)}</p>` : ''}
        ${q.modelAnswer?.diagramOrSteps?.length ? `<ul>${q.modelAnswer.diagramOrSteps.slice(0, 6).map((k) => `<li>${formatInline(k)}</li>`).join('')}</ul>` : ''}
        ${q.modelAnswer?.codeSnippet ? `<div class="code-wrap" style="margin-top:4pt;"><pre class="code">${esc(wrapCode(q.modelAnswer.codeSnippet))}</pre></div>` : ''}
      </div>`).join('')}` : '';

  const practiceHtml = questionBank ? `
  <section class="topic-section">
    <h2 class="sheet-title">Practice Questions with Model Answers</h2>
    <p class="body-text">${esc(questionBank.unitName)} — attempt each question before reading its model-answer points.</p>
    ${renderPractice(questionBank.partAQuestions || [], 'Part A — Short Answers')}
    ${renderPractice(questionBank.partBQuestions || [], 'Part B — Long Answers')}
    ${(questionBank.partCQuestions || []).length ? `
      <h3 class="label">Part C — Case / Application Questions (attempt in writing)</h3>
      <ul class="dd-list">${questionBank.partCQuestions.map((q) =>
        `<li><strong>${q.questionNumber}.</strong> ${formatInline(q.question)} <span class="meta">[${q.marks} marks · ${esc(q.topicTag)}]</span></li>`).join('')}</ul>` : ''}
  </section>` : '';

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" />
<title>DS-201 Module 0${mNum} Exam Study Notes — ${esc(moduleMeta.title)}</title>
${renderStyles(mNum, moduleMeta.title)}
</head>
<body>
${coverHtml}
${topicsHtml}
${formulaHtml}
${revisionHtml}
${practiceHtml}
</body>
</html>`;
}

// ---------- generation with contents page-number passes ----------
function printPdf(chrome, htmlPath, pdfPath) {
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox',
    '--no-pdf-header-footer', '--generate-pdf-document-outline',
    '--virtual-time-budget=15000',
    `--print-to-pdf=${pdfPath}`, `file://${htmlPath}`,
  ], { stdio: 'pipe', timeout: 180000 });
}

function measurePages(pdfPath, lessons) {
  // Returns {topicNumber: page, formula, revision, practice} via pdftotext page breaks.
  let text;
  try {
    text = execFileSync('pdftotext', ['-layout', pdfPath, '-'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  } catch { return {}; }
  const pages = text.split('\f');
  const found = {};
  pages.forEach((pageText, idx) => {
    const page = idx + 1;
    if (page === 1) return; // cover/contents
    for (const l of lessons) {
      const kicker = new RegExp(`TOPIC ${l.topicNumber.replace('.', '\\.')}(?![0-9])`);
      if (!found[l.topicNumber] && kicker.test(pageText)) found[l.topicNumber] = page;
    }
    if (!found.formula && /Formula Sheet/.test(pageText) && !/Contents/.test(pageText)) found.formula = page;
    if (!found.revision && pageText.includes('Rapid-Revision Checklist')) found.revision = page;
    if (!found.practice && pageText.includes('Practice Questions with Model Answers')) found.practice = page;
  });
  return found;
}

const FONT_FILES = {
  'IBMPlexSans-Regular.ttf': 'https://fonts.gstatic.com/s/ibmplexsans/v23/zYXGKVElMYYaJe8bpLHnCwDKr932-G7dytD-Dmu1swZSAXcomDVmadSD6llzAA.ttf',
  'IBMPlexSans-SemiBold.ttf': 'https://fonts.gstatic.com/s/ibmplexsans/v23/zYXGKVElMYYaJe8bpLHnCwDKr932-G7dytD-Dmu1swZSAXcomDVmadSDNF5zAA.ttf',
  'IBMPlexSans-Bold.ttf': 'https://fonts.gstatic.com/s/ibmplexsans/v23/zYXGKVElMYYaJe8bpLHnCwDKr932-G7dytD-Dmu1swZSAXcomDVmadSDDV5zAA.ttf',
  'IBMPlexSans-Italic.ttf': 'https://fonts.gstatic.com/s/ibmplexsans/v23/zYXEKVElMYYaJe8bpLHnCwDKhdTEG46kmUZQCX598fQbM4jw8V78x9OWIhqbQ6g9.ttf',
  'IBMPlexMono-Regular.ttf': 'https://fonts.gstatic.com/s/ibmplexmono/v23/-F63fjptAgt5VM-kVkqdyU8n5ig.ttf',
  'IBMPlexMono-SemiBold.ttf': 'https://fonts.gstatic.com/s/ibmplexmono/v23/-F6qfjptAgt5VM-kVkqdyU8n3vAO8lc.ttf',
};
function ensureFonts() {
  const dir = path.join(__dirname, 'fonts');
  fs.mkdirSync(dir, { recursive: true });
  for (const [name, url] of Object.entries(FONT_FILES)) {
    const dest = path.join(dir, name);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 10000) continue;
    try {
      execFileSync('curl', ['-fsSL', '--max-time', '60', '-o', dest, url], { stdio: 'pipe' });
    } catch {
      console.warn(`Warning: could not download ${name}; PDF will fall back to system fonts.`);
    }
  }
}

function main() {
  const chrome = findChrome();
  ensureFonts();
  fs.mkdirSync(HTML_DIR, { recursive: true });
  fs.mkdirSync(PDF_DIR, { recursive: true });
  const { courseConfig } = loadTs(path.join(ROOT, 'src/data/courseData.ts'));
  const onlyArg = process.argv.indexOf('--module');
  const modules = onlyArg > -1 ? [Number(process.argv[onlyArg + 1])] : [1, 2, 3, 4, 5];

  for (const m of modules) {
    const moduleMeta = courseConfig.modules.find((x) => x.moduleNumber === m);
    const lessons = loadTs(path.join(ROOT, `src/data/lessons/module${m}/index.ts`))[`module${m}LessonList`];
    const questionBank = loadTs(path.join(ROOT, `src/data/questionBanks/module${m}.ts`))[`module${m}QuestionBank`];
    const htmlPath = path.join(HTML_DIR, `module-${m}-notes.html`);
    const pdfPath = path.join(PDF_DIR, `module-${m}-notes.pdf`);

    let pageNumbers = {};
    for (let pass = 1; pass <= 3; pass++) {
      fs.writeFileSync(htmlPath, buildModuleHtml(moduleMeta, lessons, questionBank, pageNumbers), 'utf8');
      printPdf(chrome, htmlPath, pdfPath);
      const measured = measurePages(pdfPath, lessons);
      if (JSON.stringify(measured) === JSON.stringify(pageNumbers)) break;
      pageNumbers = measured;
      if (pass === 3) { // final print with last measured numbers
        fs.writeFileSync(htmlPath, buildModuleHtml(moduleMeta, lessons, questionBank, pageNumbers), 'utf8');
        printPdf(chrome, htmlPath, pdfPath);
      }
    }
    console.log(`Generated module-${m}-notes.pdf (${(fs.statSync(pdfPath).size / 1024).toFixed(1)} KB, ${lessons.length} topics, contents pages: ${JSON.stringify(pageNumbers)})`);
  }
}

main();
