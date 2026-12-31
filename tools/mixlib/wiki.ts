import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { marked, type Token } from 'marked';

// gray-matter runs a header that opens with ---js as code. Research pages are text: refuse it.
const refuse = () => {
  throw new Error('front matter must be YAML');
};
const frontMatter = (raw: string) => matter(raw, { engines: { javascript: { parse: refuse, stringify: refuse } } });

export type LinkRef = {
  href: string;
  label: string;
  external: boolean;
  inherited?: boolean;
};

export type Action = {
  id: string;
  scale: 'small' | 'company';
  n: number;
  title: string;
  html: string;
  text: string;
  links: LinkRef[];
};

export type Segment = {
  id: string;
  /** Visitor label from "How to choose", when a route matched. */
  audience: string | null;
  /** Short instruction after the colon, when a route matched. */
  directive: string | null;
  kicker: string;
  headline: string;
  scale: 'small' | 'company';
  actions: Action[];
};

export type Myth = {
  html: string;
  text: string;
};

export type Today = {
  ledeHtml: string;
  updated: string | null;
  pageHref: string;
  segments: Segment[];
  myths: Myth[];
  mythHeading: string;
  actionsFlat: Action[];
  datedIndex: number;
};

export type ReadingRow = {
  date: string;
  series: string;
  ej: string;
  tw: string;
  k: string;
  kValue: number | null;
  growth: string;
  sourceLabel: string;
  sourceHref: string;
};

export type Reading = ReadingRow & {
  pageHref: string;
  pageTitle: string;
  status: string | null;
  updated: string | null;
  rows: ReadingRow[];
};

export type ProseBit = {
  text: string;
  html: string;
};

export type Extracts = {
  definition: ProseBit | null;
  formula: string | null;
  derived: ProseBit | null;
  years: string | null;
  yearsAreArithmetic: boolean;
  step: ProseBit | null;
  stepTw: string | null;
  stepEj: string | null;
  typeI: ProseBit | null;
  typeILabel: string | null;
  electricity: ProseBit | null;
};

export type BoundaryTable = {
  pageTitle: string;
  pageHref: string;
  heading: string;
  introHtml: string;
  headers: string[];
  rows: string[][];
};

export type Bar = {
  recent: number;
  high: number;
  recentLabel: string;
  highLabel: string;
};

export type Bottleneck = {
  n: number;
  title: string;
  html: string;
  text: string;
  links: LinkRef[];
  snippets: string[];
  bar: Bar | null;
};

export type PathModel = {
  pageHref: string;
  updated: string | null;
  binds: Bottleneck[];
  rankingHeading: string | null;
  rankingHtml: string | null;
  lowHeading: string | null;
  lowHtml: string | null;
};

export type ApproachCell = {
  name: string;
  nameHtml: string;
  maturityRaw: string;
  maturity: 'theory' | 'research' | 'prototype' | 'production' | null;
  notesHtml: string;
};

export type ApproachGroup = {
  id: string;
  title: string;
  introHtml: string;
  cells: ApproachCell[];
};

export type Question = {
  id: string;
  priority: string;
  html: string;
  text: string;
  answered: boolean;
};

export type LogEntry = {
  slug: string;
  href: string;
  title: string;
  date: string | null;
  html: string;
  excerpt: string;
};

export type WikiDoc = {
  slug: string;
  href: string;
  rel: string;
  file: string;
  title: string;
  status: string | null;
  updated: string | null;
  sources: string[];
  html: string;
};

export type Gap = {
  id: string;
  detail: string;
};

export type Site = {
  reading: Reading | null;
  extracts: Extracts;
  boundaries: BoundaryTable | null;
  today: Today | null;
  path: PathModel | null;
  approaches: ApproachGroup[];
  approachLedeHtml: string;
  questions: Question[];
  logs: LogEntry[];
  docs: WikiDoc[];
  repoUrl: string | null;
  latestUpdated: string | null;
  gaps: Gap[];
  builtFor: string;
};

type ActionsFence = { who: string; refs: string[] };

const MATURITY = ['theory', 'research', 'prototype', 'production'] as const;

const STOP = new Set([
  'this', 'that', 'with', 'from', 'then', 'they', 'them', 'your', 'have',
  'want', 'wants', 'into', 'only', 'once', 'than', 'their', 'there', 'about',
  'which', 'when', 'what', 'will', 'does', 'above', 'none', 'scale', 'small',
  'company', 'person', 'people', 'check', 'here', 'also', 'such', 'not',
  'the', 'and', 'for', 'are', 'was', 'were', 'you', 'can', 'may', 'its',
  'who', 'how', 'all', 'any', 'out', 'our', 'but', 'per', 'via', 'later',
]);

export function repoRoot(): string {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    ...(process.env.KB_RESEARCH ? [process.env.KB_RESEARCH] : []),
    path.resolve(here, '../../..'),
    path.resolve(process.cwd(), '..'),
    path.resolve(process.cwd()),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(path.join(candidate, 'wiki', 'pages', 'k-score.md'))) return candidate;
  }
  throw new Error('Could not find wiki/pages/k-score.md. Run the site from site/ inside the research repo.');
}

export function dayOfYear(date: Date): number {
  const year = date.getUTCFullYear();
  const start = Date.UTC(year, 0, 0);
  const now = Date.UTC(year, date.getUTCMonth(), date.getUTCDate());
  return Math.floor((now - start) / 86400000);
}

