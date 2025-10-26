import villageImg from '@assets/generated_images/Sustainable_fantasy_village_aerial_view_1ec8c78f.png';
import { Button } from "@/components/ui/button";
import { Plus, Info } from "lucide-react";

interface GameBoardProps {
  onAddBuilding?: () => void;
}

export default function GameBoard({ onAddBuilding }: GameBoardProps) {
  return (
    <div className="relative h-full min-h-[500px] rounded-lg overflow-hidden" data-testid="game-board">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${villageImg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/40 to-transparent" />
      </div>

      <div className="relative h-full flex flex-col">
        <div className="flex-1 p-6">
          <div className="flex items-start justify-between">
            <div className="bg-card/90 backdrop-blur-sm rounded-lg p-4 border max-w-md">
              <div className="flex items-start gap-2">
                <Info className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <h3 className="font-serif font-semibold mb-1">Welcome to Your Realm</h3>
                  <p className="text-sm text-muted-foreground">
                    Build sustainable structures, manage resources wisely, and watch your eco-friendly community flourish!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          <Button 
            size="lg" 
            className="gap-2"
            onClick={onAddBuilding}
            data-testid="button-add-building"
          >
            <Plus className="w-5 h-5" />
            Place New Building
          </Button>
        </div>
      </div>
    </div>
  );
}
