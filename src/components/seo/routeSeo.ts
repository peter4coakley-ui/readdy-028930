import { DEFAULT_OG_IMAGE, LOGO_IMAGE } from './site';
import type { SeoEntry } from './head';

const IMG = {
  lawn: 'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/1492b20e-3a81-49c0-be0a-1c6fabc3c7d5_compressed_IMG_0532.webp',
  cleanup: 'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/9d8efdc0-829f-437d-8ebd-95904aa43936_compressed_IMG_0531.webp',
  mulch: 'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/9e68cf92-5a2c-4fc0-97fa-aaa2b22a5524_compressed_IMG_0534.webp',
  yard: 'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/855d2d05-23b1-4107-b324-ec4c9d5115cb_compressed_IMG_0391.webp',
  overview: 'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/3d4a38a6-e5eb-4894-8da9-b6a1092569ae_compressed_IMG_0530.webp',
  crew: 'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/ded4343e-f7db-46df-9c81-4b1b06969a97_compressed_IMG_0387.webp',
  bed: 'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/f038daa3-b915-4108-8f32-add87244a845_compressed_IMG_0390.webp',
};

const entries: SeoEntry[] = [
  {
    path: '/',
    title: 'Landscaping & Sod Installation | Charlotte NC',
    description:
      'Landscape design and installation in Charlotte and Concord, NC — sod, seeding, tree and shrub planting, new construction landscaping, walkways and patios.',
    keywords: 'landscaping Charlotte NC, landscape design Concord NC, sod installation Charlotte, tree and shrub planting, new construction landscaping',
    image: IMG.overview,
    type: 'website',
  },
  {
    path: '/services',
    title: 'Landscaping, Sod & Planting Services | Charlotte NC',
    description:
      'Landscape design, sod, seeding, tree and shrub planting, new construction landscaping, grading, walkways and patios in Charlotte & Concord, NC.',
    keywords: 'landscaping services Charlotte NC, sod installation, tree and shrub planting, new construction landscaping, seeding, walkways',
    image: IMG.overview,
    type: 'website',
  },
  {
    path: '/gallery',
    title: 'Landscaping Projects & Before/Afters | Charlotte NC',
    description:
      'Real Mainhills landscaping projects around Charlotte and Concord, NC — lawns, walkways, bed refreshes and before-and-after transformations.',
    keywords: 'landscaping projects Charlotte NC, before and after landscaping, walkway project, yard transformation Concord NC',
    image: IMG.overview,
    type: 'website',
  },
  {
    path: '/contact',
    title: 'Free Landscaping Estimate | Charlotte & Concord, NC',
    description:
      'Request a free landscaping estimate in Charlotte and Concord, NC. Share your project and property address, or call or text Mainhills at 980-899-7626.',
    keywords: 'landscaping estimate Charlotte NC, free landscaping quote, landscape design consultation Concord NC',
    image: IMG.overview,
    type: 'website',
  },
  {
    path: '/lawn-care',
    title: 'Lawn Care Charlotte NC | Lawn Mowing Concord NC',
    description:
      'Lawn care and mowing in Charlotte and Concord, NC from Mainhills Landscaping LLC — consistent cuts, edging, trimming, and recurring maintenance. Call or text 980-899-7626.',
    keywords: 'lawn care Charlotte NC, lawn mowing Concord NC, recurring lawn maintenance, lawn edging, grass trimming',
    image: IMG.lawn,
    type: 'website',
  },
  {
    path: '/yard-cleanup',
    title: 'Yard Cleanup & Leaf Removal | Charlotte & Concord, NC',
    description:
      'One-time or seasonal yard cleanups in Charlotte and Concord, NC — leaves, overgrowth, trimming and tidy beds. Text Mainhills at 980-899-7626 for a quote.',
    keywords: 'yard cleanup Charlotte NC, leaf removal Concord NC, fall cleanup, yard debris, seasonal cleanups',
    image: IMG.cleanup,
    type: 'website',
  },
  {
    path: '/mulch-installation',
    title: 'Mulch Installation Charlotte NC | Pine Straw & Bed Refresh',
    description:
      'Mulch and pine straw installation for homes in Charlotte and Concord, NC. Fresh hardwood mulch, pine bark, clean bed edges, and free quotes from Mainhills.',
    keywords: 'mulch installation Charlotte NC, mulch delivery and installation Concord NC, pine straw installation Charlotte, mulch bed refresh',
    image: IMG.mulch,
    type: 'website',
  },
  {
    path: '/landscape-transformations',
    title: 'Landscape Design & Installation | Charlotte NC',
    description:
      'Landscape design and installation in Charlotte and Concord, NC — sod, seeding, tree and shrub planting, new construction landscaping, walkways and patios.',
    keywords: 'landscape design Charlotte NC, landscape installation, sod installation Concord NC, tree and shrub planting, new construction landscaping',
    image: IMG.overview,
    type: 'website',
  },
  {
    path: '/faq',
    title: 'Lawn Care FAQ Charlotte NC | Mainhills Landscaping',
    description:
      'Lawn care and landscaping answers for Charlotte and Concord, NC homeowners — mowing, mulch, cleanups, pricing, and how to request a quote from Mainhills Landscaping LLC.',
    keywords: 'lawn care FAQ Charlotte NC, landscaping questions, lawn care cost, mulch questions, yard cleanup questions',
    image: LOGO_IMAGE,
    type: 'website',
  },
  {
    path: '/blog',
    title: 'Lawn & Landscape Care Blog | Charlotte, NC',
    description:
      'Practical lawn and landscape care advice for Charlotte and Concord homeowners, from the Mainhills Landscaping team.',
    keywords: 'lawn care blog Charlotte NC, landscaping tips, seasonal lawn care, Concord NC lawn advice',
    image: IMG.yard,
    type: 'website',
  },
  {
    path: '/blog/fall-lawn-care-charlotte',
    title: 'Fall Lawn Care Checklist for Charlotte & Concord',
    description:
      'A practical fall lawn care checklist for Charlotte and Concord homeowners — mowing, mulching, trimming, and cleanup before cooler weather arrives.',
    keywords: 'fall lawn care Charlotte, fall lawn checklist, fall cleanup Concord NC, fall mulching',
    image: IMG.yard,
    type: 'article',
  },
  {
    path: '/blog/when-to-aerate-overseed-charlotte',
    title: 'When to Aerate & Overseed a Lawn in Charlotte, NC',
    description:
      'The best time to aerate and overseed a tall fescue lawn in Charlotte and Concord, NC — plus cost, prep, and how Mainhills can help.',
    keywords: 'when to aerate lawn Charlotte NC, overseeding tall fescue, core aeration Concord NC',
    image: IMG.lawn,
    type: 'article',
  },
  {
    path: '/blog/mulch-vs-pine-straw-charlotte',
    title: 'Mulch vs. Pine Straw: Which Is Best for Charlotte Yards?',
    description:
      'Pine straw or hardwood mulch? Compare cost, looks, weeds, and longevity to pick the right ground cover for Charlotte and Concord, NC beds.',
    keywords: 'mulch vs pine straw, pine straw Charlotte NC, hardwood mulch, pine bark mulch',
    image: IMG.mulch,
    type: 'article',
  },
  {
    path: '/blog/lawn-care-cost-charlotte',
    title: 'Lawn Care Cost in Charlotte, NC: 2026 Pricing Guide',
    description:
      'What lawn care really costs in Charlotte and Concord, NC — typical 2026 pricing for mowing, mulch, trimming, and cleanups, and what affects your quote.',
    keywords: 'lawn care cost Charlotte NC, lawn mowing prices, mulch cost Concord NC, cleanup pricing',
    image: IMG.crew,
    type: 'article',
  },
  {
    path: '/blog/leaf-removal-charlotte',
    title: 'Leaf Removal & Yard Cleanup in Charlotte & Concord, NC',
    description:
      'When to rake, blow, or mulch fall leaves so your Charlotte or Concord lawn stays healthy through winter — plus when to call in leaf-removal pros.',
    keywords: 'leaf removal Charlotte NC, fall leaf cleanup, yard cleanup Concord NC, mulching leaves',
    image: IMG.cleanup,
    type: 'article',
  },
  {
    path: '/blog/best-grass-types-charlotte-nc',
    title: 'Best Grass Types for Charlotte & Concord, NC Lawns',
    description:
      'Warm- or cool-season? Compare tall fescue, Bermuda, and zoysia to choose the best grass for your Charlotte or Concord, NC lawn.',
    keywords: 'best grass types Charlotte NC, tall fescue lawn, Bermuda grass, zoysia lawn',
    image: IMG.overview,
    type: 'article',
  },
  {
    path: '/blog/how-often-to-mow-lawn-charlotte',
    title: 'How Often to Mow Your Lawn in Charlotte, NC',
    description:
      'Most Charlotte lawns want a weekly cut in the growing season, but the right cadence depends on your grass type and the season. Here is how to time it.',
    keywords: 'how often to mow lawn Charlotte, mowing frequency, weekly mowing Concord NC',
    image: IMG.yard,
    type: 'article',
  },
  {
    path: '/blog/how-often-to-trim-shrubs-hedges-nc',
    title: 'How Often to Trim Shrubs & Hedges in North Carolina',
    description:
      'How often should you trim shrubs and hedges in Charlotte and Concord, NC? Timing by shrub type, a season-by-season schedule, and when to call a pro.',
    keywords: 'how often to trim shrubs, hedge trimming North Carolina, shrub pruning Charlotte NC',
    image: IMG.cleanup,
    type: 'article',
  },
  {
    path: '/blog/best-time-to-mulch-charlotte',
    title: 'When Is the Best Time to Mulch in Charlotte, NC?',
    description:
      'A practical guide to fall versus spring mulching in Charlotte and Concord, NC — timing by season, depth, prep, and when to refresh your beds.',
    keywords: 'best time to mulch Charlotte NC, fall mulching, spring mulch refresh, mulch depth',
    image: IMG.bed,
    type: 'article',
  },
  {
    path: '/blog/winter-lawn-care-charlotte-nc',
    title: 'Winter Lawn Care in Charlotte, NC: What to Do and Skip',
    description:
      'Tall fescue keeps ticking while Bermuda and zoysia sleep. A practical winter plan for Charlotte and Concord lawns, beds and cleanups.',
    keywords: 'winter lawn care Charlotte, dormant Bermuda grass, winter yard cleanup, tall fescue winter',
    image: IMG.yard,
    type: 'article',
  },
  {
    path: '/blog/how-to-choose-lawn-care-charlotte-nc',
    title: 'How to Choose a Lawn Care Company in Charlotte, NC',
    description:
      'Hiring lawn care in Charlotte? The questions that separate a real maintenance plan from a mow-and-go crew — scope, scheduling, service area and more.',
    keywords: 'lawn care company Charlotte NC, how to choose a lawn service, lawn maintenance plan, hiring landscaper',
    image: IMG.crew,
    type: 'article',
  },
  {
    path: '/blog/red-clay-soil-charlotte-lawn',
    title: 'Red Clay Soil in Charlotte, NC: What It Means for Lawns',
    description:
      "Charlotte's red clay is dense, slow to drain and easy to compact. What that means for mowing, mulch, aeration and healthy grass in Charlotte and Concord.",
    keywords: 'red clay soil Charlotte NC lawn, clay soil lawn care, soil compaction, core aeration, heavy clay soil',
    image: IMG.crew,
    type: 'article',
  },
  {
    path: '/blog/bag-or-mulch-grass-clippings',
    title: 'Bag or Mulch Grass Clippings? A Charlotte Lawn Guide',
    description:
      'Should you bag grass clippings or leave them? How cutting height, clippings and Charlotte clay interact, and when bagging is worth it.',
    keywords: 'bag or mulch grass clippings, grass clippings on lawn, thatch, mowing height Charlotte NC, lawn clippings',
    image: IMG.overview,
    type: 'article',
  },
  {
    path: '/blog/weed-control-charlotte-nc',
    title: 'Weed Control for Charlotte Lawns: Pre-Emergent Basics',
    description:
      'How pre-emergent and post-emergent weed control works on a Charlotte, NC lawn, why red clay changes the plan, and how to time it around fescue and Bermuda.',
    keywords: 'weed control Charlotte NC, pre-emergent weed control, post-emergent herbicide, red clay soil lawn, tall fescue weeds, Bermuda lawn weeds',
    image: IMG.overview,
    type: 'article',
  },
  {
    path: '/blog/flower-bed-edging-charlotte-nc',
    title: 'Flower Bed Edging in Charlotte, NC: How to Get Clean Edges',
    description:
      'How to edge flower beds so mulch stays put and beds look crisp — spade-cut trenches vs installed edging, timing in Charlotte, and mistakes to avoid.',
    keywords: 'flower bed edging Charlotte NC, bed edging, spade cut edge, landscape edging, mulch bed refresh',
    image: IMG.bed,
    type: 'article',
  },
];

const entryByPath = entries.reduce<Record<string, SeoEntry>>((acc, entry) => {
  acc[entry.path] = entry;
  return acc;
}, {});

function normalize(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

/** Resolves the SEO entry for a route; returns undefined for unknown routes. */
export function getSeoEntry(pathname: string): SeoEntry | undefined {
  return entryByPath[normalize(pathname)];
}

export const seoEntries = entries;