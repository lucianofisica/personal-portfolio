import actpPortrait from '../assets/research/actp-2024.webp';
import dissertationFigure from '../assets/research/dissertacao-fig-16.png';
import physicsMeetingPortrait from '../assets/research/encontro-fisica-2023.webp';
import rogueWaveFigure from '../assets/research/paper-2023-figure-5.png';
import phaseDiagram from '../assets/research/hubbard-phase-diagram.png';
import waveguideArray from '../assets/research/hubbard-waveguide-array.png';
import scientificPresentation from '../assets/research/scientific-presentation.webp';
import simulationDiscussion from '../assets/research/simulation-discussion.webp';
import undergraduateFigure from '../assets/research/tcc-fig-14.png';
import randomDimerFigure from '../assets/research/tese-fig-5-1.png';
import spreadingFigure from '../assets/research/tese-fig-5-5.png';

export const researchGroup = {
  name: 'Transporte e Informação Quântica em Nanoestruturas',
  abbreviation: 'TIQNano',
  institution: 'Instituto de Física da Universidade Federal de Alagoas (UFAL)',
  advisor: 'Prof. Dr. Wandearley da Silva Dias',
  links: [
    { label: 'Página do grupo', href: 'https://sites.google.com/site/wandearley/pesquisa/tiqnano' },
    { label: 'Página do orientador', href: 'https://sites.google.com/site/wandearley' },
    { label: 'Perfil institucional na UFAL', href: 'https://sigaa.sig.ufal.br/sigaa/public/docente/portal.jsf?siape=2657132' },
    { label: 'Instagram · @tiqnano.ufal', href: 'https://www.instagram.com/tiqnano.ufal/' },
  ],
};

export const researchThemes = [
  { title: 'Estabilidade e dinâmica não linear em redes discretas', description: 'Como pequenas perturbações crescem e mudam o comportamento de ondas em redes de sítios acoplados.' },
  { title: 'Saturação, breathers, ondas extremas e sólitons', description: 'Como a saturação muda os limiares entre estados uniformes, oscilações regulares ou irregulares e ondas localizadas.' },
  { title: 'Propagação e confinamento com interações tipo Hubbard', description: 'Como um desajuste na diagonal de uma rede de guias de onda afeta a propagação da luz e o autoaprisionamento.' },
  { title: 'Transporte, desordem correlacionada e localização', description: 'Resultados preliminares da tese sobre espalhamento e confinamento de um pacote de onda em uma cadeia com desordem tipo dímero aleatório.' },
];

