import * as academic from './academic';
import { localizeRows } from './profile-en';

const englishDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });

export const workTitleTranslations: Readonly<Record<string, string>> = {
  'Regimes dinâmicos emergentes em sistemas não lineares com desordem, saturação e interações tipo Hubbard': 'Emergent dynamical regimes in nonlinear systems with disorder, saturation, and Hubbard-like interactions',
  'Instabilidade modulacional em cadeia com não linearidade saturada': 'Modulational instability in a chain with saturable nonlinearity',
  'Emaranhamento de dois elétrons interagentes em redes unidimensionais cristalinas': 'Entanglement of two interacting electrons in one-dimensional crystalline lattices',
  'Influência de interações tipo Hubbard sobre a instabilidade modulacional e o surgimento de modos auto aprisionados em redes 1D': 'Influence of Hubbard-like interactions on modulational instability and the emergence of self-trapped modes in one-dimensional lattices',
  'Instabilidade Modulacional em Cadeia com Não Linearidade Saturada': 'Modulational instability in a chain with saturable nonlinearity',
  'Instabilidade modulacional em cadeias não lineares saturadas': 'Modulational instability in saturable nonlinear chains',
  'Duas diferentes abordagens para dois elétrons interagentes em sistemas unidimensionais': 'Two different approaches for two interacting electrons in one-dimensional systems',
};

