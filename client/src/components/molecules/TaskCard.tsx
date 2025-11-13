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
  return (
    <Card 
      className="p-4 min-w-[280px] flex-shrink-0 hover-elevate cursor-pointer transition-all"
      data-testid={`card-task-${taskId}`}
      onClick={onViewClick}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-sm leading-tight flex-1">
            {title}
          </h3>
          <StatusBadge status={status} />
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-mono">{taskId}</span>
          </div>
          
          {category && (
            <div className="text-xs text-muted-foreground">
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
          className="w-full"
          data-testid={`button-view-task-${taskId}`}
          onClick={(e) => {
            e.stopPropagation();
            onViewClick?.();
          }}
        >
          View Details
        </Button>
      </div>
    </Card>
  );
}
