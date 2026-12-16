#!/usr/bin/env node
/**
 * Build-time English translation for the Japanese guide.
 *
 * - Source: src/content/docs/**\/*.md (Japanese, excluding src/content/docs/en)
 * - Output: src/content/docs/en/**\/*.md
 * - Only files whose Japanese source hash changed are re-translated.
 * - Uses a public Google Translate endpoint with graceful fallback; when a
 *   translation fails, the existing English file is kept (or Starlight falls
 *   back to the Japanese page if no English file exists yet).
 */
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve, sep } from 'node:path';

const ROOT = resolve('src/content/docs');
const OUT_ROOT = join(ROOT, 'en');
const CACHE_PATH = resolve('scripts/translation-cache.json');
const API = 'https://translate.googleapis.com/translate_a/single';
const HAS_JP = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff66-\uff9f]/;
const MAX_CHUNK = 3600;
const CONCURRENCY = 2;

const GLOSSARY = [
  ['日ノ本鯖', 'Hinomoto Server'],
  ['統合版（Bedrock）', 'Bedrock Edition'],
  ['統合版', 'Bedrock Edition'],
  ['Java版', 'Java Edition'],
  ['資源鯖', 'Resource Server'],
  ['ロビー', 'Lobby'],
];

// Optional manual overrides for prominent pages (applied after translation).
const OVERRIDES = {
  'index.md': {
    title: '📖 Living Guide',
    tagline: 'From your first steps to towns, shops and daily life in Hinomoto Server. Start here whenever you are unsure.',
  },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let lastRequestAt = 0;
async function pace() {
  const wait = 180 - (Date.now() - lastRequestAt);
  if (wait > 0) await sleep(wait);
  lastRequestAt = Date.now();
}

const memo = new Map();

let directBlockedUntil = 0;

async function directTranslate(text) {
  const body = new URLSearchParams({ q: text }).toString();
  const url = `${API}?client=gtx&sl=ja&tl=en&dt=t`;
  let lastError;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      await pace();
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          'User-Agent': 'Mozilla/5.0 (compatible; hnmt-docs-en/1.0)',
        },
        body,
        signal: AbortSignal.timeout(25000),
      });
      if (res.status === 429) {
        directBlockedUntil = Date.now() + 10 * 60 * 1000;
        const error = new Error('HTTP 429');
        error.rateLimited = true;
        throw error;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!Array.isArray(data) || !Array.isArray(data[0])) throw new Error('unexpected response');
      const out = data[0].map((seg) => (Array.isArray(seg) ? seg[0] ?? '' : '')).join('');
      if (!out.trim() && text.trim()) throw new Error('empty translation');
      return out;
    } catch (error) {
      lastError = error;
      if (error && error.rateLimited) break;
      if (attempt === 0) await sleep(900);
    }
  }
  throw lastError instanceof Error ? lastError : new Error('translation failed');
}

async function jinaPiece(marked) {
  const inner =
    'http://translate.googleapis.com/translate_a/single?client=gtx&sl=ja&tl=en&dt=t&q=' +
    encodeURIComponent(marked);
  const res = await fetch(`https://r.jina.ai/${inner}`, {
    headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'text/plain' },
    signal: AbortSignal.timeout(60000),
  });
  if (!res.ok) throw new Error(`Jina HTTP ${res.status}`);
  const body = await res.text();
  const marker = 'Markdown Content:';
  const index = body.indexOf(marker);
  const payload = (index === -1 ? body : body.slice(index + marker.length)).trim();
  const data = JSON.parse(payload);
  if (!Array.isArray(data) || !Array.isArray(data[0])) throw new Error('unexpected Jina response');
  return data[0].map((seg) => (Array.isArray(seg) ? seg[0] ?? '' : '')).join('');
}

