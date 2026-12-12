export const professionalExperience = [
  {
    role: 'Estagiário de Machine Learning',
    organization: 'CombatIQ',
    location: 'Remoto',
    period: 'Outubro de 2025 – atual',
    activities: [
      'Revisão, correção e validação de conjuntos de dados usados em aplicações de Machine Learning.',
      'Verificação de consistência e precisão, com identificação de inconsistências e possíveis erros.',
      'Apoio à revisão e à validação de dados em colaboração com uma equipe internacional.',
    ],
  },
  {
    role: 'Analista de Redes N1',
    organization: 'ALLTS',
    location: 'Maceió, AL',
    period: 'Setembro de 2025 – atual',
    activities: [
      'Suporte técnico N1, monitoramento de redes e diagnóstico de falhas.',
      'Resolução de incidentes de infraestrutura e conectividade e documentação de ocorrências e procedimentos.',
    ],
  },
  {
    role: 'Professor de Física',
    organization: 'Colégio Anchieta',
    location: 'Maceió, AL',
    period: 'Maio de 2025 – atual',
    activities: ['Ensino de Física no Ensino Médio, planejamento de aulas e desenvolvimento de atividades e avaliações.'],
  },
  {
    role: 'Professor de Física',
    organization: 'Colégio Intensivo',
    location: 'Maceió, AL',
    period: 'Julho a dezembro de 2026',
    activities: ['Ensino de Física no Ensino Médio, preparação para o ENEM, planejamento de aulas e resolução de problemas.'],
  },
  {
    role: 'Estágio em Docência',
    organization: 'UFAL',
    period: 'Agosto a dezembro de 2022 e janeiro a julho de 2023',
    activities: ['Apoio ao ensino superior em Física e explicação de conceitos matemáticos e científicos.'],
  },
];

export const scientificExperience = [
  {
    role: 'Pesquisa de Doutorado em Física',
    organization: 'UFAL',
    period: 'Abril de 2021 a novembro de 2025',
    activities: [
      'Investigação de sistemas dinâmicos não lineares e instabilidade modulacional em Física Teórica e Computacional.',
      'Formulação de modelos matemáticos, aplicação de métodos numéricos e desenvolvimento de simulações em Fortran, C e Python.',
      'Tratamento e validação de resultados numéricos, identificação de padrões e interpretação quantitativa.',
      'Produção científica e apresentação de pesquisas em eventos.',
    ],
  },
  {
    role: 'Pesquisa de Mestrado em Física',
    organization: 'UFAL',
    period: 'Abril de 2019 a março de 2021',
    activities: ['Investigação de fenômenos não lineares por modelagem matemática, métodos numéricos e simulações, com tratamento e interpretação dos resultados.'],
  },
  {
    role: 'Iniciação Científica',
    organization: 'UFAL',
    period: 'Abril de 2015 a abril de 2019',
    activities: ['Investigação de sistemas físicos uni e bidimensionais com modelagem, programação, métodos numéricos, simulações e análise de resultados.'],
  },
];

export const djangoGirls = {
  name: 'Django Girls Maceió',
  training: { year: 2024, edition: '9ª', hours: 12 },
  student: { year: 2022, hours: 8 },
};

export const complementaryExperience = [
  {
    role: 'Voluntariado nos Grupos de Estudo do Orion',
    organization: 'Laboratório Orion Pesquisa e Inovação / UFAL',
    period: 'Fevereiro a junho de 2026 · 80 h',
    activities: ['Atividade voluntária no Laboratório de Ciência de Dados Aplicada a Cidades Inteligentes.'],
  },
  {
    role: 'Grupo de Estudos em Engenharia de Dados',
    organization: 'Laboratório Orion / UFAL',
    period: '2025',
    activities: ['Formação e estudos em Engenharia de Dados que deram origem ao desenvolvimento colaborativo do Orion MMGD, voltado à exploração de dados públicos da ANEEL sobre geração distribuída de energia.'],
    links: [
      { label: 'Laboratório Orion', href: 'https://orion.ufal.br/' },
      { label: 'Estudo de caso Orion MMGD', href: '/projects/orion-mmgd/' },
    ],
  },
  {
    role: 'Treinador em workshop',
    organization: djangoGirls.name,
    period: `${djangoGirls.training.year} · ${djangoGirls.training.hours} h`,
    activities: [`${djangoGirls.training.edition} edição do workshop. Participação anterior como aluno em ${djangoGirls.student.year} (${djangoGirls.student.hours} h).`],
  },
];

export const programmingLanguages = [
  { name: 'C', level: 'Avançado' },
  { name: 'Fortran 77/90', level: 'Avançado' },
  { name: 'Python', level: 'Intermediário' },
  { name: 'SQL', level: 'Básico' },
  { name: 'R', level: 'Básico' },
];

export const skillGroups = [
  { title: 'Computação científica', details: 'Modelagem matemática, equações diferenciais, dinâmica não linear, Runge-Kutta, Verlet, simulação, análise quantitativa e validação de resultados. Visualização com Gnuplot e Grace.' },
  { title: 'Dados e estatística', details: 'Pandas, análise exploratória, estatística, limpeza, preparação, qualidade e validação de dados, além de automação de processos.' },
  { title: 'Bancos de dados', details: 'Uso de SQLite, PostgreSQL, SQL e SQLAlchemy em projetos.' },
  { title: 'Desenvolvimento de software', details: 'Projetos com FastAPI, Astro, HTML, CSS, JavaScript, TypeScript, Git e GitHub, com documentação técnica e testes automatizados.' },
  { title: 'Infraestrutura e ferramentas', details: 'Uso de Docker, Docker Compose e MinIO em projetos.' },
  { title: 'Conhecimentos em desenvolvimento', details: 'Machine Learning, Engenharia de Dados, Power BI, Inteligência Artificial, arquitetura de software e computação de alto desempenho.' },
];

export const spokenLanguages = [
  { name: 'Português', details: 'Nativo' },
  { name: 'Inglês', details: 'Em aperfeiçoamento. Autoavaliação A2, com leitura técnica avançada, compreensão oral razoável, conversação básica a intermediária e escrita básica.' },
];

export const courses = [
  { title: 'CS50-MCZ', institution: 'CESMAC', year: 2024, hours: 120, note: 'Curso do CESMAC baseado no CS50 de Harvard.' },
  { title: 'Google Cloud Computing Foundations', institution: 'Google Cloud, em parceria com o SENAI', year: 2024, hours: 40, note: 'Conclusão de quatro cursos.' },
  { title: 'Visualização de Dados', institution: 'MJV School', year: 2023, hours: 18 },
  { title: 'Robotic Process Automation (RPA)', institution: 'MJV School', year: 2023, hours: 36 },
  { title: 'Nivelamento do Programa Hackers do Bem', institution: 'SENAI-SP', year: 'Conclusão em 2026', hours: 80 },
];

export const curricularCertificates = [
  { title: 'Programação de Algoritmos Escaláveis', institution: 'Universidade Estácio de Sá', issued: 2023, hours: 264 },
  { title: 'Programação para Internet', institution: 'Universidade Estácio de Sá', issued: 2023, hours: 264 },
];

export const certificatesRepository = 'https://github.com/lucianofisica/Certificates';
