import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PortfolioCard from "@/components/PortfolioCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import bedroomImg from '@assets/generated_images/Luxury_bedroom_wallpaper_showcase_f0b6622a.png';
import diningImg from '@assets/generated_images/Botanical_wallpaper_dining_room_f76ad6d1.png';
import officeImg from '@assets/generated_images/Home_office_accent_wall_33c9ee66.png';
import nurseryImg from '@assets/generated_images/Nursery_with_floral_wallpaper_c3372674.png';
import entrywayImg from '@assets/generated_images/Dramatic_entryway_wallpaper_6e23a545.png';
import heroImg from '@assets/generated_images/Professional_wallpaper_installation_hero_640d26d8.png';

export default function Portfolio() {
  const projects = [
    { image: bedroomImg, title: "Elegant Bedroom", category: "Residential" },
    { image: diningImg, title: "Botanical Dining", category: "Residential" },
    { image: officeImg, title: "Modern Office", category: "Commercial" },
    { image: nurseryImg, title: "Charming Nursery", category: "Residential" },
    { image: entrywayImg, title: "Grand Entryway", category: "Residential" },
    { image: heroImg, title: "Living Room Transformation", category: "Residential" },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6" data-testid="text-page-title">
            Our Portfolio
          </h1>
          <p className="text-xl text-muted-foreground">
            Explore our collection of stunning transformations
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-12 flex justify-center">
            <TabsTrigger value="all" data-testid="tab-all">All Projects</TabsTrigger>
            <TabsTrigger value="residential" data-testid="tab-residential">Residential</TabsTrigger>
            <TabsTrigger value="commercial" data-testid="tab-commercial">Commercial</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <PortfolioCard
                  key={index}
                  {...project}
                  onClick={() => console.log('View project:', project.title)}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="residential" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.filter(p => p.category === 'Residential').map((project, index) => (
                <PortfolioCard
                  key={index}
                  {...project}
                  onClick={() => console.log('View project:', project.title)}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="commercial" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.filter(p => p.category === 'Commercial').map((project, index) => (
                <PortfolioCard
                  key={index}
                  {...project}
                  onClick={() => console.log('View project:', project.title)}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
}
