import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trees, Mountain, Apple, Sparkles, Leaf } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface BuildingCost {
  wood?: number;
  stone?: number;
  food?: number;
  magic?: number;
}

interface BuildingCardProps {
  name: string;
  description: string;
  level?: number;
  cost: BuildingCost;
  sustainabilityScore: number;
  image?: string;
  constructing?: boolean;
  constructionProgress?: number;
  onBuild?: () => void;
}

export default function BuildingCard({ 
  name, 
  description, 
  level = 1, 
  cost, 
  sustainabilityScore,
  image,
  constructing = false,
  constructionProgress = 0,
  onBuild 
}: BuildingCardProps) {
  const resourceIcons = {
    wood: Trees,
    stone: Mountain,
    food: Apple,
    magic: Sparkles
  };

  return (
    <Card className="overflow-hidden hover-elevate transition-all" data-testid={`card-building-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader className="p-0">
        {image ? (
          <div className="h-40 overflow-hidden">
            <img src={image} alt={name} className="w-full h-full object-cover" />
          </div>
        ) : (
          <div className="h-40 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
            <Leaf className="w-16 h-16 text-primary/40" />
          </div>
        )}
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-lg font-serif" data-testid={`text-building-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>{name}</CardTitle>
            <Badge variant="secondary" className="mt-1">Level {level}</Badge>
          </div>
          <div className="flex items-center gap-1 text-chart-1">
            <Leaf className="w-4 h-4" />
            <span className="text-sm font-semibold">{sustainabilityScore}%</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{description}</p>
        
        <div className="flex flex-wrap gap-2">
          {Object.entries(cost).map(([resource, amount]) => {
            const Icon = resourceIcons[resource as keyof typeof resourceIcons];
            return (
              <div key={resource} className="flex items-center gap-1 text-xs" data-testid={`cost-${resource}`}>
                <Icon className="w-3 h-3" />
                <span className="font-mono">{amount}</span>
              </div>
            );
          })}
        </div>

        {constructing && (
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">Building...</p>
            <Progress value={constructionProgress} className="h-2" />
          </div>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
          onClick={onBuild} 
          className="w-full" 
          disabled={constructing}
          data-testid={`button-build-${name.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {constructing ? 'Constructing...' : 'Build'}
        </Button>
      </CardFooter>
    </Card>
  );
}
