import CommunityMemberCard from '../CommunityMemberCard';

export default function CommunityMemberCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
      <CommunityMemberCard
        name="Elara Greenwood"
        role="Master Farmer"
        status="working"
        skills={[
          { name: 'Agriculture', level: 85 },
          { name: 'Composting', level: 72 }
        ]}
        onClick={() => console.log('Clicked Elara')}
      />
      <CommunityMemberCard
        name="Theron Stoneheart"
        role="Builder"
        status="resting"
        skills={[
          { name: 'Construction', level: 78 },
          { name: 'Carpentry', level: 65 }
        ]}
        onClick={() => console.log('Clicked Theron')}
      />
      <CommunityMemberCard
        name="Lyra Starweaver"
        role="Mage Scholar"
        status="learning"
        skills={[
          { name: 'Magic', level: 92 },
          { name: 'Research', level: 88 }
        ]}
        onClick={() => console.log('Clicked Lyra')}
      />
    </div>
  );
}
