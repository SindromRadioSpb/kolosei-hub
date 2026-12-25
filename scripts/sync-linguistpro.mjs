// Counts and versions that LinguistPro itself publishes: the tool guide and the grammar index.
//   node scripts/sync-linguistpro.mjs          writes src/data/linguistpro-live.json
//   node scripts/sync-linguistpro.mjs --check  fails when the saved copy differs from the live product
import { readFile, writeFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';

const root = 'https://linguistpro.kolosei.com';
const file = new URL('../src/data/linguistpro-live.json', import.meta.url);
const get = async path => {
  const response = await fetch(root + path, { cache: 'no-store', signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, 200, path);
  return response.text();
};
const context = { window: {} };
runInNewContext(await get('/chatgpt/directory.js'), context, { timeout: 1000 });
const directory = context.window.LinguistProDirectory;
const { topics } = JSON.parse(await get('/api/grammar'));
const live = {
  chatgptVersion: String(directory.version),
  chatgptToolCount: directory.groups.reduce((sum, group) => sum + group.tools.length, 0),
  grammarTopics: topics.length,
  grammarChapters: topics.filter(topic => topic.parts > 0).length,
};
assert.match(live.chatgptVersion, /^\d+\.\d+\.\d+$/);
for (const key of ['chatgptToolCount', 'grammarTopics', 'grammarChapters']) assert.ok(live[key] > 0, key);
if (process.argv.includes('--check')) {
  assert.deepEqual(JSON.parse(await readFile(file, 'utf8')), live, 'Run: node scripts/sync-linguistpro.mjs');
  console.log('LinguistPro facts match the live product', live);
} else {
  await writeFile(file, JSON.stringify(live, null, 2) + '\n');
  console.log(live);
}
