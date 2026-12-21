export const BUSINESS = {
  name: 'Mainhills Landscaping LLC',
  shortName: 'Mainhills',
  phone: '980-899-7626',
  phoneHref: 'tel:+19808997626',
  smsHref: 'sms:+19808997626',
  instagram: 'https://www.instagram.com/mainhillslandscapingllc',
  instagramHandle: '@mainhillslandscapingllc',
  serviceArea: 'Charlotte & Concord, North Carolina',
  formUrl: 'https://readdy.ai/api/form/dcbjusvbsl8qhafn6uk0',
};

export const IMAGES = {
  logo: 'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/49d0ed79-d5b4-4ea6-b2e2-536792b66942_compressed_5B3C4FF3-5205-4981-BA9D-0B24B16EA0EF.webp',
  stripedLawn:
    'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/1492b20e-3a81-49c0-be0a-1c6fabc3c7d5_compressed_IMG_0532.webp',
  mulch:
    'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/9e68cf92-5a2c-4fc0-97fa-aaa2b22a5524_compressed_IMG_0534.webp',
  pineStraw:
    'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/29357e1e-7747-489e-9090-53424f09bb9c_compressed_IMG_0533.webp',
  crew:
    'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/9d8efdc0-829f-437d-8ebd-95904aa43936_compressed_IMG_0531.webp',
  overview:
    'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/3d4a38a6-e5eb-4894-8da9-b6a1092569ae_compressed_IMG_0530.webp',
  gravelAfter:
    'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/f038daa3-b915-4108-8f32-add87244a845_compressed_IMG_0390.webp',
  gravelBefore:
    'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/ccefbca9-771e-4e18-8d30-22bfdaf3c30c_compressed_IMG_0385.webp',
  mulchInstall:
    'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/1fe9c329-a2c0-4e28-ad36-2086e3c7ef4c_compressed_IMG_0392.webp',
  yard:
    'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/38a1f5e2-781d-4b3c-8566-d7e7adfddcad_compressed_IMG_0389.webp',
  edgeWork:
    'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/855d2d05-23b1-4107-b324-ec4c9d5115cb_compressed_IMG_0391.webp',
  crewDetail:
    'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/ded4343e-f7db-46df-9c81-4b1b06969a97_compressed_IMG_0387.webp',
  bedDetail:
    'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/aab0d2c9-ccec-424f-b07b-cdfedf1ee105_compressed_IMG_0386.webp',
  profile:
    'https://storage.helloreaddy.io/project_files/1e6d6a20-dc7c-4b86-bbc7-284c93d33240/b48fd47c-d9c8-4bbf-b231-2f5ccdbae6a3_compressed_IMG_0388.webp',
};

export interface ServiceItem {
  id: string;
  title: string;
  short: string;
  detail: string;
  icon: string;
  image?: string;
  imageAlt?: string;
  link?: string;
  group: 'Design & build' | 'Lawns & planting' | 'Groundwork & hardscape' | 'Care & finishing';
}

