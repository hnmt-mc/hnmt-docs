#!/usr/bin/env node
/**
 * Machine translation changes heading text, so Japanese #anchor links in the
 * English pages would point at old slugs. This script derives ja -> en heading
 * slug maps for every translated page and rewrites those links.
 */
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join, posix, relative, resolve, sep } from 'node:path';
import GithubSlugger from 'github-slugger';

const ROOT = resolve('src/content/docs');
const EN = join(ROOT, 'en');

function cleanHeading(text) {
  return text
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[*_~]/g, '')
    .trim();
}

function headingSlugs(markdown) {
  const slugs = [];
  const slugger = new GithubSlugger();
  let fence = null;
  for (const line of markdown.split('\n')) {
    const fm = line.match(/^\s*(`{3,}|~{3,})/);
    if (fm) {
      if (!fence) fence = fm[1][0];
      else if (fence === fm[1][0]) fence = null;
      continue;
    }
    if (fence) continue;
    const hm = line.match(/^\s{0,3}#{1,6}\s+(.+?)\s*#*\s*$/);
    if (hm) slugs.push(slugger.slug(cleanHeading(hm[1])));
  }
  return slugs;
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

const files = await walk(ROOT);
const anchorMaps = new Map(); // rel -> Map<jaSlug, enSlug>

for (const rel of files) {
  let ja;
  let en;
  try {
    ja = await readFile(join(ROOT, rel), 'utf8');
    en = await readFile(join(EN, rel), 'utf8');
  } catch {
    continue;
  }
  const jaSlugs = headingSlugs(ja);
  const enSlugs = headingSlugs(en);
  if (jaSlugs.length !== enSlugs.length) {
    console.warn(`[fix-en-anchors] heading count differs for ${rel}: ${jaSlugs.length} vs ${enSlugs.length}`);
  }
  const map = new Map();
  const count = Math.min(jaSlugs.length, enSlugs.length);
  for (let i = 0; i < count; i++) {
    if (jaSlugs[i] !== enSlugs[i]) map.set(jaSlugs[i], enSlugs[i]);
  }
  anchorMaps.set(rel, map);
}

function resolveTarget(rel, pathPart) {
  if (!pathPart) return rel;
  const cleaned = pathPart.replace(/^\/+/, '');
  // Markdown links are written relative to the page URL (e.g. /life/quest/),
  // which is one folder deeper than the file for non-index pages.
  const routeDir = rel === 'index.md' ? '' : rel.endsWith('/index.md') ? posix.dirname(rel) : rel.slice(0, -3);
  const base = posix.normalize(posix.join(routeDir, cleaned)).replace(/\/+$/, '');
  const candidates = [];
  if (pathPart.endsWith('.md')) candidates.push(base);
  else candidates.push(`${base}.md`, `${base}/index.md`);
  return candidates.find((c) => anchorMaps.has(c)) ?? null;
}

let rewritten = 0;
for (const rel of files) {
  const enPath = join(EN, rel);
  let text;
  try {
    text = await readFile(enPath, 'utf8');
  } catch {
    continue;
  }
  let changed = 0;
  text = text.replace(/(!?\[[^\]]*\]\()([^)\s]+)(\))/g, (match, open, target, close) => {
    if (open.startsWith('!') || !target.includes('#')) return match;
    const hashIndex = target.indexOf('#');
    const pathPart = target.slice(0, hashIndex);
    const rawFrag = target.slice(hashIndex + 1);
    let frag;
    try { frag = decodeURIComponent(rawFrag); } catch { frag = rawFrag; }
    const targetRel = resolveTarget(rel, pathPart);
    const map = anchorMaps.get(targetRel);
    if (!map) return match;
    const mapped = map.get(frag);
    if (!mapped) return match;
    changed++;
    return `${open}${pathPart}#${mapped}${close}`;
  });
  if (changed) {
    await writeFile(enPath, text, 'utf8');
    rewritten += changed;
    console.log(`[fix-en-anchors] ${rel}: rewrote ${changed} anchor link(s)`);
  }
}
console.log(`[fix-en-anchors] done, ${rewritten} link(s) updated across ${files.length} files`);
