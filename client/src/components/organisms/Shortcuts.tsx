import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Plus, X, Package, Truck, FileText, Users, Settings, BarChart } from "lucide-react";

interface Shortcut {
  id: string;
  label: string;
  icon: React.ElementType;
  action: () => void;
}

export default function Shortcuts() {
  //todo: remove mock functionality
  const [favorites, setFavorites] = useState<Shortcut[]>([
    { id: "1", label: "New Order", icon: Package, action: () => console.log("New Order") },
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
    <Card data-testid="section-shortcuts">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold">Quick Links</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsManaging(!isManaging)}
            data-testid="button-manage-shortcuts"
          >
            {isManaging ? (
              "Done"
            ) : (
              <>
                <Settings className="h-4 w-4 mr-1.5 text-warning" />
                Manage
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pb-3">
        <div className="flex flex-wrap gap-2">
          {favorites.map((favorite) => (
            <div key={favorite.id} className="relative group">
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5"
                onClick={favorite.action}
                data-testid={`button-shortcut-${favorite.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <favorite.icon className="h-3.5 w-3.5" />
                {favorite.label}
              </Button>
              {isManaging && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute -top-2 -right-2 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  onClick={() => removeFavorite(favorite.id)}
                  aria-label={`Remove ${favorite.label} shortcut`}
                  data-testid={`button-remove-shortcut-${favorite.id}`}
                >
                  <X className="h-4 w-4" />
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
                size="sm"
                className="gap-1.5 border-dashed"
                onClick={() => addFavorite(shortcut)}
                aria-label={`Add ${shortcut.label} to shortcuts`}
                data-testid={`button-add-shortcut-${shortcut.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <Plus className="h-3.5 w-3.5" />
                {shortcut.label}
              </Button>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
