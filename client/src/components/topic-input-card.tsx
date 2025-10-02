import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export function TopicInputCard() {
  const [topic, setTopic] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    if (!topic.trim()) return;
    setIsGenerating(true);
    console.log("Generating questions for:", topic);
    setTimeout(() => {
      setIsGenerating(false);
      setTopic("");
    }, 2000);
  };

  return (
    <Card data-testid="card-topic-input">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          Today's Practice
        </CardTitle>
        <CardDescription>
          Enter the topics you studied today to generate practice questions
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input
          placeholder="e.g., Thermodynamics, Kinematics, Organic Chemistry"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
          data-testid="input-topic"
        />
        <Button
          className="w-full"
          onClick={handleGenerate}
          disabled={!topic.trim() || isGenerating}
          data-testid="button-generate-questions"
        >
          {isGenerating ? "Generating..." : "Generate Questions"}
        </Button>
        <p className="text-xs text-muted-foreground">
          Tip: Be specific about the chapter or concept for better questions
        </p>
      </CardContent>
    </Card>
  );
}
