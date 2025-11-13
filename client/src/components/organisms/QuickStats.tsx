import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Clock, AlertTriangle, Package } from "lucide-react";

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: number;
  trend?: string;
  color: string;
}

function StatCard({ icon: Icon, label, value, trend, color }: StatCardProps) {
  const getGradient = () => {
    if (color.includes("info")) return "linear-gradient(to bottom right, var(--card), var(--card), hsl(var(--info) / 0.08))";
    if (color.includes("success")) return "linear-gradient(to bottom right, var(--card), var(--card), hsl(var(--success) / 0.08))";
    if (color.includes("warning")) return "linear-gradient(to bottom right, var(--card), var(--card), hsl(var(--warning) / 0.08))";
    return "linear-gradient(to bottom right, var(--card), var(--card), hsl(var(--primary) / 0.08))";
  };

  return (
    <Card className="hover-elevate transition-all" style={{ backgroundImage: getGradient() }}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-1">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
            {trend && (
              <p className="text-xs text-muted-foreground mt-1">{trend}</p>
            )}
          </div>
          <div className={`p-3 rounded-md ${color}`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function QuickStats() {
  //todo: remove mock functionality
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3" data-testid="section-quick-stats">
      <StatCard
        icon={Clock}
        label="In Progress"
        value={12}
        trend="+3 this week"
        color="bg-info/10 text-info"
      />
      <StatCard
        icon={CheckCircle2}
        label="Completed"
        value={45}
        trend="+8 this week"
        color="bg-success/10 text-success"
      />
      <StatCard
        icon={AlertTriangle}
        label="Pending"
        value={7}
        trend="2 urgent"
        color="bg-warning/10 text-warning"
      />
      <StatCard
        icon={Package}
        label="Total Orders"
        value={64}
        trend="This month"
        color="bg-primary/10 text-primary"
      />
    </div>
  );
}
