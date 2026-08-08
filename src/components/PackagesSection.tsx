import React from "react";
import { motion } from "motion/react";
import { SAFARI_PACKAGES } from "../data";
import { Award, Clock, Compass, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";

interface PackagesSectionProps {
  onInquirePackage: (packageId: string) => void;
}

export default function PackagesSection({ onInquirePackage }: PackagesSectionProps) {
  return (
    <section
      id="packages"
      className="relative bg-forest text-cream py-24 sm:py-32 overflow-hidden border-b border-gold/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Headings */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-xl">
            <div className="flex items-center space-x-2 mb-3">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="font-mono text-xs tracking-[0.3em] text-gold uppercase font-bold">
                Bespeak Guided Journeys
              </span>
            </div>
            <h2 className="font-display text-3.5xl sm:text-5xl font-bold tracking-tight text-white">
              Curated Expeditions
            </h2>
            <p className="mt-4 font-sans text-xs sm:text-sm text-cream-dark/80 font-light leading-relaxed">
              Skip general wilderness transit. Our all-inclusive private programs are curated with veteran park trackers to capture rare species glimpses during premium lighting.
            </p>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {SAFARI_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: "easeOut" }}
              className="group relative bg-forest-dark/90 border border-gold/15 rounded-sm hover:border-gold hover:shadow-2xl transition-all duration-500 flex flex-col justify-between overflow-hidden"
            >
              
              {/* Image banner header with duration badge */}
              <div className="relative aspect-16/9 overflow-hidden border-b border-gold/10">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-[2000ms]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-dark to-transparent" />
                
                {/* Floating duration metadata */}
                <div className="absolute bottom-4 left-4 flex items-center space-x-1.5 px-3 py-1 bg-forest-dark/90 border border-gold/20 rounded-full font-mono text-[10px] tracking-widest text-gold uppercase font-bold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{pkg.duration}</span>
                </div>
              </div>

              {/* Package Details */}
              <div className="p-6 sm:p-8 space-y-6 flex-grow">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white tracking-wide">
                    {pkg.name}
                  </h3>
                  <p className="font-sans text-[11px] sm:text-xs text-gold font-medium uppercase tracking-widest mt-1">
                    {pkg.tagline}
                  </p>
                  <p className="font-sans text-xs sm:text-sm text-cream-dark/95 leading-relaxed font-light mt-3">
                    {pkg.description}
                  </p>
                </div>

                {/* Highlights section */}
                <div className="space-y-2.5">
                  <span className="font-mono text-[9px] text-gold uppercase tracking-[0.2em] block">
                    Expedition Highlights
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {pkg.highlights.map((item, hiIdx) => (
                      <div key={hiIdx} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                        <span className="font-sans text-[11px] text-cream-dark/90 leading-tight font-light">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inclusions checklist segment */}
                <div className="border-t border-gold/10 pt-4 space-y-2">
                  <span className="font-mono text-[9px] text-gold/60 uppercase tracking-widest block">
                    Luxury Inclusions
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-cream-dark/75 italic">
                    {pkg.includes.map((inc, incIdx) => (
                      <li key={incIdx} className="flex items-center space-x-1.5">
                        <span className="w-1 h-1 rounded-full bg-gold/50" />
                        <span className="font-light">{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 sm:p-8 bg-forest-dark border-t border-gold/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] font-mono text-cream-dark/50 uppercase">Tariff Estimate</div>
                  <div className="font-display text-xl sm:text-2xl font-bold text-gold">
                    ${pkg.pricePerPerson}{" "}
                    <span className="font-sans text-xs font-light text-cream-dark/70">/ person</span>
                  </div>
                </div>

                <button
                  onClick={() => onInquirePackage(pkg.id)}
                  className="px-6 py-3 bg-gold hover:bg-gold-light text-forest font-sans text-xs tracking-widest font-bold uppercase rounded-sm transition-all duration-300 shadow-md border border-gold/30 flex items-center justify-center space-x-1"
                  id={`pkg-inquire-trigger-${pkg.id}`}
                >
                  <span>Select & Inquire</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
