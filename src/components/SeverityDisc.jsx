import { Icon } from '@/components/Icon'

// The severity icon the Toast and the Notice banner both draw: a filled circle in the tone's foreground colour
// with a glyph knocked out in the card's own tint, 20x20. One component so the two surfaces cannot drift apart
// (item 7-ter: same skin, different behaviour). Ported from the Pricing prototype (C1C-6422), where it is
// `src/components/SeverityDisc.jsx`.
//
// BARE glyphs, not the Circle* variants: the disc already draws the circle, so `CircleCheck` inside it would
// render as a ring around a ring. The triangle keeps its outline: a warning sign IS a triangle.
const TONES = {
  success: { icon: 'Check', className: 'bg-toast-success-foreground text-toast-success' },
  info: { icon: 'Info', className: 'bg-toast-info-foreground text-toast-info' },
  warning: { icon: 'TriangleAlert', className: 'bg-toast-warning-foreground text-toast-warning' },
  error: { icon: 'X', className: 'bg-toast-error-foreground text-toast-error' },
}

export const SeverityDisc = ({ tone }) => {
  const { className, icon } = TONES[tone] ?? TONES.info
  return (
    <span className={`flex size-5 shrink-0 items-center justify-center rounded-full ${className}`} aria-hidden="true">
      <Icon name={icon} className="size-3" strokeWidth={3} />
    </span>
  )
}
