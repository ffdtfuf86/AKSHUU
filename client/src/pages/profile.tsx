import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Target, TrendingUp, Award, BookOpen } from "lucide-react";

export default function Profile() {
  const stats = [
    { label: "Total Practice Sessions", value: "42", icon: BookOpen },
    { label: "Questions Solved", value: "630", icon: Target },
    { label: "Average Score", value: "78%", icon: TrendingUp },
    { label: "Best Estimated Rank", value: "600-800", icon: Award },
  ];

  const achievements = [
    { title: "Week Warrior", description: "7-day practice streak", earned: true },
    { title: "Century", description: "Solved 100 questions", earned: true },
    { title: "Top Performer", description: "Scored 90%+ in a session", earned: true },
    { title: "Month Master", description: "30-day practice streak", earned: false },
  ];

  return (
    <div className="space-y-8 max-w-6xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Profile</h1>
        <p className="text-muted-foreground">Your learning journey and achievements</p>
      </div>

      <Card data-testid="card-profile-info">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="text-2xl">AS</AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl font-bold" data-testid="text-student-name">Aspiring Student</h2>
              <p className="text-muted-foreground mb-4">JEE/NEET Aspirant 2025</p>
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                <Badge variant="secondary">Physics Enthusiast</Badge>
                <Badge variant="secondary">Chemistry Learner</Badge>
                <Badge variant="secondary">Mathematics Expert</Badge>
              </div>
            </div>
            <Button variant="outline" data-testid="button-edit-profile">Edit Profile</Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index} data-testid={`card-stat-${index}`}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-md bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold" data-testid={`value-stat-${index}`}>{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card data-testid="card-achievements">
        <CardHeader>
          <CardTitle>Achievements</CardTitle>
          <CardDescription>Milestones you've unlocked on your journey</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`p-4 rounded-md border ${achievement.earned ? 'bg-primary/5' : 'opacity-50'}`}
                data-testid={`achievement-${index}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-full ${achievement.earned ? 'bg-primary/10' : 'bg-muted'}`}>
                    <Award className={`h-5 w-5 ${achievement.earned ? 'text-primary' : 'text-muted-foreground'}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{achievement.title}</h3>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card data-testid="card-study-calendar">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Study Calendar
          </CardTitle>
          <CardDescription>Your practice activity over the past month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 28 }, (_, i) => {
              const hasPractice = Math.random() > 0.3;
              return (
                <div
                  key={i}
                  className={`aspect-square rounded-md ${
                    hasPractice ? 'bg-primary/20' : 'bg-muted'
                  }`}
                  title={`Day ${i + 1}`}
                  data-testid={`calendar-day-${i}`}
                />
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