export function parseActionsFence(text: string): ActionsFence[] {
  const blocks = text
    .split(/\n(?=- )/)
    .map((block) => block.trim())
    .filter((block) => block.startsWith('- '));
  const parsed: ActionsFence[] = [];
  for (const block of blocks) {
    const whoMatch = block.match(/who:\s*"([^"]+)"|who:\s*'([^']+)'|who:\s*([^\n]+)/);
    const refsMatch = block.match(/refs:\s*\[([^\]]*)\]/);
    const who = (whoMatch?.[1] ?? whoMatch?.[2] ?? whoMatch?.[3] ?? '').trim();
    const refs = refsMatch
      ? refsMatch[1]
          .split(',')
          .map((ref) => ref.trim().replace(/^['"]|['"]$/g, ''))
          .filter(Boolean)
      : [];
    if (who && refs.length) parsed.push({ who, refs });
  }
  return parsed;
}

export function loadSite(now = new Date()): Site {
  const root = repoRoot();
  const gaps: Gap[] = [];
  const docs = loadDocs(root);
  const byRel = new Map(docs.map((doc) => [doc.rel, doc]));
  const logs = loadLogs(root);
  const repoUrl = findRepoUrl(root);
  if (!repoUrl) {
    gaps.push({
      id: 'repo-url',
      detail: 'No https://github.com/owner/repo URL in wiki/log. The about page has no repository link.',
    });
  }

  const scoreDoc = byRel.get('wiki/pages/k-score.md') ?? null;
  const reading = scoreDoc ? parseReading(scoreDoc) : null;
  if (!reading || reading.kValue === null) {
    gaps.push({
      id: 'k-reading',
      detail: 'wiki/pages/k-score.md has no tracker row with a numeric K. The dial is empty.',
    });
  }
  const extracts = scoreDoc ? parseExtracts(scoreDoc) : emptyExtracts();
  if (scoreDoc && !extracts.years) {
    gaps.push({
      id: 'years-to-type-i',
      detail: 'No “years away” sentence on the K-score page. The Type I time readout is a gap.',
    });
  }
  if (scoreDoc && !extracts.typeILabel) {
    gaps.push({
      id: 'type-i-label',
      detail: 'No “Type I in the mission” sentence on the K-score page. The target watt label is a gap.',
    });
  }
  if (scoreDoc && (!extracts.stepTw || !extracts.stepEj)) {
    gaps.push({
      id: 'k-step',
      detail: 'No +TW / +EJ sentence for a 0.01 K move on the K-score page. That readout is a gap.',
    });
  }

  const boundaries = findBoundaryTable(docs);
  const peopleIndex = byRel.get('wiki/pages/where-to-point-people.md') ?? null;
  // The full action list moved to where-to-point-actions.md; the index page links to it.
  const actionsDoc = byRel.get('wiki/pages/where-to-point-actions.md') ?? null;
  const people = actionsDoc && (!peopleIndex || /where-to-point-actions\.md/.test(fs.readFileSync(peopleIndex.file, 'utf8')))
    ? actionsDoc
    : peopleIndex;
  const today = people ? parseToday(people, now, gaps) : null;
  if (!today || today.actionsFlat.length === 0) {
    gaps.push({
      id: 'actions',
      detail: 'wiki/pages/where-to-point-people.md did not yield actions. The Now section is empty.',
    });
  }

  const pathDoc = byRel.get('wiki/pages/critical-path.md') ?? null;
  const pathModel = pathDoc ? parsePath(pathDoc) : null;
  if (!pathModel || pathModel.binds.length === 0) {
    gaps.push({
      id: 'critical-path',
      detail: 'wiki/pages/critical-path.md has no “What binds” list.',
    });
  }

  const approachDoc = byRel.get('wiki/pages/approaches.md') ?? null;
  let approaches = approachDoc ? parseApproaches(approachDoc) : { groups: [], ledeHtml: '' };
  // Cell maturity tables moved to approaches-cells.md.
  const cellsDoc = byRel.get('wiki/pages/approaches-cells.md') ?? null;
  if (approaches.groups.length === 0 && cellsDoc) {
    approaches = { ...parseApproaches(cellsDoc), ledeHtml: approaches.ledeHtml };
  }
  if (approaches.groups.length === 0) {
    gaps.push({
      id: 'approaches',
      detail: 'wiki/pages/approaches.md has no maturity table.',
    });
  }

  const questionsDoc = byRel.get('wiki/open-questions.md') ?? null;
  const questions = questionsDoc ? parseQuestions(questionsDoc) : [];

  const dates = [
    ...docs.map((doc) => doc.updated),
    ...logs.map((entry) => entry.date),
  ].filter((value): value is string => Boolean(value));
  dates.sort();

  return {
    reading,
    extracts,
    boundaries,
    today,
    path: pathModel,
    approaches: approaches.groups,
    approachLedeHtml: approaches.ledeHtml,
    questions,
    logs,
    docs,
    repoUrl,
    latestUpdated: dates.at(-1) ?? null,
    gaps,
    builtFor: now.toISOString().slice(0, 10),
  };
}

function emptyExtracts(): Extracts {
  return {
    definition: null,
    formula: null,
    derived: null,
    years: null,
    yearsAreArithmetic: false,
    step: null,
    stepTw: null,
    stepEj: null,
    typeI: null,
    typeILabel: null,
    electricity: null,
  };
}

function loadDocs(root: string): WikiDoc[] {
  const files = [
    ...walk(path.join(root, 'wiki')).filter((file) => file.endsWith('.md')),
    path.join(root, 'docs', 'mission.md'),
    path.join(root, 'docs', 'charter.md'),
  ].filter((file) => fs.existsSync(file));
  return files.map((file) => parseDoc(root, file)).sort((a, b) => a.slug.localeCompare(b.slug));
}

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function parseDoc(root: string, file: string): WikiDoc {
  const raw = fs.readFileSync(file, 'utf8');
  const parsed = frontMatter(raw);
  const rel = path.relative(root, file).split(path.sep).join('/');
  const tokens = marked.lexer(parsed.content) as Token[];
  const data = parsed.data as Record<string, unknown>;
  const titleFromFm = typeof data.title === 'string' ? data.title.trim() : '';
  const h1 = tokens.find((token) => token.type === 'heading' && token.depth === 1);
  const title = titleFromFm || (h1 && 'text' in h1 ? h1.text : rel);
  return {
    slug: slugForRel(rel),
    href: hrefForRel(rel),
    rel,
    file,
    title,
    status: typeof data.status === 'string' ? data.status : null,
    updated: asDate(data.updated),
    sources: asList(data.sources),
    html: blockHtml(tokens, file),
  };
}

function slugForRel(rel: string): string {
  if (rel === 'wiki/INDEX.md') return 'index';
  if (rel.startsWith('wiki/log/')) return '';
  if (rel.startsWith('wiki/pages/')) return rel.slice('wiki/pages/'.length, -3).toLowerCase();
  if (rel.startsWith('wiki/') && rel.endsWith('.md')) return rel.slice('wiki/'.length, -3).toLowerCase();
  if (rel.startsWith('docs/') && rel.endsWith('.md')) return rel.slice(0, -3).toLowerCase();
  return rel.toLowerCase();
}

function hrefForRel(rel: string): string {
  if (rel.startsWith('wiki/log/') && rel.endsWith('.md')) {
    return `/log/${rel.slice('wiki/log/'.length, -3)}/`;
  }
  const slug = slugForRel(rel);
  return `/read/${slug}/`;
}

function loadLogs(root: string): LogEntry[] {
  const dir = path.join(root, 'wiki', 'log');
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith('.md'))
    .sort((a, b) => b.localeCompare(a))
    .map((name) => {
      const file = path.join(dir, name);
      const raw = fs.readFileSync(file, 'utf8');
      const parsed = frontMatter(raw);
      const tokens = marked.lexer(parsed.content) as Token[];
      const h1 = tokens.find((token) => token.type === 'heading' && token.depth === 1);
      const slug = name.slice(0, -3);
      const dateMatch = slug.match(/^(\d{4}-\d{2}-\d{2})/);
      const paragraph = tokens.find((token) => token.type === 'paragraph');
      const excerptSource = paragraph && 'text' in paragraph ? paragraph.text : '';
      return {
        slug,
        href: `/log/${slug}/`,
        title: h1 && 'text' in h1 ? h1.text : slug,
        date: dateMatch ? dateMatch[1] : asDate((parsed.data as Record<string, unknown>).updated),
        html: blockHtml(tokens, file),
        excerpt: clip(plain(excerptSource), 280),
      };
    });
}

