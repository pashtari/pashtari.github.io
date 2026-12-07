/**
 * The project showcase. Text follows each paper's abstract and repository.
 * Figures are wired up in src/components/Projects.astro, keyed by `id`.
 */

import type { ResourceLink } from './research';

export interface Project {
  id: 'deconver' | 'qmf' | 'factorizer';
  name: string;
  /** One line under the name. */
  subtitle: string;
  venue: string;
  year: number;
  /** HTML is allowed. */
  description: string[];
  facts: string[];
  links: ResourceLink[];
}

export const projects: Project[] = [
  {
    id: 'deconver',
    name: 'Deconver',
    subtitle: 'A deconvolutional network for medical image segmentation',
    venue: 'IEEE Journal of Biomedical and Health Informatics',
    year: 2026,
    description: [
      'Deconver brings classical deconvolution from image restoration into deep learning as a learnable building block. Its core is a nonnegative deconvolution layer that fits a nonnegative source to its input through a provably monotonic multiplicative update, restoring high-frequency detail while suppressing artifacts.',
      'On a U-shaped backbone, a lightweight Deconv Mixer built around this layer replaces self-attention and captures spatial dependencies at a fraction of the cost.',
    ],
    facts: [
      'State of the art on five 2D and 3D benchmarks: ISLES’22, Spleen, BraTS’23, GlaS and FIVES',
      'Up to 90 % fewer FLOPs than leading CNN and Transformer baselines',
      '10–20 M parameters',
    ],
    links: [
      { label: 'Paper', href: 'https://doi.org/10.1109/JBHI.2025.3623381' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2504.00302' },
      { label: 'Code', href: 'https://github.com/pashtari/deconver' },
    ],
  },
  {
    id: 'qmf',
    name: 'QMF',
    subtitle: 'Quantization-aware matrix factorization for low bit rate image compression',
    venue: 'Information Sciences',
    year: 2026,
    description: [
      'Transform codecs treat quantization as a separate step, so its error never enters the compression itself. QMF represents an image as a product of two small factor matrices whose entries are constrained to bounded integers, which folds quantization into the low-rank approximation.',
      'The factors come from a provably convergent block coordinate descent whose subproblems have closed-form solutions.',
    ],
    facts: [
      'Consistently better than JPEG below 0.25 bits per pixel on Kodak and CLIC 2024',
      'Over 5 points higher ImageNet top-1 accuracy on compressed images than JPEG at those rates',
    ],
    links: [
      { label: 'Paper', href: 'https://doi.org/10.1016/j.ins.2025.122646' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2408.12691' },
      { label: 'Code', href: 'https://github.com/pashtari/qmf' },
    ],
  },
  {
    id: 'factorizer',
    name: 'Factorizer',
    subtitle: 'A scalable interpretable approach to context modeling for medical image segmentation',
    venue: 'Medical Image Analysis',
    year: 2023,
    description: [
      'Attention captures global context at quadratic cost, so Transformers apply it only after shrinking the image. Factorizer formulates nonnegative matrix factorization as a differentiable layer inside a U-shaped network: a context model that scales linearly, combined with shifted windows to aggregate local information.',
      'Its NMF components are meaningful on their own, which gives a direct view of what each layer has separated.',
    ],
    facts: [
      'BraTS Dice of 79.33 %, 83.14 % and 90.16 % for enhancing tumor, tumor core and whole tumor',
      'ISLES’22 Dice of 76.49 %; the basis of a third-place solution in that MICCAI challenge',
    ],
    links: [
      { label: 'Paper', href: 'https://doi.org/10.1016/j.media.2022.102706' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2202.12295' },
      { label: 'Code', href: 'https://github.com/pashtari/factorizer' },
      { label: 'ISLES’22 solution', href: 'https://github.com/pashtari/factorizer-isles22' },
    ],
  },
];
