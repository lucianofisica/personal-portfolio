import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { githubRepositories, githubSnapshot } from '../src/lib/github-metadata.ts';
import { refreshGitHubMetadata } from './update-github-metadata.mjs';

const [tioLu, orion, supermarket, planilhas, portfolio] = githubRepositories;
const old = '2026-01-01T12:00:00.000Z';
const fresh = '2026-02-01T12:00:00.000Z';
const key = (name) => name.toLowerCase();

async function fixture(t) {
  const directory = await mkdtemp(join(tmpdir(), 'portfolio-github-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const snapshotPath = join(directory, 'snapshot.json');
  const initial = {
    repositories: Object.fromEntries(githubRepositories.map((name) => [key(name), {
      url: `https://github.com/${name}`, language: 'Python', languages: { Python: 300 },
      license: null, updatedAt: old, pushedAt: old, archived: false, collectedAt: old, releases: [],
    }])),
  };
  await writeFile(snapshotPath, JSON.stringify(initial));
  return { directory, snapshotPath, initial };
}

function mockApi(overrides = {}) {
  const calls = [];
  const fetchImpl = async (url, options) => {
    const request = new URL(url);
    assert.equal(request.origin, 'https://api.github.com');
    assert.equal(options.headers.Authorization, undefined);
    assert.equal(options.redirect, 'manual');
    const [, , owner, repo, endpoint] = request.pathname.split('/');
    const name = `${owner}/${repo}`;
    assert.ok(githubRepositories.includes(name));
    const route = [name, endpoint].filter(Boolean).join('/');
    calls.push(route);
    if (Object.hasOwn(overrides, route)) return overrides[route](options);
    if (endpoint === 'languages') return Response.json({ Python: 800, HTML: 200 });
    if (endpoint === 'releases') return Response.json([]);
    return Response.json({
      full_name: name, html_url: `https://github.com/${name}`, private: false, visibility: 'public',
      language: 'Python', license: { spdx_id: 'NOASSERTION' }, updated_at: old, pushed_at: old, archived: false,
      owner: { email: 'never-export@example.invalid' },
    });
  };
  return { calls, fetchImpl };
}

test('grava somente dados validados e preserva entradas em falhas parciais', async (t) => {
  const { directory, snapshotPath, initial } = await fixture(t);
  const { fetchImpl, calls } = mockApi({
    [`${tioLu}/releases`]: () => Response.json([
      { draft: false, tag_name: 'v1', html_url: `https://github.com/${tioLu}/releases/tag/v1`, published_at: old, prerelease: false },
      { draft: true, tag_name: 'draft', html_url: `https://github.com/${tioLu}/releases/tag/draft`, published_at: null, prerelease: false },
    ]),
    [`${orion}/languages`]: () => new Response(null, { status: 503 }),
    [supermarket]: () => new Response(null, { status: 404 }),
    [planilhas]: () => Response.json({ private: true, visibility: 'private' }),
    [`${portfolio}/languages`]: () => Response.json({ Astro: -2 }),
  });
  const results = await refreshGitHubMetadata({ fetchImpl, snapshotPath, now: () => new Date(fresh) });
  assert.deepEqual(results.map(({ status }) => status), ['updated', 'failed', 'unavailable', 'unavailable', 'failed']);
  const raw = await readFile(snapshotPath, 'utf8');
  const { repositories } = githubSnapshot.parse(JSON.parse(raw));
  assert.equal(repositories[key(tioLu)].collectedAt, fresh);
  assert.deepEqual(repositories[key(tioLu)].languages, { Python: 800, HTML: 200 });
  assert.deepEqual(repositories[key(tioLu)].releases.map(({ tag }) => tag), ['v1']);
  assert.equal(repositories[key(tioLu)].license, null);
  assert.deepEqual(repositories[key(orion)], initial.repositories[key(orion)]);
  assert.deepEqual(repositories[key(portfolio)], initial.repositories[key(portfolio)]);
  assert.equal(repositories[key(supermarket)], undefined);
  assert.equal(repositories[key(planilhas)], undefined);
  assert.ok(!calls.includes(`${planilhas}/languages`));
  assert.ok(!raw.includes('@example.invalid'));
  assert.deepEqual(await readdir(directory), ['snapshot.json']);
});

test('continua após 403 comum e para após limite secundário sem tocar o snapshot', async (t) => {
  const { snapshotPath } = await fixture(t);
  const original = await readFile(snapshotPath, 'utf8');
  const { fetchImpl, calls } = mockApi({
    [tioLu]: () => Response.json({ message: 'Forbidden' }, { status: 403 }),
    [orion]: () => Response.json({ message: 'You have exceeded a secondary rate limit.' }, { status: 403 }),
  });
  const results = await refreshGitHubMetadata({ fetchImpl, snapshotPath });
  assert.deepEqual(calls, [tioLu, orion]);
  assert.deepEqual(results.map(({ status }) => status), ['failed', 'rate-limit', 'rate-limit-skipped', 'rate-limit-skipped', 'rate-limit-skipped']);
  assert.equal(await readFile(snapshotPath, 'utf8'), original);
});

for (const [status, headers] of [[403, { 'x-ratelimit-remaining': '0' }], [429, {}]]) {
  test(`interrompe a fila quando a API sinaliza limite via HTTP ${status}`, async (t) => {
    const { snapshotPath } = await fixture(t);
    const { fetchImpl, calls } = mockApi({
      [tioLu]: () => new Response(null, { status, headers }),
    });
    const results = await refreshGitHubMetadata({ fetchImpl, snapshotPath });
    assert.equal(results[0].status, 'rate-limit');
    assert.deepEqual(calls, [tioLu]);
  });
}

test('preserva a última coleta após tempo limite e aceita uma coleta vazia válida', async (t) => {
  const { snapshotPath, initial } = await fixture(t);
  const { fetchImpl } = mockApi({
    [tioLu]: ({ signal }) => new Promise((_, reject) => {
      const hold = setTimeout(() => reject(new Error('timeout não acionado')), 200);
      signal.addEventListener('abort', () => {
        clearTimeout(hold);
        reject(signal.reason);
      }, { once: true });
    }),
    [`${orion}/languages`]: () => Response.json({}),
  });
  const results = await refreshGitHubMetadata({ fetchImpl, snapshotPath, timeoutMs: 20 });
  const { repositories } = githubSnapshot.parse(JSON.parse(await readFile(snapshotPath, 'utf8')));
  assert.equal(results[0].reason, 'tempo limite excedido');
  assert.deepEqual(repositories[key(tioLu)], initial.repositories[key(tioLu)]);
  assert.deepEqual(repositories[key(orion)].languages, {});
});
