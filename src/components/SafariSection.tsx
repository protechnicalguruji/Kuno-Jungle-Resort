import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { RECENT_SIGHTINGS, IMAGES } from "../data";
import { Compass, Flame, Leaf, ScanEye, Eye, Check, Sparkles, MapPin } from "lucide-react";
import { RecentSighting } from "../types";

export default function SafariSection() {
  const [selectedZone, setSelectedZone] = useState<string>("grasslands");
  const [sightings, setSightings] = useState<RecentSighting[]>(RECENT_SIGHTINGS);
  const [newSightingInput, setNewSightingInput] = useState({
    species: "",
    location: "Kuno Grassland Zone A",
    time: "",
    notes: "",
  });
  const [customReportSuccess, setCustomReportSuccess] = useState(false);

  const zonesData: Record<
    string,
    { name: string; vegetation: string; keySpecies: string; lastActivity: string; telemetry: string }
  > = {
    grasslands: {
      name: "Grasslands & Savannah (Zone A/B)",
      vegetation: "Dry-deciduous savannah grasses, Acacia clusters",
      keySpecies: "Asiatic Cheetah, Chousingha, Golden Jackal",
      lastActivity: "Slight fresh tracks of female Cheetah with 2 cubs near watering hole",
      telemetry: "VHF Collar signal active (V778 herd frequency)",
    },
    river: {
      name: "Palpur River Basin",
      vegetation: "Dense riverine forest, giant Teak and Arjun trees",
      keySpecies: "Royal Bengal Tiger, Sambar Deer, Mugger Crocodile",
      lastActivity: "Male tiger scent marking near ancient riverside watchtower",
      telemetry: "Thermal camera motion sensor triggered at 04:12 AM",
    },
    ridges: {
      name: "Palpur Fort & Rocky Ridges",
      vegetation: "Thorny scrub forest, sandstone boulder formations",
      keySpecies: "Indian Leopard, Sloth Bear, Striped Hyena",
      lastActivity: "Leopard alarm call sequence reported by langurs on the west slope",
      telemetry: "No active radar telemetry collar detected; tracker patrols active",
    },
  };

  const handleCreateSighting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSightingInput.species || !newSightingInput.time) return;

    const newReport: RecentSighting = {
      id: "sight-custom-" + Date.now(),
      species: newSightingInput.species,
      location: newSightingInput.location,
      time: newSightingInput.time,
      date: "Today",
      reporter: "Guest Tracker (Simulated)",
      confidence: "Confirmed",
      notes: newSightingInput.notes || "Reported during evening game drive walk.",
    };

    setSightings([newReport, ...sightings]);
    setNewSightingInput({
      species: "",
      location: "Kuno Grassland Zone A",
      time: "",
      notes: "",
    });
    setCustomReportSuccess(true);
    setTimeout(() => setCustomReportSuccess(false), 3000);
  };

  return (
    <section
      id="safari"
      className="relative bg-forest py-24 sm:py-32 overflow-hidden border-b border-gold/15"
    >
      {/* Visual top border styling */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <Compass className="w-5 h-5 text-gold animate-spin-slow" />
            <span className="font-mono text-xs tracking-[0.3em] text-gold uppercase font-bold">
              Wild Frontier Safaris
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-cream">
            Track The Reintroduced Giants
          </h2>
          <div className="mt-4 w-16 h-[2px] bg-gold mx-auto" />
          <p className="mt-6 font-sans text-sm sm:text-base text-cream-dark/80 leading-relaxed font-light">
            Kuno National Park boasts the historic reintroduction of Cheetahs to Asian soils. Our private game drives navigate this pristine wilderness with state-of-the-art telemetry insights and veteran bush-guides.
          </p>
        </div>

        {/* Big Safari Presentation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-20">
          
          {/* Natural History & Interactive MAP (Left 6 Columns) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-gold font-bold px-3 py-1 bg-forest-light/60 rounded-sm border border-gold/10 inline-block">
                Interactive Range Guide
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-cream">
                Explore Kuno's Ecological Sectors
              </h3>
              <p className="font-sans text-xs sm:text-sm text-cream-dark/95 heading-relaxed font-light font-sans">
                Our lodge Naturalists map coordinates daily to plot migratory and predatory activities. Toggle the sectors below to view telemetry and animal sightings.
              </p>
            </div>

            {/* Simulated Live Zone Selector */}
            <div className="bg-forest-dark text-cream rounded-sm p-6 border border-gold/15 shadow-xl">
              <div className="flex space-x-2 border-b border-gold/10 pb-4 mb-6">
                {Object.keys(zonesData).map((key) => (
                  <button
                    key={key}
                    onClick={() => setSelectedZone(key)}
                    className={`flex-1 text-center py-2 text-[10px] sm:text-xs font-mono uppercase tracking-wider rounded-sm transition-all duration-300 ${
                      selectedZone === key
                        ? "bg-gold text-forest font-bold"
                        : "text-cream-dark/60 hover:text-gold hover:bg-forest-light/40"
                    }`}
                  >
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </button>
                ))}
              </div>

              {/* Zone Telemetry Readouts */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedZone}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10px] font-mono text-gold/60 uppercase">Ecosystem Zone</div>
                      <div className="font-display text-md sm:text-lg font-bold text-cream">
                        {zonesData[selectedZone].name}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gold/10">
                    <div>
                      <div className="text-[9px] font-mono text-gold/50 uppercase">Flora Type</div>
                      <div className="font-sans text-xs text-cream-dark/90 font-medium">
                        {zonesData[selectedZone].vegetation}
                      </div>
                    </div>
                    <div>
                      <div className="text-[9px] font-mono text-gold/50 uppercase">Headline Species</div>
                      <div className="font-sans text-xs text-cream-dark/90 font-medium">
                        {zonesData[selectedZone].keySpecies}
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-sm bg-forest-dark border border-gold/10 text-xs">
                    <span className="font-mono text-gold text-[9px] uppercase block tracking-wider mb-1">
                      Naturalist Rangers Log Tracks
                    </span>
                    <p className="text-cream-dark/90 italic font-mono text-[11px]">
                      &ldquo;{zonesData[selectedZone].lastActivity}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 text-[10px] font-mono text-gold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Telemetry Status: {zonesData[selectedZone].telemetry}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* SIGHTINGS REGISTRY (Right 6 Columns) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="p-6 sm:p-8 rounded-sm bg-forest-light/20 backdrop-blur-md border border-gold/15 shadow-lg flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-gold/15 pb-4 mb-6">
                  <div>
                    <h4 className="font-display text-lg sm:text-xl font-bold text-cream">
                      Live Wilderness Sightings Registry
                    </h4>
                    <span className="font-mono text-[9px] text-gold uppercase tracking-wider block mt-0.5">
                      Updated live by naturalists and guests
                    </span>
                  </div>
                  <ScanEye className="w-5 h-5 text-gold animate-pulse" />
                </div>

                {/* Sighting Feed Container */}
                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                  {sightings.map((s) => (
                    <div
                      key={s.id}
                      className="p-3 sm:p-4 rounded-sm bg-forest-dark/40 border border-gold/10 hover:border-gold/30 hover:bg-forest-dark/60 transition-all duration-300"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <span className="font-sans text-xs sm:text-sm font-semibold text-cream">
                            {s.species}
                          </span>
                          <span className="text-[10px] text-cream-dark/60 font-mono block">
                            {s.location} &bull; {s.time}
                          </span>
                        </div>
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded-sm bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase">
                          {s.confidence}
                        </span>
                      </div>
                      <p className="font-sans text-[11px] sm:text-xs text-cream-dark/85 italic leading-snug">
                        &ldquo;{s.notes}&rdquo;
                      </p>
                      <div className="text-[10px] font-mono text-gold font-medium mt-1">
                        Reported by: {s.reporter}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* simulated Sighting submitter */}
              <div className="mt-6 border-t border-gold/15 pt-6">
                <span className="font-mono text-[9px] text-gold uppercase block tracking-wider mb-3">
                  Report Your Sightings Form
                </span>
                <form onSubmit={handleCreateSighting} className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Species seen (e.g. Leopard, Hornbill)"
                    value={newSightingInput.species}
                    onChange={(e) =>
                      setNewSightingInput({ ...newSightingInput, species: e.target.value })
                    }
                    className="col-span-2 sm:col-span-1 px-3 py-2 bg-forest-dark border border-gold/20 text-xs text-cream placeholder-cream/30 focus:outline-none focus:border-gold rounded-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Time (e.g. 05:40 PM)"
                    value={newSightingInput.time}
                    onChange={(e) =>
                      setNewSightingInput({ ...newSightingInput, time: e.target.value })
                    }
                    className="col-span-2 sm:col-span-1 px-3 py-2 bg-forest-dark border border-gold/20 text-xs text-cream placeholder-cream/30 focus:outline-none focus:border-gold rounded-sm"
                  />
                  <input
                    type="text"
                    placeholder="Notes (What was visual behavior?)"
                    value={newSightingInput.notes}
                    onChange={(e) =>
                      setNewSightingInput({ ...newSightingInput, notes: e.target.value })
                    }
                    className="col-span-2 px-3 py-2 bg-forest-dark border border-gold/20 text-xs text-cream placeholder-cream/30 focus:outline-none focus:border-gold rounded-sm"
                  />
                  <button
                    type="submit"
                    className="col-span-2 py-2 bg-gold hover:bg-gold-light text-forest font-mono uppercase tracking-widest font-bold transition-all rounded-sm"
                  >
                    Submit Sighting Report
                  </button>
                </form>

                {customReportSuccess && (
                  <div className="mt-2 text-center text-xs text-emerald-400 font-bold font-sans">
                    Sighting published instantly to database feed!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Expedition Features Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-gold/10">
          <div className="flex space-x-4 items-start">
            <div className="p-3 bg-forest-dark text-gold rounded-full border border-gold/15">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display text-md sm:text-lg font-bold text-cream">
                VHF Grassland Telemetry
              </h4>
              <p className="font-sans text-xs text-cream-dark/80 mt-1 leading-relaxed font-light">
                Our jeeps are equipped to read state-authorized telemetry collar pings, optimizing our morning route to track safely non-intrusively.
              </p>
            </div>
          </div>

          <div className="flex space-x-4 items-start">
            <div className="p-3 bg-forest-dark text-gold rounded-full border border-gold/15">
              <ScanEye className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display text-md sm:text-lg font-bold text-cream">
                Swarovski Optics Equipped
              </h4>
              <p className="font-sans text-xs text-cream-dark/80 mt-1 leading-relaxed font-light">
                Every traveler is provisioned with high-end Swarovski binoculars and a private lens mount bracket in the vehicle for high-focal photography.
              </p>
            </div>
          </div>

          <div className="flex space-x-4 items-start">
            <div className="p-3 bg-forest-dark text-gold rounded-full border border-gold/15">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display text-md sm:text-lg font-bold text-cream">
                Strict Conservation Directives
              </h4>
              <p className="font-sans text-xs text-cream-dark/80 mt-1 leading-relaxed font-light">
                We strictly observe ecological load limits, keeping speed low, turning engines off near feline nests, and operating purely with noise-arrested engines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