// Fallback when the direct endpoint rate-limits this IP: relay the same
// translation request through Jina Reader (newlines are carried as {{NL}}).
async function apiViaJina(text) {
  const lines = text.split('\n');
  const pieces = [];
  let current = [];
  let length = 0;
  for (const line of lines) {
    if (current.length && length + line.length > 900) {
      pieces.push(current.join('\n'));
      current = [];
      length = 0;
    }
    current.push(line);
    length += line.length + 1;
  }
  if (current.length) pieces.push(current.join('\n'));
  const outputs = [];
  for (const piece of pieces) {
    let lastError;
    let translated = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        await sleep(1100);
        const raw = await jinaPiece(piece.replace(/\n/g, ' {{NL}} '));
        translated = raw.replace(/\s*\{\{\s*NL\s*\}\}\s*/g, '\n').trimEnd();
        break;
      } catch (error) {
        lastError = error;
        await sleep(1500 * (attempt + 1));
      }
    }
    if (translated === null) throw lastError instanceof Error ? lastError : new Error('proxy translation failed');
    outputs.push(translated);
  }
  return outputs.join('\n');
}

async function apiTranslate(text) {
  if (Date.now() >= directBlockedUntil) {
    try {
      return await directTranslate(text);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`[translate-en] direct API unavailable (${message}); using proxy fallback`);
      if (!(error && error.rateLimited)) directBlockedUntil = Date.now() + 2 * 60 * 1000;
    }
  }
  return apiViaJina(text);
}

function applyGlossary(text) {
  let out = text;
  for (const [ja, en] of GLOSSARY) out = out.split(ja).join(en);
  // 両 (currency) is easily mistranslated as "both".
  out = out.replace(/両(?!方|替|立|側|端|手|足|目|親|雄|極|儀|者|論|用|面|岸|翼|輪|開|建|国|家|刀|刃|切)/g, 'ryo');
  return out;
}

