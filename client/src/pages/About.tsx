import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, Heart, Target } from "lucide-react";
import heroImg from '@assets/generated_images/Professional_wallpaper_installation_hero_640d26d8.png';

export default function About() {
  const values = [
    {
      icon: Award,
      title: "Quality Craftsmanship",
      description: "We take pride in delivering exceptional work that stands the test of time."
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "Your satisfaction is our priority. We listen, adapt, and deliver beyond expectations."
    },
    {
      icon: Heart,
      title: "Passion for Design",
      description: "We love what we do and it shows in every project we complete."
    },
    {
      icon: Target,
      title: "Attention to Detail",
      description: "Precision and perfection in every measurement, cut, and application."
    }
  ];

  const timeline = [
    { year: "2008", event: "Founded in Manchester, NH" },
    { year: "2012", event: "Expanded to commercial projects" },
    { year: "2016", event: "Reached 250+ completed projects" },
    { year: "2020", event: "Launched home decor division" },
    { year: "2024", event: "500+ satisfied clients and growing" }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6" data-testid="text-page-title">
            About Us
          </h1>
          <p className="text-xl text-muted-foreground">
            Crafting beautiful spaces with passion and precision since 2008
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <h2 className="font-serif text-4xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                NH Wallpaper & Home Decor was founded with a simple mission: to help homeowners and businesses create spaces they truly love. What started as a small wallpaper installation service has grown into a full-service home transformation company.
              </p>
              <p>
                Over the years, we've had the privilege of working on hundreds of projects throughout New Hampshire, from cozy bedroom makeovers to complete commercial renovations. Our team combines traditional craftsmanship with modern techniques to deliver results that exceed expectations.
              </p>
              <p>
                Today, we're proud to be one of the region's most trusted names in wallpaper installation and home decor, serving both residential and commercial clients with the same dedication to quality and service.
              </p>
            </div>
          </div>
          <div className="rounded-lg overflow-hidden shadow-lg">
            <img src={heroImg} alt="Our team at work" className="w-full h-auto" />
          </div>
        </div>

        <div className="mb-24">
          <h2 className="font-serif text-4xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title}>
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="mb-24">
          <h2 className="font-serif text-4xl font-bold text-center mb-12">Our Journey</h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-24 font-serif text-2xl font-bold text-primary">{item.year}</div>
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="h-full border-l-2 border-primary/20 pl-6 pb-8">
                      <p className="text-lg">{item.event}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-muted/30 rounded-lg p-12 text-center">
          <h2 className="font-serif text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's work together to create a space you'll love. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 font-medium">
              Get in Touch
            </a>
            <a href="tel:+16035551234" className="inline-flex items-center justify-center rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground h-11 px-8 font-medium">
              Call (603) 555-1234
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
