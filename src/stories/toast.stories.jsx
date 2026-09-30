import { AppToaster } from '@/components/AppToaster'
import { Button } from '@/components/ui/button'
import { toast } from '@/lib/toast'

// TOAST — floating, transient. See the Notice banner story for the full "Toast vs NoticeBanner"
// comparison table; this page is the reference implementation the meeting locked (Distributor
// prototype, C1C-6248) with two deltas both prototypes agreed to add: an X close button, and
// stacking capped at 4 with a grouped "+N more" counter past that.
export default {
  title: 'Originals/Toast',
  parameters: {
    docs: {
      description: {
        component: `**Reference implementation: Distributor prototype (C1C-6248).** Composed from ui/sonner.jsx (untouched) via AppToaster, which re-skins sonner's default neutral popover card into one tinted card per severity — filled icon disc, bold title, quieter description below it, top-center, always. Shares the exact --toast-* tokens the Notice banner uses, so choosing between the two is a question of behaviour (transient vs persistent), never of colour.

Two deltas over the locked reference, agreed 2026-08-10:
- **X close button** — the reference itself has none; every toast here does.
- **Stacking** — max 4 cards visible at once, then a "+N more" counter appears above the stack.`,
      },
    },
  },
  decorators: [Story => <><Story /><AppToaster position="top-center" /></>],
}

const fire = (fn, title, body) => () => fn(title, { description: body })

export const Severities = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button onClick={fire(toast.success, 'Currency saved', 'CAD - Canadian Dollar ($) is now active.')}>
        Success
      </Button>
      <Button onClick={fire(toast.info, 'Scheduled for later', 'This pricebook activates on Jan 1, 2027.')}>
        Info
      </Button>
      <Button onClick={fire(toast.warning, 'Deactivate is not part of this prototype', undefined)}>
        Warning
      </Button>
      <Button onClick={fire(toast.error, 'Could not save', 'Check the required fields and try again.')}>
        Error
      </Button>
    </div>
  ),
}

export const Stacking = {
  parameters: {
    docs: {
      description: {
        story: 'Fire more than 4 and the rest collapse into a "+N more" counter above the stack, per the meeting\'s stacking rule.',
      },
    },
  },
  render: () => (
    <Button
      onClick={() => {
        for (let i = 1; i <= 6; i++) {
          toast.info(`Toast ${i}`, { description: 'One of six fired at once.' })
        }
      }}
    >
      Fire 6 toasts
    </Button>
  ),
}
