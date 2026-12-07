/** Positions, degrees, honours and interests. Dates and titles follow the CV. */

export interface Entry {
  period: string;
  /** HTML is allowed in the titles of honours. */
  title: string;
  place: string;
  /** HTML is allowed. */
  detail?: string;
}

export const timeline: Entry[] = [
  {
    period: '2025 – present',
    title: 'Postdoctoral Researcher',
    place: 'Ghent University',
    detail:
      '<a href="https://gaim.ugent.be/">Group for Artificial Intelligence and Sparse Modelling (GAIM)</a>, <a href="https://telin.ugent.be/telin/">Department of Telecommunications and Information Processing (TELIN)</a>.',
  },
  {
    period: '2023 – 2025',
    title: 'Postdoctoral Researcher',
    place: 'KU Leuven',
    detail:
      'BioMed, <a href="https://www.esat.kuleuven.be/stadius/">STADIUS</a>, Department of Electrical Engineering (ESAT).',
  },
  {
    period: '2019 – 2023',
    title: 'Dual PhD in Electrical Engineering',
    place: 'KU Leuven and University of Lyon',
    detail:
      'Thesis: <i>Brain Lesion Segmentation and Detection on Multi-parametric MRI Data: Marrying Deep Learning with Low-rank Factorization</i>. Supervised by <a href="https://scholar.google.com/citations?user=P_bfB7sAAAAJ&amp;hl=en">Sabine Van Huffel</a>, <a href="https://scholar.google.com/citations?user=ntG32ZgAAAAJ&amp;hl=en">Frederik Maes</a> and Dominique Sappey-Marinier, at <a href="https://www.esat.kuleuven.be/stadius/">STADIUS</a> in Leuven and <a href="https://www.creatis.insa-lyon.fr/site/en">CREATIS</a> at Lyon 1 Claude Bernard University, within the INSPiRE-MED Marie <span class="nb">Skłodowska-Curie</span> network.',
  },
  {
    period: '2014 – 2017',
    title: 'MSc in Electrical Engineering',
    place: 'Sharif University of Technology',
  },
];

export const honours: Entry[] = [
  {
    period: '2026',
    title: 'Gold Reviewer Award, ICML 2026',
    place: 'International Conference on Machine Learning: among the top reviewers, by area-chair ratings',
  },
  {
    period: '2022',
    title: 'Third place, ISLES 2022',
    place: 'MICCAI challenge on ischemic stroke lesion segmentation, with Factorizer',
  },
  {
    period: '2021',
    title: 'First place in two leaderboards, MSSEG-2',
    place: 'MICCAI challenge on new multiple sclerosis lesion segmentation',
  },
  {
    period: '2019',
    title: 'Marie <span class="nb">Skłodowska-Curie</span> fellowship',
    place: 'INSPiRE-MED, European Union Horizon 2020',
  },
];

export const interests: string[] = [
  'Deep Learning and Foundation Models',
  'Computer Vision and Medical Image Analysis',
  'Implicit Neural Representations',
  '3D Reconstruction and Novel View Synthesis',
  'Inverse Problems and Computational Imaging',
  'Low-Rank Modeling and Tensor Networks',
  'Model-Based Deep Learning and Algorithm Unrolling',
  'Efficient and Interpretable AI',
];
