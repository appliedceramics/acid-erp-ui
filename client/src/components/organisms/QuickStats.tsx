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

const cardBackgroundMap: Record<string, string> = {
  primary: "bg-primary/10",
  success: "bg-success/10",
  warning: "bg-warning/10",
  info: "bg-info/10",
  destructive: "bg-destructive/10"
};

const iconColorMap: Record<string, string> = {
  primary: "text-primary",
  success: "text-success",
  warning: "text-warning",
  info: "text-info",
  destructive: "text-destructive"
};

function StatCard({ label, value, trend, iconName, iconColor, gradientColor }: StatCardProps) {
  const Icon = (LucideIcons as any)[iconName] || LucideIcons.HelpCircle;
  
  const cardBgClass = cardBackgroundMap[gradientColor] || cardBackgroundMap.primary;
  const iconColorClass = iconColorMap[iconColor] || iconColorMap.primary;

  return (
    <Card className={`hover-elevate transition-all ${cardBgClass}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-1">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
            {trend && (
              <p className="text-xs text-muted-foreground mt-1">{trend}</p>
            )}
          </div>
          <div className="opacity-30">
            <Icon className={`h-12 w-12 ${iconColorClass}`} />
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
            <Settings className="h-4 w-4 mr-1.5 text-warning" />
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
