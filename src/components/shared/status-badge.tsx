import { cn } from "cn";
import { Badge } from "@/components/ui/badge";

interface StatusBadgeProps {
  status: "valid" | "revoked" | "unknown";
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variants = {
    valid: "border-foreground/20 bg-foreground/5 text-foreground",
    revoked: "border-foreground/40 bg-foreground/10 text-foreground",
    unknown: "border-border bg-muted text-muted-foreground",
  };

  const labels = {
    valid: "Valid",
    revoked: "Revoked",
    unknown: "Unknown",
  };

  return (
    <Badge className={cn(variants[status], className)}>
      {labels[status]}
    </Badge>
  );
}
