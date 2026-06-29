import { Link } from "wouter";
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/config";

export function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <span className="font-display font-bold text-xl text-primary block mb-4">
              Dr Shiv Kumar Verma
            </span>
            <p className="text-sm text-muted-foreground mb-4">
              AI-augmented career intelligence and expert mentorship to transform
              career confusion into clarity.
            </p>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                asChild
                data-testid="link-facebook"
              >
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                asChild
                data-testid="link-instagram"
              >
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                asChild
                data-testid="link-linkedin"
              >
                <a
                  href="https://www.linkedin.com/in/shivkverma/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                asChild
                data-testid="link-youtube"
              >
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Home
                  </button>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Services
                  </button>
                </Link>
              </li>
              <li>
                <Link href="/testimonials">
                  <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Testimonials
                  </button>
                </Link>
              </li>
              <li>
                <Link href="/blog">
                  <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Blog
                  </button>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-4">
              Services
            </h3>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">Career Guidance</li>
              <li className="text-sm text-muted-foreground">
                Workshops & Seminars
              </li>
              <li className="text-sm text-muted-foreground">
                Admission Guidance
              </li>
              <li className="text-sm text-muted-foreground">
                Mental Health Training
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <a href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>{CONTACT_PHONE}</a>
              </li>
            </ul>
            <form onSubmit={handleNewsletterSubmit} className="mt-4">
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Subscribe to newsletter"
                  className="flex-1"
                  data-testid="input-newsletter"
                />
                <Button type="submit" data-testid="button-subscribe">
                  Subscribe
                </Button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Dr Shiv Kumar Verma. All rights
            reserved. | Career Intelligence Partners
          </p>
        </div>
      </div>
    </footer>
  );
}
