import * as career from './career';
import { localizeRows } from './profile-en';

export function getCareer(english: boolean): typeof career {
  if (!english) return career;

  return {
    ...career,
    professionalExperience: localizeRows(career.professionalExperience, [
      { role: 'Machine Learning Intern', location: 'Remote', period: 'October 2025–present', activities: [
        'Review, correct, and validate datasets used in machine learning applications.',
        'Check consistency and accuracy, identifying discrepancies and potential errors.',
        'Support data review and validation alongside an international team.',
      ] },
      { role: 'Level 1 Network Analyst', period: 'September 2025–present', activities: [
        'Provide level 1 technical support, monitor networks, and diagnose faults.',
        'Resolve infrastructure and connectivity incidents and document incidents and procedures.',
      ] },
      { role: 'Physics Teacher', period: 'May 2025–present', activities: ['Teach high-school physics, plan lessons, and develop learning activities and assessments.'] },
      { role: 'Physics Teacher', period: 'July to December 2026', activities: ['Taught high-school physics, prepared students for the ENEM exam, planned lessons, and worked through problems.'] },
      { role: 'Teaching Internship', period: 'August to December 2022 and January to July 2023', activities: ['Supported university physics teaching and explained mathematical and scientific concepts.'] },
    ]),
    scientificExperience: localizeRows(career.scientificExperience, [
      { role: 'Doctoral Research in Physics', period: 'April 2021 to November 2025', activities: [
        'Investigated nonlinear dynamical systems and modulational instability in theoretical and computational physics.',
        'Formulated mathematical models, applied numerical methods, and developed simulations in Fortran, C, and Python.',
        'Processed and validated numerical results, identified patterns, and interpreted the findings quantitatively.',
        'Produced research outputs and presented research at scientific events.',
      ] },
      { role: 'Master’s Research in Physics', period: 'April 2019 to March 2021', activities: ['Investigated nonlinear phenomena through mathematical modeling, numerical methods, and simulation, and processed and interpreted the results.'] },
      { role: 'Undergraduate Research', period: 'April 2015 to April 2019', activities: ['Investigated one- and two-dimensional physical systems using modeling, programming, numerical methods, simulations, and analysis.'] },
    ]),
    complementaryExperience: localizeRows(career.complementaryExperience, [
      { role: 'Volunteer in the Orion Study Groups', period: 'February to June 2026 · 80 h', activities: ['Volunteered in a lab focused on data science applications for smart cities.'] },
      { role: 'Data Engineering Study Group', activities: ['Studied data engineering and helped develop Orion MMGD, a collaborative project exploring ANEEL’s public data on distributed energy generation.'],
        links: localizeRows(career.complementaryExperience[1].links!, [{ label: 'Orion Lab' }, { label: 'Orion MMGD case study' }]) },
      { role: 'Workshop Mentor', activities: ['Mentored at the ninth workshop. Previously took part as a learner in ' + career.djangoGirls.student.year + ' (' + career.djangoGirls.student.hours + ' h).'] },
    ]),
    programmingLanguages: localizeRows(career.programmingLanguages, [
      { level: 'Advanced' }, { level: 'Advanced' }, { level: 'Intermediate' }, { level: 'Basic' }, { level: 'Basic' },
    ]),
    skillGroups: localizeRows(career.skillGroups, [
      { title: 'Scientific computing', details: 'Mathematical modeling, differential equations, nonlinear dynamics, Runge–Kutta and Verlet methods, simulation, quantitative analysis, and validation. Visualization with Gnuplot and Grace.' },
      { title: 'Data and statistics', details: 'Pandas, exploratory analysis, statistics, data cleaning, preparation, quality, and validation, plus process automation.' },
      { title: 'Databases', details: 'Project work with SQLite, PostgreSQL, SQL, and SQLAlchemy.' },
      { title: 'Software development', details: 'Projects using FastAPI, Astro, HTML, CSS, JavaScript, TypeScript, Git, and GitHub, with technical documentation and automated tests.' },
      { title: 'Infrastructure and tools', details: 'Project work with Docker, Docker Compose, and MinIO.' },
      { title: 'Areas of ongoing study', details: 'Machine learning, data engineering, Power BI, artificial intelligence, software architecture, and high-performance computing.' },
    ]),
    spokenLanguages: localizeRows(career.spokenLanguages, [
      { name: 'Portuguese', details: 'Native' },
      { name: 'English', details: 'Improving. Self-assessed A2, with advanced technical reading, fair listening comprehension, basic to intermediate speaking, and basic writing.' },
    ]),
    courses: localizeRows(career.courses, [
      { note: 'A CESMAC course based on Harvard’s CS50.' },
      { institution: 'Google Cloud, in partnership with SENAI', note: 'Completed four courses.' },
      { title: 'Visualização de Dados (Data Visualization)' },
      {},
      { year: 'Completed in 2026' },
    ]),
  };
}
