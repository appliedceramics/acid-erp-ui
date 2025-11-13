import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import * as LucideIcons from "lucide-react";
import QuickStatsManager from "./QuickStatsManager";
import type { QuickStat } from "@shared/schema";

interface StatCardProps {
  label: string;
  value: number;
  trend?: string | null;
  iconName: string;
  iconColor: string;
  gradientColor: string;
}

const colorClassMap: Record<string, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  info: "bg-info/10 text-info",
  destructive: "bg-destructive/10 text-destructive"
};

const gradientColorMap: Record<string, string> = {
  primary: "hsl(var(--primary) / 0.08)",
  success: "hsl(var(--success) / 0.08)",
  warning: "hsl(var(--warning) / 0.08)",
  info: "hsl(var(--info) / 0.08)",
  destructive: "hsl(var(--destructive) / 0.08)"
};

function StatCard({ label, value, trend, iconName, iconColor, gradientColor }: StatCardProps) {
  const Icon = (LucideIcons as any)[iconName] || LucideIcons.HelpCircle;
  
  const gradientStyle = {
    backgroundImage: `linear-gradient(to bottom right, var(--card), var(--card), ${gradientColorMap[gradientColor] || gradientColorMap.primary})`
  };

  const iconColorClass = iconColor === 'primary' ? 'text-primary' :
                         iconColor === 'success' ? 'text-success' :
                         iconColor === 'warning' ? 'text-warning' :
                         iconColor === 'info' ? 'text-info' :
                         iconColor === 'destructive' ? 'text-destructive' :
                         'text-primary';

  return (
    <Card className="hover-elevate transition-all bg-transparent" style={gradientStyle}>
      <CardContent className="p-4 bg-transparent">
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-1">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
            {trend && (
              <p className="text-xs text-muted-foreground mt-1">{trend}</p>
            )}
          </div>
          <div className="opacity-40">
            <Icon className={`h-10 w-10 ${iconColorClass}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function QuickStats() {
  const [managerOpen, setManagerOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const { data: stats = [], isLoading, refetch } = useQuery<QuickStat[]>({
    queryKey: ["/api/quick-stats"],
  });

  if (isLoading) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-muted-foreground">Quick Stats</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3" data-testid="section-quick-stats">
          <div className="h-24 bg-card rounded-xl animate-pulse" />
          <div className="h-24 bg-card rounded-xl animate-pulse" />
          <div className="h-24 bg-card rounded-xl animate-pulse" />
          <div className="h-24 bg-card rounded-xl animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="flex items-center gap-2 hover-elevate px-2"
            data-testid="button-toggle-quick-stats"
            aria-expanded={!isCollapsed}
            aria-label={isCollapsed ? "Expand Quick Stats" : "Collapse Quick Stats"}
          >
            <h2 className="text-sm font-semibold text-muted-foreground">Quick Stats</h2>
            {isCollapsed ? (
              <LucideIcons.ChevronRight className="h-4 w-4 text-muted-foreground" />
            ) : (
              <LucideIcons.ChevronDown className="h-4 w-4 text-muted-foreground" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setManagerOpen(true)}
            data-testid="button-manage-stats"
          >
            <Settings className="h-4 w-4 mr-1" />
            Manage
          </Button>
        </div>
        {!isCollapsed && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3" data-testid="section-quick-stats">
            {stats.map((stat) => (
              <StatCard
                key={stat.id}
                label={stat.label}
                value={stat.value}
                trend={stat.trend}
                iconName={stat.iconName}
                iconColor={stat.iconColor}
                gradientColor={stat.gradientColor}
              />
            ))}
          </div>
        )}
      </div>

      <QuickStatsManager
        open={managerOpen}
        onOpenChange={setManagerOpen}
        stats={stats}
        onUpdate={refetch}
      />
    </>
  );
}
