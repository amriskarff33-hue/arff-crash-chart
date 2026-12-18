/* Offline audit — static, dependency-free.
   Confirms the app stays a flat offline folder:
     1. every script / stylesheet / image referenced by index.html exists on disk;
     2. every asset path mentioned in shipped JS/CSS exists on disk;
     3. no <script>/<link>/<img>/CSS url() pulls from the network;
     4. no runtime network APIs are used in shipped code;
     5. every script parses.
   Run from anywhere:  node verify-offline.cjs */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
let fail = 0;
const problems = [];
function problem(msg) { fail++; problems.push(msg); }

/* 1. Tags in index.html */
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
for (const m of html.matchAll(/<(?:script|link|img|source)\b[^>]*?(?:src|href)="([^"]+)"/g)) {
  const ref = m[1];
  if (/^(https?:)?\/\//i.test(ref)) { problem('external tag reference in index.html: ' + ref); continue; }
  const clean = ref.split(/[?#]/)[0];
  if (clean && !fs.existsSync(path.join(ROOT, clean))) problem('missing file referenced by index.html: ' + ref);
}

/* 2 + 3 + 4 + 5. Shipped JS and CSS */
const scripts = [...html.matchAll(/<script\s+src="([^"?]+)(?:\?[^"]*)?"/g)].map((m) => m[1]);
const cssFiles = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"?]+)/g)].map((m) => m[1]);
const textFiles = [...scripts, ...cssFiles, 'manifest.webmanifest'];

// Deliberate, guarded placeholders (removed by onerror / rendered only when populated)
const ALLOWED_MISSING = new Set(['assets/hero-truck.png']);

for (const rel of textFiles) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) { problem('missing shipped file: ' + rel); continue; }
  const s = fs.readFileSync(full, 'utf8');
  if (rel.endsWith('.js')) {
    try { new vm.Script(s, { filename: rel }); }
    catch (e) { problem('syntax error in ' + rel + ': ' + e.message); }
  }
  if (rel.endsWith('.css') && /url\(\s*["']?(?:https?:)?\/\//i.test(s)) problem('external CSS url() in ' + rel);
  if (rel === 'manifest.webmanifest') {
    for (const m of s.matchAll(/"src"\s*:\s*"([^"]+)"/g)) {
      if (/^(https?:)?\/\//i.test(m[1])) { problem('external icon in manifest: ' + m[1]); continue; }
      if (!fs.existsSync(path.join(ROOT, m[1]))) problem('missing manifest icon: ' + m[1]);
    }
  }
}

// asset paths mentioned as strings in JS/CSS
const assetRe = /assets\/[A-Za-z0-9_./\-]+\.(?:png|jpe?g|webp|svg|gif|ico)/g;
let assetRefs = 0;
for (const rel of textFiles) {
  if (!/\.(js|css)$/.test(rel)) continue;
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) continue;
  const s = fs.readFileSync(full, 'utf8');
  for (const m of s.matchAll(assetRe)) {
    assetRefs++;
    if (ALLOWED_MISSING.has(m[0])) continue;
    if (!fs.existsSync(path.join(ROOT, m[0]))) problem('missing asset in ' + rel + ': ' + m[0]);
  }
}

// runtime network APIs (ignore comments only loosely — these tokens should never appear in shipping code)
const netRe = /\b(fetch\s*\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon|importScripts\s*\(|type\s*=\s*["']module["'])/;
for (const rel of [...scripts, ...cssFiles]) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) continue;
  const s = fs.readFileSync(full, 'utf8');
  const m = s.match(netRe);
  if (m) problem('network/module API in ' + rel + ': ' + m[0]);
}

/* data URIs are fine; protocol-relative urls in runtime code are not */
console.log('shipped scripts =', scripts.length, '| stylesheets =', cssFiles.length, '| asset refs checked =', assetRefs);

if (problems.length) {
  console.log('FAIL (' + problems.length + ')');
  problems.forEach((p) => console.log('  - ' + p));
  process.exit(1);
}
console.log('OFFLINE AUDIT PASS — no external resources, no network APIs, all local references resolve');