function findRepoUrl(root: string): string | null {
  const dir = path.join(root, 'wiki', 'log');
  if (!fs.existsSync(dir)) return null;
  for (const name of fs.readdirSync(dir).sort()) {
    const text = fs.readFileSync(path.join(dir, name), 'utf8');
    const match = text.match(/https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+/);
    if (match) return match[0].replace(/\.git$/, '');
  }
  return null;
}

// COMPAT-MAIN-OVERLAY: accept the 2015-2025 tracker layout (Year column, growth and source in prose).
function parseReading(doc: WikiDoc): Reading | null {
  const tokens = lexFile(doc.file);
  const table = tokens.find((token) => token.type === 'table' && headerTexts(token).some((header) => header.toLowerCase() === 'k'));
  if (!table || table.type !== 'table') return null;
  const headers = headerTexts(table);
  const index = (name: string) => {
    const exact = headers.findIndex((header) => header.toLowerCase() === name.toLowerCase());
    if (exact >= 0 || name !== 'date') return exact;
    return headers.findIndex((header) => header.toLowerCase() === 'year');
  };
  const ranked = table.rows.map((row, order) => ({ row, order }));
  ranked.sort((a, b) => {
    const left = cellText(a.row, index('date'));
    const right = cellText(b.row, index('date'));
    if (left !== right) return right.localeCompare(left);
    return b.order - a.order;
  });
  const rows = ranked.map(({ row }) => rowToReading(row, index, doc.file));
  const latest = rows[0];
  if (!latest) return null;
  if (!latest.growth || !latest.sourceHref) {
    const prose = frontMatter(fs.readFileSync(doc.file, 'utf8')).content as string;
    if (!latest.growth) {
      const g = prose.match(/([\d.]+%)\s*(?:\/\s*(?:yr|year)|a year|per year)\s*(?:for|over)\s*(\d{4}\s*[–-]\s*\d{2,4})/i);
      if (g) latest.growth = g[0];
    }
    if (!latest.sourceHref) {
      const para = prose.split(/\n{2,}/).find((part) => /source for every/i.test(part));
      const m = para ? para.match(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/) : null;
      if (m) {
        latest.sourceHref = m[2];
        latest.sourceLabel = m[1] || 'source';
      }
    }
  }
  return {
    ...latest,
    pageHref: doc.href,
    pageTitle: doc.title,
    status: doc.status,
    updated: doc.updated,
    rows,
  };
}

