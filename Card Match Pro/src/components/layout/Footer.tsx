import { Link } from "react-router-dom";
import { CreditCard, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <CreditCard className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">Card Match</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Your personalized digital card advisor. Find the perfect card for your lifestyle and spending habits.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/card-types" className="hover:text-primary transition-colors">Card Types</Link></li>
              <li><Link to="/why-cards" className="hover:text-primary transition-colors">Why Cards</Link></li>
              <li><Link to="/education" className="hover:text-primary transition-colors">Learn</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Card Types */}
          <div>
            <h4 className="font-semibold mb-4">Card Categories</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/card-types" className="hover:text-primary transition-colors">Credit Cards</Link></li>
              <li><Link to="/card-types" className="hover:text-primary transition-colors">Debit Cards</Link></li>
              <li><Link to="/card-types" className="hover:text-primary transition-colors">Forex Cards</Link></li>
              <li><Link to="/card-types" className="hover:text-primary transition-colors">Business Cards</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                vvidheshkaran@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                8667574507
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                4.N.M. PARVATHYPURAM EXT, SEMBAKKAM, CHENGALPET-600073.
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 Card Match. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link to="/privacy-policy" className="hover:text-primary transition-colors">
            Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-primary transition-colors">
            Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
