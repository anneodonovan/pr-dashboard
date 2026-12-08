import type { Pr } from '../../server/types'

export function WeeklyStats({ prs, mergedThisWeekCount }: { prs: Pr[]; mergedThisWeekCount: number | null }) {
  const waitingForReview = prs.filter((pr) => pr.status === 'waiting-for-approval').length
  const waitingOnCi = prs.filter((pr) => !pr.isDraft && pr.ciStatus === 'pending').length
  const readyToMerge = prs.filter((pr) => pr.status === 'ready-to-merge').length

  const tiles = [
    { label: 'Waiting for review', count: waitingForReview, dot: 'bg-amber-400' },
    { label: 'Waiting on CI', count: waitingOnCi, dot: 'bg-sky-400' },
    { label: 'Ready to merge', count: readyToMerge, dot: 'bg-emerald-400' },
    { label: 'Merged in last 7 days', count: mergedThisWeekCount ?? '—', dot: 'bg-indigo-400' },
  ]

  return (
    <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-4 light:border-slate-200 light:bg-white/90">
      <h2 className="mb-3 text-xs font-medium uppercase tracking-wide text-slate-400 light:text-slate-600">This week</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="rounded-lg border border-slate-800/60 bg-slate-950/40 p-3 light:border-slate-200 light:bg-slate-50"
          >
            <div className="flex items-center gap-1.5">
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${tile.dot}`} />
              <span className="text-xs text-slate-500">{tile.label}</span>
            </div>
            <p className="mt-1 text-2xl font-semibold text-slate-100 light:text-slate-900">{tile.count}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