export const services: ServiceItem[] = [
  {
    id: 'landscape-design',
    title: 'Landscape design & installation',
    short: 'The plan for the property, then the planting that makes it real.',
    detail:
      'Where beds sit, what gets planted, how the space is used and what the yard should feel like from the street — planned first, then installed. Trees, shrubs and beds are placed with the house, the light and the way you move through the property in mind.',
    icon: 'ri-pencil-ruler-2-line',
    image: IMAGES.mulch,
    imageAlt: 'Designed planting bed with fresh mulch, shrubs and a defined edge at a Charlotte NC home',
    link: '/landscape-transformations',
    group: 'Design & build',
  },
  {
    id: 'new-construction',
    title: 'New construction landscaping',
    short: 'A bare yard after a build, turned into a finished landscape.',
    detail:
      'New homes usually start with graded ground, construction compaction and no planting. The work is a first full landscape — soil and grades corrected, sod or seed down, beds shaped, and trees and shrubs set so the house looks settled rather than newly built.',
    icon: 'ri-building-2-line',
    image: IMAGES.overview,
    imageAlt: 'Newly landscaped front yard and planting beds at a residential home in the Charlotte NC area',
    link: '/landscape-transformations',
    group: 'Design & build',
  },
  {
    id: 'yard-renovations',
    title: 'Complete yard renovations',
    short: 'An existing yard reworked into something intentional.',
    detail:
      'Reshaping beds, replacing overgrown or tired planting, redefining edges and resetting the overall layout so the property reads as designed rather than accumulated.',
    icon: 'ri-hammer-line',
    image: IMAGES.yard,
    imageAlt: 'Renovated residential yard with tidy beds and clean lawn edges near Concord NC',
    link: '/landscape-transformations',
    group: 'Design & build',
  },
  {
    id: 'residential-landscaping',
    title: 'Whole-property landscaping',
    short: 'House, lawn, beds and paths handled as one project.',
    detail:
      'When several parts of a property need attention at once — lawn, beds, edges, paths, planting — the work is planned in an order that holds together instead of piece by piece.',
    icon: 'ri-community-line',
    image: IMAGES.crewDetail,
    imageAlt: 'Mainhills crew member shaping and planting a residential landscape bed in Concord NC',
    link: '/landscape-transformations',
    group: 'Design & build',
  },
  {
    id: 'sod-installation',
    title: 'Sod installation',
    short: 'An instant, even lawn instead of waiting on seed.',
    detail:
      'Sod gives you a finished lawn in days rather than months. The result depends almost entirely on what happens underneath it — grading, soil prep and watering — so that is where the work starts.',
    icon: 'ri-layout-grid-line',
    image: IMAGES.stripedLawn,
    imageAlt: 'Even, freshly established sod lawn at a residential property in the Charlotte NC area',
    link: '/landscape-transformations',
    group: 'Lawns & planting',
  },
  {
    id: 'lawn-seeding',
    title: 'Lawn seeding & grass installation',
    short: 'Thin, patchy or bare ground brought back into grass.',
    detail:
      'Seeding is a timing game in the Carolinas. The right window, proper soil contact and steady watering decide whether new grass fills in or disappears — and on clay, the prep matters as much as the seed.',
    icon: 'ri-seedling-line',
    image: IMAGES.edgeWork,
    imageAlt: 'Newly seeded lawn and clean bed edge at a residential property near Charlotte NC',
    link: '/landscape-transformations',
    group: 'Lawns & planting',
  },
  {
    id: 'tree-shrub-planting',
    title: 'Tree & shrub planting',
    short: 'The planting that gives a yard structure and shade.',
    detail:
      'Trees and shrubs are what a landscape is built around. Placement, spacing at maturity, soil prep and watering through establishment are worked out so the planting still fits the property in ten years — not just on install day.',
    icon: 'ri-plant-line',
    image: IMAGES.bedDetail,
    imageAlt: 'Trees and shrubs planted in a mulched landscape bed with a clean edge',
    link: '/landscape-transformations',
    group: 'Lawns & planting',
  },
  {
    id: 'grading',
    title: 'Yard grading, leveling & topsoil',
    short: 'Ground that drains and sits the way it should.',
    detail:
      'Uneven ground makes everything above it look off — and in Charlotte clay it holds water where you do not want it. Grading sets the surface right, and quality topsoil gives sod, seed and plantings a layer they can actually root into.',
    icon: 'ri-ruler-2-line',
    image: IMAGES.gravelBefore,
    imageAlt: 'Ground preparation and grading work before a residential landscaping project',
    link: '/landscape-transformations',
    group: 'Groundwork & hardscape',
  },
  {
    id: 'walkways',
    title: 'Custom walkways',
    short: 'A clear path that gives the front of the property a purpose.',
    detail:
      'Small in scale, but one of the changes that most affects how a home feels to approach. Gravel, stone and edge work planned around how you actually walk the property.',
    icon: 'ri-road-map-line',
    image: IMAGES.gravelAfter,
    imageAlt: 'Finished gravel walkway with a cleaned edge at a residential property near Charlotte NC',
    link: '/landscape-transformations',
    group: 'Groundwork & hardscape',
  },
  {
    id: 'patios',
    title: 'Patios & outdoor living',
    short: 'A usable outdoor room rather than unused lawn.',
    detail:
      'A patio turns an unused corner of the yard into a place to sit and gather. Layout, base prep and material choice are worked out around the shape of the property and how you want to use the space.',
    icon: 'ri-layout-masonry-line',
    image: IMAGES.mulchInstall,
    imageAlt: 'Outdoor living and bed installation work in progress at a residential property',
    link: '/landscape-transformations',
    group: 'Groundwork & hardscape',
  },
  {
    id: 'mulch',
    title: 'Mulch & pine straw installation',
    short: 'Fresh ground cover and a clean bed edge.',
    detail:
      'Hardwood mulch, pine bark or pine straw installed with the edges cut back in — the fastest way to make the planting in a bed look finished again.',
    icon: 'ri-leaf-line',
    image: IMAGES.pineStraw,
    imageAlt: 'Freshly installed pine straw in a landscape bed with a crisp edge',
    link: '/mulch-installation',
    group: 'Care & finishing',
  },
  {
    id: 'lawn-care',
    title: 'Lawn care & mowing',
    short: 'Ongoing cuts and upkeep once the landscape is in.',
    detail:
      'Recurring mowing, edging and trimming that keeps an installed lawn looking finished — weekly or biweekly through the growing season, with the visit frequency adjusted as growth slows.',
    icon: 'ri-scissors-cut-line',
    image: IMAGES.crew,
    imageAlt: 'Mainhills crew maintaining an established residential lawn in the Charlotte NC area',
    link: '/lawn-care',
    group: 'Care & finishing',
  },
];

export const processSteps = [
  {
    n: '01',
    title: 'Share the project',
    desc: 'Tell us what you have in mind — a new lawn, planting, a full landscape or a yard that needs reworking — plus the property address and roughly how much ground is involved.',
  },
  {
    n: '02',
    title: 'Walk the property',
    desc: 'We talk through the space, the soil and light, the planting you want, the scope, and what a realistic result looks like for the property.',
  },
  {
    n: '03',
    title: 'Plan the work',
    desc: 'You get a clear next step — what happens, in what order, and what it takes to get the project moving.',
  },
];

