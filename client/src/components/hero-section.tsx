import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";
import heroImage from "@assets/generated_images/Students_studying_together_motivation_775bf7f8.png";

export function HeroSection() {
  const [topic, setTopic] = useState("");

  const handleGetStarted = () => {
    console.log("Get started with topic:", topic);
  };

  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/60" />
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="text-primary-foreground/90 font-medium">AI-Powered Practice</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
            Master JEE/NEET Through Daily Practice
          </h1>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl">
            Get personalized practice questions based on topics you study. Track your progress and estimate your rank with every practice session.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <Input
              placeholder="e.g., Thermodynamics, Kinematics, Organic Chemistry"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="flex-1 h-12 bg-background/10 backdrop-blur-sm border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
              data-testid="input-hero-topic"
            />
            <Button 
              size="lg" 
              className="h-12 px-8"
              onClick={handleGetStarted}
              data-testid="button-hero-start"
            >
              Start Practicing <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          <p className="text-sm text-primary-foreground/70">
            Join thousands of students practicing daily
          </p>
        </div>
      </div>
    </section>
  );
}
