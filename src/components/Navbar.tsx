import React, { useState, useEffect } from "react";
import { Menu, X, Compass, Sparkles } from "lucide-react";

interface NavbarProps {
  onOpenBooking: (roomId?: string) => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Track scrolling to change background transparency & active section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = [
        "home",
        "accommodation",
        "safari",
        "experiences",
        "gallery",
        "packages",
        "about",
        "contact",
      ];

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Home", target: "home" },
    { label: "Accommodation", target: "accommodation" },
    { label: "Safari Experience", target: "safari" },
    { label: "Experiences", target: "experiences" },
    { label: "Gallery", target: "gallery" },
    { label: "Packages", target: "packages" },
    { label: "About Kuno", target: "about" },
    { label: "Contact", target: "contact" },
  ];

  const handleScrollTo = (targetId: string) => {
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-royal ${
        isScrolled
          ? "bg-forest-dark/95 backdrop-blur-md border-b border-gold/15 py-3 shadow-xl"
          : "bg-gradient-to-b from-forest-dark/80 via-forest-dark/30 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand */}
          <button
            onClick={() => handleScrollTo("home")}
            className="flex items-center space-x-2 text-left focus:outline-none group"
            id="nav-logo"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-gold/30 bg-forest/40 group-hover:border-gold transition-colors duration-300">
              <Compass className="w-5 h-5 text-gold group-hover:rotate-45 transition-transform duration-500" />
              <div className="absolute inset-0 rounded-full bg-gold/10 scale-0 group-hover:scale-100 transition-transform duration-300"></div>
            </div>
            <div>
              <span className="block font-display text-lg sm:text-xl font-bold tracking-wider text-cream group-hover:text-gold transition-colors duration-300 uppercase">
                Kuno
              </span>
              <span className="block font-sans text-[9px] tracking-[0.3em] uppercase text-gold">
                Jungle Resort
              </span>
            </div>
          </button>

          {/* Desktop Navigation Link Menu */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {menuItems.map((item) => (
              <button
                key={item.target}
                onClick={() => handleScrollTo(item.target)}
                className={`relative px-3 py-2 text-xs md:text-[13px] font-medium tracking-wide uppercase transition-colors duration-300 ${
                  activeSection === item.target
                    ? "text-gold font-semibold"
                    : "text-cream-dark/90 hover:text-gold"
                }`}
              >
                {item.label}
                {activeSection === item.target && (
                  <span className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-gold" />
                )}
              </button>
            ))}
          </nav>

          {/* Actions - Contact & CTA */}
          <div className="hidden sm:flex items-center space-x-4">
            <button
              onClick={() => onOpenBooking()}
              className="relative overflow-hidden group px-5 py-2.5 bg-gold hover:bg-gold-light border border-gold/40 text-forest font-sans text-xs tracking-widest font-semibold uppercase rounded-sm transition-all duration-300 shadow-md flex items-center space-x-2"
              id="cta-nav-book"
            >
              <Sparkles className="w-3.5 h-3.5 text-forest/70 animate-pulse" />
              <span>Book Your Stay</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-cream hover:text-gold hover:bg-forest/50 focus:outline-none transition-colors"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      <div
        className={`lg:hidden transition-all duration-500 ease-royal overflow-hidden ${
          isOpen ? "max-h-screen opacity-100 border-t border-gold/10" : "max-h-0 opacity-0"
        } bg-forest-dark/98 backdrop-blur-lg`}
      >
        <div className="px-4 pt-4 pb-6 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.target}
              onClick={() => handleScrollTo(item.target)}
              className={`block w-full text-left px-4 py-3 text-sm font-medium tracking-widest uppercase transition-colors duration-300 border-l-2 ${
                activeSection === item.target
                  ? "bg-forest/40 text-gold border-gold"
                  : "text-cream-dark/80 hover:text-gold border-transparent"
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-gold/10 flex flex-col space-y-3 px-4">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenBooking();
              }}
              className="w-full text-center py-3 bg-gold hover:bg-gold-light text-forest font-sans text-xs tracking-widest font-bold uppercase rounded-sm transition-colors duration-300 shadow-lg"
            >
              Book Your Stay
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
