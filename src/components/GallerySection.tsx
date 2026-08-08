import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { IMAGES } from "../data";
import { Maximize2, X, Image as IconImage } from "lucide-react";

interface GalleryItem {
  id: string;
  category: "wildlife" | "lodge" | "rituals";
  title: string;
  subtitle: string;
  image: string;
}

export default function GallerySection() {
  const [filter, setFilter] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: "gal-1",
      category: "wildlife",
      title: "Asiatic Cheetah in tall grass",
      subtitle: "Kuno Savannah Plains",
      image: IMAGES.heroCheetah,
    },
    {
      id: "gal-2",
      category: "lodge",
      title: "Cheetah Woodland Pavilion Suite",
      subtitle: "Lodge Bedroom Interior",
      image: IMAGES.luxuryVilla,
    },
    {
      id: "gal-3",
      category: "lodge",
      title: "Open Safari 4x4 Expedition Vehicle",
      subtitle: "Custom Cruiser inside national park",
      image: IMAGES.safariJeep,
    },
    {
      id: "gal-4",
      category: "rituals",
      title: "Private Bonfire Gastronomy Dinner",
      subtitle: "Palpur River-glade Dining",
      image: IMAGES.bonfireDining,
    },
    {
      id: "gal-5",
      category: "wildlife",
      title: "Solitary Royal Bengal Tiger crossing",
      subtitle: "Riverbed Scent Marking",
      image: IMAGES.tigerSighting,
    },
    {
      id: "gal-6",
      category: "wildlife",
      title: "Sleek Indian Leopard on Teak bough",
      subtitle: "Tree canopy camouflage",
      image: IMAGES.leopardSighting,
    },
    {
      id: "gal-7",
      category: "rituals",
      title: "Ayurvedic Treatment Room Sanctuary",
      subtitle: "Prithvi Wellness Spa floating pavilion",
      image: IMAGES.luxurySpa,
    },
    {
      id: "gal-8",
      category: "lodge",
      title: "The Silent Palpur River Curve",
      subtitle: "Buffer Wilderness Sanctuary views",
      image: IMAGES.riverWilderness,
    },
  ];

  const filteredItems =
    filter === "all" ? galleryItems : galleryItems.filter((item) => item.category === filter);

  return (
    <section
      id="gallery"
      className="relative bg-forest-dark py-24 sm:py-32 overflow-hidden border-b border-gold/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <IconImage className="w-5 h-5 text-gold animate-pulse" />
            <span className="font-mono text-xs tracking-[0.3em] text-gold uppercase font-bold">
              Wild Photographic Canvas
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-cream">
            The Kuno Gallery
          </h2>
          <div className="mt-4 w-16 h-[2px] bg-gold mx-auto" />
          <p className="mt-6 font-sans text-xs sm:text-sm text-cream-dark/80 leading-relaxed font-light">
            Each frame tells a story of survival, legacy, and luxurious wilderness seclusion. Click any photograph to expand the cinematic view.
          </p>
        </div>

        {/* Categories Tabs Filter */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {["all", "wildlife", "lodge", "rituals"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-widest transition-all duration-300 rounded-sm border ${
                filter === cat
                  ? "bg-gold border-gold text-forest font-bold shadow-md"
                  : "bg-forest-light/30 border-gold/15 text-cream hover:text-gold hover:border-gold"
              }`}
            >
              {cat === "all" ? "All Frames" : cat}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Photographic Slate */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const originalIndex = galleryItems.findIndex((x) => x.id === item.id);
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setLightboxIndex(originalIndex)}
                  className="group relative aspect-1/1 rounded-sm overflow-hidden border border-gold/10 hover:border-gold hover:shadow-2xl cursor-pointer transition-all duration-500 bg-forest-dark"
                >
                  {/* Image */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-[1200ms]"
                    referrerPolicy="no-referrer"
                  />
                  {/* Elegant Gradient Shadow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-forest-dark/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5" />

                  {/* Text details shown on hover */}
                  <div className="absolute inset-x-0 bottom-0 p-5 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-between z-10 text-white">
                    <div>
                      <span className="font-mono text-[9px] text-gold uppercase tracking-wider block mb-0.5">
                        {item.subtitle}
                      </span>
                      <h4 className="font-display text-sm font-semibold tracking-wide">
                        {item.title}
                      </h4>
                    </div>
                    <div className="p-2 rounded-full bg-gold/15 text-gold border border-gold/30">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* LIGHTBOX MODAL VIEWER */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-forest-dark/98 backdrop-blur-md flex items-center justify-center p-4"
            >
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 p-3 rounded-full hover:bg-white/10 text-gold border border-gold/20 transition-all z-55"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 25 }}
                  className="relative max-h-[70vh] rounded-sm overflow-hidden border border-gold/15 shadow-2xl bg-black"
                >
                  <img
                    src={galleryItems[lightboxIndex].image}
                    alt={galleryItems[lightboxIndex].title}
                    className="max-h-[70vh] max-w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>

                {/* Lightbox descriptions */}
                <div className="mt-6 text-center max-w-lg">
                  <span className="font-mono text-xs text-gold uppercase tracking-[0.2em] block mb-1">
                    {galleryItems[lightboxIndex].subtitle}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-cream">
                    {galleryItems[lightboxIndex].title}
                  </h3>
                  <div className="flex justify-center space-x-6 mt-4">
                    <button
                      disabled={lightboxIndex === 0}
                      onClick={() => setLightboxIndex(lightboxIndex - 1)}
                      className="px-3 py-1 bg-forest-light border border-gold/20 text-xs text-cream font-mono disabled:opacity-20 uppercase rounded-sm"
                    >
                      Prev Frame
                    </button>
                    <button
                      disabled={lightboxIndex === galleryItems.length - 1}
                      onClick={() => setLightboxIndex(lightboxIndex + 1)}
                      className="px-3 py-1 bg-forest-light border border-gold/20 text-xs text-cream font-mono disabled:opacity-20 uppercase rounded-sm"
                    >
                      Next Frame
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
