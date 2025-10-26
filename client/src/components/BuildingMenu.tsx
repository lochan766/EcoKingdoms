import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Home, Hammer, Zap, Wheat, ScrollText } from "lucide-react";

interface Building {
  id: string;
  name: string;
  category: string;
  icon: typeof Home;
}

interface BuildingMenuProps {
  onSelectBuilding?: (buildingId: string) => void;
}

export default function BuildingMenu({ onSelectBuilding }: BuildingMenuProps) {
  const buildings: Building[] = [
    { id: 'house', name: 'Eco House', category: 'housing', icon: Home },
    { id: 'workshop', name: 'Workshop', category: 'production', icon: Hammer },
    { id: 'windmill', name: 'Wind Mill', category: 'energy', icon: Zap },
    { id: 'farm', name: 'Organic Farm', category: 'food', icon: Wheat },
  ];

  const categories = [
    { id: 'all', label: 'All', icon: ScrollText },
    { id: 'housing', label: 'Housing', icon: Home },
    { id: 'production', label: 'Production', icon: Hammer },
    { id: 'energy', label: 'Energy', icon: Zap },
    { id: 'food', label: 'Food', icon: Wheat },
  ];

  return (
    <Card className="h-full" data-testid="card-building-menu">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-serif">Buildings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-3 h-auto">
            {categories.slice(0, 3).map((category) => {
              const Icon = category.icon;
              return (
                <TabsTrigger 
                  key={category.id} 
                  value={category.id}
                  className="flex flex-col gap-1 py-2"
                  data-testid={`tab-${category.id}`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-xs">{category.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-4 space-y-2">
              {buildings
                .filter(b => category.id === 'all' || b.category === category.id)
                .map((building) => {
                  const Icon = building.icon;
                  return (
                    <Button
                      key={building.id}
                      variant="outline"
                      className="w-full justify-start gap-3 h-auto py-3"
                      onClick={() => onSelectBuilding?.(building.id)}
                      data-testid={`button-select-${building.id}`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{building.name}</span>
                    </Button>
                  );
                })}
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
