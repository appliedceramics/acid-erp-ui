import { Card } from "@/components/ui/card";
import StatusBadge, { type StatusType } from "../atoms/StatusBadge";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

interface TaskCardProps {
  title: string;
  taskId: string;
  status: StatusType;
  dueDate?: string;
  category?: string;
  onViewClick?: () => void;
}

export default function TaskCard({ 
  title, 
  taskId, 
  status, 
  dueDate,
  category,
  onViewClick 
}: TaskCardProps) {
  const gradientStyle = 
    status === "complete" 
      ? "bg-gradient-to-br from-card via-card to-success/10" 
      : status === "in-process"
      ? "bg-gradient-to-br from-card via-card to-info/10"
      : "bg-gradient-to-br from-card via-card to-warning/10";

  return (
    <Card 
      className={`p-3 hover-elevate cursor-pointer transition-all h-full flex flex-col ${gradientStyle}`}
      data-testid={`card-task-${taskId}`}
      onClick={onViewClick}
      style={{
        backgroundImage: status === "complete" 
          ? "linear-gradient(to bottom right, var(--card), var(--card), hsl(var(--success) / 0.08))"
          : status === "in-process"
          ? "linear-gradient(to bottom right, var(--card), var(--card), hsl(var(--info) / 0.08))"
          : "linear-gradient(to bottom right, var(--card), var(--card), hsl(var(--warning) / 0.08))"
      }}
    >
      <div className="space-y-2.5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-sm leading-tight flex-1 line-clamp-2">
            {title}
          </h3>
          <StatusBadge status={status} />
        </div>
        
        <div className="space-y-1.5 flex-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-mono">{taskId}</span>
          </div>
          
          {category && (
            <div className="text-xs text-muted-foreground truncate">
              {category}
            </div>
          )}
          
          {dueDate && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{dueDate}</span>
            </div>
          )}
        </div>
        
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full mt-auto"
          data-testid={`button-view-task-${taskId}`}
          onClick={(e) => {
            e.stopPropagation();
            onViewClick?.();
          }}
        >
          View
        </Button>
      </div>
    </Card>
  );
}
