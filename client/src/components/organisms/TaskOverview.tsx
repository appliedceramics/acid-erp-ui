import { useState } from "react";
import TaskCard from "../molecules/TaskCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronDown, Filter } from "lucide-react";
import StatusBadge, { type StatusType } from "../atoms/StatusBadge";

interface Task {
  id: string;
  title: string;
  taskId: string;
  status: StatusType;
  dueDate?: string;
  category?: string;
}

interface TaskOverviewProps {
  tasks?: Task[];
}

//todo: remove mock functionality
const defaultTasks: Task[] = [
  { id: "1", title: "Testing Tasks", taskId: "06-02-2025", status: "complete", category: "Quality Control", dueDate: "06-02-2025" },
  { id: "2", title: "Please take care of this", taskId: "06-05-2025", status: "complete", category: "General", dueDate: "06-05-2025" },
  { id: "3", title: "Task Sample", taskId: "10-02-2025", status: "complete", category: "Production", dueDate: "10-02-2025" },
  { id: "4", title: "Vendor phone contact and take care of item", taskId: "06-06-2025", status: "in-process", category: "Purchasing", dueDate: "06-06-2025" },
  { id: "5", title: "Move Add RFP liner buttons to rpo", taskId: "01-01-2025", status: "complete", category: "IT", dueDate: "01-01-2025" },
  { id: "6", title: "Paperless Travelers in USA", taskId: "04-08-2025", status: "in-process", category: "Operations", dueDate: "04-08-2025" },
  { id: "7", title: "Planor display", taskId: "20-03-2025", status: "new", category: "Equipment", dueDate: "20-03-2025" },
  { id: "8", title: "Pending IQA Liner Access", taskId: "23-09-2025", status: "in-process", category: "Quality Control", dueDate: "23-09-2025" },
  { id: "9", title: "Back up post azure admin policies", taskId: "01-01-2025", status: "complete", category: "IT", dueDate: "01-01-2025" },
];

export default function TaskOverview({ tasks = defaultTasks }: TaskOverviewProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [visibleStatuses, setVisibleStatuses] = useState<Set<StatusType>>(
    new Set<StatusType>(["new", "in-process", "complete"])
  );
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  const toggleStatus = (status: StatusType) => {
    const newStatuses = new Set(visibleStatuses);
    if (newStatuses.has(status)) {
      newStatuses.delete(status);
    } else {
      newStatuses.add(status);
    }
    setVisibleStatuses(newStatuses);
  };

  const toggleAll = () => {
    if (visibleStatuses.size === 3) {
      setVisibleStatuses(new Set());
    } else {
      setVisibleStatuses(new Set<StatusType>(["new", "in-process", "complete"]));
    }
  };

  const filteredTasks = tasks.filter(task => visibleStatuses.has(task.status));

  return (
    <section className="space-y-3" data-testid="section-task-overview">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-label={isExpanded ? "Collapse tasks section" : "Expand tasks section"}
            aria-expanded={isExpanded}
            data-testid="button-toggle-tasks"
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </Button>
          <h2 className="text-lg font-bold">My Tasks</h2>
          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => toggleStatus("new")}
              className={`transition-opacity p-0 h-auto hover:bg-transparent ${!visibleStatuses.has("new") ? "opacity-30" : ""}`}
              aria-label="Toggle new tasks visibility"
              data-testid="badge-toggle-new"
            >
              <StatusBadge status="new" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => toggleStatus("in-process")}
              className={`transition-opacity p-0 h-auto hover:bg-transparent ${!visibleStatuses.has("in-process") ? "opacity-30" : ""}`}
              aria-label="Toggle in-process tasks visibility"
              data-testid="badge-toggle-in-process"
            >
              <StatusBadge status="in-process" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => toggleStatus("complete")}
              className={`transition-opacity p-0 h-auto hover:bg-transparent ${!visibleStatuses.has("complete") ? "opacity-30" : ""}`}
              aria-label="Toggle completed tasks visibility"
              data-testid="badge-toggle-complete"
            >
              <StatusBadge status="complete" />
            </Button>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setShowFilterMenu(!showFilterMenu)}
            data-testid="button-filter-tasks"
          >
            <Filter className="h-3.5 w-3.5 mr-1.5" />
            Filter
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            data-testid="button-manage-task-settings"
          >
            Settings
          </Button>
        </div>
      </div>

      {showFilterMenu && (
        <Card className="p-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Status Filters:</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleAll}
              data-testid="button-toggle-all-statuses"
            >
              {visibleStatuses.size === 3 ? "Hide All" : "Show All"}
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {(["new", "in-process", "complete"] as StatusType[]).map((status) => (
              <label
                key={status}
                className="flex items-center gap-2 cursor-pointer"
                data-testid={`label-status-${status}`}
              >
                <input
                  type="checkbox"
                  checked={visibleStatuses.has(status)}
                  onChange={() => toggleStatus(status)}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <StatusBadge status={status} />
              </label>
            ))}
          </div>
        </Card>
      )}
      
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3" data-testid="container-tasks-grid">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              title={task.title}
              taskId={task.taskId}
              status={task.status}
              dueDate={task.dueDate}
              category={task.category}
              onViewClick={() => console.log(`View task ${task.id}`)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
