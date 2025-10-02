import { StatsCard } from "../stats-card";
import { Flame } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <StatsCard
        title="Current Streak"
        value="7 days"
        icon={Flame}
        description="Keep it up!"
      />
    </div>
  );
}
