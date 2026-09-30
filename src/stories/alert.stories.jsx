import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
import { InfoIcon, AlertTriangle } from 'lucide-react'

export default {
  title: 'shadcn/Alert',
  parameters: {
    docs: {
      description: {
        component: `<a href="https://ui.shadcn.com/docs/components/base/alert">Alert - shadcn/ui</a>

**Superseded by Originals/Notice banner (2026-10-01).** The "visually noisy amber" Matt flagged below is exactly what got refined: \`NoticeBanner\` composes this same idea — icon, title, description — onto the \`--toast-*\` tint palette the Toast standard locked, instead of the border+plain-text treatment below. New inline alerts should use \`NoticeBanner\`, not this primitive directly; see its story for the full anatomy and the "Toast vs inline alert" guidance.

This page stays as the shadcn primitive reference (\`Alert\`/\`AlertTitle\`/\`AlertDescription\` are still real components other patterns may compose), and as a record of the feedback that drove the redesign:

**Jonathan:** Red = blocking error (action failed), amber = warning (partial success). Always say what failed + why + what to do, with a retry/fix action. Never "Something went wrong" alone.

**Matt:** Current implementation is serviceable and closely follows ShadCN conventions.

**Observations:** Warning / partial-success amber state feels visually noisy and could benefit from refinement. Not currently a priority for design investment.

**Roadmap:** Revisit alert severity hierarchy after broader system adoption. Validate color semantics against real product usage.`,
      },
    },
  },
}

export const Default = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <Alert>
        <InfoIcon />
        <AlertTitle>Default alert</AlertTitle>
        <AlertDescription>This is a default alert message.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <InfoIcon />
        <AlertTitle>Destructive alert</AlertTitle>
        <AlertDescription>Something went wrong. Check your network and <a href="#" className="underline">retry</a>.</AlertDescription>
      </Alert>
      <Alert className="border-amber-300 text-amber-800 [&>svg]:text-amber-600">
        <AlertTriangle />
        <AlertTitle>Import partially completed</AlertTitle>
        <AlertDescription>47 of 50 rows imported. 3 skipped (duplicate part numbers). <a href="#" className="underline">View errors</a></AlertDescription>
      </Alert>
    </div>
  ),
}
