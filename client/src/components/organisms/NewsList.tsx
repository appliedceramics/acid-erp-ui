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
  return (
    <section className="space-y-4" data-testid="section-user-tips-news">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold">User Tips & News</h2>
          <ChevronDown className="h-5 w-5 text-muted-foreground" />
        </div>
        <Button variant="outline" size="sm" data-testid="button-edit-news">
          Edit
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Important Updates</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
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
    </section>
  );
}
