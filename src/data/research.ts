/**
 * The two featured papers. Text and numbers follow the papers, their READMEs
 * and the FUTON poster; change them here and the page follows.
 * `summary` strings are HTML, so <i> and <sup> are allowed in them.
 */

export interface ResourceLink {
  label: string;
  href: string;
  /** Rendered in the monospace face, e.g. a shell command. */
  code?: boolean;
}

export interface Author {
  name: string;
  /** Marks the site's owner in author lists. */
  me?: boolean;
  /** Affiliation index, 1-based. */
  aff?: number;
}

export const futon = {
  id: 'futon',
  name: 'FUTON',
  title: 'Fourier Tensor Networks for Implicit Neural Representations',
  venue: 'NeurIPS 2026',
  authors: [
    { name: 'Pooya Ashtari', me: true, aff: 1 },
    { name: 'Pourya Behmandpoor', aff: 2 },
    { name: 'Nikos Deligiannis', aff: 2 },
    { name: 'Aleksandra Pižurica', aff: 1 },
  ] satisfies Author[],
  affiliations: ['Ghent University', 'Vrije Universiteit Brussel & imec'],
  /** The few lines shown before "Show more". */
  brief:
    'FUTON represents a signal, such as an image or a 3D scene, as a generalized Fourier series whose coefficients form a low-rank tensor. Against twelve implicit neural representations of matched size, it has the best average quality on images, occupancy volumes and radiance fields, infers fastest and trains in the least memory.',
  tagline: 'Fourier series meet low-rank tensors.',
  summary: [
    'An implicit neural representation stores a signal, such as an image or a 3D scene, as a function from coordinates to values. Most are MLPs: they converge slowly, and how their accuracy depends on their size is known only empirically.',
    'FUTON models the signal as a generalized Fourier series whose coefficients are parameterized by a low-rank tensor decomposition, read out by a linear or MLP head. The two priors complement each other.',
  ],
  ingredients: [
    {
      name: 'Fourier basis',
      gives: 'smoothness and periodicity',
      equation: 'futon-series',
      alt: 's-hat of x equals the sum over multi-indices k of w superscript k times phi sub k1 of x1 through phi sub kC of xC',
    },
    {
      name: 'Low rank',
      gives: 'low-dimensional spectral structure',
      equation: 'futon-lowrank',
      alt: 'The coefficient tensor W equals the sum from r equals 1 to R of the outer product of u sub r superscript 1 through u sub r superscript C and v sub r',
    },
  ],
  theory:
    'With a linear head, the error of the best FUTON splits exactly into the truncation of the signal’s series and the best low-rank error of its coefficients. Both are bracketed from the samples before training, and a FUTON that needs no training attains the upper bound.',
  results: {
    intro:
      'Against twelve implicit neural representations of matched size, FUTON has the best average quality on all three tasks, infers fastest and trains in the least memory.',
    rows: [
      {
        task: 'Images',
        data: '24 Kodak images',
        params: '197k',
        futon: '37.63 dB',
        futonTime: '4.1 s',
        baseline: 'MFN',
        baselineScore: '36.72 dB',
        baselineTime: '57.3 s',
        sooner: '34×',
      },
      {
        task: 'Occupancy',
        data: '5 Stanford shapes',
        params: '131k',
        futon: '99.90 % IoU',
        futonTime: '5.4 s',
        baseline: 'GA-Planes',
        baselineScore: '99.69 %',
        baselineTime: '62.2 s',
        sooner: '16.5×',
      },
      {
        task: 'Radiance fields',
        data: '8 Blender scenes',
        params: '74k',
        futon: '29.22 dB',
        futonTime: '152 s',
        baseline: 'FINER',
        baselineScore: '28.62 dB',
        baselineTime: '219 s',
        sooner: '4.2×',
      },
    ],
    note: 'Means over each benchmark at equal parameter budgets; times are median training times per signal on one NVIDIA A100. The last column is how much sooner FUTON reaches the final quality of the strongest baseline than that baseline does.',
  },
  links: [
    { label: 'Paper', href: 'https://arxiv.org/abs/2602.13414' },
    { label: 'Project site', href: 'https://pashtari.github.io/inro/' },
    { label: 'Code', href: 'https://github.com/pashtari/inro' },
    { label: 'OpenReview', href: 'https://openreview.net/forum?id=Gru6lQkUxo' },
    { label: 'NeurIPS', href: 'https://neurips.cc/virtual/2026/loc/sydney/poster/154014' },
  ] satisfies ResourceLink[],
  install: { command: 'pip install inro', href: 'https://pypi.org/project/inro/' },
  projectSite: 'https://pashtari.github.io/inro/',
} as const;

export const largo = {
  id: 'largo',
  name: 'LARGO',
  title: 'Low-Rank Hypernetwork for Handling Missing Modalities',
  venue: 'NeurIPS 2026',
  authors: [
    { name: 'Niels Vyncke', aff: 1 },
    { name: 'Pooya Ashtari', me: true, aff: 1 },
    { name: 'Aleksandra Pižurica', aff: 1 },
  ] satisfies Author[],
  affiliations: ['Ghent University'],
  /** The few lines shown before "Show more". */
  brief:
    'Multimodal segmentation models break when a scan is missing. LARGO stores the convolution kernels of every dedicated missing-modality model as one low-rank tensor, so a single hypernetwork serves any subset of inputs. It ranks first in 47 of 52 configurations on BraTS 2018 and ISLES 2022 with 22.6 M parameters, against about 338.6 M for fifteen dedicated nnU-Nets.',
  tagline: 'Every missing-modality model, in the parameter budget of one.',
  summary: [
    'Multimodal segmentation models break when a scan is missing. With <i>N</i> modalities there are 2<sup><i>N</i></sup> − 1 possible input subsets, and training a dedicated network for each is accurate but does not scale.',
    'Most methods work in feature space, engineering representations that are robust to missing inputs. LARGO works in weight space: a hypernetwork stacks the convolution kernels of all dedicated models into one tensor and stores it as a canonical polyadic (CP) decomposition. One factor indexes the model; the available modalities select its row, and only that kernel is reconstructed.',
  ],
  facts: [
    { value: '47 of 52', label: 'missing-modality configurations ranked first, on BraTS 2018 and ISLES 2022' },
    { value: '+0.68, +2.53', label: 'points of average Dice over the strongest baseline on each: ShaSpec and M³AE' },
    { value: '22.6 M', label: 'parameters, against about 338.6 M for fifteen dedicated nnU-Nets' },
  ],
  links: [
    { label: 'Paper', href: 'https://arxiv.org/abs/2605.06086' },
    { label: 'Code', href: 'https://github.com/nielsvyncke/LARGO' },
    { label: 'OpenReview', href: 'https://openreview.net/forum?id=sRYobtj67O' },
    { label: 'NeurIPS', href: 'https://neurips.cc/virtual/2026/loc/sydney/poster/149154' },
  ] satisfies ResourceLink[],
} as const;
