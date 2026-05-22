import { Link } from "react-router-dom";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <div className="flex items-center justify-between border-b border-border bg-background px-4 py-3">
      <p className="text-sm font-semibold text-foreground">MediCall AI</p>
      <Button asChild variant="outline" size="sm">
        <Link to="/">Dashboard</Link>
      </Button>
    </div>
  );
}
