import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle2, XCircle, AlertCircle, TrendingUp } from "lucide-react";

interface ScoreDisplayProps {
  score: number;
  totalQuestions: number;
  correct: number;
  incorrect: number;
  skipped: number;
  estimatedRankRange: string;
}

export function ScoreDisplay({
  score,
  totalQuestions,
  correct,
  incorrect,
  skipped,
  estimatedRankRange,
}: ScoreDisplayProps) {
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <Card className="max-w-2xl mx-auto" data-testid="card-score-display">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl mb-2">Practice Complete!</CardTitle>
        <CardDescription>Here's how you performed</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center justify-center p-8">
          <div className="relative w-40 h-40 mb-6">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="currentColor"
                strokeWidth="12"
                fill="none"
                className="text-muted"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="currentColor"
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 70}`}
                strokeDashoffset={`${2 * Math.PI * 70 * (1 - percentage / 100)}`}
                className="text-primary transition-all duration-1000"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl font-bold" data-testid="text-percentage">{percentage}%</div>
                <div className="text-sm text-muted-foreground">Score</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 rounded-md bg-chart-2/10">
            <CheckCircle2 className="h-6 w-6 text-chart-2 mx-auto mb-2" />
            <div className="text-2xl font-bold" data-testid="text-correct">{correct}</div>
            <div className="text-sm text-muted-foreground">Correct</div>
          </div>
          <div className="text-center p-4 rounded-md bg-destructive/10">
            <XCircle className="h-6 w-6 text-destructive mx-auto mb-2" />
            <div className="text-2xl font-bold" data-testid="text-incorrect">{incorrect}</div>
            <div className="text-sm text-muted-foreground">Incorrect</div>
          </div>
          <div className="text-center p-4 rounded-md bg-chart-3/10">
            <AlertCircle className="h-6 w-6 text-chart-3 mx-auto mb-2" />
            <div className="text-2xl font-bold" data-testid="text-skipped">{skipped}</div>
            <div className="text-sm text-muted-foreground">Skipped</div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 rounded-md bg-primary/10">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-5 w-5 text-primary" />
              <div>
                <div className="font-semibold">Estimated Rank Range</div>
                <div className="text-sm text-muted-foreground">Based on this performance</div>
              </div>
            </div>
            <Badge variant="secondary" className="text-lg px-4 py-2" data-testid="badge-rank-range">
              {estimatedRankRange}
            </Badge>
          </div>

          <Alert data-testid="alert-disclaimer">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-sm">
              This rank is an estimate based on your current performance. Consistent daily practice with this level of performance could help you achieve this rank range. Actual results may vary.
            </AlertDescription>
          </Alert>
        </div>
      </CardContent>
    </Card>
  );
}
