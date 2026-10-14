import { useSonner } from 'sonner'
import { Toaster as BaseToaster } from '@/components/ui/sonner'
import { Icon } from '@/components/Icon'
import { SeverityDisc } from '@/components/SeverityDisc'
import { TOAST_DURATION_MS, TOAST_TONES, VISIBLE_TOASTS } from '@/lib/toast'

// TOAST REFERENCE LOCKED (Luisa, meeting 2026-08-10): the standard is the Distributor prototype
// toast (C1C-6248). Ported here from the Pricing prototype (C1C-6422, Global Pricebook), which
// already matched Distributor near byte-for-byte — same tinted card, filled icon disc, bold title
// over a quieter description, top-center. Deltas this app adds on top of that reference:
//   (a) NO close button on any toast (Jonathan, 2026-10-14; the 2026-08-10 meeting asked for an X, and it was
//       dropped). A toast leaves by its own duration or by swiping; dismissing never cancels what it reports.
//   (b) stacking: max 4 visible, then a grouped "+N more" counter — see GroupedCounter below.
//
// COMPOSED, not edited: ui/sonner.jsx stays untouched; this re-skins it from outside, the same way
// NoticeBanner composes BannerCard's shape rather than replacing it.
// "N more" — sonner's own `visibleToasts` prop already stops rendering cards past the 4th; this is
// the piece sonner does not provide — a pill saying how many are waiting behind them. `useSonner()`
// is sonner's own public reactive hook onto the live queue. Muted/neutral rather than tinted to any
// one severity, since the queue behind it is a mix of tones by the time 5+ have piled up.
const GroupedCounter = () => {
  const { toasts } = useSonner()
  const hidden = toasts.length - VISIBLE_TOASTS
  if (hidden <= 0) return null
  return (
    <div
      className="pointer-events-none fixed top-1 left-1/2 z-[100] -translate-x-1/2 rounded-full border border-border bg-popover px-3 py-0.5 font-semibold text-muted-foreground shadow-sm"
      role="status"
    >
      +{hidden} more
    </div>
  )
}

export function AppToaster(props) {
  return (
    <>
      <GroupedCounter />
      <BaseToaster
        visibleToasts={VISIBLE_TOASTS}
        closeButton={false}
        duration={TOAST_DURATION_MS.default}
        icons={{
          success: <SeverityDisc tone="success" />,
          info: <SeverityDisc tone="info" />,
          warning: <SeverityDisc tone="warning" />,
          error: <SeverityDisc tone="error" />,
          loading: <Icon name="Loader2" className="size-5 shrink-0 animate-spin text-muted-foreground" />,
        }}
        toastOptions={{
          classNames: {
            toast: 'cn-toast !w-[356px] !items-center !gap-3 !p-4 !rounded-[10px] !shadow-[0_2px_8px_0_rgba(0,0,0,0.08)]',
            title: '!font-semibold',
            // `!text-current` — see the Pricing prototype's own AppToaster.jsx for the Chrome/Edge
            // contrast bug this fixes (sonner hardcodes a grey #3f3f3f on [data-description]).
            description: '!text-current !opacity-90',
            icon: '!m-0',
            ...TOAST_TONES,
          },
        }}
        {...props}
      />
    </>
  )
}
