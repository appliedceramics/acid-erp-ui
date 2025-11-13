import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, AlertCircle, Zap } from "lucide-react";

export type StatusType = "complete" | "in-process" | "new" | "general";

interface StatusBadgeProps {
  status: StatusType;
  label?: string;
}

const statusConfig = {
  complete: {
    icon: CheckCircle2,
    className: "bg-success text-success-foreground hover:bg-success",
    label: "Complete"
  },
  "in-process": {
    icon: Clock,
    className: "bg-info text-info-foreground hover:bg-info",
    label: "In Process"
  },
  new: {
    icon: Zap,
    className: "bg-warning text-warning-foreground hover:bg-warning",
    label: "New"
  },
  general: {
    icon: AlertCircle,
    className: "bg-muted text-muted-foreground hover:bg-muted",
    label: "General"
  }
};

export default function StatusBadge({ status, label }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;
  
  return (
    <Badge 
      className={`${config.className} gap-1 text-xs font-medium`}
      data-testid={`badge-status-${status}`}
    >
      <Icon className="h-3 w-3" />
      {label || config.label}
    </Badge>
  );
}