function rowToReading(
  row: { text: string; tokens: Token[] }[],
  index: (name: string) => number,
  file: string,
): ReadingRow {
  const k = cellText(row, index('k'));
  const numeric = Number(k);
  const source = index('source') >= 0 ? row[index('source')] : undefined;
  const link = source ? firstLink(source.tokens, file) : null;
  return {
    date: cellText(row, index('date')),
    series: cellText(row, index('series')),
    ej: cellText(row, index('ej/year')),
    tw: cellText(row, index('average tw')),
    k,
    kValue: Number.isFinite(numeric) ? numeric : null,
    growth: cellText(row, index('growth')),
    sourceLabel: link?.label || 'source',
    sourceHref: link?.href || '',
  };
}

function parseExtracts(doc: WikiDoc): Extracts {
  const raw = frontMatter(fs.readFileSync(doc.file, 'utf8')).content;
  const definitionRaw = findParagraph(raw, (paragraph) => paragraph.includes('log10'));
  const derivedRaw = findParagraph(raw, (paragraph) => /years (away|from)/i.test(paragraph));
  const stepRaw = findParagraph(raw, (paragraph) => paragraph.includes('0.01 in K'));
  const typeRaw = findParagraph(raw, (paragraph) => paragraph.includes('Type I in the mission'));
  const electricityRaw = findParagraph(raw, (paragraph) => /Electricity is (not this K|the metered)/.test(paragraph));
  const definition = definitionRaw ? bit(definitionRaw, doc.file) : null;
  const derived = derivedRaw ? bit(derivedRaw, doc.file) : null;
  const step = stepRaw ? bit(stepRaw, doc.file) : null;
  const typeI = typeRaw ? bit(typeRaw, doc.file) : null;
  const formulaMatch = definitionRaw?.match(/K = \(log10\(W\)[^.]+\./);
  const yearsMatch = derivedRaw?.match(/([\d,]+)\s+years (?:away|from)/);
  const stepTw = stepRaw?.match(/\+\s*([\d.]+)\s*TW/)?.[1] ?? null;
  const stepEj = stepRaw?.match(/\+\s*([\d.]+)\s*EJ\/year/)?.[1] ?? null;
  const typeLabel = typeRaw?.match(/Type I in the mission:\s*([^.]*)/)?.[1]?.trim() ?? null;
  return {
    definition,
    formula: formulaMatch ? formulaMatch[0] : null,
    derived,
    years: yearsMatch ? yearsMatch[1] : null,
    yearsAreArithmetic: derivedRaw ? /not a forecast/i.test(derivedRaw) : false,
    step,
    stepTw,
    stepEj,
    typeI,
    typeILabel: typeLabel,
    electricity: electricityRaw ? bit(electricityRaw, doc.file) : null,
  };
}

function bit(markdown: string, file: string): ProseBit {
  const flat = markdown.replace(/\s+/g, ' ').trim();
  return { text: flat, html: blockHtml(marked.lexer(flat) as Token[], file) };
}

function findParagraph(markdown: string, test: (paragraph: string) => boolean): string | null {
  for (const part of markdown.replace(/\r\n/g, '\n').split(/\n{2,}/)) {
    const paragraph = part.trim();
    if (!paragraph || paragraph.startsWith('#') || paragraph.startsWith('|') || paragraph.startsWith('```')) continue;
    if (test(paragraph)) return paragraph;
  }
  return null;
}

function findBoundaryTable(docs: WikiDoc[]): BoundaryTable | null {
  for (const doc of docs) {
    const tokens = lexFile(doc.file);
    let heading = '';
    let intro: Token | null = null;
    for (const token of tokens) {
      if (token.type === 'heading' && token.depth === 2) {
        heading = token.text;
        intro = null;
        continue;
      }
      if (token.type === 'paragraph' && heading && !intro) intro = token;
      if (token.type !== 'table' || !heading) continue;
      const headers = headerTexts(token);
      const hasBoundary = headers.some((header) => header.toLowerCase() === 'boundary');
      const hasK = headers.some((header) => header.toLowerCase() === 'k');
      if (!hasBoundary || !hasK) continue;
      return {
        pageTitle: doc.title,
        pageHref: doc.href,
        heading,
        introHtml: intro ? blockHtml([intro], doc.file) : '',
        headers,
        rows: token.rows.map((row) => row.map((cell) => cellHtml(cell, doc.file))),
      };
    }
  }
  return null;
}

function parseToday(doc: WikiDoc, now: Date, gaps: Gap[]): Today {
  const tokens = lexFile(doc.file);
  const intro: Token[] = [];
  for (const token of tokens) {
    if (token.type === 'heading' && token.depth === 2) break;
    intro.push(token);
  }
  const parts = h2Sections(tokens);
  const small = parts.find((part) => /small scale/i.test(part.heading));
  const company = parts.find((part) => /company scale/i.test(part.heading));
  const mythsPart = parts.find((part) => /do not point|higher-leverage than it looks/i.test(part.heading));
  const choose = parts.find((part) => /how to choose/i.test(part.heading));
  const smallActions = small ? actionsFrom(small.tokens, 'small', doc.file) : [];
  const companyActions = company ? actionsFrom(company.tokens, 'company', doc.file) : [];
  inheritSamePage(smallActions);
  inheritSamePage(companyActions);
  for (const action of [...smallActions, ...companyActions]) {
    if (action.links.length === 0) {
      gaps.push({
        id: `no-source-${action.id}`,
        detail: `“${action.title}” has no citation link in where-to-point-people.md.`,
      });
    }
  }

  const myths = mythsPart ? listMyths(mythsPart.tokens, doc.file) : [];
  const routes = choose ? choiceRoutes(choose.tokens, doc.file) : [];
  const fenceToken = tokens.find((token) => token.type === 'code' && token.lang === 'actions');
  const fence = fenceToken && fenceToken.type === 'code' ? parseActionsFence(fenceToken.text) : [];
  const byId = new Map([...smallActions, ...companyActions].map((action) => [action.id, action]));

  let segments: Segment[];
  if (fence.length) {
    segments = [];
    const used = new Set<string>();
    for (const item of fence) {
      const actions: Action[] = [];
      for (const ref of item.refs) {
        const action = byId.get(ref);
        if (!action) {
          gaps.push({ id: `fence-${ref}`, detail: `actions fence refers to ${ref}, which is not an action on the page.` });
          continue;
        }
        actions.push(action);
        used.add(ref);
      }
      if (!actions.length) continue;
      const scale = actions.every((action) => action.scale === 'company') ? 'company' : actions[0].scale;
      segments.push({
        id: `fence-${segments.length + 1}`,
        audience: item.who,
        directive: null,
        kicker: item.who,
        headline: scale === 'company' && actions.length > 1 ? item.who : actions[0].title,
        scale,
        actions,
      });
    }
    for (const action of [...smallActions, ...companyActions]) {
      if (used.has(action.id)) continue;
      segments.push(segmentFromAction(action, small, company));
    }
  } else {
    segments = [
      ...smallActions.map((action) => segmentFromAction(action, small, company)),
      companySegment(companyActions, company),
    ].filter((segment) => segment.actions.length > 0);
    assignRoutes(routes, segments, myths);
  }

  const actionsFlat = segments.flatMap((segment) => segment.actions);
  return {
    ledeHtml: blockHtml(intro, doc.file),
    updated: doc.updated,
    pageHref: doc.href,
    segments,
    myths,
    mythHeading: mythsPart?.heading ?? 'Do not point people here',
    actionsFlat,
    datedIndex: actionsFlat.length ? dayOfYear(now) % actionsFlat.length : 0,
  };
}

function segmentFromAction(action: Action, small: Section | undefined, company: Section | undefined): Segment {
  const heading = action.scale === 'small' ? small?.heading : company?.heading;
  const scaleLabel = heading ? heading.split(/\s+[—–-]\s+/)[0].trim() : action.scale;
  return {
    id: action.id,
    audience: null,
    directive: null,
    kicker: scaleLabel,
    headline: action.title,
    scale: action.scale,
    actions: [action],
  };
}

function companySegment(actions: Action[], company: Section | undefined): Segment {
  const suffix = company ? (company.heading.split(/\s+[—–-]\s+/)[1] ?? company.heading).trim() : 'Company scale';
  return {
    id: 'company',
    audience: null,
    directive: null,
    kicker: company ? company.heading.split(/\s+[—–-]\s+/)[0].trim() : 'Company scale',
    headline: suffix,
    scale: 'company',
    actions,
  };
}

function assignRoutes(
  routes: { audience: string; directive: string; html: string; text: string }[],
  segments: Segment[],
  myths: Myth[],
): void {
  const company = segments.find((segment) => segment.id === 'company');
  for (const route of routes) {
    if (/^\s*none\b/i.test(route.directive) || /\blogo\b/i.test(route.audience)) {
      myths.push({ html: route.html, text: route.text });
      continue;
    }
    const scored = segments.flatMap((segment) =>
      segment.actions.map((action) => ({
        segment,
        action,
        score: scoreRoute(route.text, action.title, action.text),
      })),
    );
    scored.sort((a, b) => b.score - a.score);
    const best = scored[0];
    if (!best || best.score < 4) continue;
    const companyHits = scored.filter((item) => item.action.scale === 'company' && item.score >= 4);
    if (company && companyHits.length >= 2 && best.action.scale === 'company') {
      company.audience = route.audience;
      company.directive = route.directive;
      company.kicker = route.audience;
      continue;
    }
    const second = scored[1];
    if (second && best.score < second.score + 2 && second.action.id !== best.action.id) continue;
    if (best.segment.actions.length === 1) {
      best.segment.audience = route.audience;
      best.segment.directive = route.directive;
      best.segment.kicker = route.audience;
    }
  }
}

function scoreRoute(routeText: string, title: string, body: string): number {
  const route = stems(routeText);
  const titleStems = stems(title);
  const bodyStems = stems(body);
  let score = 0;
  const used = new Set<string>();
  for (const stem of route) {
    const inTitle = titleStems.some((other) => sameStem(stem, other));
    const inBody = bodyStems.some((other) => sameStem(stem, other));
    if (!inTitle && !inBody) continue;
    const weight = stem.length >= 7 ? 4 : stem.length >= 5 ? 2 : stem.length >= 4 ? 1 : 0;
    if (!weight) continue;
    const key = stem.slice(0, 6);
    if (used.has(key)) continue;
    used.add(key);
    score += weight * (inTitle ? 2 : 1);
  }
  return score;
}

function stems(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 2 && !STOP.has(word))
    .map(stemWord);
}

