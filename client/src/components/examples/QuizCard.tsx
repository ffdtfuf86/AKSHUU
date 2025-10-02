import { QuizCard } from "../quiz-card";

export default function QuizCardExample() {
  const sampleQuestion = {
    id: "1",
    question: "What is the first law of thermodynamics?",
    options: [
      "Energy can be created but not destroyed",
      "Energy can neither be created nor destroyed",
      "Energy can be destroyed but not created",
      "Energy is always constant",
    ],
    topic: "Thermodynamics",
  };

  return (
    <div className="p-8">
      <QuizCard
        question={sampleQuestion}
        currentNumber={1}
        totalQuestions={15}
        onNext={(answer) => console.log("Selected:", answer)}
      />
    </div>
  );
}
