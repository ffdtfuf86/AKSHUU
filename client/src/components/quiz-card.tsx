import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ChevronRight } from "lucide-react";

interface Question {
  id: string;
  question: string;
  options: string[];
  topic: string;
}

interface QuizCardProps {
  question: Question;
  currentNumber: number;
  totalQuestions: number;
  onNext: (answer: string) => void;
}

export function QuizCard({ question, currentNumber, totalQuestions, onNext }: QuizCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");

  const handleNext = () => {
    if (selectedAnswer) {
      console.log(`Question ${currentNumber}: Selected answer ${selectedAnswer}`);
      onNext(selectedAnswer);
      setSelectedAnswer("");
    }
  };

  return (
    <Card className="max-w-4xl mx-auto" data-testid="card-quiz">
      <CardHeader>
        <div className="flex items-center justify-between gap-4 mb-2">
          <Badge variant="secondary" data-testid="badge-question-number">
            Question {currentNumber} of {totalQuestions}
          </Badge>
          <Badge variant="outline" data-testid="badge-topic">{question.topic}</Badge>
        </div>
        <CardTitle className="text-xl font-mono leading-relaxed">
          {question.question}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 p-4 rounded-md border hover-elevate"
                data-testid={`option-${index}`}
              >
                <RadioGroupItem value={option} id={`option-${index}`} />
                <Label
                  htmlFor={`option-${index}`}
                  className="flex-1 cursor-pointer font-medium"
                >
                  {option}
                </Label>
              </div>
            ))}
          </div>
        </RadioGroup>
      </CardContent>
      <CardFooter className="flex justify-between gap-4">
        <div className="text-sm text-muted-foreground">
          Select an option to continue
        </div>
        <Button
          onClick={handleNext}
          disabled={!selectedAnswer}
          data-testid="button-next-question"
        >
          {currentNumber === totalQuestions ? "Submit" : "Next"}
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
