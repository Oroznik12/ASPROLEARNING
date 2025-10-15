import { Users, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";

interface EnrollmentStatsProps {
  enrolledCount: number;
}

export default function EnrollmentStats({ enrolledCount }: EnrollmentStatsProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = enrolledCount;
    const duration = 1000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [enrolledCount]);

  return (
    <div className="flex items-center gap-6 p-6 bg-primary/5 rounded-lg border border-primary/20">
      <div className="bg-primary/10 p-3 rounded-lg">
        <Users className="h-8 w-8 text-primary" />
      </div>
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-3xl font-bold text-foreground tabular-nums" data-testid="text-enrollment-count">
            {count.toLocaleString()}
          </span>
          <TrendingUp className="h-5 w-5 text-chart-3" />
        </div>
        <div className="text-sm text-muted-foreground">Students enrolled</div>
      </div>
    </div>
  );
}
