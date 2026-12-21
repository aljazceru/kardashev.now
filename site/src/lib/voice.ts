import type {
  Action,
  ApproachGroup,
  BoundaryTable,
  Bottleneck,
  Extracts,
  LinkRef,
  LogEntry,
  PathModel,
  Question,
  Reading,
  Site,
  Today,
  WikiDoc,
} from './wiki.ts';

export type SpokenAction = {
  id: string;
  who: string;
  title: string;
  body: string;
  links: LinkRef[];
  needsSource: boolean;
};

export type SpokenSegment = {
  id: string;
  who: string;
  actions: SpokenAction[];
};

export type View = {
  heroLine: string | null;
  growthValue: string | null;
  growthLabel: string;
  todayLine: string;
  featured: SpokenAction | null;
  featuredIndex: number;
  segments: SpokenSegment[];
  actions: SpokenAction[];
  questions: { text: string; links: LinkRef[] }[];
  pathIntro: string;
  binds: { n: number; title: string; body: string; links: LinkRef[]; bar: Bottleneck['bar'] }[];
  groups: { id: string; title: string; cells: { name: string; maturityRaw: string; maturity: ApproachGroup['cells'][number]['maturity']; note: string | null }[] }[];
  logs: { href: string; date: string | null; title: string; summary: string }[];
  sourceGaps: string[];
};

const WHO: Record<string, string> = {
  'small-1': 'Work with your hands',
  'small-2': 'Run a plant',
  'small-3': 'Engineer',
  'small-4': 'Write code',
  company: 'Start a company',
};

export function present(site: Site): View {
  const actions = (site.today?.actionsFlat ?? []).map(speakAction);
  const featuredIndex = site.today?.datedIndex ?? 0;
  const segments = (site.today?.segments ?? []).map((segment) => ({
    id: segment.id,
    who: WHO[segment.id] ?? WHO[segment.actions[0]?.id ?? ''] ?? segment.actions[0]?.title ?? 'Another way in',
    actions: segment.actions.map((action) => actions.find((item) => item.id === action.id)!).filter(Boolean),
  }));
  return {
    heroLine: heroLine(site.reading, site.extracts),
    growthValue: growthValue(site.reading?.growth ?? ''),
    growthLabel: growthLabel(site.reading?.growth ?? ''),
    todayLine: todayLine(site.reading),
    featured: actions[featuredIndex] ?? null,
    featuredIndex,
    segments,
    actions,
    questions: publicQuestions(site.questions),
    pathIntro: 'Four facts set how fast power can grow.',
    binds: (site.path?.binds ?? []).map(speakBind),
    groups: site.approaches.map((group) => ({
      id: group.id,
      title: group.title.replace(/^[A-Z]\.\s*/, ''),
      cells: group.cells.map((cell) => ({
        name: cell.name,
        maturityRaw: publicMaturity(cell.maturityRaw, cell.maturity),
        maturity: cell.maturity,
        note: publicNote(cell.notesHtml),
      })),
    })),
    logs: site.logs.map(speakLog),
    sourceGaps: actions.filter((action) => action.needsSource).map((action) => action.title),
  };
}

export function heroLine(reading: Reading | null, extracts: Extracts): string | null {
  if (!reading?.tw) return null;
  const rate = growthValue(reading.growth);
  const years = extracts.years;
  if (rate && years) {
    return `Humanity’s power is ${reading.tw} terawatts. At ${rate}, Type I is about ${years} years away.`;
  }
  if (rate) return `Humanity’s power is ${reading.tw} terawatts, growing at ${rate}.`;
  return `Humanity’s power is ${reading.tw} terawatts.`;
}

export function todayLine(reading: Reading | null): string {
  const rate = growthValue(reading?.growth ?? '');
  if (rate) return `Power is growing at ${rate}. Here is work that raises that rate.`;
  return 'Here is work that adds power.';
}

export function growthValue(growth: string): string | null {
  // COMPAT-MAIN-OVERLAY: main writes the decade rate as "1.4% a year".
  const match = growth.match(/[\d.]+%\s*(?:\/\s*(?:yr|year)|a year|per year)/i);
  return match ? match[0].replace(/\s+/g, '').replace(/\/year|ayear|peryear/i, '/yr') : null;
}

