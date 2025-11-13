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

  return (
    <section className="space-y-4" data-testid="section-alerts-events">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold">Today's Alerts & Events</h2>
          <ChevronDown className="h-5 w-5 text-muted-foreground" />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" data-testid="button-manage-alert-center">
            Manage Your Alert Center
          </Button>
          <Button variant="outline" size="sm" data-testid="button-defaults">
            Defaults
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => {
          const isExpanded = expandedCategories.has(category.title);
          const hasAlerts = category.alerts.length > 0;
          
          return (
            <Card key={category.title} data-testid={`card-alert-category-${category.title.toLowerCase().replace(/\s+/g, '-')}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base font-semibold flex items-center gap-2">
                    {category.title}
                    <HelpCircle className="h-4 w-4 text-muted-foreground" />
                  </CardTitle>
                  {category.collapsible && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => toggleCategory(category.title)}
                      data-testid={`button-toggle-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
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
    </section>
  );
}
