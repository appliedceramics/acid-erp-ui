import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import NewsItem from "../molecules/NewsItem";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

interface NewsItemData {
  title: string;
  content: string;
}

interface NewsListProps {
  newsItems?: NewsItemData[];
}

//todo: remove mock functionality
const defaultNews: NewsItemData[] = [
  {
    title: "First time logging in?",
    content: "Upon first login, we will require you to update your profile. Please add your mobile number in format and verify with your mobile number via SMS code for text notifications.",
  },
  {
    title: "Be sure to click open verification",
    content: "To receive SMS notifications for critical alerts and updates, please verify your mobile number through your profile settings.",
  },
];

export default function NewsList({ newsItems = defaultNews }: NewsListProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <section className="space-y-3" data-testid="section-user-tips-news">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-label={isExpanded ? "Collapse news section" : "Expand news section"}
            aria-expanded={isExpanded}
            data-testid="button-toggle-news"
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </Button>
          <h2 className="text-lg font-bold">Tips & Updates</h2>
        </div>
        <Button variant="outline" size="sm" data-testid="button-edit-news">
          Edit
        </Button>
      </div>

      {isExpanded && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Important Updates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pb-3">
            {newsItems.map((item, index) => (
              <NewsItem
                key={index}
                title={item.title}
                content={item.content}
                onReadMore={() => console.log(`Read more: ${item.title}`)}
              />
            ))}
          </CardContent>
        </Card>
      )}
    </section>
  );
}
