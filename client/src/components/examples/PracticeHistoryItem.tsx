import { PracticeHistoryItem } from "../practice-history-item";

export default function PracticeHistoryItemExample() {
  return (
    <div className="p-8 max-w-2xl">
      <PracticeHistoryItem
        date="Today, 2:30 PM"
        topic="Thermodynamics - Laws of Thermodynamics"
        score={12}
        totalQuestions={15}
        rankRange="800-1200"
      />
    </div>
  );
}