export function growthLabel(growth: string): string {
  const match = growth.match(/(\d{4})\s*[–-]\s*(\d{2,4})/);
  if (!match) return 'Recent years';
  const end = match[2].length === 2 ? `${match[1].slice(0, 2)}${match[2]}` : match[2];
  return `${match[1]}–${end}`;
}

export function speakAction(action: Action): SpokenAction {
  const spoken = SPEAKERS[action.id]?.(action) ?? fallbackAction(action);
  return {
    id: action.id,
    who: WHO[action.id] ?? spoken.who,
    title: spoken.title,
    body: spoken.body,
    links: action.links.map((link) => ({ ...link, inherited: false })),
    needsSource: action.links.length === 0,
  };
}

function fallbackAction(action: Action): { who: string; title: string; body: string } {
  const sentence = scrub(action.text.split(/(?<=\.)\s+/)[0] ?? '');
  return {
    who: action.title.split(',')[0] ?? action.title,
    title: action.title,
    body: sentence || 'This is work that adds power.',
  };
}

const SPEAKERS: Record<string, (action: Action) => { who: string; title: string; body: string }> = {
  'small-1': (action) => {
    const bits = ['Nuclear builds need welders, pipefitters, electricians, ironworkers, and millwrights.'];
    if (has(action.text, 'half to three-fifths')) {
      bits.push('On a build, those trades are half to three-fifths of the people on site.');
    }
    const now = action.text.match(/([\d,]+)\s*[–-]\s*([\d,]+)\s+people in the US in (\d{4})/);
    const later = action.text.match(/([\d,]+)\s*[–-]\s*([\d,]+)\s+by (\d{4})/);
    if (now) bits.push(`In the United States that is ${now[1]}–${now[2]} people in ${now[3]}.`);
    if (later && has(action.text, 'high build case')) {
      bits.push(`If the high build case happens, ${later[1]}–${later[2]} by ${later[3]}.`);
    }
    bits.push('An apprenticeship is the way onto a nuclear site.');
    return { who: WHO['small-1'], title: 'Become a code welder', body: bits.join(' ') };
  },
  'small-2': (action) => {
    const months = action.text.match(/(\d+)\s*-\s*to\s*(\d+)\s*-?\s*month/i);
    const bits = ['Learn to operate a reactor.'];
    if (months) bits.push(`Once you are in the pipeline, licensing takes ${months[1]} to ${months[2]} months.`);
    if (has(action.text, 'large share of a running plant')) {
      bits.push('Operators are a small share of a construction site and a large share of a running plant.');
    }
    return { who: WHO['small-2'], title: 'Run a plant', body: bits.join(' ') };
  },
  'small-3': (action) => {
    const bits = ['Study nuclear engineering, then go where the plants are built.'];
    const workforce = action.text.match(/more than ([\d,]+) in (\d{4})/);
    const hiring = action.text.match(/(\d+)% of nuclear-fuel and nuclear-generation employers reported hiring difficulty/);
    const fuels = action.text.match(/hardest fill in fuels \((\d+)%/);
    const billion = action.text.match(/more than \$(\d+) billion/);
    const award = action.text.match(/more than \$([\d.]+) million/);
    if (workforce) bits.push(`The US nuclear workforce was more than ${workforce[1]} in ${workforce[2]}.`);
    if (hiring) bits.push(`${hiring[1]}% of fuel and generation employers could not hire the people they needed.`);
    if (fuels) bits.push(`Engineers and scientists were the hardest role to fill in fuels, at ${fuels[1]}% of those employers.`);
    if (billion) bits.push(`University programs in the field have received more than $${billion[1]} billion since 2009.`);
    if (award && has(action.text, 'FY2025')) bits.push(`In FY2025, more than $${award[1]} million went to ten university projects.`);
    return { who: WHO['small-3'], title: 'Become a nuclear engineer', body: bits.join(' ') };
  },
  'small-4': (action) => {
    const bits = ['If you write software, contribute to a reactor code.'];
    if (has(action.text, 'OpenMC')) {
      bits.push('OpenMC takes pull requests from anyone, including a first contribution.');
    }
    if (has(action.text, 'SMR and fusion')) {
      bits.push('It is the open code used for small-reactor and fusion neutronics.');
    }
    if (has(action.text, 'shortens the next design')) {
      bits.push('A merge shortens the next design.');
    }
    return { who: WHO['small-4'], title: 'Write code for reactors', body: bits.join(' ') };
  },
  'company-1': (action) => {
    const years = action.text.match(/([\d.]+)-year mean on (\d+) units/);
    const starts = action.text.match(/all (\d+) construction starts in (\d{4})[–-](\d{4})/);
    const bits = ['Build a reactor, then build the next one the same way.'];
    if (years) bits.push(`China’s mean, on ${years[2]} units, was ${years[1]} years.`);
    if (starts) bits.push(`All ${starts[1]} construction starts from ${starts[2]} through ${starts[3]} were Chinese or Russian.`);
    if (has(action.text, 'nth-of-a-kind')) {
      bits.push('The company that matters can finance a repeat plant and a crew to build it.');
    }
    return { who: WHO.company, title: 'Build reactors more than once', body: bits.join(' ') };
  },
  'company-2': (action) => {
    const bits = ['Build utility-scale solar, and the lines that let those watts count.'];
    if (has(action.text, 'replaces fossil') || has(action.text, 'replaces fossil generation')) {
      bits.push('New solar often replaces existing generation instead of raising total power.');
    }
    if (has(action.text, 'transmission') || has(action.text, 'curtailment')) {
      bits.push('Build the transmission that keeps new watts from being thrown away.');
    }
    return { who: WHO.company, title: 'Add solar that stacks', body: bits.join(' ') };
  },
  'company-3': (action) => {
    const bits = ['Make the superconducting tape fusion magnets need.'];
    if (has(action.text, 'handful of firms')) bits.push('Only a handful of firms make it today.');
    if (has(action.text, 'this decade')) bits.push('The electricity from this path comes after this decade.');
    return { who: WHO.company, title: 'Supply the tape for fusion magnets', body: bits.join(' ') };
  },
  'company-4': (action) => {
    const bits = ['Produce the fuel advanced reactors are designed to burn.'];
    if (has(action.text, '3–5%') || has(action.text, '3-5%')) {
      bits.push('Today’s fleet runs on fuel enriched to 3–5%.');
    }
    if (has(action.text, 'Only Russia and China')) bits.push('Only Russia and China produce this fuel at scale.');
    const kg = action.text.match(/over ([\d,]+) kg/);
    const money = action.text.match(/\$([\d.]+) billion over ten years/);
    if (kg && has(action.text, 'mid-2025')) bits.push(`One US line had made over ${kg[1]} kg by mid-2025.`);
    if (money) bits.push(`$${money[1]} billion over ten years is committed to expand US enrichment.`);
    return { who: WHO.company, title: 'Make fuel for advanced reactors', body: bits.join(' ') };
  },
  'company-5': (action) => {
    const bits = ['Bring down the price of a kilogram to orbit.'];
    if (has(action.text, 'not on the 2026 watt ledger') || has(action.text, 'Space-based solar')) {
      bits.push('Space-based solar is not delivering power yet.');
    }
    if (has(action.text, 'moves the price') || has(action.text, '$/kg')) {
      bits.push('A launch company matters here when it changes that price.');
    }
    return { who: WHO.company, title: 'Make launch cheaper', body: bits.join(' ') };
  },
};

export function speakBind(item: Bottleneck): View['binds'][number] {
  const text = item.text;
  if (has(text, 'not on the watt ledger') || has(text, 'will not produce electricity')) {
    const bits = ['Fusion is not producing electricity.'];
    if (has(text, 'will not produce electricity')) bits.push('ITER will not.');
    if (has(text, 'Funding')) bits.push('Money raised is not watts on the grid.');
    return { n: item.n, title: 'Fusion is not on the grid', body: bits.join(' '), links: item.links, bar: item.bar };
  }
  if (item.bar || has(text, 'Nuclear net') || has(text, 'GW(e)')) {
    const bits = ['Nuclear construction is barely replacing what closes.'];
    const connected = text.match(/([\d,]+)\s*MW\(e\)\s*was connected/i);
    const retired = text.match(/([\d.]+)\s*GW\(e\)\s*was retired/i);
    if (connected) bits.push(`${connected[1]} MW connected in the latest year.`);
    if (retired) bits.push(`${retired[1]} GW closed.`);
    if (item.bar) {
      bits.push(`A high case needs ${item.bar.high} GW of new capacity a year. The recent pace is ${item.bar.recent}.`);
    }
    return { n: item.n, title: 'Build nuclear plants faster', body: bits.join(' '), links: item.links, bar: item.bar };
  }
  if (has(text, 'launches') || has(text, 'Space-solar') || has(text, 'Space solar')) {
    const launches = text.match(/(\d+)\s+launches in\s+(\d{4})/i);
    const spacex = text.match(/SpaceX\s+(\d+)/i);
    const bits = ['Rockets are flying.'];
    if (launches) bits.push(`${launches[1]} launches in ${launches[2]}.`);
    if (spacex) bits.push(`SpaceX flew ${spacex[1]} of them.`);
    if (has(text, 'not, yet') || has(text, 'are not')) bits.push('Space-based solar is not delivering power yet.');
    return { n: item.n, title: 'Launch is real. Space solar is not power yet.', body: bits.join(' '), links: item.links, bar: null };
  }
  const rate = text.match(/([\d.]+)%\/year/);
  const bits = ['Total power is growing slowly.'];
  if (rate) bits[0] = `Total power is growing at ${rate[1]}% a year.`;
  if (has(text, 'centuries')) bits.push('At that pace, Type I is centuries away.');
  if (has(text, 'does not add') || has(text, 'rearranges')) {
    bits.push('Only power that is added, year after year, moves the number.');
  }
  return { n: item.n, title: 'Raise the growth rate', body: bits.join(' '), links: item.links, bar: item.bar };
}

export function publicMaturity(raw: string, key: string | null): string {
  const cleaned = raw
    .replace(/seed definition/gi, '')
    .replace(/\bseed\b/gi, '')
    .replace(/company-claim/gi, 'a company date')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[,;.\s]+|[,;.\s]+$/g, '')
    .replace(/[,;]\s*$/g, '');
  // COMPAT-MAIN-OVERLAY: a bare "seed" maturity is internal status, not public copy.
  if (!cleaned && /^\s*seed\s*$/i.test(raw)) return '';
  return cleaned || key || raw;
}

