import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { IMAGES } from "../data";
import { Sparkles, Utensils, Heart, Compass, Map, Clock, ArrowRight } from "lucide-react";

export default function ExperiencesSection() {
  const [activeExperience, setActiveExperience] = useState<number>(0);

  const list = [
    {
      title: "Lantern Bonfire Rivers Dining",
      subtitle: "Bespoke Gastronomy In Secluded Woodland Glades",
      description: "As dusk blankets the Kuno riverbeds, dine in a secret glade illuminated entirely by hand-hung glass lanterns. Our master chef crafts a five-course degustation menu based on organic ancient grains, wild forest herbs, and locally smoked game meats, accompanied by live instrumental sitar tunes.",
      highlights: [
        "Private bonfire dining setup under a 300-year-old Banyan canopy",
        "Personalized menu customized to dietary wishes by Executive Chef",
        "Premium pairing sequence with high-end Old World wines",
        "Saharia tribal charcoal culinary live presentation"
      ],
      duration: "3 Hours (Dusk)",
      location: "River Palpur sandy curves",
      image: IMAGES.bonfireDining
    },
    {
      title: "Prithvi Spa & Clay Therapies",
      subtitle: "Ancient Ayurvedic Healing Powered By Native Herbs",
      description: "An elegant stone-walled wellness sanctuary floating on water lilies. Prithvi Spa combines Vedic knowledge with native minerals. Indulge in warm massage oils infused with Kuno tree barks, natural riverbed clay wraps, and guided floral bath sequence customized to rejuvenate limbs after safari bumps.",
      highlights: [
        "Traditional Panchakarma-inspired full body teak massage",
        "Cooling Palpur riverbed clay full-body wrap & facial",
        "Private steam chambers & thermal waterfall pools",
        "Sunset mindfulness breathwork guided by our native yogi"
      ],
      duration: "90 - 120 Minutes",
      location: "Poolside floating spa pavilion",
      image: IMAGES.luxurySpa
    },
    {
      title: "Saharia Artisanal Exchange",
      subtitle: "A Respectful Convergence with Local Forest Tribes",
      description: "The Saharia tribe are the historical keepers of Kuno's complex forests. This exclusive private visit connects you with local artisans producing traditional structural mud art, organic forest honey harvesting, and handcrafted clay pottery. Explore their heritage with maximum dignity and cultural dialogue.",
      highlights: [
        "Guided village walk with cultural anthropologist translation",
        "Hands-on local mud-plaster painting & pottery crafts workshop",
        "Traditional desert-flute performance around regional campfires",
        "Direct trade marketplace with 100% tribal community profits"
      ],
      duration: "Half-day (Morning)",
      location: "Saharia buffer settlement",
      image: "https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=1200&q=80"
    }
  ];

  return (
    <section
      id="experiences"
      className="relative bg-forest text-cream py-24 sm:py-32 overflow-hidden border-b border-gold/15"
    >
      {/* Background radial soft light */}
      <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-forest-dark/95 to-transparent z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Headings */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="font-mono text-xs tracking-[0.3em] text-gold uppercase font-bold">
              Bespoke Wilderness Escapes
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Curated Wilderness Rituals
          </h2>
          <div className="mt-4 w-16 h-[2px] bg-gold mx-auto" />
          <p className="mt-6 font-sans text-xs sm:text-sm text-cream-dark/80 leading-relaxed font-light">
            Luxury is defined by deep, quiet connections to place. Aside from game trackings, our custom daily schedule introduces legendary local practices, deep pampering therapies, and gastronomy under open skies.
          </p>
        </div>

        {/* Experience Selector Navigation Row */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-2 sm:gap-4 mb-12 border-b border-gold/10 pb-6">
          {list.map((exp, idx) => (
            <button
              key={idx}
              onClick={() => setActiveExperience(idx)}
              className={`px-6 py-3.5 text-xs sm:text-sm font-display tracking-widest uppercase transition-all duration-300 border-b-2 rounded-sm ${
                activeExperience === idx
                  ? "bg-forest-light border-gold text-gold font-bold scale-102"
                  : "border-transparent text-cream-dark/60 hover:text-gold hover:bg-forest-dark/30"
              }`}
            >
              {exp.title.split(" ")[0]} Experience
            </button>
          ))}
        </div>

        {/* Showcase Slider Container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeExperience}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            
            {/* Left 5 Columns: Conceptual details */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="font-mono text-[9px] tracking-[0.25em] text-gold uppercase block mb-1">
                  {list[activeExperience].location}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                  {list[activeExperience].title}
                </h3>
                <h4 className="font-sans text-xs sm:text-sm text-gold-light italic font-medium mt-1">
                  {list[activeExperience].subtitle}
                </h4>
              </div>

              <p className="font-sans text-xs sm:text-sm text-cream-dark/90 leading-relaxed font-light">
                {list[activeExperience].description}
              </p>

              {/* Highlights Bullet List */}
              <div className="space-y-2 pt-2">
                <span className="font-mono text-[10px] text-gold uppercase tracking-widest block">
                  Curation Highlights
                </span>
                <ul className="space-y-1.5">
                  {list[activeExperience].highlights.map((h, hidx) => (
                    <li key={hidx} className="flex items-start space-x-2 text-xs text-cream-dark/85">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-2" />
                      <span className="font-light">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* metadata and stats info bar */}
              <div className="grid grid-cols-2 gap-4 border-t border-gold/15 pt-4 text-xs">
                <div className="flex items-center space-x-2 text-gold/85 font-mono">
                  <Clock className="w-4 h-4" />
                  <span>{list[activeExperience].duration}</span>
                </div>
                <div className="flex items-center space-x-2 text-gold/85 font-mono">
                  <Map className="w-4 h-4" />
                  <span>Private Escort Included</span>
                </div>
              </div>
            </div>

            {/* Right 7 Columns: Stellar picture */}
            <div className="lg:col-span-7">
              <div className="relative aspect-16/10 rounded-sm overflow-hidden border border-gold/15 shadow-2xl">
                <img
                  src={list[activeExperience].image}
                  alt={list[activeExperience].title}
                  className="w-full h-full object-cover object-center scale-100 hover:scale-103 transition-transform duration-[2200ms]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 to-transparent" />
                <div className="absolute bottom-6 right-6 font-mono text-[10px] tracking-widest text-gold bg-forest-dark/90 px-3 py-1.5 border border-gold/15 rounded-sm">
                  BESPOKE REGISTRATION INCLUDED
                </div>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
