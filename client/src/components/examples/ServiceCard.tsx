import ServiceCard from '../ServiceCard';
import { Wallpaper, Paintbrush, Home } from 'lucide-react';

export default function ServiceCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      <ServiceCard
        icon={Wallpaper}
        title="Wallpaper Installation"
        description="Professional installation of premium wallpapers with precision and care. We handle all types including vinyl, fabric, and custom designs."
      />
      <ServiceCard
        icon={Paintbrush}
        title="Custom Painting"
        description="Expert painting services using high-quality materials. From accent walls to full room transformations."
      />
      <ServiceCard
        icon={Home}
        title="Home Decor"
        description="Complete home styling and decor solutions. We help you create cohesive, beautiful spaces that reflect your personality."
      />
    </div>
  );
}
