import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

const areas = {
  'Engenharia de Software': 'Software Engineering',
  'Tecnologia Educacional': 'Educational Technology',
  'Engenharia de Dados': 'Data Engineering',
  'Análise de Dados e Energia': 'Data Analysis and Energy',
  'Backend e Inteligência Artificial': 'Backend and Artificial Intelligence',
  'Visão Computacional': 'Computer Vision',
  'Automação': 'Automation',
  'Qualidade de Dados': 'Data Quality',
};

const statuses: Record<CollectionEntry<'projects'>['data']['status'], string> = {
  'Em desenvolvimento': 'In development',
  'Protótipo colaborativo em desenvolvimento': 'Collaborative prototype in development',
  'MVP técnico experimental': 'Experimental technical MVP',
  'Protótipo funcional': 'Working prototype',
  'Concluído': 'Completed',
  'Arquivado': 'Archived',
};

const technologyLabels: Readonly<Record<string, string>> = { 'CSS nativo': 'Native CSS', 'Git e GitHub': 'Git and GitHub' };

export function projectArea(category: string, english: boolean): string {
  if (!Object.hasOwn(areas, category)) throw new Error('Missing English project area: ' + category);
  return english ? areas[category as keyof typeof areas] : category;
}

export async function getProjects(english = false) {
  const [projects, translations] = await Promise.all([getCollection('projects'), getCollection('projectsEn')]);
  const bySlug = new Map(translations.map((entry) => [entry.id, entry]));
  for (const entry of translations) {
    if (!projects.some(({ id }) => id === entry.id)) throw new Error('Orphan English project: ' + entry.id);
  }

  return projects.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id, 'en')).map((project) => {
    const translation = bySlug.get(project.id);
    if (!translation?.body?.trim() || !project.body?.trim() ||
        Boolean(project.data.subtitle) !== Boolean(translation.data.subtitle) ||
        project.data.links.length !== translation.data.linkLabels.length) {
      throw new Error('Missing or inconsistent project translation: ' + project.id);
    }
    const { data } = project;
    return {
      id: project.id,
      entry: english ? translation : project,
      alternate: english ? project : translation,
      areas: [data.category, ...(data.secondaryCategory ? [data.secondaryCategory] : [])],
      data: {
        ...data,
        category: projectArea(data.category, english),
        secondaryCategory: data.secondaryCategory ? projectArea(data.secondaryCategory, english) : undefined,
        description: english ? translation.data.description : data.description,
        subtitle: english ? translation.data.subtitle : data.subtitle,
        status: english ? statuses[data.status] : data.status,
        technologies: english ? data.technologies.map((name) => technologyLabels[name] ?? name) : data.technologies,
        links: english ? data.links.map((link, index) => ({ ...link, label: translation.data.linkLabels[index] })) : data.links,
      },
    };
  });
}

export type Project = Awaited<ReturnType<typeof getProjects>>[number];
