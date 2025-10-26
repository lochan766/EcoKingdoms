import GameHeader from '../GameHeader';

export default function GameHeaderExample() {
  return (
    <GameHeader
      kingdomName="Verdant Valley"
      level={5}
      resources={{
        wood: 1250,
        stone: 890,
        food: 2100,
        magic: 340
      }}
      onMenuToggle={() => console.log('Menu toggled')}
    />
  );
}
