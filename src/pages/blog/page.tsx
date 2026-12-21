import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import JsonLd from '@/components/seo/JsonLd';
import BlogLayout from '@/pages/blog/components/BlogLayout';
import { blogListingSchema } from '@/pages/blog/schema';

const POST_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/855d2d05-23b1-4107-b324-ec4c9d5115cb_compressed_IMG_0391.webp';

const AERATE_POST_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/1492b20e-3a81-49c0-be0a-1c6fabc3c7d5_compressed_IMG_0532.webp';

const MULCH_POST_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/9e68cf92-5a2c-4fc0-97fa-aaa2b22a5524_compressed_IMG_0534.webp';

const COST_POST_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/ded4343e-f7db-46df-9c81-4b1b06969a97_compressed_IMG_0387.webp';

const LEAF_POST_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/9d8efdc0-829f-437d-8ebd-95904aa43936_compressed_IMG_0531.webp';

const GRASS_POST_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/3d4a38a6-e5eb-4894-8da9-b6a1092569ae_compressed_IMG_0530.webp';

const MOW_POST_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/855d2d05-23b1-4107-b324-ec4c9d5115cb_compressed_IMG_0391.webp';

const TRIM_POST_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/9d8efdc0-829f-437d-8ebd-95904aa43936_compressed_IMG_0531.webp';

const MULCH_TIMING_POST_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/f038daa3-b915-4108-8f32-add87244a845_compressed_IMG_0390.webp';

const WINTER_POST_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/855d2d05-23b1-4107-b324-ec4c9d5115cb_compressed_IMG_0391.webp';

const CHOOSE_COMPANY_POST_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/ded4343e-f7db-46df-9c81-4b1b06969a97_compressed_IMG_0387.webp';

const RED_CLAY_POST_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/ded4343e-f7db-46df-9c81-4b1b06969a97_compressed_IMG_0387.webp';

const CLIPPINGS_POST_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/3d4a38a6-e5eb-4894-8da9-b6a1092569ae_compressed_IMG_0530.webp';

const EDGING_POST_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/f038daa3-b915-4108-8f32-add87244a845_compressed_IMG_0390.webp';

const WEED_POST_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/3d4a38a6-e5eb-4894-8da9-b6a1092569ae_compressed_IMG_0530.webp';

