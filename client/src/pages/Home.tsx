import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import PortfolioCard from "@/components/PortfolioCard";
import StatCard from "@/components/StatCard";
import TestimonialCard from "@/components/TestimonialCard";
import { Button } from "@/components/ui/button";
import { Wallpaper, Paintbrush, Home as HomeIcon } from "lucide-react";
import { Link } from "wouter";
import heroImg from '@assets/generated_images/Professional_wallpaper_installation_hero_640d26d8.png';
import bedroomImg from '@assets/generated_images/Luxury_bedroom_wallpaper_showcase_f0b6622a.png';
import diningImg from '@assets/generated_images/Botanical_wallpaper_dining_room_f76ad6d1.png';
import officeImg from '@assets/generated_images/Home_office_accent_wall_33c9ee66.png';
import nurseryImg from '@assets/generated_images/Nursery_with_floral_wallpaper_c3372674.png';
import entrywayImg from '@assets/generated_images/Dramatic_entryway_wallpaper_6e23a545.png';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <Hero
        image={heroImg}
        title="Transform Your Space"
        subtitle="Expert wallpaper installation and home decor solutions for discerning homeowners"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions for all your home transformation needs
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
            icon={HomeIcon}
            title="Home Decor"
            description="Complete home styling and decor solutions. We help you create cohesive, beautiful spaces that reflect your personality."
          />
        </div>
      </section>

      <section className="bg-muted/30 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our recent transformations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <PortfolioCard
              image={bedroomImg}
              title="Elegant Bedroom"
              category="Residential"
              onClick={() => console.log('View project')}
            />
            <PortfolioCard
              image={diningImg}
              title="Botanical Dining"
              category="Residential"
              onClick={() => console.log('View project')}
            />
            <PortfolioCard
              image={officeImg}
              title="Modern Office"
              category="Commercial"
              onClick={() => console.log('View project')}
            />
            <PortfolioCard
              image={nurseryImg}
              title="Charming Nursery"
              category="Residential"
              onClick={() => console.log('View project')}
            />
            <PortfolioCard
              image={entrywayImg}
              title="Grand Entryway"
              category="Residential"
              onClick={() => console.log('View project')}
            />
            <div className="aspect-square rounded-lg border-2 border-dashed border-border flex items-center justify-center hover-elevate transition-all cursor-pointer">
              <Button variant="ghost" size="lg" asChild>
                <Link href="/portfolio">
                  <a>View All Projects</a>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16">
          <StatCard number="15+" label="Years Experience" />
          <StatCard number="500+" label="Projects Completed" />
          <StatCard number="98%" label="Client Satisfaction" />
          <StatCard number="25+" label="Team Members" />
        </div>
      </section>

      <section className="bg-muted/30 py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <TestimonialCard
              quote="The team at NH Wallpaper transformed our dining room beyond our expectations. Their attention to detail and professionalism was outstanding."
              name="Sarah Mitchell"
              location="Bedford, NH"
              rating={5}
            />
            <TestimonialCard
              quote="Excellent work! They helped us choose the perfect wallpaper and the installation was flawless. Highly recommend their services."
              name="David Chen"
              location="Nashua, NH"
              rating={5}
            />
          </div>
        </div>
      </section>

      <section 
        className="relative py-32 overflow-hidden"
        style={{ backgroundImage: `url(${heroImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-background/80" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Contact us today for a free consultation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/contact">
                <a>Get Started</a>
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="tel:+16035551234" className="backdrop-blur-sm">Call (603) 555-1234</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
