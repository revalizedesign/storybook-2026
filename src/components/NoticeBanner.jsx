import { Button } from '@/components/ui/button'
import { Icon } from '@/components/Icon'
import { noticeTone } from '@/lib/notice-banner'
import { cn } from '@/lib/utils'

// The persistent inline alert — icon in a tinted circle | title + at most one body line | spacer |
// optional right-aligned actions. Ported from the Pricing prototype (C1C-6422, Global Pricebook),
// where it composes the same shape BannerCard already establishes (tinted icon square, flex-1 text
// block, actions pushed right) restated on four severity tones instead of BannerCard's one neutral
// setup-callout tone.
//
// TOAST vs NOTICEBANNER (item 7-ter, meeting follow-ups, 2026-09-29): both now share this exact tint
// palette (the --toast-* tokens — see lib/notice-banner.js), so the choice between them is never
// about how they look — it is about what they DO:
//   Toast        — floating, transient (auto-dismisses), confirms an event that already happened
//                  ("Save Currency succeeded"). See the Toast story for the reference implementation.
//   NoticeBanner — in-flow (pushes content, never floats), persistent (no auto-dismiss), states a
//                  CONDITION that needs attention or action, dismissible only via an explicit
//                  `onDismiss` X the caller opts into. It can carry buttons; a toast never does.

// THE SYSTEM'S OWN BUTTONS, not a new style. `outline` for the resolving action (an explicit
// background, no colour of its own — the banner's tint is what carries severity), `link` for a
// secondary/navigation action. Matt's brief asked for "secondary button with explicit surface
// background and no shadow": `outline` is the closest existing variant (same shape used everywhere
// else a dialog or banner needs a bordered action) and it is the ONE this repo's own button.jsx
// defines with `shadow-xs` baked in — a shadow-less outline would be a new variant, which the
// project rule (compose existing primitives, never invent a new one) rules out. Flagged, not
// silently changed.
// `tone` is destructured out on purpose: call sites pass it (matching NoticeBanner's own `tone`),
// and pulling it into a named destructured var (rather than letting it ride along in `...props`)
// is what keeps it off the DOM instead of leaking as an invalid button attribute.
// eslint-disable-next-line no-unused-vars
export const NoticeAction = ({ children, className, onClick, rank = 'primary', tone, ...props }) => (
  <Button
    size="sm"
    variant={rank === 'secondary' ? 'link' : 'outline'}
    className={cn(className)}
    onClick={onClick}
    {...props}
  >
    {children}
  </Button>
)

// ONE action slot, right-aligned and vertically centered — no per-item stack. A banner that needs
// more than one remedy names the one real fix and lets a "View details" link (rank="secondary")
// carry the rest, rather than growing a list inside the banner itself.
//
// `onDismiss`, optional: renders an X in the same tone as the icon, top-right, when the caller wants
// this banner to be closable. Toasts always have a close affordance; a NoticeBanner only gets one
// when the caller explicitly asks — most of the ones in this system state a condition that stays
// true until the underlying data changes, and hiding the banner does not fix that condition.
export const NoticeBanner = ({ actions, body, onDismiss, title, tone = 'warning' }) => {
  const style = noticeTone[tone] ?? noticeTone.warning
  return (
    <div className={cn('relative flex items-center gap-3 rounded-lg p-3', style.box)}>
      <span className={cn('flex size-8 shrink-0 items-center justify-center rounded-full', style.circle)}>
        <Icon name={style.icon} className="size-4" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className={cn('font-semibold', style.text)}>{title}</span>
        {/* ONE body line, truncated rather than wrapped — a banner that grows a second line as detail
            accumulates changes its own height, which is what actions/positioning above depend on
            staying fixed. */}
        {body && <span className={cn('truncate', style.text)}>{body}</span>}
      </span>
      {actions && (
        <span className="flex shrink-0 items-center gap-2 self-center">{actions}</span>
      )}
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onDismiss}
          className={cn(
            'flex size-6 shrink-0 items-center justify-center self-start rounded-full hover:bg-black/5',
            style.text,
          )}
        >
          <Icon name="X" className="size-4" />
        </button>
      )}
    </div>
  )
}
