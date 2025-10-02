import { TopicInputCard } from "@/components/topic-input-card";
import { StatsCard } from "@/components/stats-card";
import { Flame, Target, TrendingUp, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PracticeHistoryItem } from "@/components/practice-history-item";

export default function Dashboard() {
  const recentPractice = [
    {
      date: "Today, 2:30 PM",
      topic: "Thermodynamics - Laws of Thermodynamics",
      score: 12,
      totalQuestions: 15,
      rankRange: "800-1200",
    },
    {
      date: "Yesterday, 4:15 PM",
      topic: "Kinematics - Motion in a Straight Line",
      score: 10,
      totalQuestions: 15,
      rankRange: "1500-2000",
    },
    {
      date: "2 days ago",
      topic: "Organic Chemistry - Hydrocarbons",
      score: 13,
      totalQuestions: 15,
      rankRange: "600-1000",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Track your progress and continue practicing</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Current Streak"
          value="7 days"
          icon={Flame}
          description="Keep it up!"
        />
        <StatsCard
          title="Total Questions"
          value="245"
          icon={Target}
          description="Solved this month"
        />
        <StatsCard
          title="Average Score"
          value="78%"
          icon={TrendingUp}
          description="+5% from last week"
        />
        <StatsCard
          title="Best Rank"
          value="600-800"
          icon={Award}
          description="Estimated range"
        />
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
              {recentPractice.map((practice, index) => (
                <PracticeHistoryItem key={index} {...practice} />
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
