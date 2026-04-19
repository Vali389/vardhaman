import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Globe } from "lucide-react";
import { Logo } from "./Logo";
import { services } from "@/data/services";

export const Footer = () => (
  <footer className="bg-gradient-navy text-primary-foreground pt-20 pb-8 mt-20">
    <div className="container-custom grid gap-12 md:grid-cols-4">
      <div className="space-y-4">
        <Logo light />
        <p className="text-sm text-primary-foreground/70 leading-relaxed">
          A premier multidisciplinary consultancy delivering reliable engineering and NABL-accredited
          laboratory solutions across India.
        </p>
      </div>

      <div>
        <h4 className="text-accent font-display text-lg mb-4">Explore</h4>
        <ul className="space-y-2 text-sm text-primary-foreground/80">
          <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
          <li><Link to="/about" className="hover:text-accent transition-colors">About</Link></li>
          <li><Link to="/services" className="hover:text-accent transition-colors">Services</Link></li>
          <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="text-accent font-display text-lg mb-4">Services</h4>
        <ul className="space-y-2 text-sm text-primary-foreground/80">
          {services.map((s) => (
            <li key={s.slug}>
              <Link to={`/services/${s.slug}`} className="hover:text-accent transition-colors">
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-accent font-display text-lg mb-4">Reach Us</h4>
        <ul className="space-y-3 text-sm text-primary-foreground/80">
          <li className="flex gap-3"><MapPin className="h-4 w-4 text-accent shrink-0 mt-0.5" /> 836/008, ALUR, BDA Phase-1, Bengaluru — 562103</li>
          <li className="flex gap-3"><Phone className="h-4 w-4 text-accent shrink-0 mt-0.5" /> +91 97427 74427</li>
          <li className="flex gap-3"><Mail className="h-4 w-4 text-accent shrink-0 mt-0.5" /> vardhamanalliance@gmail.com</li>
          <li className="flex gap-3"><Globe className="h-4 w-4 text-accent shrink-0 mt-0.5" /> www.vardhamanalliance.com</li>
        </ul>
      </div>
    </div>

    <div className="container-custom mt-12 pt-6 border-t border-primary-foreground/10 text-xs text-primary-foreground/50 flex flex-col md:flex-row justify-between gap-2">
      <span>© {new Date().getFullYear()} Vardhaman Alliance Pvt Ltd. All rights reserved.</span>
      <span>Engineering • Valuation • Laboratory • Project Management</span>
    </div>
  </footer>
);