export const publications = [
  {
    year: 2026,
    title: 'Hubbard-like interactions and emergent dynamical regimes between modulational instability and self-trapping',
    authors: 'L. J. R. Bezerra Jr. e W. S. Dias',
    reference: 'Nonlinear Dynamics, v. 114, art. 731',
    published: 'Publicado em 18/05/2026',
    doi: '10.1007/s11071-026-12633-2',
    access: 'Acesso aberto · CC BY 4.0',
    summary: 'O estudo simula a propagação de luz em uma rede de guias de onda. Alterar os guias da diagonal muda onde a luz se concentra e cria regimes de oscilação entre a distribuição uniforme e o confinamento.',
    model: 'O modelo discreto de Schrödinger não linear de terceira ordem usa uma rede quadrada 2D. Um desajuste do índice de refração na diagonal emula uma interação local tipo Hubbard.',
    equation: 'hubbard' as const,
    methods: 'A dinâmica é integrada com Runge–Kutta de oitava ordem e analisada por perfis de intensidade marginal, razão de participação, centroides e espectros de Fourier.',
    results: 'Com interação nula, a simulação mostrou uma transição direta da distribuição uniforme para o autoaprisionamento. Com interação repulsiva, surgiram oscilações regulares e de aspecto caótico, além de modos localizados na diagonal ou fora dela. O limiar de autoaprisionamento variou de modo não monotônico na faixa investigada.',
    contribution: 'A declaração do artigo credita ao primeiro autor a curadoria de dados, validação, investigação e redação inicial. Conceituação, metodologia, supervisão e revisão são creditadas a W. S. Dias.',
    figures: [
      { number: 1, image: waveguideArray, alt: 'Rede quadrada de guias de onda em corte transversal e perspectiva. Os guias da diagonal têm índice de refração diferente.', caption: 'Geometria do modelo. O desajuste na diagonal emula a interação tipo Hubbard, e t indica a direção de propagação.' },
      { number: 8, image: phaseDiagram, alt: 'Diagrama em U e χ. A região uniforme aparece na base, com oscilações regulares e de aspecto caótico acima. O autoaprisionamento diagonal e fora da diagonal ocupa a região superior.', caption: 'Regimes dinâmicos por intensidade não linear χ e interação tipo Hubbard U. As fronteiras separam estabilidade, respiração, dinâmica de aspecto caótico e autoaprisionamento.' },
    ],
  },
  {
    year: 2023,
    title: 'Thresholds between modulational stability, rogue waves and soliton regimes in saturable nonlinear media',
    authors: 'L. J. R. Bezerra Jr., D. Morais, A. R. C. Buarque, F. S. Passos e W. S. Dias',
    reference: 'Nonlinear Dynamics, v. 111, p. 6629–6638',
    published: 'Publicado online em 20/12/2022 · edição de abril de 2023',
    doi: '10.1007/s11071-022-08170-3',
    access: 'Acesso por assinatura',
    summary: 'Pequenas perturbações em uma onda uniforme podem crescer e produzir oscilações, picos intensos ou concentração em poucos pontos. O estudo mostra como a saturação muda as condições em que isso ocorre.',
    model: 'A equação de Schrödinger não linear discreta de terceira ordem com resposta saturável descreve uma rede unidimensional.',
    equation: 'saturation' as const,
    methods: 'O trabalho combina análise de estabilidade linear e Runge–Kutta de oitava ordem, com condições periódicas, análise de participação, perfis espaço-temporais e estatística de extremos.',
    results: 'A saturação elevou os limiares de perda do estado uniforme e de autoaprisionamento, enquanto reduziu o limiar entre oscilações regulares e de aspecto caótico. O segundo regime exibiu assinaturas de ondas extremas. Os perfis localizados foram compatíveis com sólitons brilhantes.',
    figureCredit: 'L. J. R. Bezerra Jr. et al., Nonlinear Dynamics (2023). Figura original do artigo.',
    figures: [
      {
        number: 5,
        image: rogueWaveFigure,
        alt: 'Evolução espaço-temporal de um pacote de onda com um pico extremo, acompanhada de perfis de intensidade e da distribuição de valores extremos.',
        caption: 'Evolução espaço-temporal de um pacote de onda na vizinhança de um evento de onda gigante e distribuição de amplitudes extremas para uma configuração representativa.',
      },
    ],
  },
];

