import TaskCard from "../molecules/TaskCard";
import { Button } from "@/components/ui/button";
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
  return (
    <section className="space-y-4" data-testid="section-task-overview">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold">My Tasks</h2>
          <ChevronDown className="h-5 w-5 text-muted-foreground" />
        </div>
        
        <div className="flex items-center gap-2 flex-wrap">
          <Button 
            variant="secondary" 
            size="sm"
            data-testid="button-manage-task-settings"
          >
            Manage task settings
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            data-testid="button-filter-tasks"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          <div className="flex items-center gap-2">
            <StatusBadge status="new" />
            <StatusBadge status="in-process" />
            <StatusBadge status="complete" />
          </div>
        </div>
      </div>
      
      <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory" data-testid="container-tasks-scroll">
        {tasks.map((task) => (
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
    </section>
  );
}
