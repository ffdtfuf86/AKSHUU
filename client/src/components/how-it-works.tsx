import { BookOpen, Brain, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

export function HowItWorks() {
  const steps = [
    {
      icon: BookOpen,
      title: "Input Your Topic",
      description: "Tell us what you studied today - from Thermodynamics to Organic Chemistry",
    },
    {
      icon: Brain,
      title: "Solve AI Questions",
      description: "Get 10-15 personalized practice questions tailored to your topic",
    },
    {
      icon: TrendingUp,
      title: "Track Your Rank",
      description: "Receive instant scores and estimated rank ranges to monitor progress",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to accelerate your JEE/NEET preparation
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="p-8 hover-elevate" data-testid={`card-step-${index}`}>
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary mb-3">
                  Step {index + 1}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
