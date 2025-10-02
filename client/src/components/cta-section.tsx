import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  const handleStart = () => {
    console.log("Start practice journey clicked");
  };

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Start Your Practice Journey Today
        </h2>
        <p className="text-xl mb-8 text-primary-foreground/90">
          Consistent daily practice is the key to cracking JEE/NEET. Start now and track your progress every step of the way.
        </p>
        <Button 
          size="lg" 
          variant="secondary"
          className="h-12 px-8"
          onClick={handleStart}
          data-testid="button-cta-start"
        >
          Begin Practice Now <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </section>
  );
}