export function publicNote(html: string): string | null {
  const text = html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^thin\s*[—–-]\s*/i, '')
    .replace(/\bin the scan\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[;—–,\s]+$/g, '');
  if (!text || text.length < 2 || /^thin$/i.test(text)) return null;
  if (/\bthin\b|wiki|parent|scan|re-read|\bpage\b|journalism|logo|indirect|§|deep fill|fetched|do not |attribution|filing|climate|low-leverage|name firms/i.test(text)) {
    return null;
  }
  return text;
}

export function publicQuestions(questions: Question[]): { text: string; links: LinkRef[] }[] {
  return questions
    .filter((question) => !question.answered)
    .map((question) => {
      const ask = question.text.split(/(?<=[.?!])\s/)[0]?.replace(/[.\s]+$/, '').trim() ?? '';
      return { text: ask, links: [] };
    })
    .filter((question) => question.text.length > 0);
}

const LOGS: Record<string, { title: string; summary: string }> = {
  '2026-12-03-where-to-point-people': {
    title: 'Work you can do',
    summary: 'The trades, the control room, the code, and the companies that add power.',
  },
  '2026-12-03-deep-dive': {
    title: 'The hard questions',
    summary: 'Which watts count, why reactors are slow to start, whether fusion arrives before 2040, and what space solar would cost.',
  },
  '2026-12-03-horizon-scan': {
    title: 'The first reading',
    summary: 'World energy supply, the nuclear build rate, and what is not yet delivering power.',
  },
  '2026-12-03-named-pages': {
    title: 'The scale and the path',
    summary: 'A place for the reading, and the bottlenecks that set its pace.',
  },
  '2026-12-03-bootstrap': {
    title: 'The record opens',
    summary: 'The aim is more power, faster.',
  },
};

