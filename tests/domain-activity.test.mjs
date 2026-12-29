import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { buildDomainQuery, parseDomainAggregate, createDomainActivityHandler, ZONE } from '../server/domain-activity.mjs';
import { activityView, activityCopy } from '../src/data/domain-activity.mjs';

const now = Date.parse('2026-09-22T12:00:00Z');
const body = count => ({ data: { viewer: { zones: [{ total: [{ uniq: { uniques: count } }] }] } } });
const context = { request: new Request('https://kolosei.com/api/domain-activity?zone=evil&days=999'), env: { CLOUDFLARE_ANALYTICS_TOKEN: 'test-only-secret' } };

test('domain query uses one source aggregate, fixed zone, 30 complete UTC days and no visitor dimensions', () => {
  const { start, end, query } = buildDomainQuery(now);
  assert.equal(start, '2026-08-23T00:00:00.000Z');
  assert.equal(end, '2026-09-22T00:00:00.000Z');
  assert.ok(query.includes(ZONE));
  assert.ok(query.includes('httpRequests1dGroups(limit: 1'));
  assert.ok(query.includes('uniq { uniques }'));
  assert.ok(!/dimensions|sum|requestHost|bot:/.test(query));
  assert.equal(buildDomainQuery(Date.parse('2026-03-01T00:00:00Z')).start, '2026-01-30T00:00:00.000Z');
});

test('domain parser accepts source count or zero, rejects partial and multiple groups instead of adding uniques', () => {
  assert.deepEqual(parseDomainAggregate(body(1234)), { uniqueVisitors: 1234 });
  assert.deepEqual(parseDomainAggregate(body(0)), { uniqueVisitors: 0 });
  assert.deepEqual(parseDomainAggregate({ data: { viewer: { zones: [{ total: [] }] } } }), { uniqueVisitors: 0 });
  for (const invalid of [null, {}, body('1234'), body(-1), body(1.2), body(Infinity),
    { ...body(1234), errors: [{ message: 'partial' }] },
    { data: { viewer: { zones: [] } } },
    { data: { viewer: { zones: [{ total: [...body(1).data.viewer.zones[0].total, ...body(2).data.viewer.zones[0].total] }] } } }]) {
    assert.throws(() => parseDomainAggregate(invalid));
  }
});

test('v2 public payload has explicit source/scope, no pageview fallback, no secrets or visitor data', async () => {
  const handle = createDomainActivityHandler({ now: () => now, fetcher: async (_, options) => {
    assert.ok(!options.body.includes('evil'));
    return Response.json(body(1234));
  } });
  const data = await (await handle(context)).json();
  assert.equal(data.schemaVersion, 2);
  assert.equal(data.scope, 'zone');
  assert.equal(data.uniqueVisitors, 1234);
  assert.deepEqual(Object.keys(data).sort(), ['aggregation', 'domain', 'expiresAt', 'fetchedAt', 'metric', 'period', 'periodKind', 'schemaVersion', 'scope', 'source', 'state', 'uniqueVisitors']);
  assert.ok(!JSON.stringify(data).includes('secret'));
  const failure = await (await createDomainActivityHandler({ now: () => now, fetcher: async () => Response.json({ errors: [{ message: 'denied' }] }) })(context)).json();
  assert.equal(failure.state, 'unavailable');
  assert.ok(!('uniqueVisitors' in failure));
  assert.ok(!('pageviews' in failure));
});

test('v1 cache never supplies v2, and v2 traffic remains coalesced and cached', async () => {
  let calls = 0;
  const keys = [];
  const cache = { match: async key => { keys.push(key); return Response.json({ schemaVersion: 1, state: 'available', expiresAt: new Date(now + 900000).toISOString() }); }, put: async () => {} };
  const handle = createDomainActivityHandler({ cache, now: () => now, fetcher: async () => { calls++; return Response.json(body(1234)); } });
  const responses = await Promise.all(Array.from({ length: 8 }, () => handle(context)));
  assert.equal(calls, 1);
  assert.ok(keys.every(key => key.includes('domain-activity?internal-cache=v2')));
  assert.equal((await responses[0].json()).schemaVersion, 2);
});

