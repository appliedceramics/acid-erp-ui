import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Plus, Trash2, ChevronUp, ChevronDown, Edit2, Save, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { QuickStat, InsertQuickStat } from "@shared/schema";

interface QuickStatsManagerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  stats: QuickStat[];
  onUpdate: () => void;
}

const availableIcons = [
  "Clock",
  "CheckCircle2",
  "AlertTriangle",
  "Package",
  "TrendingUp",
  "TrendingDown",
  "Users",
  "DollarSign",
  "ShoppingCart",
  "FileText",
  "Calendar",
  "Target",
  "Activity",
  "BarChart3",
  "Zap"
];

const colorOptions = [
  { value: "primary", label: "Primary (Blue)" },
  { value: "success", label: "Success (Green)" },
  { value: "warning", label: "Warning (Yellow)" },
  { value: "info", label: "Info (Cyan)" },
  { value: "destructive", label: "Destructive (Red)" }
];

export default function QuickStatsManager({ open, onOpenChange, stats, onUpdate }: QuickStatsManagerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<InsertQuickStat>>({
    label: "",
    value: 0,
    trend: "",
    iconName: "Clock",
    iconColor: "primary",
    gradientColor: "primary",
    order: stats.length,
  });
  const { toast } = useToast();

  const handleSave = async () => {
    try {
      if (editingId) {
        const response = await fetch(`/api/quick-stats/${editingId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (!response.ok) throw new Error("Failed to update");
        toast({ title: "Updated successfully" });
      } else {
        const response = await fetch("/api/quick-stats", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (!response.ok) throw new Error("Failed to create");
        toast({ title: "Created successfully" });
      }
      setEditingId(null);
      setIsAdding(false);
      resetForm();
      onUpdate();
    } catch (error) {
      toast({ title: "Error", description: "Failed to save", variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/quick-stats/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete");
      toast({ title: "Deleted successfully" });
      onUpdate();
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
    }
  };

  const handleReorder = async (fromIndex: number, toIndex: number) => {
    const newOrder = [...stats];
    const [removed] = newOrder.splice(fromIndex, 1);
    newOrder.splice(toIndex, 0, removed);
    const ids = newOrder.map(s => s.id);

    try {
      const response = await fetch("/api/quick-stats/reorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids }),
      });
      if (!response.ok) throw new Error("Failed to reorder");
      onUpdate();
    } catch (error) {
      toast({ title: "Error", description: "Failed to reorder", variant: "destructive" });
    }
  };

  const startEdit = (stat: QuickStat) => {
    setEditingId(stat.id);
    setFormData({
      label: stat.label,
      value: stat.value,
      trend: stat.trend || "",
      iconName: stat.iconName,
      iconColor: stat.iconColor,
      gradientColor: stat.gradientColor,
      order: stat.order,
    });
    setIsAdding(false);
  };

  const resetForm = () => {
    setFormData({
      label: "",
      value: 0,
      trend: "",
      iconName: "Clock",
      iconColor: "primary",
      gradientColor: "primary",
      order: stats.length,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setIsAdding(false);
    resetForm();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Manage Quick Stats</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {stats.map((stat, index) => (
            <Card key={stat.id} className="p-4">
              {editingId === stat.id ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>Label</Label>
                      <Input
                        value={formData.label}
                        onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                        data-testid="input-stat-label"
                      />
                    </div>
                    <div>
                      <Label>Value</Label>
                      <Input
                        type="number"
                        value={formData.value ?? 0}
                        onChange={(e) => {
                          const val = e.target.value === '' ? 0 : parseInt(e.target.value);
                          setFormData({ ...formData, value: isNaN(val) ? 0 : val });
                        }}
                        data-testid="input-stat-value"
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Trend (optional)</Label>
                    <Input
                      value={formData.trend || ""}
                      onChange={(e) => setFormData({ ...formData, trend: e.target.value })}
                      data-testid="input-stat-trend"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <Label>Icon</Label>
                      <Select
                        value={formData.iconName}
                        onValueChange={(value) => setFormData({ ...formData, iconName: value })}
                      >
                        <SelectTrigger data-testid="select-stat-icon">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {availableIcons.map((icon) => (
                            <SelectItem key={icon} value={icon}>
                              {icon}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Icon Color</Label>
                      <Select
                        value={formData.iconColor}
                        onValueChange={(value) => setFormData({ ...formData, iconColor: value })}
                      >
                        <SelectTrigger data-testid="select-stat-icon-color">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {colorOptions.map((color) => (
                            <SelectItem key={color.value} value={color.value}>
                              {color.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Gradient</Label>
                      <Select
                        value={formData.gradientColor}
                        onValueChange={(value) => setFormData({ ...formData, gradientColor: value })}
                      >
                        <SelectTrigger data-testid="select-stat-gradient">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {colorOptions.map((color) => (
                            <SelectItem key={color.value} value={color.value}>
                              {color.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex gap-2 justify-end">
                    <Button variant="outline" size="sm" onClick={cancelEdit} data-testid="button-cancel-edit">
                      <X className="h-4 w-4 mr-1" />
                      Cancel
                    </Button>
                    <Button size="sm" onClick={handleSave} data-testid="button-save-stat">
                      <Save className="h-4 w-4 mr-1" />
                      Save
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <div className="font-semibold">{stat.label}</div>
                    <div className="text-sm text-muted-foreground">
                      Value: {stat.value} • Icon: {stat.iconName} • Colors: {stat.iconColor}/{stat.gradientColor}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleReorder(index, index - 1)}
                      disabled={index === 0}
                      data-testid={`button-move-up-${stat.id}`}
                    >
                      <ChevronUp className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleReorder(index, index + 1)}
                      disabled={index === stats.length - 1}
                      data-testid={`button-move-down-${stat.id}`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => startEdit(stat)}
                      data-testid={`button-edit-${stat.id}`}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(stat.id)}
                      data-testid={`button-delete-${stat.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          ))}

          {isAdding && (
            <Card className="p-4 border-2 border-primary">
              <h3 className="font-semibold mb-3">Add New Quick Stat</h3>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Label *</Label>
                    <Input
                      value={formData.label}
                      onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                      placeholder="e.g. Weekly Goals"
                      data-testid="input-new-stat-label"
                    />
                  </div>
                  <div>
                    <Label>Value *</Label>
                    <Input
                      type="number"
                      value={formData.value ?? 0}
                      onChange={(e) => {
                        const val = e.target.value === '' ? 0 : parseInt(e.target.value);
                        setFormData({ ...formData, value: isNaN(val) ? 0 : val });
                      }}
                      placeholder="0"
                      data-testid="input-new-stat-value"
                    />
                  </div>
                </div>
                <div>
                  <Label>Trend</Label>
                  <Input
                    value={formData.trend || ""}
                    onChange={(e) => setFormData({ ...formData, trend: e.target.value })}
                    placeholder="e.g. +5 this week (optional)"
                    data-testid="input-new-stat-trend"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <Label>Icon *</Label>
                    <Select
                      value={formData.iconName}
                      onValueChange={(value) => setFormData({ ...formData, iconName: value })}
                    >
                      <SelectTrigger data-testid="select-new-stat-icon">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {availableIcons.map((icon) => (
                          <SelectItem key={icon} value={icon}>
                            {icon}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Icon Color *</Label>
                    <Select
                      value={formData.iconColor}
                      onValueChange={(value) => setFormData({ ...formData, iconColor: value })}
                    >
                      <SelectTrigger data-testid="select-new-stat-icon-color">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {colorOptions.map((color) => (
                          <SelectItem key={color.value} value={color.value}>
                            {color.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Gradient *</Label>
                    <Select
                      value={formData.gradientColor}
                      onValueChange={(value) => setFormData({ ...formData, gradientColor: value })}
                    >
                      <SelectTrigger data-testid="select-new-stat-gradient">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {colorOptions.map((color) => (
                          <SelectItem key={color.value} value={color.value}>
                            {color.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex gap-2 justify-end pt-2 border-t">
                  <Button variant="outline" size="sm" onClick={cancelEdit} data-testid="button-cancel-new">
                    <X className="h-4 w-4 mr-1" />
                    Cancel
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={handleSave} 
                    data-testid="button-save-new"
                    disabled={!formData.label || formData.value === undefined}
                  >
                    <Save className="h-4 w-4 mr-1" />
                    Save New Stat
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {!isAdding && !editingId && (
            <Button
              variant="outline"
              onClick={() => {
                setIsAdding(true);
                resetForm();
              }}
              className="w-full"
              data-testid="button-add-stat"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add New Quick Stat
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
