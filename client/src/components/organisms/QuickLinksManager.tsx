import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Plus, Trash2, ChevronUp, ChevronDown, Edit2, Save, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { insertQuickLinkSchema, type QuickLink, type InsertQuickLink } from "@shared/schema";

interface QuickLinksManagerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  links: QuickLink[];
}

const availableIcons = [
  "Package",
  "Truck",
  "FileText",
  "Users",
  "Calendar",
  "BarChart3",
  "Settings",
  "Home",
  "Mail",
  "Phone",
  "MapPin",
  "Folder",
  "Archive",
  "BookOpen",
  "Briefcase"
];

const colorOptions = [
  { value: "primary", label: "Primary (Blue)" },
  { value: "success", label: "Success (Green)" },
  { value: "warning", label: "Warning (Yellow)" },
  { value: "info", label: "Info (Cyan)" },
  { value: "destructive", label: "Destructive (Red)" }
];

export default function QuickLinksManager({ open, onOpenChange, links }: QuickLinksManagerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<InsertQuickLink>>({
    label: "",
    iconName: "Package",
    iconColor: "primary",
    tooltip: "",
    url: "#",
    order: links.length,
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const createMutation = useMutation({
    mutationFn: async (data: InsertQuickLink) => {
      console.log("Creating quick link with data:", data);
      return await apiRequest("POST", "/api/quick-links", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/quick-links"] });
      toast({ title: "Created successfully" });
      setIsAdding(false);
      resetForm();
    },
    onError: (error: any) => {
      console.error("Failed to create quick link:", error);
      toast({ title: "Error", description: `Failed to create: ${error.message || error}`, variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertQuickLink> }) => {
      return await apiRequest("PATCH", `/api/quick-links/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/quick-links"] });
      toast({ title: "Updated successfully" });
      setEditingId(null);
      resetForm();
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update", variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/quick-links/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/quick-links"] });
      toast({ title: "Deleted successfully" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
    },
  });

  const reorderMutation = useMutation({
    mutationFn: async (ids: string[]) => {
      return await apiRequest("POST", "/api/quick-links/reorder", { ids });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/quick-links"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to reorder", variant: "destructive" });
    },
  });

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    
    if (!formData.label || formData.label.trim() === "") {
      errors.label = "Label is required";
    }
    if (!formData.url || formData.url.trim() === "") {
      errors.url = "URL is required";
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSave = () => {
    const dataToValidate = {
      ...formData,
      order: editingId ? formData.order : (links.length > 0 ? Math.max(...links.map(l => l.order)) + 1 : 0),
    };
    
    const result = insertQuickLinkSchema.safeParse(dataToValidate);
    
    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          errors[err.path[0] as string] = err.message;
        }
      });
      setFormErrors(errors);
      return;
    }
    
    if (editingId) {
      updateMutation.mutate({ id: editingId, data: result.data });
    } else {
      createMutation.mutate(result.data);
    }
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  const handleReorder = (fromIndex: number, toIndex: number) => {
    const newOrder = [...links];
    const [removed] = newOrder.splice(fromIndex, 1);
    newOrder.splice(toIndex, 0, removed);
    const ids = newOrder.map(l => l.id);
    reorderMutation.mutate(ids);
  };

  const startEdit = (link: QuickLink) => {
    setEditingId(link.id);
    setFormData({
      label: link.label,
      iconName: link.iconName,
      iconColor: link.iconColor,
      tooltip: link.tooltip || "",
      url: link.url,
      order: link.order,
    });
    setIsAdding(false);
  };

  const resetForm = () => {
    const maxOrder = links.length > 0 ? Math.max(...links.map(l => l.order)) + 1 : 0;
    setFormData({
      label: "",
      iconName: "Package",
      iconColor: "primary",
      tooltip: "",
      url: "#",
      order: maxOrder,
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
          <DialogTitle>Manage Quick Links</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {links.map((link, index) => (
            <Card key={link.id} className="p-4">
              {editingId === link.id ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>Label</Label>
                      <Input
                        value={formData.label}
                        onChange={(e) => {
                          setFormData({ ...formData, label: e.target.value });
                          if (formErrors.label) {
                            setFormErrors({ ...formErrors, label: "" });
                          }
                        }}
                        data-testid="input-link-label"
                      />
                      {formErrors.label && (
                        <p className="text-xs text-destructive mt-1" data-testid="text-error-label">
                          {formErrors.label}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label>URL</Label>
                      <Input
                        value={formData.url}
                        onChange={(e) => {
                          setFormData({ ...formData, url: e.target.value });
                          if (formErrors.url) {
                            setFormErrors({ ...formErrors, url: "" });
                          }
                        }}
                        data-testid="input-link-url"
                      />
                      {formErrors.url && (
                        <p className="text-xs text-destructive mt-1" data-testid="text-error-url">
                          {formErrors.url}
                        </p>
                      )}
                    </div>
                  </div>
                  <div>
                    <Label>Tooltip (hover text)</Label>
                    <Input
                      value={formData.tooltip || ""}
                      onChange={(e) => setFormData({ ...formData, tooltip: e.target.value })}
                      data-testid="input-link-tooltip"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>Icon</Label>
                      <Select
                        value={formData.iconName}
                        onValueChange={(value) => setFormData({ ...formData, iconName: value })}
                      >
                        <SelectTrigger data-testid="select-link-icon">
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
                        <SelectTrigger data-testid="select-link-icon-color">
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
                  <div className="flex gap-2">
                    <Button onClick={handleSave} size="sm" data-testid="button-save-link">
                      <Save className="h-4 w-4 mr-1" />
                      Save
                    </Button>
                    <Button onClick={cancelEdit} variant="outline" size="sm" data-testid="button-cancel-link">
                      <X className="h-4 w-4 mr-1" />
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-sm font-medium">{link.label}</div>
                    {link.tooltip && <div className="text-xs text-muted-foreground">({link.tooltip})</div>}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleReorder(index, index - 1)}
                      disabled={index === 0}
                      data-testid={`button-move-up-${link.id}`}
                    >
                      <ChevronUp className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleReorder(index, index + 1)}
                      disabled={index === links.length - 1}
                      data-testid={`button-move-down-${link.id}`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => startEdit(link)}
                      data-testid={`button-edit-link-${link.id}`}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(link.id)}
                      data-testid={`button-delete-link-${link.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          ))}

          {isAdding ? (
            <Card className="p-4">
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Label</Label>
                    <Input
                      value={formData.label}
                      onChange={(e) => {
                        setFormData({ ...formData, label: e.target.value });
                        if (formErrors.label) {
                          setFormErrors({ ...formErrors, label: "" });
                        }
                      }}
                      data-testid="input-new-link-label"
                    />
                    {formErrors.label && (
                      <p className="text-xs text-destructive mt-1" data-testid="text-error-new-label">
                        {formErrors.label}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label>URL</Label>
                    <Input
                      value={formData.url}
                      onChange={(e) => {
                        setFormData({ ...formData, url: e.target.value });
                        if (formErrors.url) {
                          setFormErrors({ ...formErrors, url: "" });
                        }
                      }}
                      data-testid="input-new-link-url"
                    />
                    {formErrors.url && (
                      <p className="text-xs text-destructive mt-1" data-testid="text-error-new-url">
                        {formErrors.url}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <Label>Tooltip (hover text)</Label>
                  <Input
                    value={formData.tooltip || ""}
                    onChange={(e) => setFormData({ ...formData, tooltip: e.target.value })}
                    data-testid="input-new-link-tooltip"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Icon</Label>
                    <Select
                      value={formData.iconName}
                      onValueChange={(value) => setFormData({ ...formData, iconName: value })}
                    >
                      <SelectTrigger data-testid="select-new-link-icon">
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
                      <SelectTrigger data-testid="select-new-link-icon-color">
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
                <div className="flex gap-2">
                  <Button onClick={handleSave} size="sm" data-testid="button-save-new-link">
                    <Save className="h-4 w-4 mr-1" />
                    Save
                  </Button>
                  <Button onClick={cancelEdit} variant="outline" size="sm" data-testid="button-cancel-new-link">
                    <X className="h-4 w-4 mr-1" />
                    Cancel
                  </Button>
                </div>
              </div>
            </Card>
          ) : (
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                setIsAdding(true);
                resetForm();
              }}
              data-testid="button-add-link"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Quick Link
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
