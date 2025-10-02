import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export function TopicInputCard() {
  const [topic, setTopic] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const generateMutation = useMutation({
    mutationFn: async (topic: string) => {
      const res = await apiRequest("POST", "/api/quiz/generate", { topic, count: 15 });
      return res.json();
    },
    onSuccess: (data) => {
      localStorage.setItem("currentQuiz", JSON.stringify(data));
      setLocation("/quiz");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to generate questions. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleGenerate = () => {
    if (!topic.trim()) {
      toast({
        title: "Topic required",
        description: "Please enter a topic to generate questions.",
        variant: "destructive",
      });
      return;
    }
    generateMutation.mutate(topic);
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
          disabled={generateMutation.isPending}
          data-testid="input-topic"
        />
        <Button
          className="w-full"
          onClick={handleGenerate}
          disabled={!topic.trim() || generateMutation.isPending}
          data-testid="button-generate-questions"
        >
          {generateMutation.isPending ? "Generating..." : "Generate Questions"}
        </Button>
        <p className="text-xs text-muted-foreground">
          Tip: Be specific about the chapter or concept for better questions
        </p>
      </CardContent>
    </Card>
  );
}