function stemWord(word: string): string {
  let stem = word;
  for (let i = 0; i < 3; i += 1) {
    const next = stem.replace(/(ing|ers|er|ors|or|ed|es|s)$/i, '');
    if (next.length < 4 || next === stem) break;
    stem = next;
  }
  return stem;
}

function sameStem(a: string, b: string): boolean {
  if (a === b) return true;
  const short = a.length <= b.length ? a : b;
  const long = a.length <= b.length ? b : a;
  return short.length >= 5 && long.startsWith(short);
}

function actionsFrom(tokens: Token[], scale: 'small' | 'company', file: string): Action[] {
  const found: Action[] = [];
  for (const token of tokens) {
    if (token.type !== 'paragraph') continue;
    const strong = token.tokens?.find((child) => child.type === 'strong');
    if (!strong || strong.type !== 'strong') continue;
    const match = strong.text.match(/^(\d+)\.\s+([\s\S]+)$/);
    if (!match) continue;
    const title = match[2].trim().replace(/\.$/, '');
    const start = token.tokens.findIndex((child) => child.type === 'strong');
    const rest = trimStartToken(token.tokens.slice(start + 1));
    const links = collectLinks(token.tokens, file);
    found.push({
      id: `${scale}-${match[1]}`,
      scale,
      n: Number(match[1]),
      title,
      html: inlineHtml(rest, file),
      text: plain(token.raw ?? token.text ?? ''),
      links,
    });
  }
  if (found.length) return found;
  for (const token of tokens) {
    if (token.type !== 'list' || !token.ordered) continue;
    token.items.forEach((item, index) => {
      const text = item.text ?? '';
      const title = plain(text).split(/(?<=\.)\s+/)[0]?.replace(/\.$/, '') ?? `Item ${index + 1}`;
      found.push({
        id: `${scale}-${index + 1}`,
        scale,
        n: index + 1,
        title,
        html: inlineHtml(item.tokens, file),
        text: plain(text),
        links: collectLinks(item.tokens, file),
      });
    });
  }
  return found;
}

