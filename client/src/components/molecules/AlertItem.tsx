import StatusBadge, { type StatusType } from "../atoms/StatusBadge";

interface AlertItemProps {
  id: string;
  title: string;
  status: StatusType;
}

export default function AlertItem({ id, title, status }: AlertItemProps) {
  return (
    <div 
      className="flex items-center justify-between gap-2 py-2 hover-elevate px-2 rounded-md transition-all"
      data-testid={`alert-item-${id}`}
    >
      <span className="text-sm flex-1 truncate">{title}</span>
      <StatusBadge status={status} />
    </div>
  );
}
