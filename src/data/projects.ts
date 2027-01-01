export interface Project {
  slug: string
  name: string
  /** One line for the home page */
  line: string
  href: string
  bg: string
  ink: string
}

export const projects: Project[] = [
  {
    slug: 'pubmates',
    name: 'pubmates',
    line: 'One app for the people in the pub, and the people who run it. Designed, built and run solo.',
    href: '/projects/pubmates/',
    bg: '#f49e0b',
    ink: '#1a1206',
  },
  {
    slug: 'drinks-data',
    name: 'Drinks data',
    line: 'The data engineering behind pubmates.',
    href: '/projects/drinks-data/',
    bg: '#5a1230',
    ink: '#ffe3da',
  },
  {
    slug: 'the-goose',
    name: 'The Goose',
    line: 'A busy pub’s whole calendar, on a site that tidies up after itself.',
    href: '/projects/the-goose/',
    bg: '#1d5f93',
    ink: '#fff6e6',
  },
  {
    slug: 'whos-better',
    name: 'Who’s Better?',
    line: 'A Marvel Rivals leaderboard that settles arguments between friends with real match data.',
    href: '/projects/whos-better/',
    bg: '#101318',
    ink: '#ffffff',
  },
  {
    slug: 'the-elm',
    name: 'The Elm',
    line: 'A one-page site that turns visitors into enquiries.',
    href: '/projects/the-elm/',
    bg: '#1e3a2b',
    ink: '#f4ead4',
  },
  {
    slug: 'heiko-education',
    name: 'Heiko Education',
    line: 'A journal that gives a CBD brand room to explain itself.',
    href: '/projects/heiko-education/',
    bg: '#f6c9c2',
    ink: '#3a1210',
  },
]

export interface Work extends Project {
  role: string
  when: string
  /** Shorter name for links */
  short: string
}

/** In the order they happened */
export const work: Work[] = [
  {
    slug: 'percy',
    name: 'Percy',
    short: 'Percy',
    role: 'Built in a team, mainly front end',
    line: 'The firm’s AI assistant. Streaming answers, live citations and many documents in one table.',
    when: 'January to July',
    href: '/work/percy/',
    bg: '#4a2fbd',
    ink: '#efeaff',
  },
  {
    slug: 'litigation-platform',
    name: 'AI-supported litigation platform',
    short: 'Litigation platform',
    role: 'Built in a team, full stack',
    line: 'Temporal workflows and two model providers. AI reads and drafts, and lawyers have the final say.',
    when: 'From July',
    href: '/work/litigation-platform/',
    bg: '#0b4f4a',
    ink: '#e2f6ec',
  },
  {
    slug: 'pitch-platform',
    name: 'AI pitch and proposal platform',
    short: 'Pitch platform',
    role: 'Led end to end, proof of concept',
    line: 'Agents whose long jobs survive failure, and facts the model can’t invent.',
    when: 'From October',
    href: '/work/pitch-platform/',
    bg: '#d3ec4b',
    ink: '#171c02',
  },
]

/** The order "Next project" follows, looping back to the start */
const order: (Project | Work)[] = [...projects, ...[...work].reverse()]

export function nextAfter(slug: string) {
  const next = order[(order.findIndex((p) => p.slug === slug) + 1) % order.length]
  return { ...next, name: 'short' in next ? next.short : next.name }
}

export function find(slug: string) {
  const project = order.find((p) => p.slug === slug)
  if (!project) throw new Error(`Unknown project: ${slug}`)
  return project
}
