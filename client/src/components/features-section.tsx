import { Zap, Target, BarChart3, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";

export function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "AI Question Generation",
      description: "Advanced AI creates unique practice questions based on your study topics",
    },
    {
      icon: Target,
      title: "Instant Scoring",
      description: "Get immediate feedback on your performance with detailed score breakdowns",
    },
    {
      icon: BarChart3,
      title: "Rank Estimation",
      description: "Understand where you stand with estimated JEE/NEET rank predictions",
    },
    {
      icon: Clock,
      title: "Track Progress",
      description: "Monitor your daily practice streak and watch your improvement over time",
    },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to help you achieve your dream rank
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover-elevate" data-testid={`card-feature-${index}`}>
              <feature.icon className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
