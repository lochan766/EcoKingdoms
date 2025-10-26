import BuildingCard from '../BuildingCard';
import workshopImg from '@assets/generated_images/Eco-friendly_fantasy_workshop_building_61696943.png';
import farmImg from '@assets/generated_images/Sustainable_fantasy_farm_illustration_1d9555f7.png';

export default function BuildingCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <BuildingCard
        name="Eco Workshop"
        description="A sustainable workshop powered by renewable magic crystals. Produces tools efficiently."
        level={2}
        cost={{ wood: 100, stone: 50, magic: 20 }}
        sustainabilityScore={85}
        image={workshopImg}
        onBuild={() => console.log('Building Eco Workshop')}
      />
      <BuildingCard
        name="Organic Farm"
        description="Grows magical vegetables using composting and natural irrigation systems."
        level={1}
        cost={{ wood: 80, food: 30 }}
        sustainabilityScore={95}
        image={farmImg}
        onBuild={() => console.log('Building Organic Farm')}
      />
      <BuildingCard
        name="Wind Mill"
        description="Harnesses wind energy to power your settlement. Zero emissions!"
        level={3}
        cost={{ wood: 150, stone: 100, magic: 40 }}
        sustainabilityScore={100}
        constructing={true}
        constructionProgress={65}
        onBuild={() => console.log('Building Wind Mill')}
      />
    </div>
  );
}