export function getAcademic(english: boolean): typeof academic {
  if (!english) return academic;

  const { publications, academicWorks } = academic;
  const defenseDates = academicWorks.map(({ defense }) => defense && ({
    ...defense, label: englishDate.format(new Date(defense.date)),
  }));

  return {
    ...academic,
    researchGroup: {
      ...academic.researchGroup,
      institution: 'Institute of Physics, Universidade Federal de Alagoas (UFAL)',
      links: localizeRows(academic.researchGroup.links, [
        { label: 'Research group website' }, { label: 'Advisor’s website' }, { label: 'UFAL institutional profile' }, {},
      ]),
    },
    researchThemes: localizeRows(academic.researchThemes, [
      { title: 'Stability and nonlinear dynamics in discrete lattices', description: 'How small perturbations grow and change wave behavior in lattices of coupled sites.' },
      { title: 'Saturation, breathers, rogue waves, and solitons', description: 'How saturation changes the thresholds between uniform states, regular or irregular oscillations, and localized waves.' },
      { title: 'Propagation and confinement with Hubbard-like interactions', description: 'How a mismatch along the diagonal of a waveguide array affects light propagation and self-trapping.' },
      { title: 'Transport, correlated disorder, and localization', description: 'Preliminary dissertation results on wave-packet spreading and confinement in a chain with random-dimer disorder.' },
    ]),
    publications: localizeRows(publications, [
      {
        authors: publications[0].authors.replace(' e ', ' and '),
        reference: publications[0].reference.replace('v. ', 'vol. '),
        published: 'Published May 18, 2026',
        access: 'Open access · CC BY 4.0',
        summary: 'The study simulates light propagation in a waveguide array. Changing the waveguides along the diagonal changes where light concentrates and introduces oscillatory regimes between a uniform distribution and confinement.',
        model: 'The cubic discrete nonlinear Schrödinger model uses a two-dimensional square lattice. A refractive-index mismatch along the diagonal mimics a local Hubbard-like interaction.',
        methods: 'The dynamics are integrated using an eighth-order Runge–Kutta method and analyzed through marginal intensity profiles, participation ratios, centroids, and Fourier spectra.',
        results: 'With zero interaction, the simulation showed a direct transition from a uniform distribution to self-trapping. Repulsive interaction gave rise to regular and chaotic-looking oscillations, as well as localized modes on or off the diagonal. The self-trapping threshold varied nonmonotonically over the range studied.',
        contribution: 'The article’s contribution statement credits the first author with data curation, validation, investigation, and writing the original draft. It credits W. S. Dias with conceptualization, methodology, supervision, and review.',
        figures: localizeRows(publications[0].figures, [
          { alt: 'Square waveguide array in cross-section and perspective. The guides along the diagonal have a different refractive index.', caption: 'Model geometry. The diagonal mismatch mimics a Hubbard-like interaction, and t denotes the propagation direction.' },
          { alt: 'Diagram in U and χ. The uniform region is at the bottom, with regular and chaotic-looking oscillations above. On- and off-diagonal self-trapping occupy the upper region.', caption: 'Dynamical regimes by nonlinear strength χ and Hubbard-like interaction U. Boundaries separate stability, breathing, chaotic-looking dynamics, and self-trapping.' },
        ]),
      },
      {
        authors: publications[1].authors.replace(' e ', ', and '),
        reference: publications[1].reference.replace('v. ', 'vol. ').replace('p. ', 'pp. '),
        published: 'Published online December 20, 2022 · April 2023 issue',
        access: 'Subscription access',
        summary: 'Small perturbations in a uniform wave can grow and produce oscillations, intense peaks, or concentration at a few sites. The study shows how saturation changes the conditions under which these effects occur.',
        model: 'The cubic discrete nonlinear Schrödinger equation with a saturable response describes a one-dimensional lattice.',
        methods: 'The study combines linear stability analysis and an eighth-order Runge–Kutta method with periodic boundary conditions, participation analysis, spatiotemporal profiles, and extreme-value statistics.',
        results: 'Saturation raised the thresholds for loss of the uniform state and for self-trapping, and lowered the threshold between regular and chaotic-looking oscillations. The latter regime showed signatures of rogue waves. The localized profiles were consistent with bright solitons.',
        figureCredit: 'L. J. R. Bezerra Jr. et al., Nonlinear Dynamics (2023). Original figure from the article.',
        figures: localizeRows(publications[1].figures, [
          { alt: 'Spatiotemporal evolution of a wave packet with an extreme peak, alongside intensity profiles and the distribution of extreme values.', caption: 'Spatiotemporal evolution of a wave packet near a rogue-wave event and the distribution of extreme amplitudes for a representative configuration.' },
        ]),
      },
    ]),
    academicWorks: localizeRows(academicWorks, [
      {
        kind: 'Doctoral Dissertation',
        program: 'Graduate Program in Physics, Institute of Physics, UFAL',
        defense: defenseDates[0]!,
        summary: 'Compares how saturation, Hubbard-like interactions, and correlated disorder change wave transport in low-dimensional lattices.',
        technical: 'The three discrete nonlinear models were integrated using an eighth-order Runge–Kutta method. For the random-dimer model, mean square displacement, return probability, and the participation function suggest that stronger nonlinearity can first promote spreading and then lead to self-trapping. This result from the third study is preliminary. The saturation and Hubbard-like interaction studies are related to the 2023 and 2026 articles, respectively.',
        figures: localizeRows(academicWorks[0].figures, [
          { alt: 'Chain with site energies εA and εB, including consecutive pairs of sites with the same energy.', caption: 'Schematic of the random-dimer model.' },
          { alt: 'Asymptotic mean square displacement versus nonlinearity, with curves for different energy differences.', caption: 'Preliminary spreading results for the random-dimer model. The response to nonlinearity is nonmonotonic.' },
        ]),
      },
      {
        kind: 'Master’s Thesis',
        program: 'Graduate Program in Physics, Institute of Physics, UFAL',
        defense: defenseDates[1]!,
        summary: 'Investigates when small perturbations destabilize a nonlinear chain and how saturation changes the instability and confinement thresholds.',
        technical: 'Starting from the Holstein model, the discrete nonlinear Schrödinger equation was integrated in Fortran 90 using an eighth-order Runge–Kutta method. Linear analysis in the continuum limit predicts a correction proportional to ζ/L² in the instability threshold, in addition to the 1/L behavior, in agreement with the numerical analysis. The 2023 article developed this line of research further.',
        figures: localizeRows(academicWorks[1].figures, [
          { alt: 'Four panels show the instability threshold versus chain length, each with an inset showing the saturation correction.', caption: 'Modulational instability threshold versus chain length for four values of the saturation parameter.' },
        ]),
      },
      {
        kind: 'Undergraduate Thesis in Physics',
        program: 'Bachelor’s program in Physics, Institute of Physics, UFAL',
        summary: 'Studies when two electrons in a crystalline chain become entangled and how that behavior changes under a constant electric field.',
        technical: 'The work uses a two-electron Hamiltonian with a local Hubbard-like interaction, the time-dependent Schrödinger equation, and reduced density matrix purity as a diagnostic. It documents code in C and Fortran, fourth-order Runge–Kutta integration, and a Taylor method for solving the recurrence relations. For the initial states studied, purity remains one without interaction. With interaction, purity varies nonmonotonically in the crystalline case and tends to saturate under a constant field. The two-electron models connect this work to the dissertation’s study of Hubbard-like interactions, with different observables.',
        figures: localizeRows(academicWorks[2].figures, [
          { alt: 'Four curves show mean purity versus interaction U for electric-field values E between 0.25 and 1.00.', caption: 'Mean purity versus the interaction between two electrons under an external field E = 0.25, 0.50, 0.75, and 1.00.' },
        ]),
      },
    ]),
    scientificWorkflow: ['Physical problem', 'Mathematical modeling', 'Computational implementation', 'Simulation', 'Validation', 'Data analysis', 'Scientific communication'],
    scientificTools: {
      documented: 'C and Fortran in the undergraduate thesis, Fortran 90 in the master’s thesis, fourth-order Runge–Kutta in the undergraduate thesis, and eighth-order Runge–Kutta in the master’s thesis, doctoral dissertation, and articles. Stability analysis in the saturation study and Fourier spectral analysis in the 2026 study.',
      general: 'My computational toolkit includes C, Fortran 77/90, Python, and Bash. My research also involves integrating differential equations, quantitative analysis, processing simulation results, and scientific visualization.',
    },
    scientificInitiation: { ...academic.scientificInitiation, period: 'August 2016 to July 2017' },
    scientificTraining: localizeRows(academic.scientificTraining, [
      { title: 'Introdução à Linguagem de Programação Julia para Computação Científica (Introduction to Julia for Scientific Computing)' },
      { details: 'IBM Quantum · 2024 · Participated and completed a quantum computing project' },
      { title: 'Algoritmos de busca e passeios quânticos (Search Algorithms and Quantum Walks)' },
    ]),
    scientificPhotos: localizeRows(academic.scientificPhotos, [
      { alt: 'Luciano speaks into a microphone beside projected graphs.', caption: 'Presenting research results on modulational instability.' },
      { alt: 'Luciano points to projected three-dimensional surfaces during a discussion of the results.', caption: 'Discussing computational simulation results.' },
    ]),
    scientificEventPhotos: localizeRows(academic.scientificEventPhotos, [
      { alt: 'Luciano in front of the display at the 37th Physics Meeting of Northern and Northeastern Brazil.', caption: '37th Physics Meeting of Northern and Northeastern Brazil, Salvador, 2023.' },
      { alt: 'Luciano in front of the ACTP 2024 display.' },
    ]),
    scientificEvents: localizeRows(academic.scientificEvents, [
      { role: 'Photographic record from the event.' },
      { title: '16th Workshop of the UFAL Graduate Program in Physics', date: 'October 21–23, 2024', role: 'Gave an oral presentation and took part in the workshop.', workLanguage: 'pt-BR' },
      { date: 'October 2–4, 2024 · UFAL, Maceió, AL', role: 'Served on the organizing committee and participated in the 20-hour event.' },
      { title: '37th Physics Meeting of Northern and Northeastern Brazil', date: 'November 27–29, 2023 · Salvador, BA', role: 'Co-authored work presented in the nanostructured materials session.' },
      { title: '13th Workshop of the UFAL Graduate Program in Physics', date: 'September 28–October 1, 2021 · Online', role: 'Presented work and took part in the workshop.', workLanguage: 'pt-BR' },
      { title: '12th Workshop of the UFAL Graduate Program in Physics', date: 'September 3–6, 2019 · UFAL Institute of Physics, Maceió, AL', role: 'Co-authored work presented in the poster session.', workLanguage: 'pt-BR' },
      { title: '27th UFAL Undergraduate Research Meeting', date: 'November 22–December 1, 2017 · UFAL', role: 'Presented work from the 2016/2017 undergraduate research cycle.', workLanguage: 'pt-BR' },
      { title: '2016 Physics Meeting', date: 'September 3–7, 2016 · Natal, RN', role: 'Participated and co-authored work presented in the Electronic Structure and Dynamics of Atoms, Molecules and Solutions session.' },
    ]),
    scienceOutreach: { ...academic.scienceOutreach, years: academic.scienceOutreach.years.replace(' e ', ', and ') },
  };
}