test('domain UI validates metric, scope, complete-day bounds and freshness; never interprets v1 pageviews as visitors', async () => {
  const data = await (await createDomainActivityHandler({ now: () => now, fetcher: async () => Response.json(body(2330)) })(context)).json();
  assert.equal(activityView(data, 'ru', now).state, 'available');
  assert.match(activityView(data, 'ru', now).value, /^≈ 2,33\sтыс\./);
  assert.equal(activityView(data, 'en', now).value, '≈ 2.33K');
  assert.equal(activityView({ ...data, uniqueVisitors: 0 }, 'ru', now).value, '0');
  for (const invalid of [null, {}, { ...data, schemaVersion: 1 }, { ...data, state: 'unavailable' },
    { ...data, uniqueVisitors: '2330' }, { ...data, scope: 'hostname' }, { ...data, metric: 'pageviews' },
    { ...data, period: { ...data.period, days: 7 } }, { ...data, expiresAt: data.fetchedAt },
    { ...data, period: { ...data.period, start: '2026-08-23T01:00:00Z', end: '2026-09-22T01:00:00Z' } },
    { ...data, fetchedAt: '2026-09-23T00:00:00Z', expiresAt: '2026-09-23T00:15:00Z' }]) {
    assert.equal(activityView(invalid, 'ru', now).state, 'unavailable');
  }
  assert.equal(activityView(data, 'ru', now + 900001).state, 'unavailable');
  assert.match(activityCopy.ru.definition, /по IP.*автоматический.*поддомены/);
  assert.match(activityCopy.en.definition, /IP-based.*automated.*subdomains/);
  assert.equal(activityCopy.ru.title, 'Уникальные посетители Kolosei.com');
  assert.equal(activityCopy.en.title, 'Unique visitors to Kolosei.com');
  assert.equal(activityCopy.ru.definition, 'Учёт по IP, включая автоматический трафик и проксируемые поддомены kolosei.com.');
  assert.equal(activityCopy.en.definition, 'IP-based, including automated traffic and proxied kolosei.com subdomains.');
});

test('banner and privacy copy use the domain metric, with visible caveats and no second collector', async () => {
  const component = await readFile(new URL('../src/components/SiteActivity.astro', import.meta.url), 'utf8');
  assert.ok(component.includes("from '../data/domain-activity.mjs'"));
  assert.ok(component.includes("fetch('/api/domain-activity'"));
  assert.ok(component.includes('{copy.definition}'));
  assert.ok(component.includes('{copy.window}'));
  assert.ok(!component.includes('clip-path: inset(50%)'));
  assert.ok(!/localStorage|document\.cookie|sendBeacon|setInterval/.test(component));
  for (const path of ['../src/pages/privacy.astro', '../src/pages/ru/privacy.astro']) {
    const privacy = await readFile(new URL(path, import.meta.url), 'utf8');
    assert.match(privacy, /Unique Visitors/);
    assert.match(privacy, /UTC/);
    assert.match(privacy, /IP/);
  }
});

test('a pending public counter refresh is protected when the product page closes', async () => {
  const work = [];
  let finish;
  const handle = createDomainActivityHandler({
    now: () => now, timeout: 250,
    fetcher: () => new Promise(resolve => { finish = resolve; }),
  });
  const first = handle({ ...context, waitUntil(promise) { work.push(promise); } });
  const second = handle(context);
  await Promise.resolve();
  finish(Response.json(body(144)));
  const [a, b] = await Promise.all([first, second]);
  assert.equal((await a.json()).uniqueVisitors, 144);
  assert.equal((await b.json()).uniqueVisitors, 144);
  assert.equal(work.length, 1);
  // Only the settlement is retained. The request, token and Response remain private.
  assert.equal(await work[0], undefined);
});

test('an abandoned cache read cannot leave subsequent product visits waiting forever', async () => {
  let clock = now, resume, calls = 0;
  const cache = {
    match: async () => {
      calls++;
      if (calls === 1) return new Promise(resolve => { resume = resolve; });
      return undefined;
    },
    put: async () => {},
  };
  const handle = createDomainActivityHandler({
    now: () => clock, timeout: 100, cache,
    fetcher: async () => Response.json(body(222)),
  });
  const first = handle(context);
  clock += 8000;
  const later = handle(context);
  const started = calls;
  const snapshot = await (await createDomainActivityHandler({
    now: () => now, fetcher: async () => Response.json(body(111)),
  })(context)).json();
  const latest = started === 2 ? await later : null;
  resume(Response.json(snapshot));
  await first;
  assert.equal(started, 2);
  assert.equal((await latest.json()).uniqueVisitors, 222);
  assert.equal((await (await handle(context)).json()).uniqueVisitors, 222);
  assert.equal(calls, 2);
});