export const reasons = [
  {
    icon: 'ri-tools-line',
    title: 'Design and installation under one roof',
    desc: 'The plan and the crew doing the planting are the same team. Nothing gets lost between a designer, a nursery and a contractor.',
  },
  {
    icon: 'ri-plant-line',
    title: 'Planting is the center of the work',
    desc: 'Sod, seed, trees, shrubs and beds are the point of the company — not something added on after the mowing.',
  },
  {
    icon: 'ri-map-pin-2-line',
    title: 'Local to Charlotte & Concord',
    desc: 'The work is shaped around Carolina clay, humidity and the way local yards actually drain — not a generic national playbook.',
  },
  {
    icon: 'ri-eye-line',
    title: 'The details are the point',
    desc: 'A clean cut, a crisp bed line, a tree set at the right depth. The finish is what makes a landscape feel complete.',
  },
];

export const galleryItems = [
  {
    image: IMAGES.gravelAfter,
    title: 'Gravel walkway & clean edge',
    category: 'Walkways',
    alt: 'Finished gravel walkway with a cleaned edge at a residential property in the Charlotte NC area',
  },
  {
    image: IMAGES.stripedLawn,
    title: 'Established, even lawn',
    category: 'Lawn installation',
    alt: 'Even striped residential lawn in the Charlotte NC area',
  },
  {
    image: IMAGES.mulch,
    title: 'Bed refresh & mulch install',
    category: 'Beds',
    alt: 'Freshly mulched landscape bed with a defined edge',
  },
  {
    image: IMAGES.pineStraw,
    title: 'Pine straw beds',
    category: 'Beds',
    alt: 'Pine straw installed across a residential landscape bed',
  },
  {
    image: IMAGES.overview,
    title: 'Front landscape reset',
    category: 'Renovations',
    alt: 'Renovated front landscape with tidy beds and lawn',
  },
  {
    image: IMAGES.yard,
    title: 'Clean lines, curb to door',
    category: 'Lawn care',
    alt: 'Maintained residential yard with clean edges near Concord NC',
  },
  {
    image: IMAGES.crewDetail,
    title: 'On-site detail work',
    category: 'Installation',
    alt: 'Mainhills crew member shaping a landscape bed during installation',
  },
  {
    image: IMAGES.edgeWork,
    title: 'Edges & finishing',
    category: 'Detail',
    alt: 'Detailed edge work along a residential landscape bed',
  },
  {
    image: IMAGES.mulchInstall,
    title: 'Mulch installation in progress',
    category: 'Beds',
    alt: 'Mulch being installed in a residential landscape bed',
  },
];

export const testimonials = [
  {
    name: 'Sarah M.',
    town: 'Charlotte, NC',
    quote:
      'Our lawn has never looked healthier. Mainhills shows up the same day every week, and the cut is always even and clean when they finish. It finally feels cared for.',
  },
  {
    name: 'David R.',
    town: 'Concord, NC',
    quote:
      'Dependable scheduling is what sold me. I never have to chase them down, and when I text a question I get a real answer back the same day. Reliable from start to finish.',
  },
  {
    name: 'Melissa T.',
    town: 'Huntersville, NC',
    quote:
      'Quick to respond and easy to work with. They refreshed our beds and edged everything, and the entire front of the house looks brand new. Communication was great the whole way.',
  },
  {
    name: 'James P.',
    town: 'Matthews, NC',
    quote:
      'The grass has come back thick and green since I started with them. Straightforward pricing, dependable visits, and texting for a quote was about as simple as it gets.',
  },
  {
    name: 'Angela K.',
    town: 'Kannapolis, NC',
    quote:
      'Great communication from the very first message. They keep our trimming and leaf cleanup on a steady schedule all season, and the yard always looks sharp afterward.',
  },
];

export const homeFaqs = [
  {
    q: 'Does Mainhills only do lawn maintenance?',
    a: 'No — landscaping comes first. Mainhills designs and installs: sod and seeding, tree and shrub planting, shaped beds, walkways and patios, whole-yard renovations and landscaping for new construction. Lawn care is offered as ongoing upkeep once a landscape is established, not as the main service.',
  },
  {
    q: 'Do you landscape new construction homes?',
    a: 'Yes. A new build usually starts with bare, compacted ground and no planting. That work covers grading and soil, a new lawn in sod or seed, foundation beds shaped and planted, and trees and shrubs placed for shade and screening.',
  },
  {
    q: 'Where do you work?',
    a: 'Residential properties in Charlotte and Concord, North Carolina, along with the surrounding greater Charlotte area. Send the address or neighborhood with your request and we will confirm coverage before anything is scheduled.',
  },
  {
    q: 'Do you take on one-time projects?',
    a: 'Yes. A single bed rebuild, one tree and shrub planting, a re-seeded lawn or a new walkway are all normal scope. Not every project has to be a full transformation.',
  },
  {
    q: 'How do I get an estimate?',
    a: 'Use the estimate form and include your name, contact details, property address and a rough square footage. You can also call or text 980-899-7626 to talk it through directly.',
  },
];