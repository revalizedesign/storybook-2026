import { NoticeAction, NoticeBanner } from '@/components/NoticeBanner'

export default {
  title: 'Originals/Notice banner',
  parameters: {
    docs: {
      description: {
        component: `The persistent inline alert. Four severities — info, success, warning, error — sharing the exact tint palette the Toast standard locked on the Distributor prototype (C1C-6248): same bg tints, same dark-stop text tones, same icon set. Anatomy is fixed for every variant: icon in a small tinted circle, then a text block (title in \`font-semibold\`, at most one body line), a spacer, then optional actions right-aligned.

**Toast vs NoticeBanner — how to choose:**

| | Toast | NoticeBanner |
|---|---|---|
| Placement | Floating, fixed position | In-flow — pushes the content around it |
| Lifetime | Transient — auto-dismisses | Persistent — no auto-dismiss |
| Use for | Confirming an event that already happened ("Currency saved") | Stating a condition that needs attention or an action, until it's resolved |
| Dismiss | Auto-dismisses (swipe to dismiss sooner); never has an X | Closable only if the caller passes \`onDismiss\` |
| Actions | Never | Optional — one action slot, right-aligned |

Reference implementations: **Toast** — the Distributor prototype (C1C-6248), see the Toast story. **NoticeBanner actions** — the Global Pricebook prototype (C1C-6422), where \`NoticeAction\` composes the same \`outline\`/\`link\` button pair every dialog and page header already uses, rather than inventing a third button style.

**Matt's brief called for "secondary button, explicit surface background, no shadow" for the resolving action.** The closest existing variant is \`outline\` (used here) — this repo's own \`button.jsx\` bakes \`shadow-xs\` into that variant everywhere it's used, so a shadow-less outline would be a new button style, which the project composes-don't-invent rule doesn't allow. Flagged rather than silently built.`,
      },
    },
  },
}

export const AllSeverities = {
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-3">
      <NoticeBanner tone="info" title="Window narrowed by members" body="Priced for every member from Jan 1, 2026 to Jun 30, 2027." />
      <NoticeBanner tone="success" title="Import complete" body="47 of 50 rows imported successfully." />
      <NoticeBanner tone="warning" title="No quote currencies are enabled" body="This book can be saved, but it cannot be quoted until one is enabled." />
      <NoticeBanner tone="danger" title="Inactive — US Dealer Price Book expired" body="Replace the expired member, or give it new effective dates." />
    </div>
  ),
}

export const WithActions = {
  parameters: {
    docs: {
      description: {
        story: 'One action slot, right-aligned. `rank="primary"` (default) resolves the condition — `outline`. `rank="secondary"` is a link — for navigation to more detail, never a second resolving action.',
      },
    },
  },
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-3">
      <NoticeBanner
        tone="warning"
        title="No access configured"
        body="No User Groups have been given access to this Price Book"
        actions={<NoticeAction>Manage User Groups</NoticeAction>}
      />
      <NoticeBanner
        tone="danger"
        title="3 currencies not quotable"
        body="GBP, JPY, CHF — no conversion factors. Manage them in Conversion Factors."
        actions={<NoticeAction rank="secondary">View details</NoticeAction>}
      />
    </div>
  ),
}

export const Dismissible = {
  parameters: {
    docs: {
      description: {
        story: '`onDismiss` is optional — most NoticeBanners in this system state a condition that stays true until the underlying data changes, so hiding the banner would not resolve it. Pass `onDismiss` only when dismissing is itself a valid resolution (e.g. an informational notice the user has acknowledged).',
      },
    },
  },
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-3">
      <NoticeBanner
        tone="info"
        title="New: bulk import"
        body="You can now import prices for up to 500 products at once."
        onDismiss={() => {}}
      />
    </div>
  ),
}
