/**
 * The "Selected publications" list.
 *
 * Which works appear is decided by a rule, applied to the snapshot of the
 * Google Scholar profile in scholar.json (refreshed weekly by the deployment
 * workflow, or by `npm run publications`):
 *
 *     every work whose first author is the site's owner,
 *     plus every work with more than CITATION_THRESHOLD citations,
 *     plus every work published at one of the TOP_VENUES, whatever the
 *     position in the author list and the number of citations.
 *
 * How a work is shown comes from `details` below, where there is an entry for
 * it: full author names, the venue as published, and links. A work the rule
 * selects that has no entry yet is shown as Google Scholar lists it, so the
 * list is never behind; add an entry to give it the full treatment.
 */

import type { ResourceLink } from './research';
import scholar from './scholar.json';

/** A work needs more citations than this to be listed without first authorship. */
export const CITATION_THRESHOLD = 50;

/**
 * Venues whose papers are always listed. Each pattern is tried against the
 * venue of a work: the one in `details` where the work has an entry, and the
 * one Google Scholar gives. Workshops held at these venues do not count. Add
 * or remove a line to change the set.
 */
const TOP_VENUES = [
  /neural information processing systems|\bneurips\b/i, // NeurIPS
  /international conference on machine learning|\bicml\b/i, // ICML
  /international conference on learning representations|\biclr\b/i, // ICLR
  /computer vision and pattern recognition|\bcvpr\b/i, // CVPR
  /international conference on computer vision(?! theory)|\biccv\b/i, // ICCV
  /european conference on computer vision|\beccv\b/i, // ECCV
  /\bsiggraph\b|acm transactions on graphics/i, // SIGGRAPH, SIGGRAPH Asia, TOG
  /aaai conference on artificial intelligence|^aaai\b(?!\/)/i, // AAAI
  /joint conference on artificial intelligence|\bijcai\b/i, // IJCAI
  /pattern analysis and machine intelligence|\btpami\b/i, // TPAMI
  /international journal of computer vision|\bijcv\b/i, // IJCV
  /journal of machine learning research|\bjmlr\b/i, // JMLR
];

/** The owner's surname, as it appears in author lists. */
const SURNAME = 'Ashtari';

/**
 * Google Scholar records that are never listed, by the start of their title:
 * duplicates of a work that is already there.
 */
const HIDDEN = [
  // The thesis, as deposited under its French title.
  'Segmentation et détection de lésions cérébrales',
];

export interface PubAuthor {
  name: string;
  me?: boolean;
  /** Shared first authorship. */
  equal?: boolean;
}

export interface Publication {
  title: string;
  authors: PubAuthor[];
  /** The author list goes on beyond the names given. */
  etAl?: boolean;
  /** Replaces the full list when it is too long to print. */
  authorsShort?: { before: string[]; after: string[]; total: number };
  /** Journal or conference, set in italics. */
  venue: string;
  /** Volume, pages, article number. */
  detail?: string;
  year: number;
  /** The first link is also the title's. */
  links: ResourceLink[];
}

const me: PubAuthor = { name: 'Pooya Ashtari', me: true };

/**
 * How each work is shown. Every entry was checked against the publisher's
 * record (Crossref), arXiv or the conference programme. An entry is matched to
 * its Google Scholar record by title, and is listed only if the rule selects
 * that record. To add one, copy an entry: `authors` is the full list in order.
 */
