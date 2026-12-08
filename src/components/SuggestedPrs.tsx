import type { Pr } from '../../server/types'
import { SUGGESTION_REASON_CHIP } from '../lib/labels'
import { suggestPrs } from '../lib/suggestPrs'

export function SuggestedPrs({
  prs,
  onSelect,
  isDismissed,
}: {
  prs: Pr[]
  onSelect: (pr: Pr) => void
  isDismissed: (url: string) => boolean
}) {
  const suggestions = suggestPrs(prs, isDismissed)

  return (
    <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-4 light:border-slate-200 light:bg-white/90">
      <h2 className="mb-3 text-xs font-medium uppercase tracking-wide text-slate-400 light:text-slate-600">
        Suggested PRs to look at
      </h2>
      {suggestions.length === 0 ? (
        <p className="text-sm text-slate-500">Nothing urgent — nice work.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {suggestions.map(({ pr, reasons }) => (
            <li key={`${pr.repo}-${pr.number}`}>
              <button
                onClick={() => onSelect(pr)}
                className="flex w-full flex-col gap-1.5 rounded-lg border border-slate-800/60 bg-slate-950/40 p-2.5 text-left transition-colors hover:border-slate-600 light:border-slate-200 light:bg-slate-50 light:hover:border-slate-300"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="truncate text-sm font-medium text-slate-100 light:text-slate-900">{pr.title}</span>
                  <span className="shrink-0 text-xs text-slate-500">
                    {pr.repo.split('/')[1]} #{pr.number}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {reasons.map((reason) => (
                    <span
                      key={reason.kind}
                      className={`rounded px-1.5 py-0.5 text-xs font-medium ${SUGGESTION_REASON_CHIP[reason.kind]}`}
                    >
                      {reason.label}
                    </span>
                  ))}
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
