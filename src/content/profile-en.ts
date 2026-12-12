import { profile } from './profile';

export function localizeRows<T>(source: readonly T[], translations: readonly Partial<T>[]): T[] {
  if (source.length !== translations.length) throw new Error('Incomplete English content');
  return source.map((entry, index) => ({ ...entry, ...translations[index] }));
}

export function getProfile(english: boolean): typeof profile {
  if (!english) return profile;

  return {
    ...profile,
    location: 'Maceió, Alagoas, Brazil',
    concept: 'Science, Computing, and Engineering',
    headline: 'PhD in Physics | Software Engineering Undergraduate',
    introduction: 'My work combines research, mathematical modeling, and programming, from simulating physical systems to analyzing data and developing software.',
    about: [
      'I started programming in 2015 while doing undergraduate research in physics. Since then, I have used C and Fortran to implement numerical methods and simulate mathematical models. During my master’s and doctoral research, I added tools such as Python to study nonlinear systems.',
      'My undergraduate studies in software engineering build on that experience. I bring the practice of testing hypotheses to projects and studies in data science and engineering, automation, and machine learning. When I teach physics, I like showing students how mathematics explains phenomena they can observe.',
    ],
    trajectory: localizeRows(profile.trajectory, [
      { milestone: 'Studied physics, began undergraduate research in 2015, and started programming in C and Fortran.' },
      { milestone: 'Pursued a master’s degree in physics and advanced my work in computational modeling.' },
      { milestone: 'Completed a PhD in Physics and researched nonlinear systems.' },
      { period: 'Since 2024', milestone: 'Pursuing an undergraduate degree in software engineering and working on technology projects.' },
    ]),
    resumeSummary: 'PhD in Physics and Software Engineering Undergraduate. Research experience since 2015 in mathematical modeling, C and Fortran programming, numerical methods, and quantitative analysis. Work in data quality for machine learning, network support, and physics teaching.',
    education: localizeRows(profile.education, [
      { degree: 'PhD in Physics', period: 'April 2021 to November 2025', status: 'Completed', area: 'Theoretical and Computational Physics / Condensed Matter', research: { ...profile.education[0].research!, type: 'Doctoral Dissertation' } },
      { degree: 'Master’s degree in Physics', period: 'April 2019 to March 2021', status: 'Completed', area: 'Theoretical and Computational Physics / Condensed Matter', research: { ...profile.education[1].research!, type: 'Master’s Thesis' } },
      { degree: 'Bachelor’s degree in Physics', period: 'April 2014 to April 2019', status: 'Completed', area: 'Theoretical and Computational Physics / Condensed Matter' },
      { degree: 'Bachelor’s degree in Software Engineering', period: 'Since July 2024', status: 'In progress, expected completion in July 2027' },
    ]),
    interests: localizeRows(profile.interests, [
      { title: 'Scientific Computing', description: 'Mathematical modeling, numerical methods, and simulations for scientific research.' },
      { title: 'Data Science and Engineering', description: 'Exploratory analysis, statistics, data quality, and automation, including pipelines for data collection, storage, and transformation.' },
      { description: 'Data preparation and validation, and the study of computational models.' },
      { title: 'Software Engineering', description: 'Software development, architecture, automation, and quality.' },
    ]),
    academicLinks: localizeRows(profile.academicLinks, [{}, { label: 'Google Scholar' }, { label: 'Lattes CV' }]),
  };
}
