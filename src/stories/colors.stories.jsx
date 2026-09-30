import { cn } from '@/lib/utils'

export default {
  title: 'Foundations/Colors',
  parameters: {
    docs: {
      description: {
        component:
          'Placeholder — current theme tokens (shadcn base-vega). Pending distillation into Revalize colorways. Semantic tokens map to `bg-*` / `text-*` utilities.',
      },
    },
  },
}

const tokens = [
  ['Background', 'bg-background', 'text-foreground', true],
  ['Foreground', 'bg-foreground', 'text-background'],
  ['Card', 'bg-card', 'text-card-foreground', true],
  ['Popover', 'bg-popover', 'text-popover-foreground', true],
  ['Primary', 'bg-primary', 'text-primary-foreground'],
  ['Secondary', 'bg-secondary', 'text-secondary-foreground'],
  ['Muted', 'bg-muted', 'text-muted-foreground'],
  ['Accent', 'bg-accent', 'text-accent-foreground'],
  ['Destructive', 'bg-destructive', 'text-white'],
  ['Border', 'bg-border', 'text-foreground'],
  ['Input', 'bg-input', 'text-foreground'],
  ['Ring', 'bg-ring', 'text-white'],
  ['Sidebar', 'bg-sidebar', 'text-sidebar-foreground', true],
  ['Sidebar primary', 'bg-sidebar-primary', 'text-sidebar-primary-foreground'],
  ['Sidebar accent', 'bg-sidebar-accent', 'text-sidebar-accent-foreground'],
]

const Grid = ({ children }) => (
  <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3">{children}</div>
)

export const Semantic = {
  render: () => (
    <Grid>
      {tokens.map(([name, bg, fg, border]) => (
        <div key={name} className={cn('flex h-20 flex-col justify-end rounded-lg p-2', bg, fg, border && 'border')}>
          <div className="text-xs font-medium">{name}</div>
          <div className="text-[10px] opacity-70">{bg}</div>
        </div>
      ))}
    </Grid>
  ),
}

// REAL TOKENS NOW, not arbitrary classes (2026-10-01). This used to point at bg-emerald-600/
// bg-amber-500/bg-blue-600 — placeholder classes with no CSS variable behind them, so a dev copying
// from here got a color with no name in the theme. The Global Pricebook prototype (C1C-6422) measured
// and shipped the real tokens in production use for months; they're ported back here as the actual
// --success/--warning/--info variables (badge fills) plus a SEPARATE --toast-* family (the toast/
// NoticeBanner surface — see the Toast and Notice banner stories for where each renders).
//
// THIS IS the c1c-admin color palette page (item 3-doc, meeting follow-ups, 2026-08-10; checkpoint
// 2026-10-01) — no separate page exists or is needed: badge unification (item 3) already shipped in
// an earlier batch, and this export is where its palette lives in Storybook, now with the toast
// family alongside it since both are C1C-6422/c1c-admin tokens.
export const InterimStatus = {
  render: () => (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        Status tokens, ported from the Pricing prototype (C1C-6422) where they were measured against
        production. Two families, never merged: badge fills (pale, dark text) vs. the toast/banner
        surface (its own Figma spec) — see each component's story for why.
      </p>
      <div className="flex flex-col gap-2">
        <h4 className="text-sm font-semibold">Badges — --success / --warning / --info</h4>
        <Grid>
          {[['Success', 'bg-success', 'text-success-foreground'], ['Warning', 'bg-warning', 'text-warning-foreground'], ['Info', 'bg-info', 'text-info-foreground'], ['Danger', 'bg-destructive', 'text-white']].map(([name, bg, fg]) => (
            <div key={name} className={cn('flex h-20 flex-col justify-end rounded-lg p-2', bg, fg)}>
              <div className="text-xs font-semibold">{name}</div>
              <div className="text-[10px] opacity-70">{bg}</div>
            </div>
          ))}
        </Grid>
      </div>
      <div className="flex flex-col gap-2">
        <h4 className="text-sm font-semibold">Toast / Notice banner — --toast-*</h4>
        <Grid>
          {[['Success', 'bg-toast-success', 'text-toast-success-foreground'], ['Info', 'bg-toast-info', 'text-toast-info-foreground'], ['Warning', 'bg-toast-warning', 'text-toast-warning-foreground'], ['Error', 'bg-toast-error', 'text-toast-error-foreground']].map(([name, bg, fg]) => (
            <div key={name} className={cn('flex h-20 flex-col justify-end rounded-lg border p-2', bg, fg)}>
              <div className="text-xs font-semibold">{name}</div>
              <div className="text-[10px] opacity-70">{bg}</div>
            </div>
          ))}
        </Grid>
      </div>
    </div>
  ),
}
