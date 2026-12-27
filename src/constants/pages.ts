import type { PageInfo } from '@/src/utils/page-metadata';

/** What each page says about itself to search engines, AI assistants and link previews. Keep `public/llms.txt` in step. */
export const PAGES = {
  home: {
    path: '/',
    title: 'Vassili Prokopenko — Product, Brand & Web Designer',
    description:
      'Portfolio of Vassili Prokopenko, a product, brand and web designer studying at McGill University. Previously a design intern at General Learning (YC F24).',
    image: '/images/og/home.jpg',
    imageAlt: 'Vassili Prokopenko, designer, with covers of four projects',
  },
  play: {
    path: '/play',
    title: 'Vassili Prokopenko — Play: Illustrations & Side Projects',
    description:
      'Illustrations and side projects by Vassili Prokopenko, including a macOS visual workspace, prize-winning Discord Snowsgiving art and a dragon boat tee.',
    image: '/images/og/play.jpg',
    imageAlt: 'macOS visual workspace showing a board of design inspiration',
  },
  about: {
    path: '/about',
    title: 'Vassili Prokopenko — About',
    description:
      'Vassili Prokopenko is a designer studying Business Analytics at McGill University. A year in Hong Kong led to hackathons and designing at General Learning.',
    image: '/images/og/about.jpg',
    imageAlt: 'Vassili Prokopenko in Yunnan, China',
  },
  generalLearning: {
    path: '/generallearning',
    title: 'Vassili Prokopenko — General Learning (YC F24)',
    description:
      'Design internship at General Learning (YC F24): product UI, the Jetpacks mascot, and 50+ icons and badges for study apps used by 1,500,000+ students.',
    image: '/images/og/generallearning.jpg',
    imageAlt: 'General Learning logo surrounded by its brand mascots',
  },
  prettifyMinerva: {
    path: '/prettify-minerva',
    title: 'Vassili Prokopenko — Prettify Minerva',
    description:
      'How I redesigned Minerva, McGill University’s student portal, and shipped it as a Chrome extension with 1,000+ installs and 200+ active users.',
    image: '/images/og/prettify-minerva.jpg',
    imageAlt: 'Prettify Minerva cover',
  },
  claudeBuilderClub: {
    path: '/claudebuilderclub',
    title: 'Vassili Prokopenko — Claude Builder Club',
    description:
      'Designing the website and visuals for the Claude Builder Club’s 2nd annual AI hackathon at McGill University. A work in progress.',
    image: '/images/og/claudebuilderclub.jpg',
    imageAlt: 'Claude Builder Club hackathon cover',
  },
  mcss: {
    path: '/mcss',
    title: 'Vassili Prokopenko — McGill Chinese Students’ Society',
    description:
      'Website, membership card and posters for the McGill Chinese Students’ Society, inspired by cassettes, digicams and mahjong tiles.',
    image: '/images/og/mcss.jpg',
    imageAlt: 'MCSS homepage on a red illustrated background',
  },
} satisfies Record<string, PageInfo>;
