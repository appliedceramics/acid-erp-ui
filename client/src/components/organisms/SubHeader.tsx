import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus, FileText, Calendar, Package, Truck, Users, Settings, BarChart, X } from "lucide-react";

interface Shortcut {
  id: string;
  label: string;
  icon: React.ElementType;
  action: () => void;
}

export default function SubHeader() {
  const [favorites, setFavorites] = useState<Shortcut[]>([
    { id: "1", label: "Orders", icon: Package, action: () => console.log("Orders") },
    { id: "2", label: "Shipments", icon: Truck, action: () => console.log("Shipments") },
    { id: "3", label: "Reports", icon: FileText, action: () => console.log("Reports") },
    { id: "4", label: "Customers", icon: Users, action: () => console.log("Customers") },
  ]);

  const availableShortcuts: Shortcut[] = [
    { id: "5", label: "Analytics", icon: BarChart, action: () => console.log("Analytics") },
    { id: "6", label: "Settings", icon: Settings, action: () => console.log("Settings") },
  ];

  const [isManaging, setIsManaging] = useState(false);

  const addFavorite = (shortcut: Shortcut) => {
    setFavorites([...favorites, shortcut]);
  };

  const removeFavorite = (id: string) => {
    setFavorites(favorites.filter(f => f.id !== id));
  };

  return (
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

          {/* Quick Links */}
          <div className="flex items-center gap-2 flex-1 w-full lg:w-auto">
            <div className="flex items-center gap-1.5 flex-wrap">
              {favorites.map((favorite) => (
                <div key={favorite.id} className="relative group">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-9 w-9"
                    onClick={favorite.action}
                    data-testid={`button-shortcut-${favorite.label.toLowerCase().replace(/\s+/g, '-')}`}
                    aria-label={favorite.label}
                  >
                    <favorite.icon className="h-4 w-4" />
                  </Button>
                  {isManaging && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      onClick={() => removeFavorite(favorite.id)}
                      aria-label={`Remove ${favorite.label} shortcut`}
                      data-testid={`button-remove-shortcut-${favorite.id}`}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              ))}
              
              {isManaging && availableShortcuts
                .filter(s => !favorites.find(f => f.id === s.id))
                .map((shortcut) => (
                  <Button
                    key={shortcut.id}
                    variant="outline"
                    size="icon"
                    className="h-9 w-9 border-dashed"
                    onClick={() => addFavorite(shortcut)}
                    aria-label={`Add ${shortcut.label} to shortcuts`}
                    data-testid={`button-add-shortcut-${shortcut.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                ))}
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsManaging(!isManaging)}
              data-testid="button-manage-shortcuts"
            >
              {isManaging ? "Done" : "Manage"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