function inheritSamePage(actions: Action[]): void {
  for (let i = 1; i < actions.length; i += 1) {
    const action = actions[i];
    if (action.links.length || !/\bSame page\b/.test(action.text)) continue;
    const previous = actions[i - 1];
    if (!previous.links.length) continue;
    action.links = previous.links.map((link) => ({ ...link, inherited: true }));
  }
}

function listMyths(tokens: Token[], file: string): Myth[] {
  const list = tokens.find((token) => token.type === 'list');
  if (!list || list.type !== 'list') return [];
  return list.items.map((item) => ({
    html: inlineHtml(item.tokens, file),
    text: plain(item.text ?? ''),
  }));
}

function choiceRoutes(tokens: Token[], file: string): { audience: string; directive: string; html: string; text: string }[] {
  const list = tokens.find((token) => token.type === 'list');
  if (!list || list.type !== 'list') return [];
  return list.items.map((item) => {
    const text = plain(item.text ?? '');
    const colon = text.indexOf(':');
    const audience = colon === -1 ? text : text.slice(0, colon).trim();
    const directive = colon === -1 ? '' : text.slice(colon + 1).trim();
    return { audience, directive, html: inlineHtml(item.tokens, file), text };
  });
}

function parsePath(doc: WikiDoc): PathModel {
  const tokens = lexFile(doc.file);
  const parts = h2Sections(tokens);
  const bindsPart = parts.find((part) => /what binds/i.test(part.heading));
  const ranking = parts.find((part) => /ranking/i.test(part.heading));
  const low = parts.find((part) => /low leverage/i.test(part.heading));
  const list = bindsPart?.tokens.find((token) => token.type === 'list' && token.ordered);
  const binds: Bottleneck[] = [];
  if (list && list.type === 'list') {
    list.items.forEach((item, index) => {
      const inline = item.tokens.flatMap((token) => (token.type === 'text' || token.type === 'paragraph' ? token.tokens ?? [] : []));
      const strong = inline.find((token) => token.type === 'strong');
      const title = strong && 'text' in strong ? strong.text.replace(/\.$/, '') : plain(item.text ?? '').split(/(?<=\.)\s+/)[0];
      const text = item.text ?? '';
      binds.push({
        n: index + 1,
        title,
        html: bodyAfterStrong(item.tokens, doc.file),
        text,
        links: collectLinks(item.tokens, doc.file),
        snippets: snippets(text),
        bar: buildBar(text),
      });
    });
  }
  return {
    pageHref: doc.href,
    updated: doc.updated,
    binds,
    rankingHeading: ranking?.heading ?? null,
    rankingHtml: ranking ? blockHtml(ranking.tokens, doc.file) : null,
    lowHeading: low?.heading ?? null,
    lowHtml: low ? blockHtml(low.tokens, doc.file) : null,
  };
}

function bodyAfterStrong(tokens: Token[], file: string): string {
  const blocks = tokens.map((token) => {
    if ((token.type === 'text' || token.type === 'paragraph') && token.tokens?.length) {
      const at = token.tokens.findIndex((child) => child.type === 'strong');
      if (at >= 0) return { ...token, tokens: trimStartToken(token.tokens.slice(at + 1)) };
    }
    return token;
  });
  return blockHtml(blocks, file);
}

function snippets(text: string): string[] {
  const patterns = [
    /[\d,]+\s*MW\(e\)\s*was connected/i,
    /[\d.]+\s*GW\(e\)\s*was retired/i,
    /\d+\s+launches in\s+\d{4}/i,
    /SpaceX\s+\d+/i,
  ];
  return patterns.flatMap((pattern) => {
    const match = text.match(pattern);
    return match ? [match[0]] : [];
  });
}

