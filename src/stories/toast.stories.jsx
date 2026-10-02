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

const startJob = (name, { fail = false } = {}) => {
  const id = `export-${Date.now()}`
  toast.loading(`Export started — ${name}`, {
    closeButton: false,
    description: 'This can take a few minutes.',
    duration: Infinity,
    id,
  })
  setTimeout(() => toast.loading(`Exporting ${name}…`, {
    action: { label: 'View progress', onClick: event => event.preventDefault() },
    closeButton: false,
    description: 'Preparing your XLSX file.',
    duration: Infinity,
    id,
  }), 2500)
  setTimeout(() => {
    if (fail) {
      toast.error('Export failed — the source data is out of date', {
        action: { label: 'View details', onClick: event => event.preventDefault() },
        closeButton: true,
        description: undefined,
        duration: Infinity,
        id,
      })
      return
    }
    toast.success(`Export ready — ${name}.xlsx`, {
      action: { label: 'Download', onClick: event => { event.preventDefault(); toast.success('Downloaded', { action: undefined, closeButton: false, duration: 1800, id }) } },
      closeButton: true,
      description: undefined,
      duration: Infinity,
      id,
    })
  }, 6000)
}

export const EvolvingToast = {
  name: 'Evolving toast (async jobs)',
  parameters: {
    docs: {
      description: {
        story: `**One toast per job, updated in place.** An async job (an export, an import, a publish) is a single toast addressed by a stable id. Every state calls \`toast.loading\`, \`toast.success\` or \`toast.error\` with the **same id**, which mutates the toast instead of stacking a second one. Sonner merges the new data into the old toast, so each call restates every field it cares about (description, action, close button) rather than relying on what the previous state left behind.

\`\`\`js
const id = \`export-\${jobId}\`

toast.loading('Export started — Pricebooks', { closeButton: false, description: 'This can take a few minutes.', duration: Infinity, id })

toast.loading('Exporting Pricebooks…', { action: { label: 'View progress', onClick: openJobDashboard }, closeButton: false, description: 'Preparing your XLSX file.', duration: Infinity, id })

toast.success('Export ready — Pricebooks.xlsx', { action: { label: 'Download', onClick: download }, closeButton: true, description: undefined, duration: Infinity, id })
\`\`\`

Rules the pattern depends on:
- The spinner stays indeterminate. A percentage never appears in the toast; determinate progress lives only on the Job Dashboard row.
- Ready persists (\`duration: Infinity\`) until the file is downloaded or the toast is dismissed with the X. Dismissing loses nothing, because the dashboard still offers the file.
- Downloading from the toast mutates it to "Downloaded" and closes it after about 1.8 seconds. Downloading from the dashboard closes the toast, so there is never a stale Download offer.
- A failure mutates the same toast to the error skin with a link to the dashboard row that carries the full message.
- Parallel jobs are parallel toasts, one id each, under the existing stacking limit.

Implemented in the Pricing prototype at \`src/lib/export-flow.js\`.`,
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button onClick={() => startJob('Pricebooks')}>Start an export</Button>
      <Button onClick={() => startJob('Pricebooks', { fail: true })} variant="outline">Start a failing export</Button>
    </div>
  ),
}
