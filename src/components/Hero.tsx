import React from "react";
import { motion } from "motion/react";
import { Compass, Sparkles, SlidersHorizontal, ArrowDown } from "lucide-react";
import { IMAGES } from "../data";

interface HeroProps {
  onOpenBooking: () => void;
  onScrollToSection: (id: string) => void;
}

export default function Hero({ onOpenBooking, onScrollToSection }: HeroProps) {
  return (
    <section
      id="home"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-forest-dark"
    >
      {/* Background Image: Ultimate High-Quality National Geographic Photographic Cheetah */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.heroCheetah}
          alt="Majestic Cheetah in Kuno National Park Grasslands at Golden Hour"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.7] saturate-[1.05]"
          referrerPolicy="no-referrer"
        />
        {/* Layered cinematic vignette with deep forest-green shadows */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest/40 to-forest-dark/75" />
        <div className="absolute inset-0 bg-radial-vignette opacity-60" />
      </div>

      {/* Decorative Golden Corner Outlines */}
      <div className="absolute inset-6 pointer-events-none border border-gold/15 z-10 hidden md:block">
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold/60" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-gold/60" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-gold/60" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold/60" />
      </div>

      {/* Hero Central Card Content */}
      <div className="relative z-25 max-w-5xl mx-auto px-4 text-center flex flex-col items-center">
        
        {/* Gold Accent badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-forest-dark/80 backdrop-blur-md border border-gold/30 mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
          <span className="font-sans text-[10px] sm:text-xs font-semibold tracking-[0.25em] text-gold uppercase">
            National Park Frontier Madhya Pradesh
          </span>
        </motion.div>

        {/* Primary Luxury Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.2, ease: "easeOut" }}
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-cream tracking-tight leading-none mb-6"
        >
          Experience The <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold-dark font-normal italic">
            Wild Heart
          </span>{" "}
          Of Kuno
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="font-sans text-sm sm:text-lg md:text-xl text-cream-dark/95 max-w-2xl font-light tracking-wide mb-10 leading-relaxed"
        >
          An ultra-premium wildlife resort adjacent to Kuno National Park. Engage in pristine ecosystems, follow bespoke cheetah tracking quests, and retreat in Aman-inspired sanctuary villas.
        </motion.p>

        {/* Action Button Set */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-md px-4"
        >
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto relative group px-8 py-4 bg-gold hover:bg-gold-light text-forest font-sans text-xs tracking-[0.2em] font-bold uppercase rounded-sm transition-all duration-300 shadow-xl flex items-center justify-center space-x-2 border border-gold"
            id="hero-book-now"
          >
            <Sparkles className="w-4 h-4 text-forest/75" />
            <span>Book Your Stay</span>
          </button>

          <button
            onClick={() => onScrollToSection("packages")}
            className="w-full sm:w-auto px-8 py-4 bg-forest-dark/70 hover:bg-forest-light border border-gold/40 text-cream font-sans text-xs tracking-[0.2em] font-medium uppercase rounded-sm transition-all duration-300 hover:border-gold shadow-lg backdrop-blur-sm flex items-center justify-center space-x-2"
            id="hero-plan-safari"
          >
            <Compass className="w-4 h-4 text-gold" />
            <span>Plan Your Safari</span>
          </button>
        </motion.div>
      </div>

      {/* Floating coordinates badge to fit National Geographic/Taj Safari aesthetic */}
      <div className="absolute bottom-10 left-10 hidden xl:flex flex-col text-left font-mono text-[10px] text-cream-dark/40 border-l border-gold/20 pl-4 z-20">
        <div>COORDINATES: 25.5002° N, 77.2689° E</div>
        <div>ELEVATION: 310M ABOVE SEA LEVEL</div>
        <div>HABITAT: DRY DECIDUOUS WOODLAND & SCRUBLAND</div>
      </div>

      {/* Animated Scroll Indicator with arrow */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
        <button
          onClick={() => onScrollToSection("stats")}
          className="group flex flex-col items-center space-y-1 focus:outline-none"
        >
          <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-gold/80 group-hover:text-gold transition-colors duration-300">
            Scroll To Discover
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="flex items-center justify-center w-8 h-8 rounded-full border border-gold/30 text-gold group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300 mt-1"
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </button>
      </div>
    </section>
  );
}
