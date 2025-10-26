import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Contact() {
  const faqs = [
    {
      question: "How much does wallpaper installation cost?",
      answer: "Our wallpaper installation starts at $3 per square foot, which includes professional installation and clean-up. The final cost depends on the room size, wallpaper type, and complexity of the project. We provide free estimates for all projects."
    },
    {
      question: "Do you remove old wallpaper?",
      answer: "Yes! We offer professional wallpaper removal services. This includes safely removing old wallpaper, repairing the wall surface, and preparing it for new wallpaper or paint."
    },
    {
      question: "How long does a typical project take?",
      answer: "Most single-room wallpaper installations can be completed in 1-2 days. Larger projects or multiple rooms may take 3-5 days. We'll provide a detailed timeline during your consultation."
    },
    {
      question: "Do you work with custom wallpaper?",
      answer: "Absolutely! We work with all types of wallpaper including custom designs, specialty materials, and high-end designer wallpapers. We can also help you source the perfect wallpaper for your project."
    },
    {
      question: "What areas do you serve?",
      answer: "We primarily serve Manchester, NH and surrounding areas including Nashua, Bedford, Concord, and other communities throughout southern New Hampshire. Contact us to confirm service in your area."
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6" data-testid="text-page-title">
            Contact Us
          </h1>
          <p className="text-xl text-muted-foreground">
            Let's discuss your project and bring your vision to life
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          <div>
            <Card>
              <CardContent className="p-8">
                <h2 className="font-serif text-2xl font-bold mb-6">Send Us a Message</h2>
                <ContactForm />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="font-serif text-xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold mb-1">Address</div>
                      <p className="text-muted-foreground">
                        123 Main Street<br />
                        Manchester, NH 03101
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold mb-1">Phone</div>
                      <a href="tel:+16035551234" className="text-muted-foreground hover:text-primary transition-colors">
                        (603) 555-1234
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold mb-1">Email</div>
                      <a href="mailto:info@nhwallpaper.com" className="text-muted-foreground hover:text-primary transition-colors">
                        info@nhwallpaper.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold mb-1">Business Hours</div>
                      <p className="text-muted-foreground">
                        Monday - Friday: 8:00 AM - 6:00 PM<br />
                        Saturday: 9:00 AM - 4:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <p className="text-muted-foreground">Map placeholder</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>

      <Footer />
    </div>
  );
}
