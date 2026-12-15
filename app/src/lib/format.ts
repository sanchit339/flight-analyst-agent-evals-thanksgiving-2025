export function formatValue(v: unknown, format: string): string {
  if (typeof v === "number") {
    if (format === "pct") return v.toFixed(2) + "%";
    if (format === "min") return v.toFixed(2) + " min";
    if (format === "int") return v.toLocaleString("en-US");
  }
  return String(v);
}

export function formatAt(at: string | null): string {
  if (!at) return "Scored before the playbook update";
  return (
    new Date(at).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
    }) + " IST"
  );
}
