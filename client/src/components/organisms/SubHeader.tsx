import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Search, FileText, Calendar, Settings } from "lucide-react";
import * as LucideIcons from "lucide-react";
import type { QuickLink } from "@shared/schema";
import QuickLinksManager from "./QuickLinksManager";

export default function SubHeader() {
  const [managerOpen, setManagerOpen] = useState(false);
  const [, navigate] = useLocation();

  const { data: links = [] } = useQuery<QuickLink[]>({
    queryKey: ["/api/quick-links"],
  });

  const colorClassMap: Record<string, string> = {
    primary: "text-primary",
    success: "text-success",
    warning: "text-warning",
    info: "text-info",
    destructive: "text-destructive"
  };

  const getIconComponent = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName];
    return IconComponent || LucideIcons.Package;
  };

  const handleQuickLinkClick = (url: string) => {
    if (!url || url === "#") {
      return;
    }

    try {
      const testUrl = new URL(url, window.location.origin);
      
      if (testUrl.protocol === "http:" || testUrl.protocol === "https:") {
        if (testUrl.origin === window.location.origin) {
          navigate(testUrl.pathname + testUrl.search + testUrl.hash);
        } else {
          window.open(url, "_blank", "noopener,noreferrer");
        }
      } else {
        console.warn("Unsupported protocol:", testUrl.protocol);
      }
    } catch (e) {
      console.warn("Invalid URL:", url, e);
    }
  };

  return (
    <>
      <div className="border-b bg-card" data-testid="section-sub-header">
        <div className="max-w-[1600px] mx-auto px-4 md:px-6 py-3">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
            {/* Search Bar */}
            <div className="flex-1 w-full lg:w-auto lg:min-w-[320px] lg:max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tasks, orders, materials..."
                  className="pl-9"
                  data-testid="input-search"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <Button variant="outline" size="sm" data-testid="button-new-order">
                <FileText className="h-4 w-4 mr-1.5" />
                New Order
              </Button>
              <Button variant="outline" size="sm" data-testid="button-calendar">
                <Calendar className="h-4 w-4 mr-1.5" />
                Schedule
              </Button>
            </div>

            {/* Quick Links */}
            <div className="flex items-center gap-2 flex-1 w-full lg:w-auto">
              <div className="flex items-center gap-1.5 flex-wrap">
                {links.map((link) => {
                  const IconComponent = getIconComponent(link.iconName);
                  const iconColorClass = colorClassMap[link.iconColor] || colorClassMap.primary;
                  return (
                    <Tooltip key={link.id}>
                      <TooltipTrigger asChild>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-9 w-9"
                          onClick={() => handleQuickLinkClick(link.url)}
                          data-testid={`button-quick-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                          aria-label={link.tooltip || link.label}
                        >
                          <IconComponent className={`h-4 w-4 ${iconColorClass}`} />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{link.tooltip || link.label}</p>
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setManagerOpen(true)}
                data-testid="button-manage-quick-links"
              >
                <Settings className="h-4 w-4 mr-1.5 text-warning" />
                Manage
              </Button>
            </div>
          </div>
        </div>
      </div>

      <QuickLinksManager
        open={managerOpen}
        onOpenChange={setManagerOpen}
        links={links}
      />
    </>
  );
}