export const academicWorks = [
  {
    kind: 'Tese de doutorado',
    equation: 'dimer' as const,
    year: 2025,
    title: 'Regimes dinâmicos emergentes em sistemas não lineares com desordem, saturação e interações tipo Hubbard',
    program: 'Programa de Pós-Graduação em Física, Instituto de Física, UFAL',
    defense: { date: '2025-11-21', label: '21/11/2025' },
    summary: 'Compara como saturação, interação tipo Hubbard e desordem correlacionada alteram o transporte de ondas em redes de baixa dimensionalidade.',
    technical: 'Os três modelos discretos não lineares foram integrados por Runge–Kutta de oitava ordem. No estudo do dímero aleatório, desvio médio quadrático, probabilidade de retorno e função participação indicam que aumentar a não linearidade pode inicialmente favorecer o espalhamento e depois levar ao autoaprisionamento. Esse terceiro resultado é preliminar. Os estudos sobre saturação e interação tipo Hubbard se relacionam aos artigos de 2023 e 2026, respectivamente.',
    figures: [
      { number: '5.1', page: 59, image: randomDimerFigure, alt: 'Cadeia com sítios de energias εA e εB, incluindo pares consecutivos de sítios com a mesma energia.', caption: 'Representação do modelo de dímero aleatório.' },
      { number: '5.5', page: 64, image: spreadingFigure, alt: 'Desvio médio quadrático assintótico em função da não linearidade, com curvas para diferentes diferenças de energia.', caption: 'Resultado preliminar do espalhamento no modelo de dímero aleatório. A resposta à não linearidade é não monotônica.' },
    ],
  },
  {
    kind: 'Dissertação de mestrado',
    equation: 'threshold' as const,
    year: 2021,
    title: 'Instabilidade modulacional em cadeia com não linearidade saturada',
    program: 'Programa de Pós-Graduação em Física, Instituto de Física, UFAL',
    defense: { date: '2021-04-15', label: '15/04/2021' },
    summary: 'Investiga quando pequenas perturbações desestabilizam uma cadeia não linear e como a saturação muda os limiares de instabilidade e confinamento.',
    technical: 'A partir do modelo de Holstein, a equação discreta de Schrödinger não linear foi integrada em Fortran 90 com Runge–Kutta de oitava ordem. A análise linear no limite contínuo prevê uma correção proporcional a ζ/L² no limiar de instabilidade, além do comportamento em 1/L, em acordo com a análise numérica. Essa frente foi aprofundada no artigo de 2023.',
    figures: [
      { number: '16', page: 43, image: dissertationFigure, alt: 'Quatro painéis mostram o limiar de instabilidade em função do comprimento da cadeia, cada um com um gráfico interno para a correção associada à saturação.', caption: 'Limiar de instabilidade modulacional em função do comprimento da cadeia para quatro valores do parâmetro de saturação.' },
    ],
  },
  {
    kind: 'Trabalho de conclusão de curso em Física',
    equation: 'purity' as const,
    year: 2019,
    title: 'Emaranhamento de dois elétrons interagentes em redes unidimensionais cristalinas',
    program: 'Bacharelado em Física, Instituto de Física, UFAL',
    summary: 'Estuda em que condições dois elétrons em uma cadeia cristalina se tornam emaranhados e como esse comportamento muda sob um campo elétrico constante.',
    technical: 'O trabalho usa um Hamiltoniano de dois elétrons com interação local tipo Hubbard, a equação de Schrödinger dependente do tempo e a pureza da matriz densidade reduzida como diagnóstico. Registra código em C e Fortran, integração Runge–Kutta de quarta ordem e método de Taylor na resolução das recorrências. Nos estados iniciais estudados, a pureza permanece unitária sem interação. Com interação, a pureza varia de modo não monotônico no caso cristalino e tende à saturação com campo constante. O tema dos modelos de dois elétrons conecta este trabalho ao estudo de interações tipo Hubbard na tese, com observáveis distintos.',
    figures: [
      { number: '14', page: 37, image: undergraduateFigure, alt: 'Quatro curvas mostram a pureza média em função da interação U para valores de campo elétrico E entre 0,25 e 1,00.', caption: 'Pureza média em função da interação entre dois elétrons sob campo externo E = 0,25, 0,50, 0,75 e 1,00.' },
    ],
  },
];

export const academicWorkAuthor = 'Luciano José Rêgo Bezerra Júnior';

export const scientificWorkflow = [
  'Problema físico', 'Modelagem matemática', 'Implementação computacional', 'Simulação',
  'Validação', 'Análise de dados', 'Comunicação científica',
];

export const scientificTools = {
  documented: 'C e Fortran no TCC, Fortran 90 na dissertação, métodos de Runge–Kutta de quarta ordem no TCC e de oitava ordem na dissertação, na tese e nos artigos. Análise de estabilidade no trabalho sobre saturação e análise espectral por Fourier no estudo de 2026.',
  general: 'C, Fortran 77/90, Python e Bash fazem parte do repertório computacional. A trajetória também reúne integração de equações diferenciais, análise quantitativa, processamento de resultados e visualização científica.',
};

export const scientificInitiation = {
  program: 'Programa Institucional de Bolsas de Iniciação Científica',
  institution: 'UFAL',
  period: 'Agosto de 2016 a julho de 2017',
  hours: 960,
  project: 'Propriedades de transporte eletrônico em sistemas de baixa dimensionalidade: não linearidade, interação elétron-elétron e excitações magnéticas',
};

