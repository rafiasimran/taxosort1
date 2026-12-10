export const frameworks = {
  standard: { name: 'Standard L&D', fields: ['Domain', 'Category', 'Subcategory', 'Topic'] },
  blooms: {
    name: "Bloom's Taxonomy",
    fields: ['Cognitive level', 'Learning domain', 'Skill area', 'Proposed outcome'],
  },
  competency: {
    name: 'Skills & Competency',
    fields: ['Function', 'Competency', 'Skill', 'Proficiency'],
  },
} as const;
export type Framework = keyof typeof frameworks;
export type Confidence = 'high' | 'medium' | 'low';
export type Fields = [string, string, string, string];
export type Row = {
  id: number;
  title: string;
  fields: Fields;
  confidence: Confidence;
  review: 'pending' | 'approved' | 'error';
  source: 'local' | 'ai';
  framework: Framework;
};
export const domains = [
  'Enterprise Software',
  'Technology',
  'Data & Analytics',
  'Compliance & Legal',
  'Human Resources',
  'Leadership & Business',
  'Knowledge Management',
  'Unclassified',
] as const;
const rules: [RegExp, string, string, string, string][] = [
  [/\bsap\b/i, 'Enterprise Software', 'SAP', 'Enterprise systems', 'SAP applications'],
  [
    /security|phishing|zero trust/i,
    'Technology',
    'Security',
    'Security engineering',
    'Protect systems',
  ],
  [
    /machine learning|artificial intelligence|\bai\b/i,
    'Technology',
    'AI',
    'AI concepts',
    'Understand AI',
  ],
  [
    /python|javascript|java\b|programming|restful|microservices|docker/i,
    'Technology',
    'Development',
    'Software engineering',
    'Build software',
  ],
  [
    /excel|power bi|\bsql\b|analytics|data governance|data science/i,
    'Data & Analytics',
    'Analysis',
    'Data skills',
    'Interpret data',
  ],
  [
    /gdpr|privacy|compliance|esg/i,
    'Compliance & Legal',
    'Governance',
    'Compliance',
    'Apply policy',
  ],
  [
    /\bhr\b|onboarding|talent|bias|performance management/i,
    'Human Resources',
    'People operations',
    'Workforce skills',
    'Support employees',
  ],
  [
    /leadership|manager|teams|negotiation|communication|strategy|strategic/i,
    'Leadership & Business',
    'Professional skills',
    'Management',
    'Develop workplace skills',
  ],
  [
    /taxonomy|metadata|learning|\blms\b/i,
    'Knowledge Management',
    'Learning systems',
    'Content organization',
    'Organize content',
  ],
];
export function parseTitles(input: string, limit = 100): string[] {
  const titles = [
    ...new Map(
      input
        .split(/\r?\n/)
        .map((t) => t.trim())
        .filter(Boolean)
        .map((t) => [t.toLocaleLowerCase(), t]),
    ).values(),
  ];
  if (!titles.length || titles.length > limit || titles.some((t) => t.length > 300))
    throw Error('Enter 1–' + limit + ' unique titles, up to 300 characters each.');
  return titles;
}
export function isFramework(x: unknown): x is Framework {
  return typeof x === 'string' && Object.hasOwn(frameworks, x);
}
export function classify(title: string, framework: Framework, id: number): Row {
  const hits = rules.filter((r) => r[0].test(title)),
    r = hits[0];
  let fields: Fields = [
    'Unclassified',
    'Review required',
    'Insufficient title evidence',
    'Not inferred',
  ];
  if (r) {
    const [, a, b, c, d] = r;
    fields = [a, b, c, d];
    if (framework === 'blooms') {
      const level = /design|build|creat/i.test(title)
        ? 'Create'
        : /analy/i.test(title)
          ? 'Analyze'
          : /apply|using|implement/i.test(title)
            ? 'Apply'
            : /evaluat|review/i.test(title)
              ? 'Evaluate'
              : /intro|fundamental/i.test(title)
                ? 'Understand'
                : 'Not inferred';
      fields = [level, a, c, 'Proposed: ' + d];
    }
    if (framework === 'competency')
      fields = [a, b, c, /beginner|intro|fundamental/i.test(title) ? 'Foundation' : 'Not inferred'];
  }
  return {
    id,
    title,
    fields,
    confidence: hits.length === 1 ? 'medium' : 'low',
    review: 'pending',
    source: 'local',
    framework,
  };
}
export function validateAI(raw: unknown, titles: string[], fw: Framework): Row[] {
  if (!Array.isArray(raw) || raw.length !== titles.length) throw Error('Invalid row count');
  const byId = new Map<number, Row>();
  for (const v of raw) {
    if (
      !v ||
      typeof v !== 'object' ||
      !Number.isInteger(v.id) ||
      v.id < 0 ||
      v.id >= titles.length ||
      byId.has(v.id) ||
      !Array.isArray(v.fields) ||
      v.fields.length !== 4 ||
      !v.fields.every(
        (s: unknown) => typeof s === 'string' && s.trim().length > 0 && s.length <= 300,
      ) ||
      !['high', 'medium', 'low'].includes(v.confidence)
    )
      throw Error('Invalid model output');
    byId.set(v.id, {
      id: v.id,
      title: titles[v.id],
      fields: v.fields.map((s: string) => s.trim()) as Fields,
      confidence: v.confidence,
      review: 'pending',
      source: 'ai',
      framework: fw,
    });
  }
  return titles.map((_, i) => byId.get(i)!);
}
export function csvCell(v: unknown): string {
  let s = String(v ?? '');
  if (/^[\s\uFEFF]*[=+\-@]|^[\t\r\n]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
}
export function exportCSV(rows: Row[]): string {
  const f = rows[0]?.framework ?? 'standard';
  return [
    ['Title', ...frameworks[f].fields, 'Confidence', 'Review', 'Source'],
    ...rows.map((r) => [r.title, ...r.fields, r.confidence, r.review, r.source]),
  ]
    .map((r) => r.map(csvCell).join(','))
    .join('\r\n');
}
export const reference: { title: string; expected: string }[] = [
  { title: 'SAP S/4HANA finance fundamentals', expected: 'Enterprise Software' },
  { title: 'Zero trust infrastructure', expected: 'Technology' },
  { title: 'Python programming basics', expected: 'Technology' },
  { title: 'SQL for reporting', expected: 'Data & Analytics' },
  { title: 'GDPR compliance essentials', expected: 'Compliance & Legal' },
  { title: 'Employee onboarding', expected: 'Human Resources' },
  { title: 'Leadership communication', expected: 'Leadership & Business' },
  { title: 'LMS metadata design', expected: 'Knowledge Management' },
  { title: 'Introduction to machine learning', expected: 'Technology' },
  { title: 'Power BI visualization', expected: 'Data & Analytics' },
  { title: 'Talent management fundamentals', expected: 'Human Resources' },
  { title: 'Strategic negotiation', expected: 'Leadership & Business' },
  { title: 'Annual learning event', expected: 'Unclassified' },
  { title: 'Advanced mathematics', expected: 'Unclassified' },
  { title: 'SAP Analytics Cloud', expected: 'Enterprise Software' },
  { title: 'AI governance compliance', expected: 'Compliance & Legal' },
  { title: 'Privacy for HR professionals', expected: 'Compliance & Legal' },
  { title: 'Data governance and security', expected: 'Data & Analytics' },
];
export function benchmark() {
  const cases = reference.map((r, i) => ({
    ...r,
    actual: classify(r.title, 'standard', i).fields[0],
  }));
  const correct = cases.filter((r) => r.actual === r.expected).length;
  return {
    cases,
    correct,
    total: cases.length,
    accuracy: correct / cases.length,
    coverage: cases.filter((r) => r.actual !== 'Unclassified').length / cases.length,
  };
}
