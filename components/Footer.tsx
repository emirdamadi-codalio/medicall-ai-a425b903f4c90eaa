import { Link } from "react-router-dom";
import { Button } from "./ui/button";

export default function Footer() {
  return (
    <footer className="flex items-center justify-between border-t border-border bg-background px-4 py-3 text-xs text-muted-foreground">
      <p>© {new Date().getFullYear()} MediCall AI</p>
      <Button asChild variant="link" size="sm" className="px-0 text-xs">
        <Link to="/settings">Privacy &amp; Controls</Link>
      </Button>
    </footer>
  );
}
