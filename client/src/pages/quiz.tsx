import { useState, useEffect } from "react";
import { QuizCard } from "@/components/quiz-card";
import { ScoreDisplay } from "@/components/score-display";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface QuizQuestion {
  id: string;
  topic: string;
  subject: string;
  question: string;
  options: string[];
  difficulty: string;
}

interface QuizData {
  questions: QuizQuestion[];
  topic: string;
}

export default function Quiz() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem("currentQuiz");
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setQuizData(data);
      } catch (e) {
        toast({
          title: "Error",
          description: "Failed to load quiz data",
          variant: "destructive",
        });
        setLocation("/dashboard");
      }
    } else {
      setLocation("/dashboard");
    }
  }, [setLocation, toast]);

  const submitMutation = useMutation({
    mutationFn: async (submissionData: { topic: string; questionIds: string[]; answers: string[] }) => {
      const res = await apiRequest("POST", "/api/quiz/submit", submissionData);
      return res.json();
    },
    onSuccess: (data) => {
      setResult(data);
      setShowResults(true);
      queryClient.invalidateQueries({ queryKey: ["/api/practice/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/practice/history"] });
      localStorage.removeItem("currentQuiz");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit quiz. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleNext = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (quizData && currentQuestion < quizData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else if (quizData) {
      submitMutation.mutate({
        topic: quizData.topic,
        questionIds: quizData.questions.map(q => q.id),
        answers: newAnswers,
      });
    }
  };

  const handleBackToDashboard = () => {
    if (!showResults && quizData) {
      const confirmLeave = window.confirm("Are you sure you want to leave? Your progress will be lost.");
      if (!confirmLeave) return;
      localStorage.removeItem("currentQuiz");
    }
    setLocation("/dashboard");
  };

  if (!quizData) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-muted-foreground">Loading quiz...</p>
        </div>
      </div>
    );
  }

  if (showResults && result) {
    return (
      <div className="space-y-6">
        <Button
          variant="ghost"
          onClick={handleBackToDashboard}
          data-testid="button-back-dashboard"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>
        <ScoreDisplay
          score={result.score}
          totalQuestions={result.totalQuestions}
          correct={result.correct}
          incorrect={result.incorrect}
          skipped={result.skipped}
          estimatedRankRange={result.estimatedRankRange}
        />
      </div>
    );
  }

  if (submitMutation.isPending) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-lg font-semibold mb-2">Calculating your score...</p>
          <p className="text-muted-foreground">Please wait</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Button
          variant="ghost"
          onClick={handleBackToDashboard}
          data-testid="button-back-dashboard"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>
        <div className="text-sm text-muted-foreground">
          Progress: {currentQuestion + 1}/{quizData.questions.length}
        </div>
      </div>

      <QuizCard
        question={quizData.questions[currentQuestion]}
        currentNumber={currentQuestion + 1}
        totalQuestions={quizData.questions.length}
        onNext={handleNext}
      />
    </div>
  );
}
