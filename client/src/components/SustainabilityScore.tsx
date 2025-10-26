import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Leaf, Zap, Droplets, Trees } from "lucide-react";

interface CategoryScore {
  name: string;
  score: number;
  icon: typeof Leaf;
  color: string;
}

interface SustainabilityScoreProps {
  overallScore: number;
  categories: CategoryScore[];
}

export default function SustainabilityScore({ overallScore, categories }: SustainabilityScoreProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-chart-1";
    if (score >= 50) return "text-chart-2";
    return "text-destructive";
  };

  const getScoreText = (score: number) => {
    if (score >= 90) return "Excellent";
    if (score >= 75) return "Great";
    if (score >= 50) return "Good";
    if (score >= 25) return "Fair";
    return "Poor";
  };

  return (
    <Card data-testid="card-sustainability">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Leaf className="w-5 h-5 text-chart-1" />
          Sustainability Score
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-40 h-40">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-muted/20"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={`${2 * Math.PI * 45}`}
                strokeDashoffset={`${2 * Math.PI * 45 * (1 - overallScore / 100)}`}
                className={getScoreColor(overallScore)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-4xl font-bold font-mono ${getScoreColor(overallScore)}`} data-testid="text-overall-score">
                {overallScore}
              </span>
              <span className="text-sm text-muted-foreground">{getScoreText(overallScore)}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div key={category.name} className="space-y-2" data-testid={`category-${category.name.toLowerCase()}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${category.color}`} />
                    <span className="text-sm font-medium">{category.name}</span>
                  </div>
                  <span className="text-sm font-mono font-semibold">{category.score}%</span>
                </div>
                <Progress value={category.score} className="h-2" />
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