export function speakLog(entry: LogEntry): View['logs'][number] {
  const known = LOGS[entry.slug];
  if (known) return { href: entry.href, date: entry.date, title: known.title, summary: known.summary };
  const summary = scrub(entry.excerpt);
  return {
    href: entry.href,
    date: entry.date,
    title: entry.title.replace(/^\d{4}-\d{2}-\d{2}\s*[—–-]\s*/, ''),
    summary,
  };
}

const READ_TITLE: Record<string, string> = {
  'k-score': 'The reading',
  'critical-path': 'What sets the pace',
  'where-to-point-people': 'What you can do',
  approaches: 'Ways to add power',
  baseline: 'Behind the number',
  synthesis: 'What moves power',
  'deep-dive-2026-12-03': 'A closer look',
  'open-questions': 'Still unanswered',
  index: 'The working map',
  'docs/mission': 'The aim',
  'docs/charter': 'The aim, in full',
};

const READ_SUMMARY: Record<string, string> = {
  'k-score': 'The number on the homepage is the latest total energy supply, placed on the Kardashev scale.',
  'critical-path': 'The pace of new power is set by a few hard limits: the growth rate, nuclear construction, fusion, and launch.',
  'where-to-point-people': 'The ways in are a trade, a control room, an engineering path, a codebase, or a company.',
  approaches: 'Every path we track, from an idea to a plant that is already running.',
  baseline: 'How the homepage number is reached from total energy supply.',
  synthesis: 'What is already adding power, and what is not on the grid yet.',
  'deep-dive-2026-12-03': 'Which watts count, how fast reactors are built, fusion before 2040, and the cost of space solar.',
  'open-questions': 'Questions still open. An answer would change where effort goes.',
  index: 'Where the working notes live.',
  'docs/mission': 'More controllable, usable power, and a faster rise in that power.',
  'docs/charter': 'The same aim, written as a brief: watts added, and the work that adds them.',
};

