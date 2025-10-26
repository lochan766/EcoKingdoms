import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { Link } from "wouter";

interface HeroProps {
  image: string;
  title: string;
  subtitle: string;
}

export default function Hero({ image, title, subtitle }: HeroProps) {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6" data-testid="text-hero-title">
          {title}
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild data-testid="button-hero-consultation">
            <Link href="/contact">
              <a className="backdrop-blur-sm bg-primary/90 hover:bg-primary">Request Consultation</a>
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild data-testid="button-hero-portfolio">
            <Link href="/portfolio">
              <a className="backdrop-blur-sm bg-background/40 hover:bg-background/60">View Portfolio</a>
            </Link>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-muted-foreground" />
      </div>
    </div>
  );
}