function fixAssetPath(path) {
  if (/^(?:\.\.\/)+assets\//.test(path)) return `../${path}`;
  return path;
}

function addToken(tokens, value) {
  const index = tokens.length;
  tokens.push(value);
  return `{{P${index}}}`;
}

function tokenize(line, tokens, imageAlt) {
  let s = line;
  // images: translate alt separately, adjust relative asset path for the en/ folder depth
  s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, dest) => {
    const translatedAlt = imageAlt.get(alt) ?? alt;
    return addToken(tokens, `![${translatedAlt}](${fixAssetPath(dest)})`);
  });
  s = s.replace(/`+[^`]*`+/g, (m) => addToken(tokens, m));
  s = s.replace(/<[^>]+>/g, (m) => addToken(tokens, m));
  s = s.replace(/\]\(([^)]+)\)/g, (_, inner) => `](${addToken(tokens, inner)})`);
  s = s.replace(/&[a-z]+;/gi, (m) => addToken(tokens, m));
  s = s.replace(/^(\s*:::[a-z]+)/, (m) => addToken(tokens, m));
  s = applyGlossary(s);
  return s;
}

function restoreTokens(text, tokens) {
  let out = text;
  for (let pass = 0; pass < 6; pass++) {
    const next = out.replace(/\{\{\s*P(\d+)\s*\}\}/g, (m, n) => tokens[Number(n)] ?? m);
    if (next === out) break;
    out = next;
  }
  return out;
}

function postFix(text) {
  return text
    .replace(/Hinomoto\s+(?:Saba|mackerel|Mackerel|saba|Sabaki|sabaki)/g, 'Hinomoto Server')
    .replace(/Hinomoto\s+Server\s+Server/g, 'Hinomoto Server');
}

async function translatePlain(text) {
  if (!text || !HAS_JP.test(text)) return text;
  if (memo.has(text)) return memo.get(text);
  const tokens = [];
  const protectedText = tokenize(text, tokens, new Map());
  const translated = await apiTranslate(protectedText);
  const result = postFix(restoreTokens(translated.trim(), tokens));
  memo.set(text, result);
  return result;
}

async function translateFrontmatter(fm) {
  const lines = fm.split('\n');
  const out = [];
  for (const line of lines) {
    const match = line.match(/^(\s*)(title|description|tagline|text):\s*(.+)$/);
    if (!match || !HAS_JP.test(match[3])) {
      out.push(line);
      continue;
    }
    const [, indent, key, rawValue] = match;
    let value = rawValue.trim();
    let quote = '';
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      quote = value[0];
      value = value.slice(1, -1);
    }
    let translated = await translatePlain(value);
    if (quote) translated = quote + translated.replaceAll(quote, '') + quote;
    out.push(`${indent}${key}: ${translated}`);
  }
  return out.join('\n');
}

async function translateBody(body) {
  const lines = body.split('\n');
  const result = new Array(lines.length);
  const pending = [];
  let fence = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
    if (fenceMatch) {
      if (!fence) fence = fenceMatch[1][0];
      else if (fence === fenceMatch[1][0]) fence = null;
      result[i] = line;
      continue;
    }
    if (fence || !line.trim() || !HAS_JP.test(line)) {
      result[i] = line;
      continue;
    }
    pending.push({ index: i, line });
  }

  // Translate image alt text first (small, unique strings).
  const imageAlt = new Map();
  const alts = new Set();
  for (const { line } of pending) {
    for (const m of line.matchAll(/!\[([^\]]+)\]\(/g)) {
      if (HAS_JP.test(m[1])) alts.add(m[1]);
    }
  }
  for (const alt of alts) imageAlt.set(alt, await translatePlain(alt));

  // Memoised pending lines are filled immediately.
  const unknown = [];
  for (const item of pending) {
    if (memo.has(item.line)) result[item.index] = memo.get(item.line);
    else unknown.push(item);
  }

  // Chunk unknown lines.
  const chunks = [];
  let current = [];
  let size = 0;
  for (const item of unknown) {
    const len = item.line.length;
    if (current.length && (current.length >= 20 || size + len > MAX_CHUNK)) {
      chunks.push(current);
      current = [];
      size = 0;
    }
    current.push(item);
    size += len;
  }
  if (current.length) chunks.push(current);

  const translateSingle = async (item) => {
    const tokens = [];
    const protectedLine = tokenize(item.line, tokens, imageAlt);
    const translated = await apiTranslate(protectedLine);
    return postFix(restoreTokens(translated.replace(/\n+$/g, ''), tokens));
  };

  const translateGroup = async (chunk) => {
    if (chunk.length === 1) {
      try {
        return [await translateSingle(chunk[0])];
      } catch (error) {
        console.warn(`  line translation failed: ${error instanceof Error ? error.message : error}`);
        return [chunk[0].line];
      }
    }
    const tokens = [];
    const protectedLines = chunk.map((item) => tokenize(item.line, tokens, imageAlt));
    try {
      const translated = await apiTranslate(protectedLines.join('\n'));
      const rawParts = translated.split('\n');
      const parts = rawParts.filter((part) => part.trim() !== '');
      const usable = rawParts.length === chunk.length ? rawParts : parts.length === chunk.length ? parts : null;
      if (usable) return usable.map((part) => postFix(restoreTokens(part, tokens)));
    } catch {
      /* split and retry below */
    }
    const mid = Math.ceil(chunk.length / 2);
    const first = await translateGroup(chunk.slice(0, mid));
    const second = await translateGroup(chunk.slice(mid));
    return [...first, ...second];
  };

  for (const chunk of chunks) {
    const linesOut = await translateGroup(chunk);
    chunk.forEach((item, idx) => {
      const value = linesOut[idx];
      result[item.index] = value;
      if (value && value !== item.line) memo.set(item.line, value);
    });
  }

  return result.join('\n');
}

function applyOverrides(relPath, translated) {
  const overrides = OVERRIDES[relPath];
  if (!overrides) return translated;
  const match = translated.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) return translated;
  let lines = match[1].split('\n');
  for (const [key, value] of Object.entries(overrides)) {
    let replaced = false;
    lines = lines.map((line) => {
      if (!replaced && line.startsWith(`${key}:`)) {
        replaced = true;
        return `${key}: ${value}`;
      }
      return line;
    });
  }
  const fm = lines.join('\n');
  return translated.slice(0, match.index ?? 0) + `---\n${fm}\n---\n` + translated.slice((match.index ?? 0) + match[0].length);
}

async function translateFile(relPath) {
  const sourcePath = join(ROOT, relPath);
  const source = await readFile(sourcePath, 'utf8');
  const match = source.match(/^---\n([\s\S]*?)\n---\n?/);
  let translated;
  if (match) {
    const head = await translateFrontmatter(match[1]);
    const body = await translateBody(source.slice(match[0].length));
    translated = `---\n${head}\n---\n${body}`;
  } else {
    translated = await translateBody(source);
  }
  // Normalize any accidental casing drift in YAML keys.
  translated = translated.replace(/^(\s*)Description:/gm, '$1description:').replace(/^(\s*)Title:/gm, '$1title:');
  translated = applyOverrides(relPath, translated);
  // Make sure relative asset references work one folder deeper.
  const outPath = join(OUT_ROOT, relPath);
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, translated, 'utf8');
  return translated;
}

async function walk(dir, base = dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (dir === base && entry.name === 'en') continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full, base)));
    else if (entry.name.endsWith('.md')) out.push(relative(base, full).split(sep).join('/'));
  }
  return out.sort();
}

async function main() {
  const force = process.env.TRANSLATE_EN_FORCE === '1';
  const skip = process.env.TRANSLATE_EN_SKIP === '1';
  if (skip) {
    console.log('[translate-en] skipped (TRANSLATE_EN_SKIP=1)');
    return;
  }
  let cache = {};
  if (existsSync(CACHE_PATH)) {
    try { cache = JSON.parse(await readFile(CACHE_PATH, 'utf8')); } catch { cache = {}; }
  }
  let files = await walk(ROOT);
  const only = (process.env.TRANSLATE_EN_ONLY || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (only.length) files = files.filter((rel) => only.includes(rel));
  const todo = [];
  let unchanged = 0;
  for (const rel of files) {
    const source = await readFile(join(ROOT, rel), 'utf8');
    const hash = createHash('sha256').update(source.replace(/\\r\\n/g, '\\n')).digest('hex');
    const outPath = join(OUT_ROOT, rel);
    if (!force && cache[rel] === hash && existsSync(outPath)) {
      unchanged++;
      continue;
    }
    todo.push({ rel, hash });
  }
  console.log(`[translate-en] ${files.length} files, ${unchanged} up to date, ${todo.length} to translate`);
  const failed = [];
  for (let i = 0; i < todo.length; i += CONCURRENCY) {
    const batch = todo.slice(i, i + CONCURRENCY);
    await Promise.all(
      batch.map(async ({ rel, hash }) => {
        try {
          await translateFile(rel);
          cache[rel] = hash;
          await writeFile(CACHE_PATH, JSON.stringify(cache, null, 2) + '\n', 'utf8');
          console.log(`  translated ${rel}`);
        } catch (error) {
          failed.push(rel);
          console.warn(`  FAILED ${rel}: ${error instanceof Error ? error.message : error}`);
        }
      }),
    );
  }
  await writeFile(CACHE_PATH, JSON.stringify(cache, null, 2) + '\n', 'utf8');
  if (failed.length) {
    console.warn(`[translate-en] ${failed.length} file(s) could not be translated (existing translations kept): ${failed.join(', ')}`);
  }
}

main().catch((error) => {
  // Never block the docs build because of translation problems.
  console.warn('[translate-en] skipped:', error instanceof Error ? error.message : error);
});
