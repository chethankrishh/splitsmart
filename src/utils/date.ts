/** Returns today's ISO date string (YYYY-MM-DD). */
export function today(): string {
  return new Date().toISOString().split('T')[0];
}

/** Returns the first day of the current month as an ISO date string. */
export function startOfMonth(): string {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), 1).toISOString().split('T')[0];
}

/** Format an ISO date string to a relative label.
 *  "Today", "Yesterday", "3 days ago", or "26 Nov" for older dates. */
export function formatDate(iso: string): string {
  const date    = new Date(iso);
  const todayMs = new Date(today()).getTime();
  const dateMs  = new Date(iso).getTime();
  const diffDays = Math.round((todayMs - dateMs) / 86_400_000);

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays <= 6)  return `${diffDays} days ago`;

  // Older than a week — show "26 Nov" (drop year if same year)
  const now = new Date();
  const opts: Intl.DateTimeFormatOptions =
    date.getFullYear() === now.getFullYear()
      ? { day: 'numeric', month: 'short' }
      : { day: 'numeric', month: 'short', year: 'numeric' };

  return date.toLocaleDateString('en-IN', opts);
}
