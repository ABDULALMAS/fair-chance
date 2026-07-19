export function formatStoryTimestamp(value: string | Date) {
  const date = typeof value === "string" ? new Date(value) : value;
  const time = date.getTime();

  if (Number.isNaN(time)) return "Today";

  const now = Date.now();
  const diffMs = Math.max(0, now - time);
  const diffDays = Math.floor(diffMs / 86_400_000);

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;

  const diffWeeks = Math.floor(diffDays / 7);
  if (diffWeeks === 1) return "1 week ago";
  if (diffWeeks < 5) return `${diffWeeks} weeks ago`;

  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths <= 1) return "1 month ago";
  return `${diffMonths} months ago`;
}
