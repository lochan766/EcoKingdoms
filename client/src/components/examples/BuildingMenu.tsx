import BuildingMenu from '../BuildingMenu';

export default function BuildingMenuExample() {
  return (
    <div className="max-w-sm p-6">
      <BuildingMenu onSelectBuilding={(id) => console.log('Selected building:', id)} />
    </div>
  );
}
