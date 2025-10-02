import { ScoreDisplay } from "../score-display";

export default function ScoreDisplayExample() {
  return (
    <div className="p-8">
      <ScoreDisplay
        score={12}
        totalQuestions={15}
        correct={12}
        incorrect={2}
        skipped={1}
        estimatedRankRange="800-1200"
      />
    </div>
  );
}
