import React, { useState } from "react";
import { 
  Compass, 
  Sparkles, 
  Send, 
  ShieldCheck, 
  Heart, 
  Instagram, 
  Youtube, 
  Facebook, 
  Twitter, 
  Mail, 
  PhoneCall, 
  MapPin 
} from "lucide-react";

export default function Footer() {
  const [newsEmail, setNewsEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;
    setSubscribed(true);
    setNewsEmail("");
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="relative bg-forest-dark text-cream pt-24 pb-10 border-t border-gold/15 overflow-hidden font-sans">
      
      {/* Background elegant lighting bar */}
      <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* Column 1: Brand details and Social media indicators (5 Columns) */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center space-x-2">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-gold/30 bg-forest/40">
                <Compass className="w-5 h-5 text-gold" />
              </div>
              <div>
                <span className="block font-display text-xl font-bold tracking-wider text-cream uppercase">
                  Kuno
                </span>
                <span className="block font-sans text-[9px] tracking-[0.3em] uppercase text-gold font-bold">
                  Jungle Resort
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-cream-dark/80 leading-relaxed font-light max-w-sm">
              Established adjoining the protected buffer coordinates of Palpur, MP. Our properties embody sovereign Indian safari heritage and deep ecological fellowship with local forest tribes.
            </p>

            {/* Social Media - Custom Luxury Aesthetic icons row */}
            <div className="space-y-2">
              <span className="font-mono text-[9px] text-gold uppercase tracking-[0.2em] font-bold block">
                Expedition Logs
              </span>
              <div className="flex items-center space-x-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full border border-gold/15 hover:border-gold hover:bg-forest/50 text-cream hover:text-gold transition-all duration-300"
                  aria-label="Instagram log link"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full border border-gold/15 hover:border-gold hover:bg-forest/50 text-cream hover:text-gold transition-all duration-300"
                  aria-label="YouTube catalog link"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full border border-gold/15 hover:border-gold hover:bg-forest/50 text-cream hover:text-gold transition-all duration-300"
                  aria-label="Facebook journal link"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full border border-gold/15 hover:border-gold hover:bg-forest/50 text-cream hover:text-gold transition-all duration-300"
                  aria-label="Twitter community wire link"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-[11px] text-gold/80 font-mono">
              <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
              <span>Wildlife Institute of India Certified Conservation Partner</span>
            </div>
          </div>

          {/* Column 2: Quick Links Directory (3 Columns) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-[10px] text-gold uppercase tracking-[0.25em] font-semibold border-b border-gold/10 pb-2">
              Lodge Directory
            </h4>
            <ul className="space-y-2.5 text-xs text-cream-dark/90 font-light select-none">
              <li>
                <button
                  onClick={() => handleScrollTo("home")}
                  className="hover:text-gold hover:underline transition-all block text-left"
                >
                  Home Stage
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo("accommodation")}
                  className="hover:text-gold hover:underline transition-all block text-left"
                >
                  Residences & Villas
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo("safari")}
                  className="hover:text-gold hover:underline transition-all block text-left"
                >
                  Wildlife Safari Trackings
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo("experiences")}
                  className="hover:text-gold hover:underline transition-all block text-left"
                >
                  Curated Rituals & Dining
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo("packages")}
                  className="hover:text-gold hover:underline transition-all block text-left"
                >
                  Photographic Programs
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo("about")}
                  className="hover:text-gold hover:underline transition-all block text-left"
                >
                  The Kuno Biosphere
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo("contact")}
                  className="hover:text-gold hover:underline transition-all block text-left"
                >
                  Inquiries and FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Conservation Newsletter and contact details (4 Columns) */}
          <div className="md:col-span-4 space-y-5">
            <h4 className="font-mono text-[10px] text-gold uppercase tracking-[0.25em] font-semibold border-b border-gold/10 pb-2">
              The Savannah Gazette
            </h4>
            <p className="text-xs text-cream-dark/70 font-light leading-relaxed">
              Subscribe to standard migration reports, new cheetah cub lists, and custom seasonal slot openings. We respect boundaries.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex border border-gold/20 rounded-sm bg-forest-dark overflow-hidden"
            >
              <input
                type="email"
                required
                value={newsEmail}
                onChange={(e) => setNewsEmail(e.target.value)}
                placeholder="Discerning traveler email address..."
                className="flex-grow px-3 py-2 bg-transparent text-xs text-cream focus:outline-none placeholder:text-cream-dark/35"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-gold hover:bg-gold-light text-forest text-xs font-mono uppercase font-bold transition-colors"
              >
                Join
              </button>
            </form>

            {subscribed && (
              <p className="text-[11px] text-gold font-mono tracking-wide animate-pulse">
                &bull; Welcome to the expedition circle. Your telex token is queued.
              </p>
            )}

            {/* Quick Contact lines */}
            <div className="pt-4 border-t border-gold/10 space-y-2 text-[11px] font-mono text-cream-dark/80">
              <div className="flex items-center space-x-2">
                <PhoneCall className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>+91 755 244 8090 (Resident Desk)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>villas@kunojungleresort.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>Sesaipura Buffer Range, Kuno, MP, India</span>
              </div>
            </div>
          </div>

        </div>

        {/* Outer footer block */}
        <div className="pt-10 border-t border-gold/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] sm:text-xs text-cream-dark/50">
          <div>
            &copy; {new Date().getFullYear()} Kuno Jungle Resort Private Ltd. All sovereign rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-gold" /> near Kuno River
            </span>
            <a href="#privacy" className="hover:text-gold transition-colors">
              Ecosystem Ethics Directive
            </a>
            <a href="#terms" className="hover:text-gold transition-colors">
              Inquiry Booking Legal Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
