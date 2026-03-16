import { UtensilsCrossed, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-foreground text-background py-12">
    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <UtensilsCrossed className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display text-lg font-bold">Flavor Hub</span>
        </div>
        <p className="text-sm opacity-70">Crafting unforgettable flavors since 2020. Fresh ingredients, bold recipes, and a passion for food.</p>
      </div>
      <div>
        <h4 className="font-display font-semibold mb-4">Quick Links</h4>
        <div className="flex flex-col gap-2 text-sm opacity-70">
          <Link to="/" className="hover:opacity-100 transition-opacity">Home</Link>
          <Link to="/menu" className="hover:opacity-100 transition-opacity">Menu</Link>
          <Link to="/about" className="hover:opacity-100 transition-opacity">About</Link>
          <Link to="/contact" className="hover:opacity-100 transition-opacity">Contact</Link>
        </div>
      </div>
      <div>
        <h4 className="font-display font-semibold mb-4">Contact Us</h4>
        <div className="flex flex-col gap-3 text-sm opacity-70">
          <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> 123 Food Street, NY 10001</div>
          <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> +1 (555) 123-4567</div>
          <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> hello@flavorhub.com</div>
        </div>
      </div>
    </div>
    <div className="container mx-auto px-4 mt-8 pt-6 border-t border-background/10 text-center text-xs opacity-50">
      © {new Date().getFullYear()} Flavor Hub. All rights reserved.
    </div>
  </footer>
);

export default Footer;
