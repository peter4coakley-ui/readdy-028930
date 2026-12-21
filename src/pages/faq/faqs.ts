export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqGroup {
  title: string;
  items: FaqItem[];
}

export const faqGroups: FaqGroup[] = [
  {
    title: 'Services & service area',
    items: [
      {
        q: 'What services does Mainhills Landscaping offer?',
        a: 'Mainhills is a landscaping and planting company for homes in Charlotte and Concord, North Carolina. That covers landscape design and installation, sod installation, lawn seeding, tree and shrub planting, new construction landscaping, grading and topsoil, walkways, patios, mulch refreshes, and ongoing lawn care once a landscape is established.',
      },
      {
        q: 'Do you landscape new construction homes?',
        a: 'Yes. A new build usually starts with graded, compacted ground and no planting. Mainhills installs that first landscape — correcting grade and soil, laying sod or seeding a lawn, shaping and planting foundation beds, and setting trees and shrubs for shade and screening. Send the property address and roughly how much ground is involved for a quote.',
      },
      {
        q: 'Do you serve my neighborhood in Charlotte or Concord?',
        a: 'Mainhills serves homes throughout Charlotte and Concord, NC, along with the surrounding area. If your property sits in or near the greater Charlotte metro, call or text 980-899-7626 and we will confirm whether you fall inside our service area before you schedule anything.',
      },
      {
        q: 'Do you install pine straw as well as mulch?',
        a: 'Yes. Mainhills installs hardwood mulch, pine straw, and pine bark, and we will recommend the right ground cover for your beds. Mulch tends to last longer and suppress weeds well, while pine straw gives a softer, more natural finish that suits many Charlotte yards.',
      },
    ],
  },
  {
    title: 'Pricing & scheduling',
    items: [
      {
        q: 'How much does lawn care cost in Charlotte, NC?',
        a: 'Most Charlotte-area homeowners pay roughly $150 to $300 per month for routine weekly mowing on an average residential lot, while full-service care and larger or overgrown properties run higher. One-off projects like mulch installs and leaf cleanups are quoted per job. Final pricing depends on your property, and Mainhills gives a free quote.',
      },
      {
        q: 'How often should my lawn be mowed?',
        a: 'During the Charlotte growing season, roughly March through October, most lawns need mowing every 7 to 10 days. In the cooler months, growth slows and you can stretch to every 2 to 3 weeks. Mainhills sets a schedule around your grass type, the season, and the weather.',
      },
      {
        q: 'Do I need a contract for lawn care?',
        a: 'No. Mainhills works both ways. We offer recurring weekly or biweekly care for homeowners who want steady upkeep, and one-time visits for a single cleanup, trimming pass, or mulch refresh. There is no long-term contract required, and we will suggest a plan that fits your yard.',
      },
      {
        q: 'How do I get a quote from Mainhills?',
        a: 'The quickest route is the quote request form on our homepage. It asks for your name, contact details, property address, and a square footage estimate so we can scope the job accurately. You can also call or text 980-899-7626 to talk through the details directly with the team.',
      },
    ],
  },
  {
    title: 'Seasonal lawn care',
    items: [
      {
        q: 'What is the best time of year to mulch in Charlotte?',
        a: 'September through October is ideal in North Carolina. The soil is still warm enough for roots to keep growing while a fresh layer of mulch insulates them for the cooler nights ahead. Spring, around March and April, is the other good window and refreshes beds before summer heat arrives.',
      },
      {
        q: 'When should I schedule a fall cleanup in Charlotte?',
        a: 'Most Charlotte and Concord yards need a fall cleanup from late October through November, once the leaves have dropped. That is also the right time to prune, mulch, and clear debris before winter. Booking early in the season keeps you from waiting once the leaves come down.',
      },
      {
        q: 'Is fall a good time to aerate and overseed my lawn?',
        a: 'Yes. Late August through mid-October is the best window for tall fescue lawns in Charlotte and Concord. Soil temperatures cool, roots keep growing, and new seed establishes well before winter. Aerating first opens up compacted soil so overseeded grass can take root and fill in thin spots.',
      },
      {
        q: 'How do I care for my lawn over winter in the Carolinas?',
        a: 'Winter is a rest period here. Keep the lawn clear of heavy leaf cover, avoid walking on frozen turf, and hold off on mowing once growth stops. A clean, mulched yard going into winter means less disease pressure and a faster green-up when spring returns.',
      },
    ],
  },
  {
    title: 'Getting started',
    items: [
      {
        q: 'Do you offer one-time cleanups or ongoing care?',
        a: 'Both. Mainhills handles recurring care like a regular mowing schedule or a seasonal bed refresh, and one-time projects like a single cleanup, a trimming pass, or a mulch install. Tell us what your yard needs and we will suggest a plan that fits, whether that is a one-off visit or something steady.',
      },
      {
        q: 'How do I contact Mainhills Landscaping?',
        a: 'Call or text 980-899-7626, or submit the quote request form on our homepage and we will follow up. You can also follow along on Instagram at @mainhillslandscapingllc for current project updates and work in progress across Charlotte and Concord.',
      },
    ],
  },
];

export const allFaqs: FaqItem[] = faqGroups.reduce<FaqItem[]>(
  (acc, group) => acc.concat(group.items),
  [],
);