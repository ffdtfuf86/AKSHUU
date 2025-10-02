import { TopicInputCard } from "@/components/topic-input-card";
import { StatsCard } from "@/components/stats-card";
import { Flame, Target, TrendingUp, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PracticeHistoryItem } from "@/components/practice-history-item";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery<{
    totalSessions: number;
    totalQuestions: number;
    averageScore: number;
    currentStreak: number;
    bestRank: string;
  }>({
    queryKey: ["/api/practice/stats"],
  });

  const { data: history, isLoading: historyLoading } = useQuery<Array<{
    id: string;
    topic: string;
    score: number;
    totalQuestions: number;
    correct: number;
    incorrect: number;
    skipped: number;
    estimatedRankRange: string;
    completedAt: string;
  }>>({
    queryKey: ["/api/practice/history"],
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return `Today, ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
    } else if (diffDays === 1) {
      return `Yesterday, ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Track your progress and continue practicing</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statsLoading ? (
          <>
            {[...Array(4)].map((_, i) => (
              <Card key={i}>
                <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-16 mb-1" />
                  <Skeleton className="h-3 w-24" />
                </CardContent>
              </Card>
            ))}
          </>
        ) : (
          <>
            <StatsCard
              title="Current Streak"
              value={`${stats?.currentStreak || 0} days`}
              icon={Flame}
              description={(stats?.currentStreak ?? 0) > 0 ? "Keep it up!" : "Start practicing today!"}
            />
            <StatsCard
              title="Total Questions"
              value={stats?.totalQuestions || 0}
              icon={Target}
              description={`${stats?.totalSessions || 0} practice sessions`}
            />
            <StatsCard
              title="Average Score"
              value={`${stats?.averageScore || 0}%`}
              icon={TrendingUp}
              description={(stats?.totalSessions ?? 0) > 0 ? "Keep improving!" : "No sessions yet"}
            />
            <StatsCard
              title="Best Rank"
              value={stats?.bestRank || "N/A"}
              icon={Award}
              description="Estimated range"
            />
          </>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <TopicInputCard />
        </div>

        <div className="lg:col-span-2">
          <Card data-testid="card-recent-activity">
            <CardHeader>
              <CardTitle>Recent Practice Sessions</CardTitle>
              <CardDescription>Your latest practice activity</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {historyLoading ? (
                <>
                  {[...Array(3)].map((_, i) => (
                    <Card key={i}>
                      <CardContent className="p-6">
                        <Skeleton className="h-4 w-32 mb-2" />
                        <Skeleton className="h-6 w-48 mb-2" />
                        <Skeleton className="h-4 w-40" />
                      </CardContent>
                    </Card>
                  ))}
                </>
              ) : history && history.length > 0 ? (
                history.slice(0, 5).map((practice: any) => (
                  <PracticeHistoryItem
                    key={practice.id}
                    date={formatDate(practice.completedAt)}
                    topic={practice.topic}
                    score={practice.score}
                    totalQuestions={practice.totalQuestions}
                    rankRange={practice.estimatedRankRange}
                  />
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No practice sessions yet. Start practicing to see your history!</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
