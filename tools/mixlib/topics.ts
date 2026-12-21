// Topic grouping for the deeper pages of the mixed kardashev.now preview.
// Only public topic pages are listed. Research session logs and internal wiki
// pages (index, rules, schema, research order, open questions, charter) are left out.

export interface TopicPage {
  slug: string;
  title: string;
  blurb: string;
}

export interface Topic {
  id: string;
  title: string;
  blurb: string;
  pages: TopicPage[];
}

export const TOPICS: Topic[] = [
  {
    id: 'the-scale',
    title: 'The scale and the critical path',
    blurb: 'Where humanity stands in watts, how the number is measured, and which limits set the pace of the climb.',
    pages: [
      { slug: 'k-score', title: 'K-score tracker', blurb: 'World total energy supply from 2015 to 2025, placed on the Kardashev scale.' },
      { slug: 'baseline', title: 'Energy baseline', blurb: 'How the headline number is reached, and what it does not claim.' },
      { slug: 'growth-scenarios', title: 'Growth scenarios', blurb: 'The growth rates needed to reach Type I within a lifetime, and historical comparisons.' },
      { slug: 'synthesis', title: 'What moves watts', blurb: 'What is already adding power, and what is not on the grid yet.' },
      { slug: 'critical-path', title: 'Bottlenecks and critical path', blurb: 'The limits that bind today, ranked by how much they move the growth rate.' },
      { slug: 'deep-dive-2026-12-03', title: 'Four questions behind the numbers', blurb: 'Which watts count, how fast reactors are built, fusion before 2040, and the cost of space solar.' },
      { slug: 'approaches-systems', title: 'Systems, cost and measurement', blurb: 'The scale itself, costs per unit of capacity, grid queues and capital.' },
      { slug: 'approaches-trajectory-risk', title: 'Trajectory risks', blurb: 'What slowed the climb before: stalled nuclear builds, fleets switched off, supply concentration.' },
    ],
  },
  {
    id: 'fission',
    title: 'Fission',
    blurb: 'Nuclear fission is a proven source whose limit is the net build rate: series orders, crews, financing, licensing and life extension.',
    pages: [
      { slug: 'approaches-fission', title: 'Fission: worldwide survey', blurb: 'Fleet, build rate, pipeline, small modular reactors, fuel and costs.' },
      { slug: 'fission-factory-crew', title: 'Factory and crew ceiling', blurb: 'Forging capacity and the crews that decide how many reactors can be built.' },
      { slug: 'fission-series-financing', title: 'Series financing', blurb: 'Who is financing batches of identical large reactors, country by country.' },
      { slug: 'series-owners', title: 'Who is contracting a batch', blurb: 'The owners contracting identical large reactors, and whether that is a cadence.' },
      { slug: 'licensing-cycle-times', title: 'Licensing cycle times', blurb: 'How long nuclear permits and licences take in Korea, the UK, France, China, India and the US.' },
      { slug: 'fission-lto-uprates', title: 'Life extension and uprates', blurb: 'Keeping existing reactors running longer, and raising their output.' },
    ],
  },
  {
    id: 'fusion',
    title: 'Fusion',
    blurb: 'Fusion has not yet delivered a watt to the grid. These pages track the programmes, the fuel cycle and the materials.',
    pages: [
      { slug: 'approaches-fusion', title: 'Fusion: worldwide survey', blurb: 'ITER, national machines, private companies and funding.' },
      { slug: 'fusion-worldwide', title: 'Fusion programmes worldwide', blurb: 'State programmes and company claims, with a programme table.' },
      { slug: 'fusion-fuel-cycle', title: 'Fusion fuel cycle', blurb: 'Tritium breeding and supply, still a test programme.' },
      { slug: 'high-temp-materials', title: 'High-temperature materials', blurb: 'Steels and materials that fusion and advanced reactors need.' },
    ],
  },
  {
    id: 'solar-grid',
    title: 'Solar, storage and grid',
    blurb: 'Solar adds the most new capacity. It raises total power where it adds average watts and where the grid can carry them.',
    pages: [
      { slug: 'solar-storage', title: 'Solar plus storage', blurb: 'Solar additions and generation from 2015 to 2025, and why storage is not generation.' },
      { slug: 'solar-decade-grid', title: 'A decade of solar and grid', blurb: 'Ten years of solar additions beside the grid kilometres built.' },
      { slug: 'grid-transmission', title: 'Grid and transmission', blurb: 'Transmission build-out and connection queues worldwide.' },
      { slug: 'approaches-other-throughput', title: 'Energy throughput survey', blurb: 'Where the added energy came from in 2025, source by source.' },
      { slug: 'ai-compute', title: 'AI and compute', blurb: 'Data-centre load, and the contracts that pay for new plants.' },
    ],
  },
  {
    id: 'hydro-geothermal',
    title: 'Hydro and geothermal',
    blurb: 'Large hydro and geothermal are real operating stock. Their yearly additions are small next to solar.',
    pages: [
      { slug: 'hydro-remaining', title: 'Remaining large hydro', blurb: 'Hydro capacity added in 2025, by region, and the pipeline.' },
      { slug: 'geothermal', title: 'Geothermal', blurb: 'Conventional geothermal stock and next-generation projects.' },
    ],
  },
  {
    id: 'space',
    title: 'Space and launch',
    blurb: 'Launch cadence is rising, but mass to orbit is not watts. Space solar power is still a plan.',
    pages: [
      { slug: 'launch-cadence', title: 'Launch cadence', blurb: 'Orbital launches and payload mass by year and region.' },
      { slug: 'approaches-space-industry', title: 'Space industry survey', blurb: 'Launch prices, reuse, Starship and off-world resources.' },
      { slug: 'space-solar-beamed', title: 'Space solar: beamed power', blurb: 'Demonstrations of power beamed from orbit, country by country.' },
      { slug: 'approaches-space-solar', title: 'Space solar survey', blurb: 'Studies, designs and demonstrations of space-based solar power.' },
    ],
  },
  {
    id: 'people',
    title: 'Where you can act',
    blurb: 'The jobs, trades and companies that add watts, and the doors that lead to them.',
    pages: [
      { slug: 'where-to-point-actions', title: 'Actions for people and companies', blurb: 'What you can do, by what you bring: a trade, operations, engineering, code or a company.' },
      { slug: 'where-to-point-people', title: 'Where your effort counts', blurb: 'The short version: where effort counts, and what looks useful but is not.' },
      { slug: 'trade-placements', title: 'Nuclear trade placements', blurb: 'Welder and pipefitter training and placement programmes worldwide.' },
      { slug: 'construction-robotics', title: 'Construction robotics', blurb: 'Robots in plant construction, and what they have delivered so far.' },
    ],
  },
  {
    id: 'approaches',
    title: 'Approaches map',
    blurb: 'Every path tracked, from an idea to a plant that is already running.',
    pages: [
      { slug: 'approaches-cells', title: 'Approaches map', blurb: 'Each approach, its maturity, and where to read more.' },
      { slug: 'approaches-enabling', title: 'Enabling technologies', blurb: 'HTS conductors and magnets, materials, robotics, AI for design, and storage.' },
    ],
  },
];

export const PUBLIC_SLUGS = new Set(TOPICS.flatMap((t) => t.pages.map((p) => p.slug)));

export function topicOf(slug: string): Topic | undefined {
  return TOPICS.find((t) => t.pages.some((p) => p.slug === slug));
}

export function pageOf(slug: string): TopicPage | undefined {
  for (const t of TOPICS) {
    const p = t.pages.find((x) => x.slug === slug);
    if (p) return p;
  }
  return undefined;
}

/** Output path (without base) for a public slug. approaches-cells is served as /read/approaches/. */
export function outSlug(slug: string): string {
  return slug === 'approaches-cells' ? 'approaches' : slug;
}
