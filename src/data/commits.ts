/** Commits per week for the last 52 weeks, oldest first, by project slug */
export interface Commits {
  /** The day the last week ends, as YYYY-MM-DD */
  until: string
  weeks: Record<string, number[]>
}
