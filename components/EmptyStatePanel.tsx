import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export default function EmptyStatePanel({
  title = "No data yet",
  description = "Start by creating a new record or importing from EHR.",
  ctaLabel,
}: {
  title?: string;
  description?: string;
  ctaLabel?: string;
}) {
  const actionLabel = ctaLabel ?? "Create record";

  const onAction = () => {
    if (window?.alert) {
      window.alert("Demo mode: connect this action to your workflow.");
    }
  };

  return (
    <Card className="border-dashed">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button variant="outline" onClick={onAction}>
          {actionLabel}
        </Button>
      </CardContent>
    </Card>
  );
}
