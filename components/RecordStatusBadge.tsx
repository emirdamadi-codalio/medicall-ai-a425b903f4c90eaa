import { Badge } from "./ui/badge";

export default function RecordStatusBadge({ status }: { status: string }) {
  const normalizedStatus = status.toLowerCase();

  const labelMap: Record<string, string> = {
    recorded: "Recorded",
    transcribed: "Transcribed",
    approved: "Approved",
    flagged: "Flagged",
  };

  const statusClassMap: Record<string, string> = {
    recorded: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    transcribed: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300",
    approved: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
    flagged: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
  };

  const badgeVariant = normalizedStatus === "flagged" ? "destructive" : "secondary";

  return (
    <Badge
      variant={badgeVariant}
      className={statusClassMap[normalizedStatus] ?? "bg-secondary text-secondary-foreground"}
    >
      {labelMap[normalizedStatus] ?? status}
    </Badge>
  );
}
