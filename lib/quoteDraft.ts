"use client";
// On-device draft for the quote form (partial-save rollout, host mail 2026-12-23-036).
// The WHOLE form state is saved as one JSON blob on this device as the visitor types,
// restored on their next visit if they choose, expiring after 30 days and cleared after
// a full submit. The caller strips sensitive keys (FEIN here) BEFORE saving — this module
// stores exactly what it is given, and sensitive values must never reach it (host rule:
// a FEIN / SSN / driver licence / date of birth / bank value is never in the draft).
const KEY = "quote-draft-v1";
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

export type QuoteDraft = {
  savedAt: number;
  data: unknown;
};

export function saveQuoteDraft(data: unknown): void {
  try {
    if (data === null || data === undefined) return;
    const d: QuoteDraft = { savedAt: Date.now(), data };
    window.localStorage.setItem(KEY, JSON.stringify(d));
  } catch {
    // storage can fail (private mode, quota): the draft is best-effort, never blocking
  }
}

/** Returns the draft, or null when absent / older than 30 days / unreadable. */
export function loadQuoteDraft(): QuoteDraft | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const d = JSON.parse(raw) as QuoteDraft;
    if (!d || typeof d.savedAt !== "number" || d.data === undefined || d.data === null) return null;
    if (Date.now() - d.savedAt > MAX_AGE_MS) {
      window.localStorage.removeItem(KEY);
      return null;
    }
    return d;
  } catch {
    return null;
  }
}

export function clearQuoteDraft(): void {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // best-effort
  }
}
