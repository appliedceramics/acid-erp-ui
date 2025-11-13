import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus, FileText, Calendar } from "lucide-react";

export default function QuickActions() {
  return (
    <div className="flex items-center justify-between gap-4 flex-wrap" data-testid="section-quick-actions">
      <div className="flex-1 min-w-[280px] max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks, orders, materials..."
            className="pl-9"
            data-testid="input-search"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <Button size="sm" data-testid="button-new-task">
          <Plus className="h-4 w-4 mr-1.5" />
          New Task
        </Button>
        <Button variant="outline" size="sm" data-testid="button-new-order">
          <FileText className="h-4 w-4 mr-1.5" />
          New Order
        </Button>
        <Button variant="outline" size="sm" data-testid="button-calendar">
          <Calendar className="h-4 w-4 mr-1.5" />
          Schedule
        </Button>
      </div>
    </div>
  );
}
