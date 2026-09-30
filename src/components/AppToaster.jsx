import { useSonner } from 'sonner'
import { Toaster as BaseToaster } from '@/components/ui/sonner'
import { Icon } from '@/components/Icon'
import { TOAST_TONES, VISIBLE_TOASTS } from '@/lib/toast'

// TOAST REFERENCE LOCKED (Luisa, meeting 2026-08-10): the standard is the Distributor prototype
// toast (C1C-6248). Ported here from the Pricing prototype (C1C-6422, Global Pricebook), which
// already matched Distributor near byte-for-byte — same tinted card, filled icon disc, bold title
// over a quieter description, top-center. Two deltas both prototypes agreed to add on top of that
// reference:
//   (a) the X close button — the reference lacks one.
//   (b) stacking: max 4 visible, then a grouped "+N more" counter — see GroupedCounter below.
//
// COMPOSED, not edited: ui/sonner.jsx stays untouched; this re-skins it from outside, the same way
// NoticeBanner composes BannerCard's shape rather than replacing it.
const Disc = ({ icon, tone }) => (
  <span
    className={`flex size-5 shrink-0 items-center justify-center rounded-full ${tone}`}
    aria-hidden="true"
  >
    <Icon name={icon} className="size-3" strokeWidth={3} />
  </span>
)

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
        closeButton
        icons={{
          success: <Disc icon="Check" tone="bg-toast-success-foreground text-toast-success" />,
          info: <Disc icon="Info" tone="bg-toast-info-foreground text-toast-info" />,
          warning: <Disc icon="TriangleAlert" tone="bg-toast-warning-foreground text-toast-warning" />,
          error: <Disc icon="X" tone="bg-toast-error-foreground text-toast-error" />,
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
            closeButton: '!left-auto !right-0 !text-current !border-current/30 hover:!bg-current/10',
            ...TOAST_TONES,
          },
        }}
        {...props}
      />
    </>
  )
}
