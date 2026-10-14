import { AppToaster } from '@/components/AppToaster'
import { Icon } from '@/components/Icon'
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
- **X close button** — the reference itself has none; every toast here does, including the in-progress states of an evolving job. Dismissing a toast never cancels what it reports.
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

// In-progress states are a NEUTRAL toast with a spinner icon, not `toast.loading`: sonner never draws the X on a
// loading-type toast, and the dismissal contract needs an X in every state.
const spinner = <Icon name="Loader2" className="size-4 animate-spin" />
const startJob = (name, { fail = false } = {}) => {
  const id = `export-${Date.now()}`
  toast(`Export started — ${name}`, {
    closeButton: true,
    description: 'This can take a few minutes.',
    duration: Infinity,
    icon: spinner,
    id,
  })
  setTimeout(() => toast(`Exporting ${name}…`, {
    action: { label: 'View progress', onClick: event => event.preventDefault() },
    closeButton: true,
    description: 'Preparing your XLSX file.',
    duration: Infinity,
    icon: spinner,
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
      action: { label: 'Download', onClick: event => { event.preventDefault(); toast.success('Downloaded', { action: undefined, closeButton: true, duration: 1800, id }) } },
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
        story: `**One toast per job, updated in place.** An async job (an export, an import, a publish) is a single toast addressed by a stable id. Every state calls \`toast\` (a neutral toast with a spinner icon while the job runs), \`toast.success\` or \`toast.error\` with the **same id**, which mutates the toast instead of stacking a second one. Sonner merges the new data into the old toast, so each call restates every field it cares about (description, action, close button) rather than relying on what the previous state left behind.

\`\`\`js
const id = \`export-\${jobId}\`

toast('Export started — Pricebooks', { closeButton: true, description: 'This can take a few minutes.', duration: Infinity, icon: spinner, id })

toast('Exporting Pricebooks…', { action: { label: 'View progress', onClick: openJobDashboard }, closeButton: true, description: 'Preparing your XLSX file.', duration: Infinity, icon: spinner, id })

toast.success('Export ready — Pricebooks.xlsx', { action: { label: 'Download', onClick: download }, closeButton: true, description: undefined, duration: Infinity, id })
\`\`\`

Rules the pattern depends on:
- The spinner stays indeterminate. A percentage never appears in the toast; determinate progress lives only on the Job Dashboard row.
- **An X in every state.** Dismissing never cancels the job, it only hides the toast. A dismissed job keeps running, and when it reaches Ready or Failed its toast re-appears in that state with its action (early states never re-surface a dismissed toast). The dashboard row always offers the file.
- Ready persists (\`duration: Infinity\`) until the file is downloaded or the toast is dismissed with the X.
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
