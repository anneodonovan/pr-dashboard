import type { Pr } from '../../server/types'
import { DAY_MS } from '../../server/time'
import type { SuggestionReasonKind } from './labels'

export interface SuggestionReason {
  kind: SuggestionReasonKind
  label: string
}

export interface PrSuggestion {
  pr: Pr
  score: number
  reasons: SuggestionReason[]
}

const STALE_THRESHOLD_DAYS = 3

function scorePr(pr: Pr, isDismissed: (url: string) => boolean): { score: number; reasons: SuggestionReason[] } {
  let score = 0
  const reasons: SuggestionReason[] = []

  const activeUnaddressed = pr.unaddressedThreads.filter((t) => !isDismissed(t.url))
  if (activeUnaddressed.length > 0) {
    const n = activeUnaddressed.length
    score += 40 + Math.min(n, 5) * 4
    reasons.push({ kind: 'unaddressed', label: `${n} unaddressed comment${n > 1 ? 's' : ''}` })
  }

  if (pr.ciStatus === 'failure') {
    score += 35
    reasons.push({ kind: 'ci-failing', label: 'CI failing' })
  }

  if (pr.staleness === 'conflicts') {
    score += 30
    reasons.push({ kind: 'conflicts', label: 'Merge conflicts' })
  } else if (pr.staleness === 'needs-rebase') {
    score += 18
    reasons.push({ kind: 'needs-rebase', label: 'Needs rebase' })
  }

  if (pr.status === 'ready-to-merge') {
    score += 25
    reasons.push({ kind: 'ready-to-merge', label: 'Ready to merge' })
  }

  const daysSinceUpdate = (Date.now() - new Date(pr.updatedAt).getTime()) / DAY_MS
  if (daysSinceUpdate >= STALE_THRESHOLD_DAYS) {
    score += Math.min(daysSinceUpdate * 2, 20)
    reasons.push({ kind: 'stale', label: `No activity in ${Math.floor(daysSinceUpdate)}d` })
  }

  return { score, reasons }
}

/** Ranks open PRs by how worth checking they are right now, most urgent first. */
export function suggestPrs(prs: Pr[], isDismissed: (url: string) => boolean, limit = 5): PrSuggestion[] {
  return prs
    .map((pr) => ({ pr, ...scorePr(pr, isDismissed) }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}
