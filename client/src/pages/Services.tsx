import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Wallpaper, Paintbrush, Home, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import bedroomImg from '@assets/generated_images/Luxury_bedroom_wallpaper_showcase_f0b6622a.png';
import diningImg from '@assets/generated_images/Botanical_wallpaper_dining_room_f76ad6d1.png';
import officeImg from '@assets/generated_images/Home_office_accent_wall_33c9ee66.png';

export default function Services() {
  const services = [
    {
      title: "Wallpaper Installation",
      icon: Wallpaper,
      image: bedroomImg,
      description: "Transform any room with our expert wallpaper installation services. We work with all types of wallpaper including traditional, vinyl, fabric, and specialty materials.",
      features: [
        "Precise measurement and pattern matching",
        "Surface preparation and priming",
        "Expert installation with seamless results",
        "Work with all wallpaper types",
        "Clean removal of old wallpaper"
      ],
      process: [
        { step: "Consultation", desc: "Discuss your vision and select materials" },
        { step: "Measurement", desc: "Precise room measurements" },
        { step: "Preparation", desc: "Surface prep and priming" },
        { step: "Installation", desc: "Professional application" },
        { step: "Inspection", desc: "Quality check and cleanup" }
      ],
      pricing: "Starting at $3/sq ft"
    },
    {
      title: "Custom Painting",
      icon: Paintbrush,
      image: diningImg,
      description: "High-quality painting services using premium materials. From single accent walls to complete home makeovers, we deliver flawless finishes.",
      features: [
        "Premium paint brands",
        "Color consultation included",
        "Expert surface preparation",
        "Clean, professional work",
        "Interior and exterior painting"
      ],
      process: [
        { step: "Color Selection", desc: "Choose perfect shades" },
        { step: "Preparation", desc: "Protect and prep surfaces" },
        { step: "Application", desc: "Multiple coats for perfection" },
        { step: "Detail Work", desc: "Trim and finishing touches" },
        { step: "Final Review", desc: "Walkthrough and approval" }
      ],
      pricing: "Starting at $2.50/sq ft"
    },
    {
      title: "Home Decor Solutions",
      icon: Home,
      image: officeImg,
      description: "Complete interior design and decor services to create cohesive, beautiful spaces that reflect your style and enhance your lifestyle.",
      features: [
        "Personalized design consultation",
        "Space planning and layout",
        "Color and material selection",
        "Furniture and accessory sourcing",
        "Full-service coordination"
      ],
      process: [
        { step: "Discovery", desc: "Understand your style" },
        { step: "Concept", desc: "Create design vision" },
        { step: "Selection", desc: "Choose materials and pieces" },
        { step: "Implementation", desc: "Bring design to life" },
        { step: "Styling", desc: "Final touches and reveal" }
      ],
      pricing: "Custom pricing based on project scope"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6" data-testid="text-page-title">
            Our Services
          </h1>
          <p className="text-xl text-muted-foreground">
            Professional solutions to transform your space with quality craftsmanship and attention to detail
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-32">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;
            
            return (
              <div key={service.title} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="font-serif text-4xl font-bold mb-4">{service.title}</h2>
                  <p className="text-lg text-muted-foreground mb-8">{service.description}</p>
                  
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Card className="mb-8">
                    <CardContent className="p-6">
                      <h4 className="font-semibold mb-4">Our Process</h4>
                      <div className="space-y-4">
                        {service.process.map((item, i) => (
                          <div key={i} className="flex gap-4">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                              {i + 1}
                            </div>
                            <div>
                              <div className="font-medium">{item.step}</div>
                              <div className="text-sm text-muted-foreground">{item.desc}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <div className="flex items-center justify-between p-6 bg-muted/30 rounded-lg mb-6">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Pricing</div>
                      <div className="font-semibold text-lg">{service.pricing}</div>
                    </div>
                    <Button asChild>
                      <Link href="/contact">
                        <a className="flex items-center gap-2">
                          Schedule Consultation
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                  <div className="rounded-lg overflow-hidden shadow-lg">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Footer />
    </div>
  );
}