export const scientificTraining = [
  { title: 'Introdução à Linguagem de Programação Julia para Computação Científica', details: 'SBPC · 2018 · 8 h' },
  { title: 'Qiskit Fall Fest', details: 'IBM Quantum · 2024 · Participação e conclusão de projeto quântico' },
  { title: 'Algoritmos de busca e passeios quânticos', details: 'QuIIN · 2024 · 4 h' },
];

export const scientificPhotos = [
  { image: scientificPresentation, alt: 'Luciano fala ao microfone ao lado de gráficos projetados.', caption: 'Apresentação de resultados científicos sobre instabilidade modulacional.' },
  { image: simulationDiscussion, alt: 'Luciano aponta para superfícies tridimensionais projetadas durante a discussão de resultados.', caption: 'Discussão de resultados de simulações computacionais.' },
];

export const scientificEventPhotos = [
  { image: physicsMeetingPortrait, alt: 'Luciano diante do painel do XXXVII Encontro de Física do Norte e Nordeste.', caption: 'XXXVII Encontro de Física do Norte e Nordeste, Salvador, 2023.' },
  { image: actpPortrait, alt: 'Luciano diante do painel do ACTP 2024.', caption: 'Advances in Computational and Theoretical Physics, Maceió, 2024.' },
];

export const scientificEvents = [
  {
    title: 'Advances in Computational and Theoretical Physics (ACTP) 2026',
    date: '2026 · Maceió, AL',
    role: 'Registro fotográfico no evento.',
  },
  {
    title: 'XVI Workshop do Programa de Pós-Graduação em Física da UFAL',
    date: '21 a 23 de outubro de 2024',
    role: 'Apresentei um trabalho em sessão oral e participei do workshop.',
    work: 'Influência de interações tipo Hubbard sobre a instabilidade modulacional e o surgimento de modos auto aprisionados em redes 1D',
  },
  {
    title: 'ACTP 2024',
    date: '2 a 4 de outubro de 2024 · UFAL, Maceió, AL',
    role: 'Integrei a comissão organizadora e participei do evento por 20 h.',
  },
  {
    title: 'XXXVII Encontro de Física do Norte e Nordeste',
    date: '27 a 29 de novembro de 2023 · Salvador, BA',
    role: 'Coautor de trabalho apresentado na sessão de materiais nanoestruturados.',
    work: 'Thresholds between modulational stability, rogue waves and soliton regimes in saturable nonlinear media',
    workLanguage: 'en',
  },
  {
    title: 'XIII Workshop do Programa de Pós-Graduação em Física da UFAL',
    date: '28 de setembro a 1º de outubro de 2021 · Online',
    role: 'Apresentador de trabalho e participante.',
    work: 'Instabilidade Modulacional em Cadeia com Não Linearidade Saturada',
  },
  {
    title: 'XII Workshop do Programa de Pós-Graduação em Física da UFAL',
    date: '3 a 6 de setembro de 2019 · Instituto de Física da UFAL, Maceió, AL',
    role: 'Coautor de trabalho apresentado na sessão de pôsteres.',
    work: 'Instabilidade modulacional em cadeias não lineares saturadas',
  },
  {
    title: 'XXVII Encontro de Iniciação Científica da UFAL',
    date: '22 de novembro a 1º de dezembro de 2017 · UFAL',
    role: 'Apresentador de trabalho do ciclo de iniciação científica 2016/2017.',
    work: 'Duas diferentes abordagens para dois elétrons interagentes em sistemas unidimensionais',
  },
  {
    title: 'Encontro de Física 2016',
    date: '3 a 7 de setembro de 2016 · Natal, RN',
    role: 'Participante e coautor de trabalho apresentado na sessão Electronic Structure and Dynamics of Atoms, Molecules and Solutions.',
    work: 'Two different approaches for two interacting electrons in one-dimensional systems',
    workLanguage: 'en',
  },
];

export const scienceOutreach = {
  event: 'ExpoFísica — UFAL',
  url: 'https://if.ufal.br/pt-br/extensao/expofisica',
  years: '2014, 2015, 2016, 2017, 2018 e 2023',
  hoursPerEdition: 40,
};
