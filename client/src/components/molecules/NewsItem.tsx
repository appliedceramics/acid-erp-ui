import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NewsItemProps {
  title: string;
  content: string;
  onReadMore?: () => void;
}

export default function NewsItem({ title, content, onReadMore }: NewsItemProps) {
  return (
    <div className="space-y-2" data-testid={`news-item-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start gap-2">
        <Info className="h-5 w-5 text-info flex-shrink-0 mt-0.5" />
        <div className="flex-1 space-y-1">
          <h4 className="font-semibold text-sm">{title}</h4>
          <p className="text-sm text-muted-foreground">{content}</p>
          {onReadMore && (
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-auto p-0 text-xs text-info hover:text-info/80"
              onClick={onReadMore}
              data-testid="button-read-more"
            >
              Read more
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
