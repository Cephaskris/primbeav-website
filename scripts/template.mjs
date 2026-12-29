#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const TEMPLATES_DIR = path.join(ROOT, 'build-templates');
const STARTER_DIR = path.join(TEMPLATES_DIR, '_starter');
const EXPORTS_DIR = path.join(TEMPLATES_DIR, '_exports');

const [, , command, rawSlug] = process.argv;

function sanitizeSlug(input) {
  return (input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function listTemplates() {
  if (!fs.existsSync(TEMPLATES_DIR)) {
    console.log('No build-templates directory yet.');
    return;
  }
  const entries = fs
    .readdirSync(TEMPLATES_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('_'))
    .map((d) => d.name)
    .sort();

  if (entries.length === 0) {
    console.log('No client build templates yet. Create one with:');
    console.log('  npm run template:new -- <business-slug>');
    return;
  }

  console.log(`Client build templates (${entries.length}):`);
  for (const name of entries) {
    const hasPreview = fs.existsSync(path.join(TEMPLATES_DIR, name, '_preview.html'));
    console.log(`  - build-templates/${name}/${hasPreview ? '  (preview bundled)' : ''}`);
  }
}

function createTemplate(slug) {
  if (!slug) {
    console.error('Usage: npm run template:new -- <business-slug>');
    process.exit(1);
  }
  const targetDir = path.join(TEMPLATES_DIR, slug);
  if (fs.existsSync(targetDir)) {
    console.error(`Template folder already exists: build-templates/${slug}/`);
    process.exit(1);
  }
  fs.mkdirSync(targetDir, { recursive: true });
  for (const file of ['index.html', 'styles.css', 'script.js']) {
    const src = path.join(STARTER_DIR, file);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(targetDir, file));
    }
  }
  console.log(`Created standalone client template: build-templates/${slug}/`);
  console.log('Files: index.html, styles.css, script.js');
}

function bundleTemplate(slug) {
  if (!slug) {
    console.error('Usage: npm run template:bundle -- <business-slug>');
    process.exit(1);
  }
  const targetDir = path.join(TEMPLATES_DIR, slug);
  const indexPath = path.join(targetDir, 'index.html');
  if (!fs.existsSync(indexPath)) {
    console.error(`Missing build-templates/${slug}/index.html`);
    process.exit(1);
  }

  let html = fs.readFileSync(indexPath, 'utf8');

  // Inline local <link rel="stylesheet" href="./styles.css" />
  html = html.replace(
    /<link\s+[^>]*rel=["']stylesheet["'][^>]*href=["'](?:\.\/)?([^"']+\.css)["'][^>]*\/?>/gi,
    (match, relPath) => {
      if (/^https?:\/\//i.test(relPath)) return match;
      const cssPath = path.join(targetDir, relPath);
      if (!fs.existsSync(cssPath)) return match;
      const css = fs.readFileSync(cssPath, 'utf8');
      return `<style>\n${css}\n</style>`;
    }
  );

  // Inline local <script src="./script.js"></script>
  html = html.replace(
    /<script\s+[^>]*src=["'](?:\.\/)?([^"']+\.js)["'][^>]*><\/script>/gi,
    (match, relPath) => {
      if (/^https?:\/\//i.test(relPath)) return match;
      const jsPath = path.join(targetDir, relPath);
      if (!fs.existsSync(jsPath)) return match;
      const js = fs.readFileSync(jsPath, 'utf8');
      return `<script>\n${js}\n</script>`;
    }
  );

  // Inline local image assets (./assets/...) as deduplicated data URIs so _preview.html stays lightweight in /p/[slug]
  const mimeMap = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
  };

  const assetCache = new Map();
  const seenAssets = new Set();
  let hasDuplicates = false;

  const getDataUri = (relPath) => {
    if (assetCache.has(relPath)) return assetCache.get(relPath);
    const assetPath = path.join(targetDir, relPath);
    if (!fs.existsSync(assetPath)) return null;
    const ext = path.extname(assetPath).toLowerCase();
    const mime = mimeMap[ext];
    if (!mime) return null;
    const uri = `data:${mime};base64,${fs.readFileSync(assetPath).toString('base64')}`;
    assetCache.set(relPath, uri);
    return uri;
  };

  html = html.replace(
    /(src|href)=["'](?:\.\/)?(assets\/[^"']+)["']/gi,
    (match, attr, relPath) => {
      const uri = getDataUri(relPath);
      if (!uri) return match;
      if (attr.toLowerCase() === 'src') {
        if (!seenAssets.has(relPath)) {
          seenAssets.add(relPath);
          return `data-asset-key="${relPath}" src="${uri}"`;
        }
        hasDuplicates = true;
        return `data-asset-ref="${relPath}" src=""`;
      }
      return `${attr}="${uri}"`;
    }
  );

  html = html.replace(
    /url\(["']?(?:\.\/)?(assets\/[^"')]+)["']?\)/gi,
    (match, relPath) => {
      const uri = getDataUri(relPath);
      return uri ? `url("${uri}")` : match;
    }
  );

  if (hasDuplicates) {
    const hydrateScript = `<script>(function(){document.querySelectorAll('[data-asset-ref]').forEach(function(el){var k=el.getAttribute('data-asset-ref');var srcEl=document.querySelector('[data-asset-key="'+k+'"]');if(srcEl)el.setAttribute('src',srcEl.getAttribute('src'));});})();</script>`;
    html = html.replace('</body>', `${hydrateScript}\n</body>`);
  }

  const outPath = path.join(targetDir, '_preview.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Bundled single-file preview: build-templates/${slug}/_preview.html`);
  console.log('Upload or paste this file in /admin/leads/:id -> Paste HTML to preview at /p/[slug].');
}

function exportTemplate(slug) {
  if (!slug) {
    console.error('Usage: npm run template:export -- <business-slug>');
    process.exit(1);
  }
  const targetDir = path.join(TEMPLATES_DIR, slug);
  if (!fs.existsSync(targetDir)) {
    console.error(`Template folder not found: build-templates/${slug}/`);
    process.exit(1);
  }

  fs.mkdirSync(EXPORTS_DIR, { recursive: true });
  const zipPath = path.join(EXPORTS_DIR, `${slug}.zip`);
  if (fs.existsSync(zipPath)) {
    fs.unlinkSync(zipPath);
  }

  execFileSync('zip', ['-r', zipPath, slug, '-x', `${slug}/_preview.html`, `${slug}/.DS_Store`], {
    cwd: TEMPLATES_DIR,
    stdio: 'inherit',
  });

  console.log(`Exported standalone hosting package: build-templates/_exports/${slug}.zip`);
}

const slug = sanitizeSlug(rawSlug);

switch (command) {
  case 'list':
    listTemplates();
    break;
  case 'new':
    createTemplate(slug);
    break;
  case 'bundle':
    bundleTemplate(slug);
    break;
  case 'export':
    exportTemplate(slug);
    break;
  default:
    console.log('Usage:');
    console.log('  npm run template:list');
    console.log('  npm run template:new -- <business-slug>');
    console.log('  npm run template:bundle -- <business-slug>');
    console.log('  npm run template:export -- <business-slug>');
    process.exit(1);
}
