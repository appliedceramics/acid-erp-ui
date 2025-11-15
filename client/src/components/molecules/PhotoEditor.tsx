import { useState, useRef, useCallback } from "react";
import { Dialog, DialogContent, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ZoomIn, ZoomOut, RotateCw, Plus, Minus } from "lucide-react";

interface PhotoEditorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  imageUrl: string;
  onSave: (editedImageData: string) => void;
}

export default function PhotoEditor({ open, onOpenChange, imageUrl, onSave }: PhotoEditorProps) {
  const [zoom, setZoom] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [currentTab, setCurrentTab] = useState("zoom");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  }, [isDragging, dragStart]);

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleZoomChange = (value: number[]) => {
    setZoom(value[0]);
  };

  const handleRotationChange = (value: number[]) => {
    setRotation(value[0]);
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size for circular crop
    const size = 300;
    canvas.width = size;
    canvas.height = size;

    // Create circular clipping path
    ctx.save();
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    // Draw the image with transformations
    const img = new Image();
    img.src = imageUrl;
    img.onload = () => {
      ctx.translate(size / 2, size / 2);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.scale(zoom / 100, zoom / 100);
      ctx.translate(-size / 2 + position.x, -size / 2 + position.y);
      ctx.drawImage(img, 0, 0, size, size);
      ctx.restore();

      // Export as data URL
      const dataUrl = canvas.toDataURL("image/png");
      onSave(dataUrl);
      onOpenChange(false);
    };
  };

  const handleCancel = () => {
    // Reset all values
    setZoom(100);
    setRotation(0);
    setPosition({ x: 0, y: 0 });
    onOpenChange(false);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[600px]" data-testid="dialog-photo-editor">
          <div className="flex flex-col gap-4">
            {/* Photo Preview with Circular Crop */}
            <div 
              ref={containerRef}
              className="relative w-full aspect-square bg-muted rounded-lg overflow-hidden cursor-move"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              data-testid="photo-editor-container"
            >
              {/* Image */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  transform: `translate(${position.x}px, ${position.y}px) scale(${zoom / 100}) rotate(${rotation}deg)`,
                  transformOrigin: 'center center',
                  transition: isDragging ? 'none' : 'transform 0.1s ease-out',
                }}
              >
                <img
                  src={imageUrl}
                  alt="Edit preview"
                  className="max-w-full max-h-full object-contain select-none pointer-events-none"
                  draggable={false}
                  data-testid="img-preview"
                />
              </div>
              
              {/* Circular Crop Overlay */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Dark overlay outside circle */}
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <mask id="circleMask">
                      <rect width="100" height="100" fill="white" />
                      <circle cx="50" cy="50" r="40" fill="black" />
                    </mask>
                  </defs>
                  <rect 
                    width="100" 
                    height="100" 
                    fill="black" 
                    fillOpacity="0.6" 
                    mask="url(#circleMask)"
                  />
                </svg>
                
                {/* Circle border */}
                <svg className="w-full h-full absolute inset-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="40" 
                    fill="none" 
                    stroke="white" 
                    strokeWidth="0.5"
                    strokeDasharray="2 2"
                    opacity="0.8"
                  />
                </svg>
              </div>
            </div>

            {/* Instructions */}
            <p className="text-sm text-center text-muted-foreground" data-testid="text-instructions">
              Edit your photo by moving or resizing the circle.
            </p>

            {/* Controls */}
            <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="zoom" data-testid="tab-zoom">
                  <ZoomIn className="h-4 w-4 mr-2" />
                  Zoom
                </TabsTrigger>
                <TabsTrigger value="rotate" data-testid="tab-rotate">
                  <RotateCw className="h-4 w-4 mr-2" />
                  Rotate
                </TabsTrigger>
              </TabsList>

              <TabsContent value="zoom" className="space-y-4">
                <div className="flex items-center gap-3">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setZoom(Math.max(50, zoom - 10))}
                    data-testid="button-zoom-out"
                    aria-label="Zoom out"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  
                  <div className="flex-1">
                    <Slider
                      value={[zoom]}
                      onValueChange={handleZoomChange}
                      min={50}
                      max={200}
                      step={1}
                      className="w-full"
                      data-testid="slider-zoom"
                      aria-label="Zoom level"
                    />
                  </div>
                  
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setZoom(Math.min(200, zoom + 10))}
                    data-testid="button-zoom-in"
                    aria-label="Zoom in"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="text-center text-sm text-muted-foreground" data-testid="text-zoom-value">
                  {zoom}%
                </div>
              </TabsContent>

              <TabsContent value="rotate" className="space-y-4">
                <div className="flex items-center gap-3">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setRotation((rotation - 15 + 360) % 360)}
                    data-testid="button-rotate-left"
                    aria-label="Rotate left"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  
                  <div className="flex-1">
                    <Slider
                      value={[rotation]}
                      onValueChange={handleRotationChange}
                      min={0}
                      max={359}
                      step={1}
                      className="w-full"
                      data-testid="slider-rotate"
                      aria-label="Rotation angle"
                    />
                  </div>
                  
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setRotation((rotation + 15) % 360)}
                    data-testid="button-rotate-right"
                    aria-label="Rotate right"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="text-center text-sm text-muted-foreground" data-testid="text-rotation-value">
                  {rotation}°
                </div>
              </TabsContent>
            </Tabs>

            {/* Hidden canvas for generating final image */}
            <canvas ref={canvasRef} className="hidden" />

            {/* Action Buttons */}
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                data-testid="button-cancel-edit"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleSave}
                data-testid="button-save-edit"
              >
                Save Photo
              </Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