export default function Blog() {
  return (
    <>
      <PageMeta
        title="Blog | Mainhills Landscaping"
        description="Practical lawn and landscape care advice for Charlotte and Concord homeowners, from the Mainhills Landscaping team."
      />
      <JsonLd data={blogListingSchema} />
      <BlogLayout>
        <section className="bg-forest text-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8">
            <div className="text-[11px] tracking-[0.25em] uppercase text-lime mb-4 flex items-center gap-3">
              <span className="w-8 h-px bg-lime" /> Field notes
            </div>
            <h1 className="font-display text-4xl md:text-6xl leading-tight">
              The Mainhills<br /><span className="font-italic-serif text-lime">blog.</span>
            </h1>
            <p className="mt-6 text-cream/80 max-w-lg text-base md:text-lg">
              Seasonal tips and practical guidance for keeping your Charlotte or Concord yard looking its best.
            </p>
          </div>
        </section>

        <section className="bg-cream py-12 md:py-20">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link to="/blog/weed-control-charlotte-nc" className="group bg-white rounded-lg overflow-hidden flex flex-col cursor-pointer">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={WEED_POST_IMAGE}
                    alt="Freshly installed residential lawn with clean edges on a property near Charlotte NC"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">Lawn care &middot; December 16, 2026</div>
                  <h2 className="font-display text-2xl md:text-3xl mt-3 leading-tight">
                    Weed Control for Charlotte Lawns: Pre-Emergent Basics
                  </h2>
                  <p className="mt-4 text-sm text-forest/70 leading-relaxed flex-1">
                    Pre-emergent versus post-emergent, why Charlotte's red clay makes the timing fussier, and how the plan changes for fescue versus Bermuda.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 whitespace-nowrap">
                    Read the post <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </Link>

              <Link to="/blog/flower-bed-edging-charlotte-nc" className="group bg-white rounded-lg overflow-hidden flex flex-col cursor-pointer">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={EDGING_POST_IMAGE}
                    alt="Mulched landscape bed with a cut edge along the lawn at a residential property near Charlotte NC"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">Beds &amp; detail &middot; December 9, 2026</div>
                  <h2 className="font-display text-2xl md:text-3xl mt-3 leading-tight">
                    Flower Bed Edging in Charlotte, NC: Why Clean Edges Matter and How to Keep Them
                  </h2>
                  <p className="mt-4 text-sm text-forest/70 leading-relaxed flex-1">
                    Spade-cut trenches versus installed edging, how to cut a line that actually holds, and the mistakes that let a bed edge fall apart.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 whitespace-nowrap">
                    Read the post <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </Link>

              <Link to="/blog/bag-or-mulch-grass-clippings" className="group bg-white rounded-lg overflow-hidden flex flex-col cursor-pointer">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={CLIPPINGS_POST_IMAGE}
                    alt="Freshly mowed residential lawn with clean edges in the Charlotte NC area"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">Lawn care &middot; December 2, 2026</div>
                  <h2 className="font-display text-2xl md:text-3xl mt-3 leading-tight">
                    Bag or Mulch Grass Clippings? A Charlotte Lawn Guide
                  </h2>
                  <p className="mt-4 text-sm text-forest/70 leading-relaxed flex-1">
                    Leave them or bag them? How cutting height, clippings and Charlotte's clay soil interact — and the cuts where bagging is worth it.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 whitespace-nowrap">
                    Read the post <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </Link>

              <Link to="/blog/red-clay-soil-charlotte-lawn" className="group bg-white rounded-lg overflow-hidden flex flex-col cursor-pointer">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={RED_CLAY_POST_IMAGE}
                    alt="Mainhills crew member working a residential landscape bed on Charlotte NC clay soil"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">Lawn care &middot; November 21, 2026</div>
                  <h2 className="font-display text-2xl md:text-3xl mt-3 leading-tight">
                    Red Clay Soil in Charlotte, NC: What It Means for Lawns
                  </h2>
                  <p className="mt-4 text-sm text-forest/70 leading-relaxed flex-1">
                    Dense, slow-draining clay shapes everything about a Charlotte lawn — what to test, how to aerate, and which habits keep it from compacting.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 whitespace-nowrap">
                    Read the post <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </Link>

              <Link to="/blog/how-to-choose-lawn-care-charlotte-nc" className="group bg-white rounded-lg overflow-hidden flex flex-col cursor-pointer">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={CHOOSE_COMPANY_POST_IMAGE}
                    alt="Lawn care crew working on a residential property in the Charlotte NC area"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">November 14, 2026</div>
                  <h2 className="font-display text-2xl md:text-3xl mt-3 leading-tight">
                    How to Choose a Lawn Care Company in Charlotte, NC
                  </h2>
                  <p className="mt-4 text-sm text-forest/70 leading-relaxed flex-1">
                    Scope, schedule, communication and coverage — the questions that separate a real maintenance plan from a mow-and-go crew.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 whitespace-nowrap">
                    Read the post <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </Link>

              <Link to="/blog/winter-lawn-care-charlotte-nc" className="group bg-white rounded-lg overflow-hidden flex flex-col cursor-pointer">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={WINTER_POST_IMAGE}
                    alt="Mowed Charlotte NC lawn with crisp edges kept tidy through the winter months"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">November 7, 2026</div>
                  <h2 className="font-display text-2xl md:text-3xl mt-3 leading-tight">
                    Winter Lawn Care in Charlotte, NC: What to Do and What to Skip
                  </h2>
                  <p className="mt-4 text-sm text-forest/70 leading-relaxed flex-1">
                    Tall fescue keeps ticking while Bermuda and zoysia sleep — what to keep doing, what to hold off on, and how to time bed work before spring.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 whitespace-nowrap">
                    Read the post <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </Link>

              <Link to="/blog/best-time-to-mulch-charlotte" className="group bg-white rounded-lg overflow-hidden flex flex-col cursor-pointer">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={MULCH_TIMING_POST_IMAGE}
                    alt="Freshly mulched planting bed with a cut edge in a Charlotte NC landscape"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">October 30, 2026</div>
                  <h2 className="font-display text-2xl md:text-3xl mt-3 leading-tight">
                    When Is the Best Time to Mulch in Charlotte, NC?
                  </h2>
                  <p className="mt-4 text-sm text-forest/70 leading-relaxed flex-1">
                    Fall versus spring mulching in Charlotte and Concord, plus the right depth, the prep that actually matters, and when your beds just need a refresh.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 whitespace-nowrap">
                    Read the post <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </Link>

              <Link to="/blog/how-often-to-trim-shrubs-hedges-nc" className="group bg-white rounded-lg overflow-hidden flex flex-col cursor-pointer">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={TRIM_POST_IMAGE}
                    alt="Trimmed shrubs and hedges along a residential landscape bed in Concord NC"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">October 23, 2026</div>
                  <h2 className="font-display text-2xl md:text-3xl mt-3 leading-tight">
                    How Often Should You Trim Shrubs and Hedges in North Carolina?
                  </h2>
                  <p className="mt-4 text-sm text-forest/70 leading-relaxed flex-1">
                    How often you trim a shrub depends on how fast it grows and when it blooms. A practical schedule for Charlotte and Concord yards, plus the timing mistakes that cost you next year's flowers.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 whitespace-nowrap">
                    Read the post <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </Link>

              <Link to="/blog/how-often-to-mow-lawn-charlotte" className="group bg-white rounded-lg overflow-hidden flex flex-col cursor-pointer">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={MOW_POST_IMAGE}
                    alt="Freshly mowed lawn with crisp stripes in Charlotte NC"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">October 16, 2026</div>
                  <h2 className="font-display text-2xl md:text-3xl mt-3 leading-tight">
                    How Often to Mow Your Lawn in Charlotte, NC
                  </h2>
                  <p className="mt-4 text-sm text-forest/70 leading-relaxed flex-1">
                    Most local lawns want a weekly cut in the growing season, but the right cadence depends on your grass type and the season.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 whitespace-nowrap">
                    Read the post <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </Link>

              <Link to="/blog/best-grass-types-charlotte-nc" className="group bg-white rounded-lg overflow-hidden flex flex-col cursor-pointer">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={GRASS_POST_IMAGE}
                    alt="Best grass types for Charlotte and Concord NC lawns"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">October 9, 2026</div>
                  <h2 className="font-display text-2xl md:text-3xl mt-3 leading-tight">
                    Best Grass Types for Charlotte &amp; Concord, NC Lawns
                  </h2>
                  <p className="mt-4 text-sm text-forest/70 leading-relaxed flex-1">
                    Tall fescue, Bermuda, or zoysia? Compare the best grass types for a Charlotte or Concord lawn and how to choose.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 whitespace-nowrap">
                    Read the post <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </Link>

              <Link to="/blog/leaf-removal-charlotte" className="group bg-white rounded-lg overflow-hidden flex flex-col cursor-pointer">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={LEAF_POST_IMAGE}
                    alt="Fall leaf removal and yard cleanup in Charlotte and Concord NC"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">October 1, 2026</div>
                  <h2 className="font-display text-2xl md:text-3xl mt-3 leading-tight">
                    Leaf Removal &amp; Yard Cleanup in Charlotte &amp; Concord, NC
                  </h2>
                  <p className="mt-4 text-sm text-forest/70 leading-relaxed flex-1">
                    When to rake, blow, or mulch fall leaves so your lawn stays healthy through winter — plus when to call in leaf-removal pros.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 whitespace-nowrap">
                    Read the post <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </Link>

              <Link to="/blog/lawn-care-cost-charlotte" className="group bg-white rounded-lg overflow-hidden flex flex-col cursor-pointer">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={COST_POST_IMAGE}
                    alt="Lawn care crew maintaining a residential yard in Charlotte NC"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">September 24, 2026</div>
                  <h2 className="font-display text-2xl md:text-3xl mt-3 leading-tight">
                    How Much Does Lawn Care Cost in Charlotte &amp; Concord, NC?
                  </h2>
                  <p className="mt-4 text-sm text-forest/70 leading-relaxed flex-1">
                    What lawn care really costs in Charlotte and Concord — typical 2026 pricing for mowing, mulch, trimming, and cleanups, and what moves your quote.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 whitespace-nowrap">
                    Read the post <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </Link>

              <Link to="/blog/mulch-vs-pine-straw-charlotte" className="group bg-white rounded-lg overflow-hidden flex flex-col cursor-pointer">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={MULCH_POST_IMAGE}
                    alt="Mulch vs pine straw ground cover in a Charlotte landscape bed"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">September 17, 2026</div>
                  <h2 className="font-display text-2xl md:text-3xl mt-3 leading-tight">
                    Mulch vs. Pine Straw: What's Right for Your Charlotte Yard?
                  </h2>
                  <p className="mt-4 text-sm text-forest/70 leading-relaxed flex-1">
                    Pine straw or hardwood mulch? Compare cost, looks, weeds, and longevity to pick the right ground cover for your beds.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 whitespace-nowrap">
                    Read the post <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </Link>

              <Link to="/blog/when-to-aerate-overseed-charlotte" className="group bg-white rounded-lg overflow-hidden flex flex-col cursor-pointer">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={AERATE_POST_IMAGE}
                    alt="When to aerate and overseed a lawn in Charlotte and Concord"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">September 10, 2026</div>
                  <h2 className="font-display text-2xl md:text-3xl mt-3 leading-tight">
                    When to Aerate and Overseed Your Lawn in Charlotte & Concord, NC
                  </h2>
                  <p className="mt-4 text-sm text-forest/70 leading-relaxed flex-1">
                    The best time to aerate and overseed a tall fescue lawn, plus prep, aftercare, cost, and whether to DIY or hire a pro.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 whitespace-nowrap">
                    Read the post <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </Link>

              <Link to="/blog/fall-lawn-care-charlotte" className="group bg-white rounded-lg overflow-hidden flex flex-col cursor-pointer">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={POST_IMAGE}
                    alt="Fall lawn care checklist for Charlotte homeowners"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="text-[11px] tracking-[0.2em] uppercase text-forest/50">September 3, 2026</div>
                  <h2 className="font-display text-2xl md:text-3xl mt-3 leading-tight">
                    Fall Lawn Care Checklist for Charlotte & Concord Homeowners
                  </h2>
                  <p className="mt-4 text-sm text-forest/70 leading-relaxed flex-1">
                    A practical fall checklist for mowing, mulching, trimming, and cleanup — so your yard is ready for cooler weather in the Carolinas.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm border-b border-forest self-start pb-1 hover:text-forest/70 whitespace-nowrap">
                    Read the post <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </Link>
            </div>

            <div className="mt-12">
              <Link to="/" className="inline-flex items-center gap-2 text-sm border-b border-forest pb-1 hover:text-forest/70 cursor-pointer whitespace-nowrap">
                <i className="ri-arrow-left-line" /> Back to homepage
              </Link>
            </div>
          </div>
        </section>
      </BlogLayout>
    </>
  );
}