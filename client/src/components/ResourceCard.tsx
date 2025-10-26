import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface ResourceCardProps {
  name: string;
  amount: number;
  icon: LucideIcon;
  trend?: number;
  color?: string;
}

export default function ResourceCard({ name, amount, icon: Icon, trend, color = "text-primary" }: ResourceCardProps) {
  return (
    <Card className="p-4 hover-elevate active-elevate-2 cursor-pointer transition-shadow" data-testid={`card-resource-${name.toLowerCase()}`}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={`${color}`}>
            <Icon className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{name}</p>
            <p className="text-2xl font-mono font-semibold" data-testid={`text-amount-${name.toLowerCase()}`}>{amount.toLocaleString()}</p>
          </div>
        </div>
        {trend !== undefined && (
          <div className={`text-sm font-medium ${trend >= 0 ? 'text-chart-1' : 'text-destructive'}`}>
            {trend >= 0 ? '+' : ''}{trend}/turn
          </div>
        )}
      </div>
    </Card>
  );
}
