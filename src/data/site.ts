/**
 * Everything personal on the site lives in this folder:
 *   site.ts          name, role, statement, links, the conference announcement
 *   research.ts      the two featured papers
 *   publications.ts  the selected publications list
 *   projects.ts      the project showcase
 *   background.ts    positions, education, honours, interests
 */

export const site = {
  name: 'Pooya Ashtari',
  url: 'https://pashtari.github.io',
  /** Shown as "Postdoctoral Researcher | Computer Vision & Deep Learning". */
  role: ['Postdoctoral Researcher', 'Computer Vision & Deep Learning'],
  affiliation: {
    group: 'GAIM',
    groupName: 'Group for Artificial Intelligence and Sparse Modelling',
    groupUrl: 'https://gaim.ugent.be/',
    department: 'Department of Telecommunications and Information Processing',
    departmentUrl: 'https://telin.ugent.be/telin/',
    university: 'Ghent University',
    universityUrl: 'https://www.ugent.be/en',
    place: 'Ghent, Belgium',
  },
  email: 'pooya.ashtari@ugent.be',
  /** The introduction under the name: one string per paragraph, HTML allowed. */
  statement: [
    'I am a postdoctoral researcher in the <a href="https://gaim.ugent.be/">GAIM group</a> at <a href="https://www.ugent.be/en">Ghent University</a>, working with <a href="https://scholar.google.com/citations?user=zNrrsUcAAAAJ&hl=en">Aleksandra Pižurica</a> on deep learning models that are efficient and expressive by design. My research brings mathematical structure into neural architectures for visual representation learning, multimodal learning, and computational imaging, with applications in healthcare.',
    'Previously, I completed a dual PhD at KU Leuven and the University of Lyon under the supervision of <a href="https://scholar.google.com/citations?user=P_bfB7sAAAAJ&hl=en">Sabine Van Huffel</a>, where I integrated low-rank modeling into deep learning to build scalable, interpretable alternatives to attention mechanisms for medical image segmentation and detection.',
  ],
  /** Search engines and link previews. */
  description:
    'Pooya Ashtari is a postdoctoral researcher at Ghent University working on computer vision and deep learning: efficient and interpretable neural architectures, visual representation learning, multimodal learning and computational imaging.',
  links: {
    /** The CV, built from cv/cv.tex by `npm run cv` (see the README). */
    cv: '/pooya-ashtari-cv.pdf',
    scholar: 'https://scholar.google.com/citations?user=bzw1hJgAAAAJ',
    github: 'https://github.com/pashtari',
    linkedin: 'https://www.linkedin.com/in/pooya-ashtari/',
  },
} as const;

/**
 * The band at the top of every page.
 * To remove it, set `enabled` to false (or delete the object's use in
 * src/layouts/Base.astro). It also hides itself after `until`, so a stale
 * "see you there" never lingers.
 */
export const announcement = {
  enabled: true,
  /** Last day to show it, inclusive (YYYY-MM-DD). */
  until: '2026-12-13',
  headline: 'See you at NeurIPS 2026 in Sydney',
  /**
   * Session details as published in the NeurIPS 2026 programme (Sydney time;
   * checked on 5 December 2026). `board` is the poster position and optional.
   */
  items: [
    {
      label: 'FUTON',
      when: 'Thu 10 Dec, 5–8 pm',
      where: 'Poster Session 6',
      board: '#S3404',
      href: 'https://neurips.cc/virtual/2026/loc/sydney/poster/154014',
    },
    {
      label: 'LARGO',
      when: 'Wed 9 Dec, 5–8 pm',
      where: 'Poster Session 4',
      board: '#S3817',
      href: 'https://neurips.cc/virtual/2026/loc/sydney/poster/149154',
    },
  ] as { label: string; when: string; where: string; board?: string; href: string }[],
};

export const nav = [
  { href: '/#research', label: 'Research' },
  { href: '/#publications', label: 'Publications' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#background', label: 'Background' },
  { href: '/#contact', label: 'Contact' },
] as const;
