import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import AlertItem from "../molecules/AlertItem";
import { Button } from "@/components/ui/button";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useState } from "react";
import type { StatusType } from "../atoms/StatusBadge";

interface Alert {
  id: string;
  title: string;
  status: StatusType;
}

interface AlertCategory {
  title: string;
  alerts: Alert[];
  collapsible?: boolean;
}

interface AlertsGridProps {
  categories?: AlertCategory[];
}

//todo: remove mock functionality
const defaultCategories: AlertCategory[] = [
  {
    title: "SG Confirmations Data",
    alerts: [
      { id: "1", title: "API-60560", status: "complete" },
      { id: "2", title: "API-60565", status: "complete" },
    ],
  },
  {
    title: "Finish Material",
    alerts: [
      { id: "3", title: "FMT-19707", status: "in-process" },
      { id: "4", title: "FMT-10995", status: "in-process" },
      { id: "5", title: "FMT-19506", status: "in-process" },
      { id: "6", title: "FMT-19075", status: "in-process" },
      { id: "7", title: "FMT-19071", status: "in-process" },
    ],
  },
  {
    title: "Housekeeping",
    alerts: [],
    collapsible: true,
  },
  {
    title: "Quotes",
    alerts: [],
    collapsible: true,
  },
  {
    title: "Scrap Zone",
    alerts: [],
    collapsible: true,
  },
  {
    title: "Sales Orders",
    alerts: [],
    collapsible: true,
  },
  {
    title: "Tools",
    alerts: [],
    collapsible: true,
  },
  {
    title: "Travelers",
    alerts: [],
    collapsible: true,
  },
];

export default function AlertsGrid({ categories = defaultCategories }: AlertsGridProps) {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(categories.filter(c => c.alerts.length > 0).map(c => c.title))
  );

  const toggleCategory = (title: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(title)) {
      newExpanded.delete(title);
    } else {
      newExpanded.add(title);
    }
    setExpandedCategories(newExpanded);
  };

  const [isSectionExpanded, setIsSectionExpanded] = useState(true);

  return (
    <section className="space-y-3" data-testid="section-alerts-events">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsSectionExpanded(!isSectionExpanded)}
            aria-label={isSectionExpanded ? "Collapse alerts section" : "Expand alerts section"}
            aria-expanded={isSectionExpanded}
            data-testid="button-toggle-alerts"
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                isSectionExpanded ? "rotate-180" : ""
              }`}
            />
          </Button>
          <h2 className="text-lg font-bold">Alerts & Events</h2>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" data-testid="button-manage-alert-center">
            Manage
          </Button>
        </div>
      </div>

      {isSectionExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {categories.map((category, index) => {
            const isExpanded = expandedCategories.has(category.title);
            const hasAlerts = category.alerts.length > 0;
            
            const gradients = [
              "linear-gradient(to bottom right, var(--card), var(--card), hsl(var(--primary) / 0.08))",
              "linear-gradient(to bottom right, var(--card), var(--card), hsl(var(--info) / 0.08))",
              "linear-gradient(to bottom right, var(--card), var(--card), hsl(var(--success) / 0.08))",
              "linear-gradient(to bottom right, var(--card), var(--card), hsl(var(--warning) / 0.08))",
            ];
            const gradientStyle = gradients[index % gradients.length];
            
            return (
              <Card 
                key={category.title}
                style={{ backgroundImage: gradientStyle }}
                data-testid={`card-alert-category-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-sm font-semibold flex items-center gap-1.5">
                      {category.title}
                    </CardTitle>
                    {(category.collapsible || hasAlerts) && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => toggleCategory(category.title)}
                        aria-label={isExpanded ? `Collapse ${category.title}` : `Expand ${category.title}`}
                        aria-expanded={isExpanded}
                        data-testid={`button-toggle-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="pb-3">
                  {isExpanded && hasAlerts ? (
                    <div className="space-y-1">
                      {category.alerts.map((alert) => (
                        <AlertItem
                          key={alert.id}
                          id={alert.id}
                          title={alert.title}
                          status={alert.status}
                        />
                      ))}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 text-xs text-info hover:text-info/80"
                        data-testid={`button-full-list-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        Full List
                      </Button>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {isExpanded ? "No alerts at this time" : "Click to expand"}
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}
