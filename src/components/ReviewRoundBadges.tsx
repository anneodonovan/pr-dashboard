import type { Pr } from '../../server/types'
import { AWAITING_RE_REVIEW_BADGE_CLASSNAME, RE_REVIEW_BADGE_CLASSNAME } from '../lib/labels'

/**
 * Badges for a PR's review history: how many rounds of changes have been
 * requested (shown from the second round on — the first is already visible
 * from the status column), and whether it's waiting on a re-review.
 */
export function ReviewRoundBadges({ pr }: { pr: Pr }) {
  return (
    <>
      {pr.reviewRound > 1 && (
        <span
          title={`Changes have been requested ${pr.reviewRound} times on this PR`}
          className={`rounded px-2 py-1 text-xs font-medium ${RE_REVIEW_BADGE_CLASSNAME}`}
        >
          Changes requested ×{pr.reviewRound}
        </span>
      )}
      {pr.awaitingReReview && (
        <span
          title="Changes were requested, and a commit or comment has landed since — GitHub just hasn't cleared the review yet"
          className={`rounded px-2 py-1 text-xs font-medium ${AWAITING_RE_REVIEW_BADGE_CLASSNAME}`}
        >
          Awaiting re-review
        </span>
      )}
    </>
  )
}
