import { useState } from "react";
import { QuizCard } from "@/components/quiz-card";
import { ScoreDisplay } from "@/components/score-display";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function Quiz() {
  const [, setLocation] = useLocation();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      id: 1,
      question: "What is the first law of thermodynamics?",
      options: [
        "Energy can be created but not destroyed",
        "Energy can neither be created nor destroyed",
        "Energy can be destroyed but not created",
        "Energy is always constant",
      ],
      topic: "Thermodynamics",
    },
    {
      id: 2,
      question: "In an isothermal process, which quantity remains constant?",
      options: ["Pressure", "Volume", "Temperature", "Heat"],
      topic: "Thermodynamics",
    },
    {
      id: 3,
      question: "What is entropy?",
      options: [
        "Measure of disorder in a system",
        "Total energy of a system",
        "Temperature of a system",
        "Pressure of a system",
      ],
      topic: "Thermodynamics",
    },
  ];

  const handleNext = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBackToDashboard = () => {
    setLocation("/dashboard");
  };

  if (showResults) {
    const correct = 2;
    const incorrect = 1;
    const skipped = 0;
    const score = correct;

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
          score={score}
          totalQuestions={questions.length}
          correct={correct}
          incorrect={incorrect}
          skipped={skipped}
          estimatedRankRange="800-1200"
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={handleBackToDashboard}
          data-testid="button-back-dashboard"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>
        <div className="text-sm text-muted-foreground">
          Progress: {currentQuestion + 1}/{questions.length}
        </div>
      </div>

      <QuizCard
        question={questions[currentQuestion]}
        currentNumber={currentQuestion + 1}
        totalQuestions={questions.length}
        onNext={handleNext}
      />
    </div>
  );
}
