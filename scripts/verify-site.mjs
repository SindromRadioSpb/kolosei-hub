import { readFile, readdir, stat, writeFile, mkdir } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';
import { parse } from 'parse5';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

const root = resolve('dist');
const origin = 'https://kolosei.com';
const errors = [], routes = [], titles = new Set(), descriptions = new Set();
let checks = 0;
function check(value, message) { checks++; if (!value) errors.push(message); }
async function walk(dir) { const out = []; for (const e of await readdir(dir, { withFileTypes: true })) { const p = join(dir, e.name); if (e.isDirectory()) out.push(...await walk(p)); else out.push(p); } return out; }
const files = await walk(root);
const exists = new Set(files.map(p => relative(root, p).replaceAll('\\', '/')));
function pathFile(path) { const p = decodeURIComponent(path).replace(/^\//, ''); return exists.has(p) ? p : (p ? p.replace(/\/$/, '') + '/index.html' : 'index.html'); }
function elements(node) { return [node, ...(node.childNodes || []).flatMap(elements)]; }
const attr = (node, name) => node.attrs?.find(a => a.name === name)?.value;
const content = node => node?.nodeName === '#text' ? node.value : (node?.childNodes || []).map(content).join('');
const cache = new Map();
async function document(file) { if (!cache.has(file)) cache.set(file, elements(parse(await readFile(join(root, file), 'utf8')))); return cache.get(file); }
for (const file of files.filter(f => f.endsWith('.html'))) {
  const rel = relative(root, file).replaceAll('\\', '/');
  const nodes = await document(rel);
  const route = '/' + rel.replace(/index\.html$/, '');
  if (/\/(?:ru\/)?projects\/$/.test(route)) continue; // Existing legacy redirect pages.
  if (route.startsWith('/play/')) { // Standalone lesson players: not search pages; their landing pages carry SEO.
    const robots = nodes.find(n => n.tagName === 'meta' && attr(n, 'name') === 'robots');
    check(/noindex/.test(attr(robots, 'content') || ''), `${route}: player must be noindex`);
    check(nodes.some(n => n.tagName === 'html' && attr(n, 'lang')), `${route}: player without lang`);
    continue;
  }
  routes.push(route);
  const tag = name => nodes.filter(n => n.tagName === name);
  const links = tag('link');
  const meta = (key, value) => tag('meta').find(n => attr(n, key) === value);
  const canonical = attr(links.find(n => attr(n, 'rel') === 'canonical'), 'href');
  const title = content(tag('title')[0]);
  const desc = attr(meta('name', 'description'), 'content');
  check(canonical === origin + route, `${route}: canonical must match served trailing-slash URL (${canonical})`);
  check(tag('h1').length === 1, `${route}: expected one h1`);
  check(title && !titles.has(title), `${route}: missing/duplicate title`); titles.add(title);
  check(desc && !descriptions.has(desc), `${route}: missing/duplicate description`); descriptions.add(desc);
  const lang = route.startsWith('/ru/') ? 'ru' : 'en';
  check(attr(tag('html')[0], 'lang') === lang, `${route}: wrong language`);
  check(!/noindex/.test(attr(meta('name', 'robots'), 'content') || ''), `${route}: unexpected noindex`);
  for (const language of ['en', 'ru', 'x-default']) {
    const alternate = attr(links.find(n => attr(n, 'hreflang') === language), 'href');
    check(!!alternate && exists.has(pathFile(new URL(alternate).pathname)), `${route}: missing ${language} alternate`);
    if (alternate) {
      const counterpart = await document(pathFile(new URL(alternate).pathname));
      check(counterpart.some(n => attr(n, 'hreflang') === lang && attr(n, 'href') === canonical), `${route}: non-reciprocal alternate ${language}`);
    }
  }
  for (const n of [...tag('a'), ...tag('link'), ...tag('img'), ...tag('video'), ...tag('script')]) {
    for (const key of ['href', 'src', 'poster']) {
      const value = attr(n, key); if (!value || /^(mailto:|tel:|data:)/.test(value)) continue;
      const url = new URL(value, canonical);
      if (url.origin !== origin) continue;
      const target = pathFile(url.pathname);
      check(exists.has(target), `${route}: missing local asset/link ${value}`);
      if (url.hash && exists.has(target) && target.endsWith('.html')) {
        // Shikmona's camera links are hash routes. A valid combination
        // of light, movement mode and location has a bundled preview.
        if (target === 'play/shikmona-lab/index.html' && url.hash.startsWith('#/tide/orbit/')) {
          const match = /^#\/tide\/orbit\/([a-z]+)\/(walk|photo)\/(day|sunset|dusk|night|rain|storm)$/.exec(url.hash);
          const prefix = match && `play/shikmona-lab/assets/${match[3]}-${match[2] === 'walk' ? 'walk' : 'observe'}-${match[1]}-`;
          check(prefix && [...exists].some(file => file.startsWith(prefix) && file.endsWith('.webp')), `${route}: invalid Shikmona view ${value}`);
          continue;
        }
        const targetNodes = await document(target);
        check(targetNodes.some(n => attr(n, 'id') === decodeURIComponent(url.hash.slice(1))), `${route}: missing anchor ${value}`);
      }
    }
  }
  const schema = tag('script').filter(n => attr(n, 'type') === 'application/ld+json');
  check(schema.length === 1, `${route}: expected one entity graph`);
  for (const n of schema) {
    try {
      const data = JSON.parse(content(n));
      check(data['@graph'].some(n => n['@type'] === 'WebPage' && n.url === canonical && n.inLanguage === lang), `${route}: graph/page mismatch`);
      if (/\/products\/(linguistpro|reading-room|machine-elements)\/$/.test(route)) check(data['@graph'].some(n => n['@type'] === 'SoftwareApplication'), `${route}: missing app entity`);
      check(!/aggregateRating|ratingValue|priceCurrency/.test(JSON.stringify(data)), `${route}: unverified rating or offer`);
    } catch (e) { check(false, `${route}: malformed JSON-LD ${e.message}`); }
  }
  const ogImage = attr(meta('property', 'og:image'), 'content');
  check(ogImage && exists.has(pathFile(new URL(ogImage).pathname)), `${route}: missing OG image`);
  for (const video of tag('video')) check(attr(video, 'autoplay') === undefined, `${route}: autoplay media`);
}
const course = 'play/machine-elements/';
const release = JSON.parse(await readFile(join(root, course, 'version.json'), 'utf8'));
check(release.product === 'machine-elements' && release.problems > 0 && release.topics > 0, 'Invalid course catalog');
const packaged = [...exists].filter(f => f.startsWith(course) && f !== course + 'version.json');
check(packaged.length === release.files && packaged.length === Object.keys(release.sha256).length, 'Unexpected player file count');
for (const name of packaged) {
  const bytes = await readFile(join(root, name));
  check(createHash('sha256').update(bytes).digest('hex') === release.sha256[name.slice(course.length)], 'Player checksum mismatch ' + name);
}
for (const prefix of ['', 'ru/']) {
  const product = prefix + 'products/machine-elements/index.html';
  check(exists.has(product) && (await document(product)).some(el => attr(el,'href')?.startsWith('/' + course)), 'Missing handbook entry in ' + product);
  for (const location of [prefix + 'index.html', prefix + 'products/index.html']) {
    check((await document(location)).some(n => attr(n, 'href') === '/' + prefix + 'products/machine-elements/'), 'Handbook not listed on ' + location);
  }
}
const sitemap = await readFile(join(root, 'sitemap-0.xml'), 'utf8');
for (const route of routes) check(sitemap.includes(`<loc>${origin}${route}</loc>`), `${route}: absent from sitemap`);
check(!/<loc>[^<]*\/projects\//.test(sitemap), 'Redirect pages must not be in sitemap');
const facts = JSON.parse(await readFile(join(root, 'facts/linguistpro.json'), 'utf8'));
const markdown = await readFile(join(root, 'llms-full.txt'), 'utf8');
const htmlReference = content(parse(await readFile(join(root, 'agents/index.html'), 'utf8')));
check(facts.agent_access.status === 'chatgpt-learner' && facts.agent_access.mcp_requires_authentication_and_authorization === true && facts.agent_access.public_self_service_mcp_signup === false, 'Agent access boundary missing');
const plugin = 'https://chatgpt.com/plugins/plugin_asdk_app_6b1c03877ff0819196088765f24a56bc';
check(facts.agent_access.chatgpt_plugin === plugin && markdown.includes(plugin), 'ChatGPT listing missing from references');
const access = facts.agent_access;
const live = JSON.parse(await readFile('src/data/linguistpro-live.json', 'utf8'));
check(access.chatgpt_name === 'Learn Hebrew with Kolosei.com' && access.chatgpt_version === live.chatgptVersion && access.chatgpt_tool_count === live.chatgptToolCount, 'ChatGPT release or inventory mismatch');
check(markdown.includes(access.chatgpt_name) && markdown.includes(access.chatgpt_tools) && markdown.includes(access.learning_plan), 'Missing tools or plan in the machine-readable reference');
for (const [prefix, language] of [['', 'en'], ['ru/', 'ru']]) {
  for (const page of ['', 'products/linguistpro/']) {
    const html = await readFile(join(root, prefix, page, 'index.html'), 'utf8');
    check(html.includes(access.chatgpt_name) && html.includes('?lang=' + language + '#tools') && html.includes(access.learning_plan + '?lang=' + language), 'Missing learner links on ' + prefix + page);
    check(html.includes(facts.learning.grammar + '?lang=' + language) && html.includes(String(live.grammarTopics)), 'Missing grammar on ' + prefix + page);
    check(html.includes(plugin) && html.includes('https://linguistpro.kolosei.com/chatgpt/?lang=' + language), 'Missing ChatGPT links on ' + prefix + page);
  }
}
for (const corpus of facts.public_corpora) {
  check((!corpus.edition_id || markdown.includes(corpus.edition_id)) && markdown.includes(`${corpus.item_count} items`), `Markdown corpus mismatch: ${corpus.slug}`);
  check(htmlReference.includes(corpus.title.en) && htmlReference.includes(String(corpus.item_count)), `HTML corpus mismatch: ${corpus.slug}`);
}
check(markdown.includes(facts.reviewed_at) && htmlReference.includes(facts.reviewed_at), 'Reference review date mismatch');
const robots = await readFile(join(root, 'robots.txt'), 'utf8');
for (const bot of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'Claude-SearchBot', 'Claude-User']) check(robots.includes(`User-agent: ${bot}`), `Missing crawler policy: ${bot}`);
check(!/Disallow:\s*\//.test(robots), 'Public content crawling blocked');
const report = { status: errors.length ? 'FAIL' : 'PASS', checkedAt: new Date().toISOString(), pages: routes.length, checks, errors, routes };
const output = process.argv.find(a => a.startsWith('--output='))?.slice(9);
if (output) { await mkdir(resolve(output, '..'), { recursive: true }); await writeFile(output, JSON.stringify(report, null, 2) + '\n'); }
console.log(JSON.stringify(report, null, 2));
assert.equal(errors.length, 0, errors.join('\n'));
