import { Link } from "react-router-dom";
import { Heart, Instagram, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-handwritten text-3xl font-bold text-primary mb-3">
              SATVI CRAVINGS
            </h3>
            <p className="text-muted-foreground text-sm">
              Handcrafted healthy cookies & brownies made with love, real butter,
              and millet flours.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link
                to="/about"
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                About Us
              </Link>
              <Link
                to="/products"
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Products
              </Link>
              <Link
                to="/ingredients"
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Ingredients
              </Link>
              <Link
                to="/contact"
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Connect With Us</h4>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:hello@satvicravings.com"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                <Mail size={18} />
                hello@satvicravings.com
              </a>
              <a
                href="https://instagram.com/satvicravings"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                <Instagram size={18} />
                @satvicravings
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm flex items-center justify-center gap-2 flex-wrap">
            Made with <Heart size={16} className="text-destructive fill-destructive" /> & Jaggery
            <span className="mx-2">•</span>
            © {new Date().getFullYear()} SATVI CRAVINGS
          </p>
        </div>
      </div>
    </footer>
  );
}