export function publicPage(doc: WikiDoc, repoUrl: string | null): { title: string; summary: string; notesHref: string | null } {
  const slug = doc.slug;
  return {
    title: READ_TITLE[slug] ?? doc.title.replace(/\s+[—–-]\s+.*$/, ''),
    summary: READ_SUMMARY[slug] ?? `Notes on ${doc.title.replace(/\s+[—–-]\s+.*$/, '').toLowerCase()}.`,
    notesHref: repoUrl ? `${repoUrl}/blob/main/${doc.rel}` : null,
  };
}

export function cleanBoundary(table: BoundaryTable): BoundaryTable {
  const strip = (html: string) => html.replace(/\s*\(already parent-checked\)/gi, '');
  return {
    ...table,
    heading: 'Which watts count',
    introHtml: '',
    rows: table.rows.map((row) => row.map(strip)),
  };
}

function has(text: string, phrase: string): boolean {
  return text.toLowerCase().includes(phrase.toLowerCase());
}

function scrub(text: string): string {
  return text
    .split(/(?<=\.)\s+/)
    .filter((sentence) => !/wiki|parent-|scan|re-read|approval|excluded|point (them|a person|people)|logo|seed-stage|not a measurement|binding facts/i.test(sentence))
    .join(' ')
    .trim();
}

export function collectCopy(view: View): string {
  return [
    view.heroLine,
    view.todayLine,
    view.pathIntro,
    view.featured?.title,
    view.featured?.body,
    ...view.actions.flatMap((action) => [action.title, action.body, action.who]),
    ...view.binds.flatMap((item) => [item.title, item.body]),
    ...view.questions.map((question) => question.text),
    ...view.logs.flatMap((entry) => [entry.title, entry.summary]),
    ...view.groups.flatMap((group) => group.cells.flatMap((cell) => [cell.note ?? '', cell.maturityRaw])),
  ].join('\n');
}
