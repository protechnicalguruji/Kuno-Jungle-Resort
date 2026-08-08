import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ACCOMMODATIONS } from "../data";
import { LandPlot, Users, Eye, Coffee, Check, ChevronDown, Sparkles } from "lucide-react";
import { Accommodation } from "../types";

interface AccommodationSectionProps {
  onBookRoom: (roomId: string) => void;
}

export default function AccommodationSection({ onBookRoom }: AccommodationSectionProps) {
  const [activeTab, setActiveTab] = useState<string>(ACCOMMODATIONS[0].id);
  const [nightsCount, setNightsCount] = useState<number>(3);
  const [expandedAmenities, setExpandedAmenities] = useState<boolean>(false);

  const selectedRoom = ACCOMMODATIONS.find((r) => r.id === activeTab) || ACCOMMODATIONS[0];

  return (
    <section
      id="accommodation"
      className="relative bg-forest-dark text-cream py-24 sm:py-32 overflow-hidden border-b border-gold/15"
    >
      {/* Decorative vertical texts */}
      <div className="absolute right-6 top-1/4 h-64 pointer-events-none hidden xl:flex items-center justify-center select-none z-10">
        <span className="font-mono text-[9px] tracking-[0.4em] text-gold/30 uppercase rotate-90 origin-center whitespace-nowrap">
          AMAN-INSPIRED LIVING &bull; KUNO FRONTIER
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* Headings */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div className="max-w-xl">
            <div className="flex items-center space-x-2 mb-3">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="font-mono text-xs tracking-[0.3em] text-gold uppercase font-bold">
                Bespoke Sanctuaries
              </span>
            </div>
            <h2 className="font-display text-3.5xl sm:text-5xl font-bold tracking-tight text-cream">
              The Residences
            </h2>
            <p className="mt-4 font-sans text-xs sm:text-sm text-cream-dark/80 font-light leading-relaxed">
              Designed as seamless extensions of Kuno's raw forestscape. Experience organic layouts combining the romance of vintage safari living with absolute luxury amenities and private plunge pools.
            </p>
          </div>

          {/* Quick tab switchers */}
          <div className="mt-8 md:mt-0 flex flex-wrap gap-2 sm:gap-3 bg-forest/80 border border-gold/15 p-1.5 rounded-sm">
            {ACCOMMODATIONS.map((room) => (
              <button
                key={room.id}
                onClick={() => setActiveTab(room.id)}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all duration-300 rounded-sm ${
                  activeTab === room.id
                    ? "bg-gold text-forest font-bold"
                    : "text-cream-dark/70 hover:text-gold hover:bg-forest-light/60"
                }`}
              >
                {room.name.split(" ")[0]} Suite
              </button>
            ))}
          </div>
        </div>

        {/* Selected Residence Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Image & Slider Container (Left 7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative aspect-16/10 rounded-sm overflow-hidden border border-gold/20 shadow-2xl group">
              <img
                src={selectedRoom.image}
                alt={selectedRoom.name}
                className="w-full h-full object-cover object-center transform scale-100 group-hover:scale-102 transition-transform duration-[2000ms]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-transparent to-transparent" />
              
              {/* Size & view badges over the image */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-3">
                <div className="px-3 py-1.5 rounded-sm bg-forest-dark/90 backdrop-blur-md border border-gold/20 text-[10px] sm:text-xs font-mono tracking-widest text-gold flex items-center space-x-1.5">
                  <LandPlot className="w-3.5 h-3.5" />
                  <span>{selectedRoom.size}</span>
                </div>

                <div className="px-3 py-1.5 rounded-sm bg-forest-dark/90 backdrop-blur-md border border-gold/20 text-[10px] sm:text-xs font-mono tracking-widest text-gold flex items-center space-x-1.5">
                  <Eye className="w-3.5 h-3.5" />
                  <span>{selectedRoom.view}</span>
                </div>
              </div>
            </div>

            {/* Interactive Pricing Estimator Widget */}
            <div className="p-6 rounded-sm bg-forest/40 border border-gold/10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gold" />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-gold uppercase tracking-widest mb-1">
                    Bespoke Custom Rate Calculator
                  </div>
                  <div className="font-display text-lg text-cream font-bold">
                    Estimate Your Secluded Retreat
                  </div>
                </div>

                {/* Slider and estimation readout */}
                <div className="flex items-center space-x-6">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-cream-dark/60 uppercase">Nights Selection</span>
                    <div className="flex items-center space-x-2 mt-1">
                      <input
                        type="range"
                        min="1"
                        max="14"
                        value={nightsCount}
                        onChange={(e) => setNightsCount(parseInt(e.target.value))}
                        className="w-24 accent-gold cursor-pointer"
                      />
                      <span className="font-mono text-xs text-gold font-bold">{nightsCount} nights</span>
                    </div>
                  </div>

                  <div className="h-10 w-[1px] bg-gold/15" />

                  <div className="flex flex-col text-right">
                    <span className="text-[10px] font-mono text-cream-dark/60 uppercase">Est. Total Lodge Charge</span>
                    <span className="font-display text-xl sm:text-2xl text-gold font-bold mt-0.5">
                      ${selectedRoom.pricePerNight * nightsCount} USD
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Residence Technical Details (Right 5 Columns) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-gold uppercase font-bold px-2 py-0.5 border border-gold/20 mr-2 rounded-sm bg-forest-light/40">
                {selectedRoom.capacity}
              </span>
              <h3 className="font-display text-2.5xl sm:text-4xl font-semibold text-cream tracking-tight mt-3">
                {selectedRoom.name}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-gold/90 tracking-wide font-medium mt-1.5 italic">
                {selectedRoom.tagline}
              </p>
              <p className="font-sans text-xs sm:text-sm text-cream-dark/95 leading-relaxed font-light mt-4">
                {selectedRoom.description}
              </p>
            </div>

            {/* Inclusions / Amenities */}
            <div className="border border-gold/10 rounded-sm bg-forest-dark/30 overflow-hidden">
              <button
                onClick={() => setExpandedAmenities(!expandedAmenities)}
                className="w-full flex items-center justify-between px-5 py-4 hover:bg-forest/20 text-left transition-colors duration-300"
              >
                <div className="flex items-center space-x-2">
                  <Coffee className="w-4 h-4 text-gold" />
                  <span className="font-sans text-xs tracking-widest font-semibold uppercase text-cream">
                    Premium Inclusions & Amenities
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-gold transition-transform duration-300 ${
                    expandedAmenities ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div className="px-5 pb-5 pt-1 border-t border-gold/5 bg-forest-dark/50">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                  {selectedRoom.amenities.map((amenity, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-[11px] sm:text-xs">
                      <Check className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                      <span className="text-cream-dark/90 font-light">{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Quick Pricing details & Booking CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between items-stretch gap-4 pt-4 border-t border-gold/10">
              <div>
                <span className="text-[10px] font-mono text-cream-dark/60 uppercase block">Single Night Escape Tariff</span>
                <span className="font-display text-2xl font-bold text-gold">
                  ${selectedRoom.pricePerNight}{" "}
                  <span className="font-sans text-xs font-light text-cream-dark/70">/ night</span>
                </span>
              </div>

              <button
                onClick={() => onBookRoom(selectedRoom.id)}
                className="relative group overflow-hidden px-8 py-4 bg-gold hover:bg-gold-light text-forest font-sans text-xs tracking-widest font-bold uppercase rounded-sm transition-all duration-300 shadow-lg border border-gold"
                id={`room-book-trigger-${selectedRoom.id}`}
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  <Sparkles className="w-3.5 h-3.5 text-forest/70" />
                  <span>Reserve This Residence</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
