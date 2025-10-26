import { useState } from "react";
import GameHeader from "@/components/GameHeader";
import GameBoard from "@/components/GameBoard";
import ResourceCard from "@/components/ResourceCard";
import BuildingCard from "@/components/BuildingCard";
import SustainabilityScore from "@/components/SustainabilityScore";
import BuildingMenu from "@/components/BuildingMenu";
import CommunityMemberCard from "@/components/CommunityMemberCard";
import { Trees, Mountain, Apple, Sparkles, Zap, Droplets, Leaf } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import workshopImg from '@assets/generated_images/Eco-friendly_fantasy_workshop_building_61696943.png';
import farmImg from '@assets/generated_images/Sustainable_fantasy_farm_illustration_1d9555f7.png';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Game() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  //todo: remove mock functionality - replace with real game state
  const resources = {
    wood: 1250,
    stone: 890,
    food: 2100,
    magic: 340
  };

  const sustainabilityCategories = [
    { name: 'Energy', score: 85, icon: Zap, color: 'text-chart-2' },
    { name: 'Water', score: 72, icon: Droplets, color: 'text-chart-3' },
    { name: 'Biodiversity', score: 90, icon: Trees, color: 'text-chart-1' },
    { name: 'Waste', score: 68, icon: Leaf, color: 'text-chart-4' },
  ];

  const buildings = [
    {
      name: "Eco Workshop",
      description: "A sustainable workshop powered by renewable magic crystals.",
      level: 2,
      cost: { wood: 100, stone: 50, magic: 20 },
      sustainabilityScore: 85,
      image: workshopImg
    },
    {
      name: "Organic Farm",
      description: "Grows magical vegetables using composting and natural irrigation.",
      level: 1,
      cost: { wood: 80, food: 30 },
      sustainabilityScore: 95,
      image: farmImg
    },
    {
      name: "Wind Mill",
      description: "Harnesses wind energy to power your settlement.",
      level: 3,
      cost: { wood: 150, stone: 100, magic: 40 },
      sustainabilityScore: 100,
      constructing: true,
      constructionProgress: 65
    }
  ];

  const communityMembers = [
    {
      name: "Elara Greenwood",
      role: "Master Farmer",
      status: 'working' as const,
      skills: [
        { name: 'Agriculture', level: 85 },
        { name: 'Composting', level: 72 }
      ]
    },
    {
      name: "Theron Stoneheart",
      role: "Builder",
      status: 'resting' as const,
      skills: [
        { name: 'Construction', level: 78 },
        { name: 'Carpentry', level: 65 }
      ]
    },
    {
      name: "Lyra Starweaver",
      role: "Mage Scholar",
      status: 'learning' as const,
      skills: [
        { name: 'Magic', level: 92 },
        { name: 'Research', level: 88 }
      ]
    }
  ];

  const SidebarContent = () => (
    <div className="h-full flex flex-col gap-6 p-6">
      <SustainabilityScore overallScore={79} categories={sustainabilityCategories} />
      <BuildingMenu onSelectBuilding={(id) => console.log('Selected building:', id)} />
    </div>
  );

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <GameHeader
        kingdomName="Verdant Valley"
        level={5}
        resources={resources}
        onMenuToggle={() => setMobileMenuOpen(true)}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-80 border-r bg-card/50 overflow-auto">
          <SidebarContent />
        </aside>

        {/* Mobile Sidebar */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetContent side="left" className="w-80 p-0">
            <ScrollArea className="h-full">
              <SidebarContent />
            </ScrollArea>
          </SheetContent>
        </Sheet>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            {/* Resources Grid - Mobile */}
            <div className="grid grid-cols-2 sm:hidden gap-3">
              <ResourceCard name="Wood" amount={resources.wood} icon={Trees} trend={45} color="text-amber-700 dark:text-amber-500" />
              <ResourceCard name="Stone" amount={resources.stone} icon={Mountain} trend={22} color="text-slate-600 dark:text-slate-400" />
              <ResourceCard name="Food" amount={resources.food} icon={Apple} trend={-15} color="text-red-600 dark:text-red-500" />
              <ResourceCard name="Magic" amount={resources.magic} icon={Sparkles} trend={8} color="text-blue-500 dark:text-blue-400" />
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList>
                <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
                <TabsTrigger value="buildings" data-testid="tab-buildings">Buildings</TabsTrigger>
                <TabsTrigger value="community" data-testid="tab-community">Community</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6 mt-6">
                <GameBoard onAddBuilding={() => console.log('Add building')} />
                
                <div>
                  <h2 className="text-2xl font-serif font-bold mb-4">Recent Constructions</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {buildings.slice(0, 3).map((building, idx) => (
                      <BuildingCard
                        key={idx}
                        {...building}
                        onBuild={() => console.log('Building:', building.name)}
                      />
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="buildings" className="mt-6">
                <div>
                  <h2 className="text-2xl font-serif font-bold mb-4">All Buildings</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {buildings.map((building, idx) => (
                      <BuildingCard
                        key={idx}
                        {...building}
                        onBuild={() => console.log('Building:', building.name)}
                      />
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="community" className="mt-6">
                <div>
                  <h2 className="text-2xl font-serif font-bold mb-4">Community Members</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {communityMembers.map((member, idx) => (
                      <CommunityMemberCard
                        key={idx}
                        {...member}
                        onClick={() => console.log('Clicked:', member.name)}
                      />
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}
