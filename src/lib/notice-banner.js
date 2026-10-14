// Shared tone map for NoticeBanner.jsx — split out so that file can stay component-only (fast
// refresh requires a file to export only components).
//
// Tint, border and text colour per severity. The icon is the SAME SeverityDisc the Toast draws (a solid disc
// with the glyph knocked out), so the banner and the toast read as one skin.
//
// FOUR SEVERITIES, SHARING THE TOAST PALETTE (item 7-ter, meeting follow-ups, 2026-09-29): reads
// from --toast-* rather than --success/--warning/--info on purpose — those are a SEPARATE token
// family (the Active-badge teal measured from Manage Pricebooks), and the meeting's instruction was
// explicit that this banner shares the toast's own palette, not the badge's. See index.css.
export const noticeTone = {
  danger: {
    box: 'border border-toast-error-border bg-toast-error',
    disc: 'error',
    text: '',
  },
  info: {
    box: 'border border-toast-info-border bg-toast-info',
    disc: 'info',
    text: '',
  },
  success: {
    box: 'border border-toast-success-border bg-toast-success',
    disc: 'success',
    text: '',
  },
  warning: {
    box: 'border border-toast-warning-border bg-toast-warning',
    disc: 'warning',
    text: '',
  },
}
