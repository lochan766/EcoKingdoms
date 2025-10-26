import Hero from '../Hero';
import heroImg from '@assets/generated_images/Professional_wallpaper_installation_hero_640d26d8.png';

export default function HeroExample() {
  return (
    <Hero
      image={heroImg}
      title="Transform Your Space"
      subtitle="Expert wallpaper installation and home decor solutions for discerning homeowners"
    />
  );
}
