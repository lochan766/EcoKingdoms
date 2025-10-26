import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Instagram, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-card border-t mt-20" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="font-serif text-2xl font-bold mb-4">NH</div>
            <p className="text-sm text-muted-foreground mb-4">
              Transforming spaces with expert wallpaper installation and premium home decor solutions.
            </p>
            <div className="flex gap-3">
              <Button size="icon" variant="outline" asChild data-testid="link-facebook">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                  <Facebook className="w-4 h-4" />
                </a>
              </Button>
              <Button size="icon" variant="outline" asChild data-testid="link-instagram">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  <Instagram className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-2 text-sm">
              <Link href="/services">
                <a className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-services">
                  Services
                </a>
              </Link>
              <Link href="/portfolio">
                <a className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-portfolio">
                  Portfolio
                </a>
              </Link>
              <Link href="/about">
                <a className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-about">
                  About Us
                </a>
              </Link>
              <Link href="/contact">
                <a className="block text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-contact">
                  Contact
                </a>
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-muted-foreground" />
                <span className="text-muted-foreground">123 Main Street<br />Manchester, NH 03101</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <a href="tel:+16035551234" className="text-muted-foreground hover:text-primary transition-colors">
                  (603) 555-1234
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <a href="mailto:info@nhwallpaper.com" className="text-muted-foreground hover:text-primary transition-colors">
                  info@nhwallpaper.com
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 text-muted-foreground" />
                <span className="text-muted-foreground">Mon-Fri: 8am-6pm<br />Sat: 9am-4pm</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Get design tips and special offers.
            </p>
            <form className="space-y-2" onSubmit={(e) => { e.preventDefault(); console.log('Newsletter signup'); }}>
              <Input 
                type="email" 
                placeholder="Your email" 
                required
                data-testid="input-newsletter-email"
              />
              <Button type="submit" className="w-full" data-testid="button-subscribe">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} NH Wallpaper & Home Decor. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
