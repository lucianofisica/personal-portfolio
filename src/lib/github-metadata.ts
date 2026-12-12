import { z } from 'astro/zod';

export const githubRepositories = [
  'lucianofisica/tioluphd',
  'lucianofisica/OrionProjetoEstudo-MMGD',
  'lucianofisica/supermarket-app',
  'lucianofisica/planilhasAutomatizadas',
  'lucianofisica/personal-portfolio',
] as const;

const githubOrigin = 'https://github.com';
export const githubText = z.string().trim().min(1).max(200);
export const githubDate = z.iso.datetime();
export const githubLanguages = z.record(githubText.refine((name) =>
  !Object.hasOwn(Object.prototype, name) && name !== 'prototype'), z.number().int().nonnegative())
  .refine((languages) => Number.isSafeInteger(Object.values(languages).reduce((sum, bytes) => sum + bytes, 0)));

const githubRepository = z.strictObject({
  url: z.url(),
  language: githubText.nullable(),
  languages: githubLanguages,
  license: githubText.nullable(),
  updatedAt: githubDate,
  pushedAt: githubDate.nullable(),
  archived: z.boolean(),
  collectedAt: githubDate,
  releases: z.array(z.strictObject({
    tag: githubText,
    url: z.url(),
    publishedAt: githubDate,
    prerelease: z.boolean(),
  })),
});

export type GitHubRepository = z.infer<typeof githubRepository>;

export function repositoryKey(url?: string) {
  if (!url) return undefined;

  return githubRepositories.find((name) =>
    url.replace(/\/$/, '').toLowerCase() === `${githubOrigin}/${name.toLowerCase()}`)?.toLowerCase();
}

export const githubSnapshot = z.strictObject({
  repositories: z.partialRecord(
    z.enum(githubRepositories.map((name) => name.toLowerCase())),
    githubRepository,
  ),
}).superRefine(({ repositories }, context) => {
  for (const [key, repository] of Object.entries(repositories)) {
    if (!repository || repositoryKey(repository.url) !== key || repository.releases.some(({ url }) =>
      !url.toLowerCase().startsWith(`${githubOrigin}/${key}/releases/tag/`))) {
      context.addIssue({ code: 'custom', path: ['repositories', key], message: 'URL fora do repositório permitido' });
    }
  }
});
