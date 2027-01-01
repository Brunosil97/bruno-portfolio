export const email = 'brunosilvinosilva@gmail.com'

export const contact = { label: email, href: `mailto:${email}` }

export const links = [
  { name: 'GitHub', href: 'https://github.com/Brunosil97' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/bruno-silvino-silva/' },
  { name: 'Medium', href: 'https://brunosilvinosilva.medium.com/' },
]

/** Career bars run from November 2020 to the month the site was built. */
const START = { year: 2020, month: 11 }
const since = (year: number, month: number) => (year - START.year) * 12 + (month - START.month)

interface Role {
  firm: string
  role: string
  from: [year: number, month: number]
  to?: [year: number, month: number]
  when: string
  colour: string
}

const roles: Role[] = [
  {
    firm: 'Simmons & Simmons',
    role: 'Senior Software Engineer',
    from: [2026, 1],
    when: 'Jan 2026 to now',
    colour: '#ff5a36',
  },
  {
    firm: 'Herbert Smith Freehills Kramer',
    role: 'Product Engineer, then Senior Software Engineer',
    from: [2023, 4],
    to: [2026, 1],
    when: 'Apr 2023 to Jan 2026',
    colour: '#4a55c9',
  },
  {
    firm: 'Herbert Smith Freehills Kramer',
    role: 'Consultant, via Sparta Global',
    from: [2022, 4],
    to: [2023, 4],
    when: 'Apr 2022 to Apr 2023',
    colour: '#8fc6e0',
  },
  {
    firm: 'Raymond James',
    role: 'Consultant, via Sparta Global',
    from: [2020, 11],
    to: [2022, 4],
    when: 'Nov 2020 to Apr 2022',
    colour: '#f5b82e',
  },
]

export function career(today = new Date()) {
  const total = since(today.getFullYear(), today.getMonth() + 1) + 1
  return roles.map((r) => {
    const start = since(...r.from)
    const end = r.to ? since(...r.to) : total
    return { ...r, left: (start / total) * 100, width: ((end - start) / total) * 100 }
  })
}

const medium = 'https://medium.com/brunosilvinosilva/'
export const posts = [
  {
    title: 'Why move from Vuex to Pinia for state management?',
    date: 'March 2025',
    href: medium + 'why-move-from-vuex-to-pinia-for-state-management-cffeb35528c6',
  },
  {
    title: 'Storybook and Chromatic: empowering UI excellence',
    date: 'July 2023',
    href: medium + 'storybook-and-chromatic-empowering-ui-excellence-14c432e71718',
  },
  {
    title: 'A beginner’s guide to artificial intelligence',
    date: 'April 2023',
    href: medium + 'a-beginners-guide-to-artificial-intelligence-5b8196b87b52',
  },
  {
    title: 'From the dramatic arts to the tech industry',
    date: 'March 2021',
    href: medium + 'from-the-dramatic-arts-to-the-tech-industry-9984b59d67dd',
  },
]
