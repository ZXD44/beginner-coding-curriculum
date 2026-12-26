import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = import.meta.dirname;
const epDirs = fs.readdirSync(path.join(root, 'episodes')).filter((d) => /^ep\d{2}-/.test(d)).sort();
assert.equal(epDirs.length, 12, 'Expected 12 episode directories');

const pages = [
  'index.html',
  'resources/glossary.html',
  'resources/cheat-sheets/javascript-cheatsheet.html',
  'resources/cheat-sheets/python-cheatsheet.html',
  'resources/cheat-sheets/golang-cheatsheet.html',
  ...epDirs.map((d) => `episodes/${d}/index.html`),
];

for (const rel of pages) {
  const full = path.join(root, rel);
  const html = fs.readFileSync(full, 'utf8');
  assert.ok(!/<(script|link)[^>]+https?:\/\//i.test(html), `${rel} must not load external CDNs`);

  for (const m of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    const ref = m[1];
    if (/^https?:\/\//.test(ref)) continue;
    const target = path.resolve(path.dirname(full), ref);
    assert.ok(fs.existsSync(target), `Broken link in ${rel}: ${ref}`);
  }
}

const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (let i = 1; i <= 12; i++) {
  assert.ok(indexHtml.includes(`data-ep="${i}"`), `index.html missing data-ep="${i}"`);
}
assert.ok(indexHtml.includes('id="resetDialog"') && indexHtml.includes('id="toast"'), 'index.html missing reset modal/toast');

for (let i = 0; i < epDirs.length; i++) {
  const epHtml = fs.readFileSync(path.join(root, 'episodes', epDirs[i], 'index.html'), 'utf8');
  assert.ok(epHtml.includes(`data-ep="${i + 1}"`), `${epDirs[i]} missing data-ep="${i + 1}"`);
  assert.ok((epHtml.match(/data-task="/g) || []).length >= 2, `${epDirs[i]} needs at least 2 interactive tasks`);
}

const glossaryHtml = fs.readFileSync(path.join(root, 'resources/glossary.html'), 'utf8');
const match = glossaryHtml.match(/const glossaryData = (\{[\s\S]*?\n    \});/);
assert.ok(match, 'glossaryData not found');
const data = new Function(`return ${match[1]}`)();
const totalTerms = Object.values(data).reduce((sum, arr) => sum + arr.length, 0);
assert.ok(totalTerms >= 30, `Expected >= 30 glossary terms, got ${totalTerms}`);

for (const lang of ['javascript', 'python', 'golang']) {
  const files = fs.readdirSync(path.join(root, 'exercises', lang));
  for (const ep of ['ep01-', 'ep02-', 'ep03-', 'ep04-']) {
    assert.ok(files.some((f) => f.startsWith(ep)), `exercises/${lang} missing ${ep}*`);
  }
}

console.log(`PASS: ${pages.length} pages, ${totalTerms} glossary terms, 0 broken links, 3-language exercise parity`);