const details: Publication[] = [
  {
    title: 'FUTON: Fourier Tensor Networks for Implicit Neural Representations',
    authors: [
      me,
      { name: 'Pourya Behmandpoor' },
      { name: 'Nikos Deligiannis' },
      { name: 'Aleksandra Pižurica' },
    ],
    venue: 'Neural Information Processing Systems (NeurIPS)',
    year: 2026,
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2602.13414' },
      { label: 'Project', href: 'https://pashtari.github.io/inro/' },
      { label: 'Code', href: 'https://github.com/pashtari/inro' },
    ],
  },
  {
    title: 'LARGO: Low-Rank Hypernetwork for Handling Missing Modalities',
    authors: [{ name: 'Niels Vyncke' }, me, { name: 'Aleksandra Pižurica' }],
    venue: 'Neural Information Processing Systems (NeurIPS)',
    year: 2026,
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2605.06086' },
      { label: 'Code', href: 'https://github.com/nielsvyncke/LARGO' },
    ],
  },
  {
    title: 'Deconver: A Deconvolutional Network for Medical Image Segmentation',
    authors: [
      me,
      { name: 'Shahryar Noei' },
      { name: 'Fateme Nateghi Haredasht' },
      { name: 'Jonathan H. Chen' },
      { name: 'Giuseppe Jurman' },
      { name: 'Aleksandra Pižurica' },
      { name: 'Sabine Van Huffel' },
    ],
    venue: 'IEEE Journal of Biomedical and Health Informatics',
    detail: '30(10), 8356–8368',
    year: 2026,
    links: [
      { label: 'Paper', href: 'https://doi.org/10.1109/JBHI.2025.3623381' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2504.00302' },
      { label: 'Code', href: 'https://github.com/pashtari/deconver' },
    ],
  },
  {
    title: 'Quantization-aware Matrix Factorization for Low Bit Rate Image Compression',
    authors: [
      { ...me, equal: true },
      { name: 'Pourya Behmandpoor', equal: true },
      { name: 'Fateme Nateghi Haredasht' },
      { name: 'Jonathan H. Chen' },
      { name: 'Panagiotis Patrinos' },
      { name: 'Sabine Van Huffel' },
    ],
    venue: 'Information Sciences',
    detail: '722, 122646',
    year: 2026,
    links: [
      { label: 'Paper', href: 'https://doi.org/10.1016/j.ins.2025.122646' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2408.12691' },
      { label: 'Code', href: 'https://github.com/pashtari/qmf' },
    ],
  },
  {
    title:
      'DeepISLES: a clinically validated ischemic stroke segmentation model from the ISLES’22 challenge',
    authors: [],
    authorsShort: {
      before: ['Ezequiel de la Rosa', 'Mauricio Reyes', 'Sook-Lei Liew'],
      after: ['Benedikt Wiestler'],
      total: 59,
    },
    venue: 'Nature Communications',
    detail: '16, 7357',
    year: 2025,
    links: [{ label: 'Paper', href: 'https://doi.org/10.1038/s41467-025-62373-x' }],
  },
  {
    title:
      'Factorizer: A scalable interpretable approach to context modeling for medical image segmentation',
    authors: [
      me,
      { name: 'Diana M. Sima' },
      { name: 'Lieven De Lathauwer' },
      { name: 'Dominique Sappey-Marinier' },
      { name: 'Frederik Maes' },
      { name: 'Sabine Van Huffel' },
    ],
    venue: 'Medical Image Analysis',
    detail: '84, 102706',
    year: 2023,
    links: [
      { label: 'Paper', href: 'https://doi.org/10.1016/j.media.2022.102706' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2202.12295' },
      { label: 'Code', href: 'https://github.com/pashtari/factorizer' },
    ],
  },
  {
    title:
      'Brain Lesion Segmentation and Detection on Multi-parametric MRI Data: Marrying Deep Learning with Low-rank Factorization',
    authors: [me],
    venue: 'PhD thesis',
    detail: 'KU Leuven and Lyon 1 Claude Bernard University',
    year: 2023,
    links: [{ label: 'Thesis', href: 'https://theses.hal.science/tel-04733178' }],
  },
  {
    title:
      'New multiple sclerosis lesion segmentation and detection using pre-activation U-Net',
    authors: [
      me,
      { name: 'Berardino Barile' },
      { name: 'Sabine Van Huffel' },
      { name: 'Dominique Sappey-Marinier' },
    ],
    venue: 'Frontiers in Neuroscience',
    detail: '16, 975862',
    year: 2022,
    links: [{ label: 'Paper', href: 'https://doi.org/10.3389/fnins.2022.975862' }],
  },
  {
    title: 'Low-Rank Convolutional Networks for Brain Tumor Segmentation',
    authors: [me, { name: 'Frederik Maes' }, { name: 'Sabine Van Huffel' }],
    venue: 'BrainLes 2020, MICCAI Workshop',
    detail: 'Lecture Notes in Computer Science, Springer, 470–480',
    year: 2021,
    links: [{ label: 'Paper', href: 'https://doi.org/10.1007/978-3-030-72084-1_42' }],
  },
  {
    title: 'Supervised fuzzy partitioning',
    authors: [me, { name: 'Fateme Nateghi Haredasht' }, { name: 'Hamid Beigy' }],
    venue: 'Pattern Recognition',
    detail: '97, 107013',
    year: 2020,
    links: [{ label: 'Paper', href: 'https://doi.org/10.1016/j.patcog.2019.107013' }],
  },
];

/* --------------------------------------------------------------------------
   The rule
   -------------------------------------------------------------------------- */

type ScholarWork = (typeof scholar.works)[number];

const words = (title: string) =>
  new Set(
    title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[^a-z0-9 ]+/g, ' ')
      .split(' ')
      .filter(Boolean),
  );

/** Share of words two titles have in common: 1 for the same title. */
function similarity(a: string, b: string): number {
  const [x, y] = [words(a), words(b)];
  const common = [...x].filter((word) => y.has(word)).length;
  return common / (x.size + y.size - common);
}

const surname = (name: string) => name.trim().split(' ').at(-1) ?? '';
const isMe = (name: string) => surname(name).toLowerCase() === SURNAME.toLowerCase();
const authorsOf = (work: ScholarWork) => work.authors.split(',').map((name) => name.trim());

const firstAuthor = (work: ScholarWork) => isMe(authorsOf(work)[0] ?? '');
const wellCited = (work: ScholarWork) => work.citations > CITATION_THRESHOLD;
const isTopVenue = (venue: string) =>
  !/workshop/i.test(venue) && TOP_VENUES.some((pattern) => pattern.test(venue));
/** Google Scholar can still list a preprint for a paper `details` knows as published. */
const topVenue = (work: ScholarWork) =>
  [detailsFor(work)?.venue, work.venue].some((venue) => venue !== undefined && isTopVenue(venue));
const hidden = (work: ScholarWork) =>
  HIDDEN.some((start) => work.title.toLowerCase().startsWith(start.toLowerCase()));

/** The entry in `details` for a Google Scholar record, if there is one. */
function detailsFor(work: ScholarWork): Publication | undefined {
  const [best] = details
    .map((entry) => ({ entry, score: similarity(entry.title, work.title) }))
    .sort((a, b) => b.score - a.score);
  // Titles drift a little between a preprint and the published paper.
  return best && best.score >= 0.7 ? best.entry : undefined;
}

/** A work as Google Scholar lists it: abbreviated names, one line for the venue. */
function fromScholar(work: ScholarWork): Publication {
  const names = authorsOf(work);
  const etAl = names.at(-1) === '...';
  // "Journal 12 (3), 45-67" becomes the journal and its volume and pages.
  const [, venue = work.venue, detail] = work.venue.match(/^(.*?[^\d\s,])[\s,]+(\d[\d\s(),.–-]*)$/) ?? [];
  const user = new URL(scholar.profile).searchParams.get('user');
  return {
    title: work.title,
    authors: names.filter((name) => name !== '...').map((name) => ({ name, me: isMe(name) })),
    etAl,
    venue,
    detail,
    year: work.year,
    links: [
      {
        label: 'Google Scholar',
        href: `https://scholar.google.com/citations?view_op=view_citation&user=${user}&citation_for_view=${user}:${work.id}`,
      },
    ],
  };
}

export const publications: Publication[] = scholar.works
  .filter((work) => work.year > 0 && !hidden(work))
  .filter((work) => firstAuthor(work) || wellCited(work) || topVenue(work))
  .map((work) => ({ work, entry: detailsFor(work) }))
  .map(({ work, entry }) => ({
    publication: entry ?? fromScholar(work),
    // Newest first; within a year, the order of `details`, then by citations.
    order: entry ? details.indexOf(entry) : details.length,
    citations: work.citations,
  }))
  .sort(
    (a, b) => b.publication.year - a.publication.year || a.order - b.order || b.citations - a.citations,
  )
  .map(({ publication }) => publication);
