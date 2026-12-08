// Deploy dist/ to cyber_GO through the DirectAdmin API (runs in GitHub Actions).
//
//   node scripts/da-deploy.mjs inspect   -> list the domain folder, change nothing
//   node scripts/da-deploy.mjs deploy    -> upload dist as a new release and swap it with public_html
//
// Env: DA_URL (e.g. https://s24.cyber-folks.pl:2223), DA_USER, DA_KEY (DirectAdmin Login Key), DA_DOMAIN.
// A public_html that contains wp-config.php is never deleted: it is renamed to wp-backup-<date> (outside the web root).

import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const { DA_URL, DA_USER, DA_KEY } = process.env;
const DOMAIN = process.env.DA_DOMAIN || 'productpope.com';
const ROOT = `/domains/${DOMAIN}`;
const mode = process.argv[2] || 'inspect';

if (!DA_URL || !DA_USER || !DA_KEY) {
  console.log('::warning::DA_URL / DA_USER / DA_KEY not set. Nothing to do.');
  process.exit(0);
}

const auth = 'Basic ' + Buffer.from(`${DA_USER}:${DA_KEY}`).toString('base64');

async function da(cmd, { params, body, method } = {}) {
  const url = new URL(`/${cmd}`, DA_URL);
  if (params) for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url, {
    method: method || (body ? 'POST' : 'GET'),
    headers: { Authorization: auth, ...(body && !(body instanceof FormData) ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}) },
    body: body instanceof FormData ? body : body ? new URLSearchParams(body) : undefined,
    redirect: 'manual',
  });
  const text = await res.text();
  if (res.status >= 300) throw new Error(`${cmd}: HTTP ${res.status} ${text.slice(0, 300)}`);
  const parsed = Object.fromEntries(new URLSearchParams(text));
  if (parsed.error === '1') throw new Error(`${cmd}: ${parsed.text || ''} ${parsed.details || ''}`.trim());
  return { text, parsed };
}

// DirectAdmin file-manager listing: one urlencoded entry per key, value is "name=..&type=..&..."
async function list(path) {
  const { text } = await da('CMD_API_FILE_MANAGER', { params: { path } });
  const out = [];
  for (const [key, val] of new URLSearchParams(text)) {
    const e = Object.fromEntries(new URLSearchParams(val));
    out.push({ path: key, name: key.split('/').pop(), type: e.type, size: e.size, islink: e.islink, link: e.linkpath });
  }
  return out;
}

const fm = (body) => da('CMD_API_FILE_MANAGER', { body });

async function main() {
  console.log(`DirectAdmin ${DA_URL} as ${DA_USER}, ${ROOT}`);
  const top = await list(ROOT);
  console.log('Domain folder:');
  for (const e of top) console.log(`  ${e.type}\t${e.name}${e.islink === 'yes' ? ' -> ' + e.link : ''}`);
  const pub = await list(`${ROOT}/public_html`);
  const hasWp = pub.some((e) => e.name === 'wp-config.php');
  console.log(`public_html: ${pub.length} entries, WordPress: ${hasWp ? 'yes' : 'no'}`);

  if (mode === 'delete-wp-backup') {
    // One-off, asked for by the owner: remove the WordPress backup folders.
    const targets = top.filter((e) => /^wp-backup-\d+$/.test(e.name));
    if (!targets.length) return console.log('no wp-backup-* folders');
    const del = { action: 'multiple', button: 'delete', path: ROOT };
    targets.forEach((e, i) => (del[`select${i}`] = `${ROOT}/${e.name}`));
    await fm(del);
    const after = await list(ROOT);
    for (const e of targets) console.log(`${e.name}: ${after.some((x) => x.name === e.name) ? 'STILL THERE' : 'deleted'}`);
    return;
  }
  if (mode === 'inspect') {
    const { text } = await da('CMD_API_FILE_MANAGER', { params: { path: ROOT } });
    for (const [k, v] of new URLSearchParams(text)) if (/(private|public)_html$/.test(k)) console.log(`raw ${k}: ${v}`);
    const privList = await list(`${ROOT}/private_html`).catch((e) => [{ name: 'ERR ' + e.message }]);
    console.log(`private_html entries: ${privList.length}`);
    for (const e of pub) console.log(`  pub ${e.type}\t${e.name}\t${e.size}`);
    const up = await list(`${ROOT}/public_html/wp-content/uploads`).catch(() => []);
    const walk = async (dir, depth) => {
      for (const e of await list(dir).catch(() => [])) {
        if (e.name === '..' || e.path === dir || !e.path.startsWith(dir + '/')) continue;
        if (e.type === 'dir' && depth > 0) await walk(e.path, depth - 1);
        else console.log(`  tree ${e.type}\t${e.path.replace(ROOT + '/public_html', '')}\t${e.size}`);
      }
    };
    for (const y of ['2023', '2024', '2025', '2026']) await walk(`${ROOT}/public_html/wp-content/uploads/${y}`, 1);
    await walk(`${ROOT}/public_html/chat`, 1);
    await walk(`${ROOT}/public_html/productpope.com`, 1);
    return;
  }
  if (mode !== 'deploy') throw new Error(`unknown mode ${mode}`);

  const priv = top.find((e) => e.name === 'private_html');
  if (priv && priv.islink !== "1" && priv.islink !== "yes") {
    console.log('::warning::private_html is a real folder, not a link to public_html. HTTPS may serve it instead.');
  }

  const stamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 12);
  const release = `release-${stamp}`;

  // 1. zip dist (dotfiles included: .htaccess)
  execFileSync('zip', ['-qr', '../site.zip', '.'], { cwd: 'dist' });
  const zip = fs.readFileSync('site.zip');
  console.log(`site.zip: ${(zip.length / 1024).toFixed(0)} KB`);

  // 2. upload zip to the domain folder
  const form = new FormData();
  form.set('action', 'upload');
  form.set('path', ROOT);
  form.set('file1', new Blob([zip]), `${release}.zip`);
  await da('CMD_FILE_MANAGER', { body: form });
  console.log('uploaded');

  // 3. extract into a fresh folder
  await fm({ action: 'folder', path: ROOT, name: release });
  await fm({ action: 'extract', path: `${ROOT}/${release}.zip`, directory: `${ROOT}/${release}`, page: '2' });
  const check = await list(`${ROOT}/${release}`);
  if (!check.some((e) => e.name === 'index.html')) throw new Error('extract failed: no index.html in release');
  console.log(`extracted ${check.length} entries into ${release}`);

  // 4. swap: public_html -> old, release -> public_html
  const old = hasWp ? `wp-backup-${stamp}` : `previous-${stamp}`;
  await fm({ action: 'rename', path: ROOT, old: 'public_html', filename: old });
  try {
    await fm({ action: 'rename', path: ROOT, old: release, filename: 'public_html' });
  } catch (err) {
    await fm({ action: 'rename', path: ROOT, old, filename: 'public_html' }); // roll back
    throw err;
  }
  console.log(`live. old site kept as ${old}`);

  // 5. clean up: the zip and older non-WordPress releases
  const del = { action: 'multiple', button: 'delete', path: ROOT, select0: `${ROOT}/${release}.zip` };
  let i = 1;
  for (const e of top) if (/^previous-\d+$/.test(e.name)) del[`select${i++}`] = `${ROOT}/${e.name}`;
  await fm(del).catch((e) => console.log(`::warning::cleanup: ${e.message}`));
}

main().catch((e) => {
  console.error(`::error::${e.message}`);
  process.exit(1);
});