function buildBar(text: string): Bar | null {
  const match = text.match(/high case needs\s+([\d.]+)\s*GW of new capacity per year against a recent average of\s*([\d.]+)\s*GW\/year/i);
  if (!match) return null;
  return {
    high: Number(match[1]),
    recent: Number(match[2]),
    highLabel: `${match[1]} GW/year high case`,
    recentLabel: `${match[2]} GW/year recent average`,
  };
}

function parseApproaches(doc: WikiDoc): { groups: ApproachGroup[]; ledeHtml: string } {
  const tokens = lexFile(doc.file);
  const intro: Token[] = [];
  for (const token of tokens) {
    if (token.type === 'heading' && token.depth === 2) break;
    intro.push(token);
  }
  const groups: ApproachGroup[] = [];
  for (const part of h2Sections(tokens)) {
    const table = part.tokens.find((token) => token.type === 'table' && headerTexts(token).some((header) => /maturity/i.test(header)));
    if (!table || table.type !== 'table') continue;
    const headers = headerTexts(table).map((header) => header.toLowerCase());
    const nameAt = headers.findIndex((header) => header === 'cell' || header === 'name');
    const maturityAt = headers.findIndex((header) => header.includes('maturity'));
    const notesAt = headers.findIndex((header) => header.includes('note') || header.includes('page'));
    const before = part.tokens.slice(0, part.tokens.indexOf(table));
    groups.push({
      id: slugify(part.heading),
      title: part.heading,
      introHtml: blockHtml(before, doc.file),
      cells: table.rows.map((row) => {
        const maturityRaw = maturityAt >= 0 ? row[maturityAt].text : '';
        return {
          name: nameAt >= 0 ? row[nameAt].text : row[0].text,
          nameHtml: nameAt >= 0 ? cellHtml(row[nameAt], doc.file) : cellHtml(row[0], doc.file),
          maturityRaw,
          maturity: primaryMaturity(maturityRaw),
          notesHtml: notesAt >= 0 ? cellHtml(row[notesAt], doc.file) : '',
        };
      }),
    });
  }
  return { groups, ledeHtml: blockHtml(intro, doc.file) };
}

function primaryMaturity(raw: string): ApproachCell['maturity'] {
  const lower = raw.toLowerCase();
  let best: { at: number; name: ApproachCell['maturity'] } | null = null;
  for (const name of MATURITY) {
    const at = lower.indexOf(name);
    if (at >= 0 && (!best || at < best.at)) best = { at, name };
  }
  return best?.name ?? null;
}

function parseQuestions(doc: WikiDoc): Question[] {
  const tokens = lexFile(doc.file);
  const questions: Question[] = [];
  for (const part of h2Sections(tokens)) {
    const priority = part.heading.match(/^P\d/i)?.[0]?.toUpperCase();
    if (!priority) continue;
    const list = part.tokens.find((token) => token.type === 'list');
    if (!list || list.type !== 'list') continue;
    list.items.forEach((item, index) => {
      questions.push({
        id: `${priority.toLowerCase()}-${index + 1}`,
        priority,
        html: inlineHtml(item.tokens, doc.file),
        text: plain(item.text ?? ''),
        answered: hasDel(item.tokens),
      });
    });
  }
  return questions;
}

function hasDel(tokens: Token[] | undefined): boolean {
  if (!tokens) return false;
  for (const token of tokens) {
    if (token.type === 'del') return true;
    if ('tokens' in token && hasDel(token.tokens)) return true;
  }
  return false;
}

type Section = { heading: string; tokens: Token[] };

function h2Sections(tokens: Token[]): Section[] {
  const sections: Section[] = [];
  let current: Section | null = null;
  for (const token of tokens) {
    if (token.type === 'heading' && token.depth === 2) {
      current = { heading: token.text, tokens: [] };
      sections.push(current);
    } else if (current) current.tokens.push(token);
  }
  return sections;
}

function lexFile(file: string): Token[] {
  const parsed = frontMatter(fs.readFileSync(file, 'utf8'));
  return marked.lexer(parsed.content) as Token[];
}

function headerTexts(token: Token): string[] {
  if (token.type !== 'table') return [];
  return token.header.map((cell) => cell.text.trim());
}

function cellText(row: { text: string }[], index: number): string {
  if (index < 0 || !row[index]) return '';
  return row[index].text.trim();
}

function cellHtml(cell: { text: string; tokens: Token[] }, file: string): string {
  if (cell.tokens?.length) return inlineHtml(cell.tokens, file);
  return escapeHtml(cell.text ?? '');
}

function firstLink(tokens: Token[] | undefined, file: string): LinkRef | null {
  return collectLinks(tokens, file)[0] ?? null;
}

function collectLinks(tokens: Token[] | undefined, file: string, acc: LinkRef[] = []): LinkRef[] {
  if (!tokens) return acc;
  for (const token of tokens) {
    if (token.type === 'link') {
      const href = resolveHref(file, token.href);
      acc.push({
        href,
        label: token.text || token.href,
        external: /^https?:/i.test(token.href),
      });
    }
    if ('tokens' in token) collectLinks(token.tokens, file, acc);
    if ('items' in token && Array.isArray(token.items)) {
      for (const item of token.items) collectLinks(item.tokens, file, acc);
    }
  }
  return acc;
}

function trimStartToken(tokens: Token[]): Token[] {
  if (!tokens.length) return tokens;
  const [first, ...rest] = tokens;
  if (first.type === 'text' && !first.tokens?.length) {
    return [{ ...first, text: first.text.replace(/^\s+/, '') }, ...rest];
  }
  return tokens;
}

