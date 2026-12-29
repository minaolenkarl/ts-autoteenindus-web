import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', 'dist', '.astro', '.git'].includes(entry.name)) continue;
      out.push(...walk(full));
    } else if (/\.(astro|ts|tsx|js|mjs|css|svg|md)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

const files = walk(process.cwd()).filter((f) => !f.endsWith('audit.test.mjs'));

test('Zero Lucide imports or references', () => {
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    assert.equal(/lucide/i.test(text), false, `Found lucide reference in ${file}`);
  }
});

test('Zero em dashes (U+2014) anywhere in codebase', () => {
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    assert.equal(text.includes('\u2014'), false, `Found em dash in ${file}`);
  }
});

test('Zero emojis anywhere in codebase', () => {
  const emojiRe = /\p{Extended_Pictographic}/u;
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    assert.equal(emojiRe.test(text), false, `Found emoji in ${file}`);
  }
});

test('Zero pure white (#fff / #ffffff) backgrounds or colors', () => {
  const pureWhiteRe = /#(?:fff|ffffff)\b/i;
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    assert.equal(pureWhiteRe.test(text), false, `Found pure white hex in ${file}`);
  }
});

test('Zero CSS gradients', () => {
  const gradRe = /(?:linear|radial|conic)-gradient\s*\(/i;
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    assert.equal(gradRe.test(text), false, `Found CSS gradient in ${file}`);
  }
});

test('Zero "It is not X, it is Y" cliché phrasing', () => {
  const clicheRe = /(?:it'?s not\s+[^.,;]+,\s*it'?s|see pole lihtsalt|это не просто)/i;
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    assert.equal(clicheRe.test(text), false, `Found cliché pattern in ${file}`);
  }
});

test('Built HTML has zero inline module scripts (strict CSP compatibility)', () => {
  const indexHtml = path.join(process.cwd(), 'dist', 'index.html');
  if (!fs.existsSync(indexHtml)) return;
  const html = fs.readFileSync(indexHtml, 'utf8');
  assert.equal(
    /<script\s+type="module"\s*>/i.test(html),
    false,
    'Found inline <script type="module"> in dist/index.html; strict CSP script-src self will block it'
  );
  assert.equal(
    /<script\s+type="module"\s+src="\/_astro\/[^"]+\.js"/i.test(html),
    true,
    'Expected external bundled module script in dist/index.html'
  );
});
