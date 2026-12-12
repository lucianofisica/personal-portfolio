import { randomUUID } from 'node:crypto';
import { readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { z } from 'astro/zod';
import { githubDate, githubLanguages, githubRepositories, githubSnapshot, githubText, repositoryKey } from '../src/lib/github-metadata.ts';

const defaultPath = fileURLToPath(new URL('../src/data/github-projects.json', import.meta.url));
const repositoryResponse = z.object({
  full_name: githubText,
  html_url: z.url(),
  private: z.boolean(),
  visibility: z.string(),
  language: githubText.nullable(),
  license: z.object({ spdx_id: githubText.nullable() }).nullable(),
  updated_at: githubDate,
  pushed_at: githubDate.nullable(),
  archived: z.boolean(),
});
const releasesResponse = z.array(z.object({
  draft: z.boolean(),
  tag_name: githubText,
  html_url: z.url(),
  published_at: githubDate.nullable(),
  prerelease: z.boolean(),
}));

class GitHubError extends Error {
  constructor(message, kind) {
    super(message);
    this.kind = kind;
  }
}

async function request(fetchImpl, path, { repository = false, timeoutMs }) {
  const response = await fetchImpl(`https://api.github.com${path}`, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'personal-portfolio-metadata' },
    redirect: 'manual',
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (!response.ok) {
    if (response.status === 404 || (repository && response.status >= 300 && response.status < 400)) {
      throw new GitHubError(`HTTP ${response.status}`, 'unavailable');
    }

    const rateLimited = response.status === 429 || (response.status === 403 && (
      response.headers.get('x-ratelimit-remaining') === '0' || response.headers.has('retry-after') ||
      /rate limit/i.test((await response.json().catch(() => null))?.message ?? '')
    ));
    throw new GitHubError(`HTTP ${response.status}`, rateLimited ? 'rate-limit' : 'request');
  }

  return response.json();
}

async function collect(fetchImpl, name, now, timeoutMs) {
  const path = `/repos/${name}`;
  const response = await request(fetchImpl, path, { repository: true, timeoutMs });
  if (response?.private === true || (typeof response?.visibility === 'string' && response.visibility !== 'public')) {
    throw new GitHubError('repositório sem visibilidade pública', 'unavailable');
  }
  const repo = repositoryResponse.parse(response);
  if (repo.full_name.toLowerCase() !== name.toLowerCase() || repositoryKey(repo.html_url) !== name.toLowerCase()) {
    throw new GitHubError('identidade fora da allowlist', 'unavailable');
  }

  const languages = githubLanguages.parse(await request(fetchImpl, `${path}/languages`, { timeoutMs }));
  const releases = [];
  for (let page = 1; ; page++) {
    const batch = releasesResponse.parse(await request(fetchImpl, `${path}/releases?per_page=100&page=${page}`, { timeoutMs }));
    for (const release of batch) {
      if (release.draft || !release.published_at) continue;
      releases.push({
        tag: release.tag_name,
        url: release.html_url,
        publishedAt: release.published_at,
        prerelease: release.prerelease,
      });
    }
    if (batch.length < 100) break;
  }
  releases.sort((first, second) => second.publishedAt.localeCompare(first.publishedAt));

  return {
    url: `https://github.com/${repo.full_name}`,
    language: repo.language,
    languages,
    license: repo.license?.spdx_id === 'NOASSERTION' ? null : (repo.license?.spdx_id ?? null),
    updatedAt: repo.updated_at,
    pushedAt: repo.pushed_at,
    archived: repo.archived,
    collectedAt: now().toISOString(),
    releases,
  };
}

async function writeSnapshot(path, content) {
  const temporary = `${path}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporary, content, { flag: 'wx' });
    await rename(temporary, path);
  } finally {
    await unlink(temporary).catch((error) => {
      if (error.code !== 'ENOENT') throw error;
    });
  }
}

export async function refreshGitHubMetadata({ fetchImpl = fetch, snapshotPath = defaultPath, now = () => new Date(), timeoutMs = 8000 } = {}) {
  const previous = await readFile(snapshotPath, 'utf8');
  const { repositories } = githubSnapshot.parse(JSON.parse(previous));
  let changed = false;
  let limited = false;
  const results = [];

  for (const name of githubRepositories) {
    const key = name.toLowerCase();
    if (limited) {
      results.push({ name, status: 'rate-limit-skipped' });
      continue;
    }

    try {
      const entry = await collect(fetchImpl, name, now, timeoutMs);
      githubSnapshot.parse({ repositories: { [key]: entry } });
      repositories[key] = entry;
      changed = true;
      results.push({ name, status: 'updated' });
    } catch (error) {
      if (error instanceof GitHubError && error.kind === 'unavailable') {
        if (Object.hasOwn(repositories, key)) {
          delete repositories[key];
          changed = true;
        }
        results.push({ name, status: 'unavailable', reason: error.message });
        continue;
      }

      limited = error instanceof GitHubError && error.kind === 'rate-limit';
      const reason = error instanceof GitHubError ? error.message :
        error?.name === 'TimeoutError' ? 'tempo limite excedido' :
        error instanceof z.ZodError ? 'resposta inválida' : 'falha de rede ou resposta ilegível';
      results.push({ name, status: limited ? 'rate-limit' : 'failed', reason, retained: Object.hasOwn(repositories, key) });
    }
  }

  if (changed) {
    const ordered = Object.fromEntries(githubRepositories.map((name) => name.toLowerCase())
      .filter((key) => Object.hasOwn(repositories, key)).map((key) => [key, repositories[key]]));
    const snapshot = githubSnapshot.parse({ repositories: ordered });
    await writeSnapshot(snapshotPath, `${JSON.stringify(snapshot, null, 2)}\n`);
  }

  return results;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const results = await refreshGitHubMetadata();
    for (const { name, status, reason, retained } of results) {
      const messages = {
        updated: 'atualizado',
        unavailable: 'indisponível, metadados omitidos',
        failed: 'falha temporária',
        'rate-limit': 'limite da API atingido',
        'rate-limit-skipped': 'consulta adiada por limite da API',
      };
      console.log(`${name} — ${messages[status]}${reason ? ` (${reason})` : ''}${retained ? ', dados anteriores preservados' : ''}`);
    }
    if (results.some(({ status }) => status !== 'updated')) process.exitCode = 1;
  } catch (error) {
    console.error('Não foi possível atualizar o snapshot:', error.code ?? error.name);
    process.exitCode = 1;
  }
}
