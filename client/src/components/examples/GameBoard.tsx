import GameBoard from '../GameBoard';

export default function GameBoardExample() {
  return (
    <div className="w-full h-screen p-6">
      <GameBoard onAddBuilding={() => console.log('Add building clicked')} />
    </div>
  );
}
