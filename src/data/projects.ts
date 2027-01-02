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
    line: 'An iPhone app for planning nights at the pub, and free tools for the pubs. I run the whole thing.',
    href: '/projects/pubmates/',
    bg: '#f49e0b',
    ink: '#1a1206',
  },
  {
    slug: 'drinks-data',
    name: 'Drinks data',
    line: 'How pubmates knows what’s on tap in about 2,800 places.',
    href: '/projects/drinks-data/',
    bg: '#5a1230',
    ink: '#ffe3da',
  },
  {
    slug: 'the-goose',
    name: 'The Goose',
    line: 'The website for a busy Fulham pub, where old events take themselves down.',
    href: '/projects/the-goose/',
    bg: '#1d5f93',
    ink: '#fff6e6',
  },
  {
    slug: 'whos-better',
    name: 'Who’s Better?',
    line: 'A leaderboard for four friends who play Marvel Rivals and couldn’t agree.',
    href: '/projects/whos-better/',
    bg: '#101318',
    ink: '#ffffff',
  },
  {
    slug: 'the-elm',
    name: 'The Elm',
    line: 'One page and one enquiry form, for a Fulham local.',
    href: '/projects/the-elm/',
    bg: '#1e3a2b',
    ink: '#f4ead4',
  },
  {
    slug: 'heiko-education',
    name: 'Heiko Education',
    line: 'A journal for a CBD brand, and the place its Facebook ads send people.',
    href: '/projects/heiko-education/',
    bg: '#f6c9c2',
    ink: '#3a1210',
  },
]

export interface Work extends Project {
  /** Bruno's part in it */
  part: string
  built: string
  when: string
}

const paper = { bg: '#dde3e5', ink: '#12181b' }

/** Work at Simmons & Simmons, newest first */
export const work: Work[] = [
  {
    slug: 'pitch-platform',
    name: 'Pitch and proposal platform',
    part: 'Leading it',
    line: 'AI jobs that run for a long time and can pick up where they stopped.',
    built: 'Python, FastAPI, Pydantic AI, Vue',
    when: 'Since October',
    href: '/work/pitch-platform/',
    ...paper,
  },
  {
    slug: 'litigation-platform',
    name: 'Litigation platform',
    part: 'Full stack, in a team',
    line: 'Workflows that wait for a lawyer, and answers that open their source.',
    built: 'Python, Temporal, Svelte',
    when: 'Since July',
    href: '/work/litigation-platform/',
    ...paper,
  },
  {
    slug: 'percy',
    name: 'Percy',
    part: 'Mainly front end, in a team',
    line: 'The firm’s AI assistant, and the table for questioning many documents at once.',
    built: 'React, TypeScript, FastAPI',
    when: 'January to July',
    href: '/work/percy/',
    ...paper,
  },
]

/** The order "Next project" follows, looping back to the start */
const order: (Project | Work)[] = [...projects, ...work]

export function nextAfter(slug: string) {
  return order[(order.findIndex((p) => p.slug === slug) + 1) % order.length]!
}

export function find(slug: string) {
  const project = order.find((p) => p.slug === slug)
  if (!project) throw new Error(`Unknown project: ${slug}`)
  return project
}