export function resolveHref(fromFile: string, href: string): string {
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || /^https?:/i.test(href)) return href;
  // Browsers skip spaces and control characters in a scheme, so look past them. Any other scheme goes nowhere.
  if (/^[a-z][a-z0-9+.-]*:/i.test(href.replace(/[\u0000-\u0020]/g, ''))) return '#';
  const hashAt = href.indexOf('#');
  const pathPart = hashAt === -1 ? href : href.slice(0, hashAt);
  const hash = hashAt === -1 ? '' : href.slice(hashAt);
  const absolute = path.normalize(path.join(path.dirname(fromFile), pathPart));
  const root = repoRoot();
  const rel = path.relative(root, absolute).split(path.sep).join('/');
  if (rel.startsWith('wiki/') || rel.startsWith('docs/')) {
    if (rel.endsWith('.md')) return hrefForRel(rel) + hash;
  }
  if (rel.startsWith('raw/') || rel.startsWith('archive/')) {
    const repo = findRepoUrl(root);
    if (repo) return `${repo}/blob/main/${rel}${hash}`;
  }
  return href;
}

export function sourceHref(source: string): string {
  if (/^https?:/i.test(source)) return source;
  const root = repoRoot();
  return resolveHref(path.join(root, 'README.md'), source.replace(/^\//, ''));
}

function blockHtml(tokens: Token[], file: string): string {
  let html = '';
  for (const token of tokens) {
    if (token.type === 'space') continue;
    if (token.type === 'heading') {
      html += `<h${token.depth} id="${slugify(token.text)}">${inlineHtml(token.tokens, file)}</h${token.depth}>`;
    } else if (token.type === 'paragraph') {
      html += `<p>${inlineHtml(token.tokens, file)}</p>`;
    } else if (token.type === 'list') {
      const tag = token.ordered ? 'ol' : 'ul';
      const start = token.ordered && token.start && token.start !== 1 ? ` start="${token.start}"` : '';
      const items = token.items
        .map((item) => `<li>${itemHtml(item.tokens, file)}</li>`)
        .join('');
      html += `<${tag}${start}>${items}</${tag}>`;
    } else if (token.type === 'blockquote') {
      html += `<blockquote>${blockHtml(token.tokens, file)}</blockquote>`;
    } else if (token.type === 'code') {
      html += `<pre><code>${escapeHtml(token.text)}</code></pre>`;
    } else if (token.type === 'hr') {
      html += '<hr />';
    } else if (token.type === 'table') {
      const head = token.header.map((cell) => `<th>${cellHtml(cell, file)}</th>`).join('');
      const body = token.rows
        .map((row) => `<tr>${row.map((cell) => `<td>${cellHtml(cell, file)}</td>`).join('')}</tr>`)
        .join('');
      html += `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
    } else if (token.type === 'html') {
      html += escapeHtml(token.text);
    } else if (token.type === 'text') {
      html += `<p>${inlineHtml(token.tokens?.length ? token.tokens : [token], file)}</p>`;
    }
  }
  return html;
}

function itemHtml(tokens: Token[], file: string): string {
  const blocked = tokens.some((token) =>
    ['paragraph', 'list', 'blockquote', 'code', 'table', 'heading'].includes(token.type),
  );
  if (!blocked) return inlineHtml(tokens, file);
  return blockHtml(tokens, file);
}

function inlineHtml(tokens: Token[] | undefined, file: string): string {
  if (!tokens) return '';
  let html = '';
  for (const token of tokens) {
    if (token.type === 'text' || token.type === 'escape') {
      html += token.tokens?.length ? inlineHtml(token.tokens, file) : escapeHtml(token.text ?? '');
    } else if (token.type === 'strong') {
      html += `<strong>${inlineHtml(token.tokens, file)}</strong>`;
    } else if (token.type === 'em') {
      html += `<em>${inlineHtml(token.tokens, file)}</em>`;
    } else if (token.type === 'del') {
      html += `<del>${inlineHtml(token.tokens, file)}</del>`;
    } else if (token.type === 'codespan') {
      html += `<code>${escapeHtml(token.text)}</code>`;
    } else if (token.type === 'br') {
      html += '<br />';
    } else if (token.type === 'link') {
      const href = resolveHref(file, token.href);
      const external = /^https?:/i.test(token.href);
      const attrs = external ? ' target="_blank" rel="noreferrer"' : '';
      const klass = external ? 'ext' : 'in';
      html += `<a class="${klass}" href="${escapeHtml(href)}"${attrs}>${inlineHtml(token.tokens, file)}</a>`;
    } else if (token.type === 'image') {
      html += escapeHtml(token.text ?? '');
    } else if ('tokens' in token && token.tokens) {
      html += inlineHtml(token.tokens, file);
    } else if ('text' in token && token.text) {
      html += escapeHtml(token.text);
    }
  }
  return html;
}

function asDate(value: unknown): string | null {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const year = value.getUTCFullYear();
    const month = String(value.getUTCMonth() + 1).padStart(2, '0');
    const day = String(value.getUTCDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  if (typeof value === 'string' && value.trim()) return value.trim();
  return null;
}

function asList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((item) => String(item));
  if (typeof value === 'string' && value.trim()) return [value.trim()];
  return [];
}

function plain(value: string): string {
  return value
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function clip(value: string, max: number): string {
  if (value.length <= max) return value;
  const cut = value.slice(0, max);
  const space = cut.lastIndexOf(' ');
  return `${(space > 40 ? cut.slice(0, space) : cut).trim()}…`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
