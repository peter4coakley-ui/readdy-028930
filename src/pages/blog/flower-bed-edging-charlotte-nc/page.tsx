import { Link } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import JsonLd from '@/components/seo/JsonLd';
import BlogLayout from '@/pages/blog/components/BlogLayout';
import { blogPostSchema } from './schema';

const HERO_IMAGE =
  'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/f038daa3-b915-4108-8f32-add87244a845_compressed_IMG_0390.webp';

const linkClass =
  'text-forest underline underline-offset-4 hover:text-forest/70 cursor-pointer';

export default function FlowerBedEdgingCharlotteNc() {
  return (
    <>
      <PageMeta
        title="Flower Bed Edging in Charlotte, NC: How to Get Clean Edges"
        description="How to edge flower beds so mulch stays put and beds look crisp — spade-cut trenches vs installed edging, timing in Charlotte, and mistakes to avoid."
      />
      <JsonLd data={blogPostSchema} />
      <BlogLayout>
        {/* Hero */}
        <section className="bg-forest text-cream">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 md:py-20">
            <Link
              to="/blog"
              className="text-xs tracking-[0.2em] uppercase text-lime hover:text-limebright cursor-pointer inline-flex items-center gap-2"
            >
              <i className="ri-arrow-left-line" /> Back to blog
            </Link>
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl leading-tight mt-6 max-w-3xl">
              Flower Bed Edging in Charlotte, NC: Why Clean Edges Matter and How to Keep Them
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-cream/70">
              <span>Mainhills Landscaping LLC</span>
              <span className="w-1 h-1 rounded-full bg-lime" />
              <span>December 9, 2026</span>
              <span className="w-1 h-1 rounded-full bg-lime" />
              <span>8 min read</span>
            </div>
          </div>
        </section>

        {/* Article */}
        <article className="bg-cream">
          <div className="max-w-[760px] mx-auto px-4 md:px-8 py-10 md:py-16">
            <div className="rounded-lg overflow-hidden h-56 sm:h-[320px] md:h-[400px]">
              <img
                src={HERO_IMAGE}
                alt="Freshly mulched landscape bed with a cut edge separating it from the lawn at a Charlotte NC home"
                title="Flower bed edging in Charlotte NC"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="mt-10 md:mt-14 space-y-10 md:space-y-14 text-forest/85 text-base md:text-lg leading-relaxed">
              <p>
                A clean edge is a real vertical cut between the bed and the lawn — spade-cut straight
                down through the turf, or a hard material installed along the line. It is not the
                fuzzy green border left by a string trimmer. Re-cut once or twice a year, ideally just
                before a fresh layer of mulch goes down, and three things happen at once: mulch stays
                in the bed instead of spilling onto the grass, mowing gets easier because there is a
                definite line to follow, and the whole yard reads as cared for rather than in
                progress.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  What a clean edge actually is
                </h2>
                <p className="mt-4">
                  There is a difference between a tidy-looking line and a real edge. A string trimmer
                  run along the bed creates what looks like an edge from the street: the grass is
                  scuffed back a few inches, and for a week or two it passes. But nothing has been
                  cut. The grass runners are still there under the surface, and the first good rain
                  sends them straight back into the bed.
                </p>
                <p className="mt-4">
                  A true edge is cut with a flat spade — straight down, at least a spade's depth,
                  following the line you want. That cuts the runners and creates a small vertical
                  wall. Lift the loosened turf and soil out, and you have a shallow trench that holds
                  mulch in place and gives the mower a physical boundary.
                </p>
                <p className="mt-4">
                  This is the detail that makes a mulch refresh actually look finished. Fresh mulch
                  laid up to a ragged, creeping grass line looks like material dumped on a bed. The
                  same mulch behind a crisp cut edge looks intentional. Mainhills treats the edge as
                  part of the{' '}
                  <Link to="/mulch-installation" className={linkClass}>
                    mulch and bed refresh work
                  </Link>
                  , not a step that gets skipped when the truck is already loaded. Edges are cut back
                  in, then the ground cover goes down — in that order.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Why Charlotte beds lose their edge
                </h2>
                <p className="mt-4">
                  A handful of local conditions work against a clean line, and they compound over a
                  season.
                </p>
                <p className="mt-4">
                  <strong>Clay soil moves.</strong> Charlotte's dense red clay holds water at the
                  surface and swells and shrinks with wet and dry cycles. A freshly cut trench can
                  slump or crumble after a heavy rain, especially on a slope. The{' '}
                  <Link to="/blog/red-clay-soil-charlotte-lawn" className={linkClass}>
                    guide to Charlotte's red clay
                  </Link>{' '}
                  covers why that soil behaves this way.
                </p>
                <p className="mt-4">
                  <strong>Grass creeps in.</strong> Tall fescue and Bermuda both spread into an
                  unguarded bed edge. Without a cut line, the lawn simply advances a few inches a
                  year, and every season the bed gets a little smaller.
                </p>
                <p className="mt-4">
                  <strong>Mulch washes and spills.</strong> Water running off a slope, or a mower
                  throwing material, pushes mulch off the bed and onto the lawn. Once mulch is sitting
                  in the grass, the line disappears and the bed looks neglected.
                </p>
                <p className="mt-4">
                  <strong>Growth fills the trench.</strong> Even a good edge silts up. Soil, mulch
                  fines and clippings collect in the trench over a season or two until it is level
                  with the lawn again — the edge is technically still there, but you cannot see it.
                  That is why re-cutting is a routine, not a one-time job. It pairs naturally with the
                  seasonal window covered in{' '}
                  <Link to="/blog/best-time-to-mulch-charlotte" className={linkClass}>
                    when to mulch in Charlotte
                  </Link>
                  .
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Two ways to edge, and the trade-offs
                </h2>
                <p className="mt-4">
                  There are two honest options, and they solve different problems.
                </p>
                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  A spade-cut trench
                </h3>
                <p className="mt-3">
                  Cut straight down, remove the loosened material, and leave a shallow trench with a
                  clean vertical wall. It costs nothing but time, it suits curved beds and natural
                  shapes, and it looks like the bed belongs in the landscape rather than being boxed
                  in.
                </p>
                <p className="mt-3">
                  The trade-off is upkeep. A spade-cut edge is a living edge — it needs re-cutting
                  roughly once or twice a year, and more often where the grass runs hard into the bed.
                  It also softens after heavy rain on clay, so the trench needs to be re-shaped
                  periodically.
                </p>
                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Installed edging
                </h3>
                <p className="mt-3">
                  Steel, plastic or stone set along the line holds longer and gives a firmer
                  separation between bed and lawn. It is the right answer where the grass pressure is
                  constant, where mulch keeps washing out, or where you want the edge to stay put
                  without annual attention.
                </p>
                <p className="mt-3">
                  The trade-off is planning and cost. Material has to be chosen, curves have to be
                  laid out carefully, and the installation itself is real work — especially bending
                  steel or setting stone on a curve. A poorly installed hard edge, sitting proud of
                  the soil or lifting at the joints, looks worse than a simple trench.
                </p>
                <p className="mt-3">
                  Most properties end up using both. Curved beds in the front landscape often read
                  best with a spade-cut edge; straight runs along a driveway or a bed where mulch
                  keeps spilling usually want a hard edge.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  How to cut a clean edge, step by step
                </h2>
                <p className="mt-4">
                  This is a job a homeowner can do on a small bed with a flat spade and a hose. The
                  tools are simple; the discipline is what makes the line straight.
                </p>
                <ol className="mt-4 list-decimal pl-5 space-y-4">
                  <li>
                    <strong>Mark the line first.</strong> Lay out a garden hose on the ground and
                    adjust it until the curve looks right from the street and from the door. Get down
                    low and sight along it — a curve that looks good standing over it can wander from
                    a distance. Do not start cutting until the shape is settled.
                  </li>
                  <li>
                    <strong>Cut straight down along the mark.</strong> Use a flat spade with a sharp
                    edge. Push it in vertically, following the hose line, and step on the shoulder if
                    the clay is firm. Straight down, not at an angle — an angled cut produces a
                    sloped, unstable edge that crumbles.
                  </li>
                  <li>
                    <strong>Lift and remove.</strong> Work in short sections. Lift the loosened turf
                    and soil out with the spade and put it in a wheelbarrow or bucket. On clay, this
                    is heavier than it looks, so take it in pieces rather than trying to peel a whole
                    curve at once.
                  </li>
                  <li>
                    <strong>Shape a shallow trench.</strong> Clean the wall of the bed side so it is
                    vertical, and leave a shallow channel on the lawn side. Do not dig deep — a
                    spade-depth cut with a modest trench is enough. A deep trench becomes a place
                    water collects and mulch disappears into.
                  </li>
                  <li>
                    <strong>Tidy the lawn side.</strong> Knock the loosened soil back off the grass,
                    smooth the lawn edge with the back of a rake, and clean up the loose turf. Water
                    the new edge lightly so the soil settles rather than drying into crumbs.
                  </li>
                </ol>
                <p className="mt-4">
                  A quick tip: cut when the ground is workable, not soaking wet and not bone dry. Wet
                  clay smears and tears instead of cutting cleanly, and dry clay chips away in lumps
                  that leave a ragged wall.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  When to refresh edges in Charlotte
                </h2>
                <p className="mt-4">
                  Edges are easiest to cut when the ground is workable and the grass is not in a
                  growth spurt. That makes the practical timing simple: before you mulch, and again
                  whenever the line has softened off.
                </p>
                <p className="mt-4">
                  For most beds, that means a main cut in the cooler part of the year, ahead of the
                  fresh layer of ground cover, and a light refresh mid-season if the trench has filled
                  in. Spring is the other natural window, when the beds are being reset before the
                  growth push. Because mulch work and edging happen at the same time, the two tasks
                  share a calendar — if you are planning a bed refresh, plan the edge with it.
                </p>
                <p className="mt-4">
                  One caveat: heavy clay that is wet from winter rain is bad to work. Wait until it
                  drains. Cutting a wet trench leaves a smeared wall that slumps the first time it
                  rains.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Mistakes that undo a good edge
                </h2>
                <ul className="mt-4 list-disc pl-5 space-y-3">
                  <li>
                    <strong>Cutting at an angle instead of straight down.</strong> This is the most
                    common error. A sloped cut has no wall to hold mulch, and it fails quickly.
                  </li>
                  <li>
                    <strong>Mounding mulch over the edge.</strong> If the mulch sits proud of the
                    trench, it spills onto the lawn the first time it rains or the mower passes. Keep
                    the mulch slightly below the top of the cut.
                  </li>
                  <li>
                    <strong>Cutting too close to shrubs or tree trunks.</strong> The edge should follow
                    the bed line, not hug the plants. Cutting into root flares damages trees, and
                    trimming the edge hard against a trunk leaves the base looking pinched.
                  </li>
                  <li>
                    <strong>Ignoring low spots.</strong> Where water pools along a bed, the edge will
                    always wash out. Fix the grade there or expect to re-cut that section every
                    season.
                  </li>
                  <li>
                    <strong>Letting the trench fill in.</strong> Small as it feels, a silty trench is
                    the start of a lost edge. A quick re-cut before mulching keeps it sharp.
                  </li>
                  <li>
                    <strong>Cutting in wet clay.</strong> Smeared walls slump, and the whole edge has
                    to be redone once it dries.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  When it makes sense to bring in a crew
                </h2>
                <p className="mt-4">
                  A single straight bed with a few shrubs is an afternoon of work with a spade. It
                  stops being that when the beds are large or the curves are complicated, when there
                  are several beds and a walkway or gravel area to hold a line against, or when the
                  property has not been edged in years and the grass has taken the border back.
                </p>
                <p className="mt-4">
                  That is the point where a whole-bed reset — cutting the edge, weeding, refreshing
                  the ground cover and tidying the plants in one pass — is faster and cleaner than
                  working through it piece by piece. It is also where the edge needs to match the rest
                  of the property: the line along the front beds, the gravel path, and the walkway all
                  want to sit on the same visual language.
                </p>
                <p className="mt-4">
                  Mainhills handles both sides of this: the{' '}
                  <Link to="/mulch-installation" className={linkClass}>
                    mulch and bed refresh
                  </Link>{' '}
                  service, and the{' '}
                  <Link to="/lawn-care" className={linkClass}>
                    lawn and detail work
                  </Link>{' '}
                  that keeps the grass side clean. For properties with a lot of overgrowth along the
                  borders, a{' '}
                  <Link to="/yard-cleanup" className={linkClass}>
                    yard cleanup
                  </Link>{' '}
                  is usually the right starting point — clear the bed, then cut the line.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  Common questions about edging beds
                </h2>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  How often should beds be edged?
                </h3>
                <p className="mt-3">
                  For most Charlotte properties, once or twice a year is the baseline — a main cut
                  before mulching, and a refresh mid-season if the line has softened. Beds with heavy
                  grass pressure, or with a slope that pushes mulch out, need it more often. A
                  hard-edged bed holds its line longer than a spade-cut one.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Can I edge over tree roots?
                </h3>
                <p className="mt-3">
                  Carefully, and not through the big ones. Surface roots are common under mature trees,
                  and a spade going straight down will hit them. Where the line crosses a substantial
                  root, stop, work around it, and let the edge step out slightly instead of cutting
                  through. Cutting a major root can damage the tree. If you are not sure where the line
                  can go, have someone look at it before you cut.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  What comes first, edging or mulch?
                </h3>
                <p className="mt-3">
                  Edge first, then mulch. The cut gives you a clean wall to lay the ground cover
                  against, and the mulch finishes the line rather than hiding a rough one. Doing it the
                  other way round means digging mulch back out to reach the edge, which never looks as
                  neat.
                </p>

                <h3 className="font-display text-xl md:text-2xl leading-tight text-forest mt-8">
                  Does edging actually help with weeds?
                </h3>
                <p className="mt-3">
                  It helps, but it is not a barrier. A cut edge slows the grass runners coming in from
                  the lawn, which is a real benefit. Weeds that blow in as seed or come up from the
                  soil under the bed are a different problem, and edging does not stop those. It reduces
                  the pressure from the grass side; keeping the bed mulched and weeded handles the rest.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl leading-tight text-forest">
                  A line that holds
                </h2>
                <p className="mt-4">
                  An edge is a small piece of work that changes how the whole property reads. It is
                  the difference between a bed that has been mulched and a bed that looks finished —
                  the same idea Mainhills works toward on every property: a crisp line, a refreshed
                  bed, a yard that looks considered rather than merely maintained.
                </p>
                <p className="mt-4">
                  If you would like a bed cut back in and refreshed, tell us what you want done and
                  where the property is. Mainhills Landscaping LLC works residential properties across
                  Charlotte, Concord and the surrounding area, and confirms coverage before anything
                  is scheduled. Request a quote through the form on the{' '}
                  <Link to="/#contact" className={linkClass}>
                    contact section
                  </Link>{' '}
                  — it asks for your name, contact details, property address and a square footage
                  estimate — or call or text{' '}
                  <a href="tel:+19808997626" className={linkClass}>
                    980-899-7626
                  </a>
                  .
                </p>
              </section>
            </div>

            {/* CTA */}
            <div className="mt-12 md:mt-16 bg-forest text-cream rounded-lg p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl md:text-3xl leading-tight">
                  Want clean, finished bed lines?
                </h2>
                <p className="mt-3 text-cream/80 text-sm md:text-base max-w-md">
                  Mainhills serves Charlotte and Concord — edges cut back in, beds refreshed, and ground cover installed to finish the job.
                </p>
              </div>
              <Link
                to="/#contact"
                className="px-6 py-4 bg-lime text-forest rounded-md font-medium hover:bg-limebright cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
              >
                Request a free estimate <i className="ri-arrow-right-up-line" />
              </Link>
            </div>
          </div>
        </article>
      </BlogLayout>
    </>
  );
}