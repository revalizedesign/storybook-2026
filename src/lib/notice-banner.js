// Shared tone map for NoticeBanner.jsx — split out so that file can stay component-only (fast
// refresh requires a file to export only components).
//
// Icon, tint and text colour per severity. The circle is the icon's own tint, one step stronger than
// the box, so the icon reads as a badge rather than as a loose glyph on a coloured field.
//
// FOUR SEVERITIES, SHARING THE TOAST PALETTE (item 7-ter, meeting follow-ups, 2026-09-29): reads
// from --toast-* rather than --success/--warning/--info on purpose — those are a SEPARATE token
// family (the Active-badge teal measured from Manage Pricebooks), and the meeting's instruction was
// explicit that this banner shares the toast's own palette, not the badge's. See index.css.
export const noticeTone = {
  danger: {
    box: 'bg-toast-error',
    circle: 'bg-toast-error-foreground/15 text-toast-error-foreground',
    icon: 'CircleAlert',
    text: 'text-toast-error-foreground',
  },
  info: {
    box: 'bg-toast-info',
    circle: 'bg-toast-info-foreground/15 text-toast-info-foreground',
    icon: 'Info',
    text: 'text-toast-info-foreground',
  },
  success: {
    box: 'bg-toast-success',
    circle: 'bg-toast-success-foreground/15 text-toast-success-foreground',
    icon: 'Check',
    text: 'text-toast-success-foreground',
  },
  warning: {
    box: 'bg-toast-warning',
    circle: 'bg-toast-warning-foreground/15 text-toast-warning-foreground',
    icon: 'TriangleAlert',
    text: 'text-toast-warning-foreground',
  },
}
