import type { Commits } from '../../src/data/commits'

/**
 * Weekly commit counts for the chart on the home page.
 *
 * Needs two environment variables in Netlify:
 * - GITHUB_TOKEN: a fine-grained token with read-only "Metadata" access. It can't read code.
 * - GITHUB_REPOS: which repositories make up each project, as JSON: {"slug": ["repo", "repo"]}
 *
 * Without them, or if GitHub fails, the page keeps the numbers it was built with.
 */
const owner = 'Brunosil97'

async function weekly(repo: string, token: string): Promise<number[]> {
  // GitHub answers 202 while it works the numbers out, so ask again shortly after
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/stats/participation`, {
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'User-Agent': 'portfolio',
      },
      signal: AbortSignal.timeout(4000),
    })
    if (res.status === 200) {
      const data = (await res.json()) as { owner?: number[] }
      if (data.owner?.length === 52) return data.owner
      throw new Error('Unexpected answer from GitHub')
    }
    if (res.status !== 202) throw new Error(`GitHub answered ${res.status} for ${repo}`)
    await new Promise((resolve) => setTimeout(resolve, 1200))
  }
  throw new Error(`GitHub is still counting ${repo}`)
}

/** For the log: what kind of token this is and how much it can see, never the token itself */
async function describe(token: string): Promise<string> {
  const kind = token.startsWith('github_pat_')
    ? 'fine-grained'
    : token.startsWith('ghp_')
      ? 'classic'
      : 'unrecognised'
  try {
    const res = await fetch(
      'https://api.github.com/user/repos?visibility=private&affiliation=owner&per_page=100',
      {
        headers: { Authorization: `Bearer ${token}`, 'User-Agent': 'portfolio' },
        signal: AbortSignal.timeout(3000),
      },
    )
    const list = res.ok ? ((await res.json()) as unknown[]).length : 'unknown'
    const expires = res.headers.get('github-authentication-token-expiration') ?? 'not given'
    return `Token: ${kind}, private repositories it can see: ${list}, expires: ${expires}`
  } catch {
    return `Token: ${kind}`
  }
}

/** Nothing to show, and nothing worth keeping */
const empty = (status: number) =>
  new Response(null, { status, headers: { 'Cache-Control': 'no-store' } })

export default async () => {
  const { GITHUB_TOKEN: token, GITHUB_REPOS: repos } = process.env
  if (!token || !repos) {
    console.warn(`${token ? 'GITHUB_REPOS' : 'GITHUB_TOKEN'} isn't set`)
    return empty(204)
  }

  try {
    const projects = Object.entries(JSON.parse(repos) as Record<string, string[]>)
    const names = projects.flatMap(([, list]) => list)
    const answers = await Promise.allSettled(names.map((name) => weekly(name, token)))
    const failed = answers.flatMap((a) => (a.status === 'rejected' ? [String(a.reason)] : []))
    if (failed.length) throw new Error(failed.join('. '))

    const counts = new Map(
      names.map((name, i) => [name, (answers[i] as PromiseFulfilledResult<number[]>).value]),
    )
    const weeks = projects.map(([slug, list]) => [
      slug,
      Array.from({ length: 52 }, (_, i) => list.reduce((sum, n) => sum + counts.get(n)![i]!, 0)),
    ])
    const body: Commits = {
      until: new Date().toISOString().slice(0, 10),
      weeks: Object.fromEntries(weeks),
    }
    return Response.json(body, {
      headers: {
        'Cache-Control': 'public, max-age=0, must-revalidate',
        'Netlify-CDN-Cache-Control':
          'public, durable, max-age=21600, stale-while-revalidate=604800',
      },
    })
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'Could not read GitHub')
    console.error(await describe(token))
    return empty(503)
  }
}

export const config = { path: '/api/commits' }
