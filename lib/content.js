import fs from 'node:fs';
import path from 'node:path';
import productData from '@/content/products.json';
import highlights from '@/content/highlights.json';
import site from '@/content/site.json';

export const CATEGORIES = productData.categories;
export const PRODUCTS = productData.products;
export const HIGHLIGHTS = highlights;
export const SITE = site;

export function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id) || null;
}

export { priceLabel } from './format';

/** Every botanical across all formulas, A–Z, with the products it appears in. */
export function getLibrary() {
  const map = {};
  for (const p of PRODUCTS) {
    for (const [common, latin] of p.ingredients || []) {
      const key = common.replace(/[*~^]/g, '').trim();
      map[key] ||= { common, latin, where: [] };
      if (!map[key].where.includes(p.name)) map[key].where.push(p.name);
    }
  }
  return Object.keys(map).sort().map((k) => ({ ...map[k], where: map[k].where.join(' · ') }));
}

export function foundIn(key) {
  return PRODUCTS.filter((p) => (p.ingredients || []).some(([c, l]) => `${c} ${l}`.toLowerCase().includes(key))).map((p) => p.name);
}

/* ---------- lab posts: simple markdown files in /content/lab ---------- */
const LAB_DIR = path.join(process.cwd(), 'content', 'lab');

function parse(file) {
  const raw = fs.readFileSync(path.join(LAB_DIR, file), 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const meta = {};
  if (m) for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  const body = (m ? m[2] : raw).trim();
  // blocks: paragraphs and "- " lists
  const blocks = body.split(/\n\s*\n/).map((b) => {
    const lines = b.split('\n');
    if (lines.every((l) => l.trim().startsWith('- '))) return { type: 'list', items: lines.map((l) => l.trim().slice(2)) };
    return { type: 'p', text: lines.join(' ') };
  });
  return { slug: file.replace(/\.md$/, ''), ...meta, order: Number(meta.order || 99), blocks };
}

export function getPosts() {
  return fs.readdirSync(LAB_DIR).filter((f) => f.endsWith('.md')).map(parse).sort((a, b) => a.order - b.order);
}

export function getPost(slug) {
  return getPosts().find((p) => p.slug === slug) || null;
}
