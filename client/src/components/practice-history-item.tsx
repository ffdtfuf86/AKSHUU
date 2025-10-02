import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, TrendingUp } from "lucide-react";

interface PracticeHistoryItemProps {
  date: string;
  topic: string;
  score: number;
  totalQuestions: number;
  rankRange: string;
}

export function PracticeHistoryItem({
  date,
  topic,
  score,
  totalQuestions,
  rankRange,
}: PracticeHistoryItemProps) {
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <Card className="hover-elevate" data-testid="card-history-item">
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span data-testid="text-date">{date}</span>
            </div>
            <h3 className="font-semibold text-lg" data-testid="text-topic">{topic}</h3>
            <div className="flex items-center gap-3">
              <Badge variant="outline" data-testid="badge-score">
                {score}/{totalQuestions} ({percentage}%)
              </Badge>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="h-4 w-4" />
                <span data-testid="text-rank">Rank: {rankRange}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
