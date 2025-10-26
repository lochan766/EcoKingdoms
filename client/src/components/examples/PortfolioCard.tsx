import PortfolioCard from '../PortfolioCard';
import bedroomImg from '@assets/generated_images/Luxury_bedroom_wallpaper_showcase_f0b6622a.png';
import diningImg from '@assets/generated_images/Botanical_wallpaper_dining_room_f76ad6d1.png';
import officeImg from '@assets/generated_images/Home_office_accent_wall_33c9ee66.png';

export default function PortfolioCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <PortfolioCard
        image={bedroomImg}
        title="Elegant Bedroom"
        category="Residential"
        onClick={() => console.log('Clicked bedroom')}
      />
      <PortfolioCard
        image={diningImg}
        title="Botanical Dining"
        category="Residential"
        onClick={() => console.log('Clicked dining')}
      />
      <PortfolioCard
        image={officeImg}
        title="Modern Office"
        category="Commercial"
        onClick={() => console.log('Clicked office')}
      />
    </div>
  );
}
