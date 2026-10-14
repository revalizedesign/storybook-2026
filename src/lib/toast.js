// Shared constants (and the plain `toast` re-export) for AppToaster.jsx — split out so that file
// can stay component-only (fast refresh requires a file to export only components).
import { toast as sonnerToast } from 'sonner'

export const toast = sonnerToast

// How many toasts stack before the rest collapse into a grouped counter — see AppToaster.jsx's
// own GroupedCounter.
export const VISIBLE_TOASTS = 4

// How long each kind of toast stays on screen, in ONE table (the same one as the Pricing prototype's
// src/lib/toast-durations.js). Toasts have NO close button: every one closes on its own, and a swipe up closes it
// sooner. Documented per variant on the Toast story.
export const TOAST_DURATION_MS = {
  default: 4000, // Success, Info, Warning, Error confirmations
  exportDownloaded: 1800, // the brief "Downloaded" confirmation
  exportOutcome: 30000, // Export ready / Export failed, which carry an action
  exportProgress: 15000, // Export started / Exporting
}

// Per-severity fill/text/border, from the SAME --toast-* token family NoticeBanner reads — the whole
// point of locking both onto one palette (item 7-ter).
export const TOAST_TONES = {
  success: '[--normal-bg:var(--toast-success)] [--normal-text:var(--toast-success-foreground)] [--normal-border:var(--toast-success-border)]',
  info: '[--normal-bg:var(--toast-info)] [--normal-text:var(--toast-info-foreground)] [--normal-border:var(--toast-info-border)]',
  warning: '[--normal-bg:var(--toast-warning)] [--normal-text:var(--toast-warning-foreground)] [--normal-border:var(--toast-warning-border)]',
  error: '[--normal-bg:var(--toast-error)] [--normal-text:var(--toast-error-foreground)] [--normal-border:var(--toast-error-border)]',
}
