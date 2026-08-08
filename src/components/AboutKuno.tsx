import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  History, 
  ShieldAlert, 
  Globe, 
  Compass, 
  CalendarDays, 
  MapPin, 
  Activity, 
  ChevronRight, 
  CloudSun, 
  Sparkles,
  Award
} from "lucide-react";
import { IMAGES } from "../data";

type TabId = "cheetah" | "history" | "conservation" | "timing" | "safari" | "travel";

export default function AboutKuno() {
  const [activeTab, setActiveTab] = useState<TabId>("cheetah");
  const [isChronicleOpen, setIsChronicleOpen] = useState(false);

  const tabs = [
    {
      id: "cheetah" as TabId,
      label: "The Cheetah Rebirth",
      icon: Globe,
      subtitle: "The Return of the Searing Speed",
      headline: "The Legendary Cheetah Reintroduction Project",
      content: (
        <div className="space-y-6">
          <p className="font-sans text-xs sm:text-sm text-cream-dark/90 leading-relaxed font-light">
            Extinct on Indian soil since 1952 due to overhunting, the Asiatic cheetah left a vast ecological vacuum in Central India’s dry savannahs. In September 2022, under a historic sovereign bilateral agreement, eight wild Namibian cheetahs were flown directly into Kuno's grass plains.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-sm bg-forest shadow-md border border-gold/10">
              <span className="font-mono text-[10px] text-gold uppercase tracking-wider block">September 17, 2022</span>
              <span className="font-display text-base font-bold text-cream mt-1 block">The First Step</span>
              <p className="font-sans text-[11px] text-cream-dark/80 mt-1 leading-relaxed">
                Namibian cheetahs were soft-released into protective enclosure grids by the Honorable Prime Minister of India.
              </p>
            </div>
            <div className="p-4 rounded-sm bg-forest shadow-md border border-gold/10">
              <span className="font-mono text-[10px] text-gold uppercase tracking-wider block font-bold">14+ Cubs Born</span>
              <span className="font-display text-base font-bold text-cream mt-1 block">A Rising Generation</span>
              <p className="font-sans text-[11px] text-cream-dark/80 mt-1 leading-relaxed">
                Indian-born cubs represent the true natural success of this global transcontinental conservation saga.
              </p>
            </div>
          </div>
          <blockquote className="border-l-2 border-gold pl-4 py-1 italic font-sans text-xs sm:text-sm text-gold-light/90">
            "Kuno was chose specifically for its vast open grassland vistas, low mountain slopes, minimal human density, and a highly dense wild prey population."
          </blockquote>
        </div>
      )
    },
    {
      id: "history" as TabId,
      label: "History of Kuno",
      icon: History,
      subtitle: "From Royal Hunting Grounds to Sovereign Park",
      headline: "The Chronicle of a Resilient Sanctuary",
      content: (
        <div className="space-y-6">
          <p className="font-sans text-xs sm:text-sm text-cream-dark/90 leading-relaxed font-light">
            Originally part of the glorious princely hunting arrays of the Maharaja of Gwalior, Kuno’s pristine wilderness has stood as a crown jewel of Central Indian woodlands for centuries.
          </p>
          <div className="relative border-l border-gold/20 pl-6 ml-2 space-y-6">
            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 w-2 h-2 rounded-full bg-gold ring-4 ring-forest-dark" />
              <span className="font-mono text-xs text-gold font-bold">1981 &bull; Sanctuary Demarcation</span>
              <p className="font-sans text-xs text-cream-dark/85 mt-1 leading-relaxed">
                Established as a Wildlife Sanctuary encompassing 344 sq km, prioritizing the protection of local wildlife and water beds.
              </p>
            </div>
            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 w-2 h-2 rounded-full bg-gold ring-4 ring-forest-dark" />
              <span className="font-mono text-xs text-gold font-bold">2000s &bull; Asiatic Lion Preparation</span>
              <p className="font-sans text-xs text-cream-dark/85 mt-1 leading-relaxed">
                Selected as the prime secondary home for the critically endangered Asiatic Lions to shield them from epidemic risks.
              </p>
            </div>
            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 w-2 h-2 rounded-full bg-gold ring-4 ring-forest-dark" />
              <span className="font-mono text-xs text-gold font-bold">2018 &bull; National Park Elevation</span>
              <p className="font-sans text-xs text-cream-dark/85 mt-1 leading-relaxed">
                Sovereign government status expanded the protected range to 748 square kilometers, unlocking peak conservation budgets.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "conservation" as TabId,
      label: "Wildlife Conservation",
      icon: Activity,
      subtitle: "A Diverse Botanical & Faunal Oasis",
      headline: "Guardians of the Deciduous Dry Corridor",
      content: (
        <div className="space-y-6">
          <p className="font-sans text-xs sm:text-sm text-cream-dark/90 leading-relaxed font-light">
            Kuno is much more than its world-renowned cheetahs. It hosts a multifaceted habitat of dry deciduous Kardhai and Sal forests intermixed with wide savanna vistas, maintaining an extremely delicate ecological balance.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
            <div className="p-3 bg-forest rounded-sm border border-gold/10">
              <span className="font-display text-lg sm:text-2xl font-bold text-gold">120+</span>
              <span className="block text-[10px] uppercase font-mono text-cream-dark/60 mt-1">Avian Species</span>
            </div>
            <div className="p-3 bg-forest rounded-sm border border-gold/10">
              <span className="font-display text-lg sm:text-2xl font-bold text-gold">25+</span>
              <span className="block text-[10px] uppercase font-mono text-cream-dark/60 mt-1">Leopards</span>
            </div>
            <div className="p-3 bg-forest rounded-sm border border-gold/10">
              <span className="font-display text-lg sm:text-2xl font-bold text-gold">30k+</span>
              <span className="block text-[10px] uppercase font-mono text-cream-dark/60 mt-1">Prey Density</span>
            </div>
          </div>
          <div className="p-4 bg-forest-light/20 border border-gold/15 rounded-sm flex items-start space-x-3 text-xs">
            <Award className="w-5 h-5 text-gold shrink-0 mt-0.5" />
            <p className="font-sans text-cream-dark/80 leading-relaxed">
              <strong>Anti-Poaching Network:</strong> Supported by sophisticated thermal drones, radar towers, and trained dog squads, Kuno offers the most secure wildlife sanctuary bubble in Central India.
            </p>
          </div>
        </div>
      )
    },
    {
      id: "timing" as TabId,
      label: "Best Time To Visit",
      icon: CalendarDays,
      subtitle: "Kuno's Four Seasonal Moods",
      headline: "When Wilderness Unfolds Its Secrets",
      content: (
        <div className="space-y-6">
          <p className="font-sans text-xs sm:text-sm text-cream-dark/90 leading-relaxed font-light">
            Depending on your photographic aspirations and tolerance for the dry central Indian climate, Kuno offers two very distinct peak seasons for wildlife spotting.
          </p>
          <div className="space-y-4">
            <div className="flex border-l-2 border-gold pl-4 py-0.5">
              <div className="w-28 shrink-0">
                <span className="font-mono text-xs text-gold font-bold block">October – Feb</span>
                <span className="font-sans text-[10px] text-cream-dark/50 uppercase">The Golden Winter</span>
              </div>
              <p className="font-sans text-xs text-cream-dark/85 flex-grow leading-relaxed">
                Stunning emerald green-gold grasslands, misty mornings (10°C to 24°C), and highly active felines patrolling their territory. Ideal for luxury nature lovers and mild weather.
              </p>
            </div>
            <div className="flex border-l-2 border-gold pl-4 py-0.5">
              <div className="w-28 shrink-0">
                <span className="font-mono text-xs text-gold font-bold block">March – June</span>
                <span className="font-sans text-[10px] text-cream-dark/50 uppercase">Dry Summer Peak</span>
              </div>
              <p className="font-sans text-xs text-cream-dark/85 flex-grow leading-relaxed">
                Searing dry winds leave only primary water holes. Cheetahs, leopards, and herds gather tightly along the Kuno river bends, unlocking peak sighting frequency for wildlife photographers.
              </p>
            </div>
            <div className="flex border-l-2 border-gold/20 pl-4 py-0.5 opacity-55">
              <div className="w-28 shrink-0">
                <span className="font-mono text-xs text-cream-dark/70 block">July – Mid Oct</span>
                <span className="font-sans text-[10px] text-cream-dark/40 uppercase">The Rain Retreat</span>
              </div>
              <p className="font-sans text-xs text-cream-dark/70 flex-grow leading-relaxed">
                National park gates are CLOSED to commercial tourism. Roads regenerate, and herds reproduce undisturbed under spectacular monsoon downpours.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "safari" as TabId,
      label: "Safari Information",
      icon: Compass,
      subtitle: "Protocols and Timing Rules of the Forest",
      headline: "The Art of Advanced Safari Selections",
      content: (
        <div className="space-y-6">
          <p className="font-sans text-xs sm:text-sm text-cream-dark/90 leading-relaxed font-light">
            Due to strict eco-load caps, the Government of Madhya Pradesh permits only 40 custom state-registered 4x4 gypsies into the core zones daily. Booking months in advance is essential.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-forest rounded-sm border border-gold/10">
              <span className="font-mono text-[9px] text-gold uppercase tracking-wider block">Morning Gate Run</span>
              <span className="font-display font-medium text-cream block text-sm mt-0.5">06:00 AM &ndash; 10:30 AM</span>
              <p className="font-sans text-[11px] text-cream-dark/75 mt-1">
                Ideal for catching felines tracking, active alert calls of deer, and sunrise bird activity. Includes private gourmet hot tea set.
              </p>
            </div>
            <div className="p-4 bg-forest rounded-sm border border-gold/10">
              <span className="font-mono text-[9px] text-gold uppercase tracking-wider block">Evening Golden Hour</span>
              <span className="font-display font-medium text-cream block text-sm mt-0.5">03:00 PM &ndash; 06:30 PM</span>
              <p className="font-sans text-[11px] text-cream-dark/75 mt-1">
                Outstanding, warm cinematic lighting of grasslands. Perfect for capturing felines hydrating at the Palpur River curves.
              </p>
            </div>
          </div>
          <p className="font-sans text-[11px] text-cream-dark/70 italic leading-snug">
            * Note: All safaris are conducted in government-registered open 4x4 vehicles accompanied by a certified state naturalist and a Kuno Forest ranger.
          </p>
        </div>
      )
    },
    {
      id: "travel" as TabId,
      label: "Travel and Transit Guide",
      icon: MapPin,
      subtitle: "Arrival Tracks for Discerning Travelers",
      headline: "Navigating Your Journey to Sesaipura",
      content: (
        <div className="space-y-6">
          <p className="font-sans text-xs sm:text-sm text-cream-dark/90 leading-relaxed font-light">
            Nestled in the Sheopur District of northwestern Madhya Pradesh, Kuno remains delightfully secluded while being completely accessible via premium road infrastructure.
          </p>
          <div className="space-y-3 font-sans text-xs">
            <div className="flex items-center space-x-3 p-3 bg-forest rounded-sm border border-gold/10">
              <div className="p-1.5 bg-gold text-forest rounded-full font-bold text-[10px] w-6 h-6 flex items-center justify-center">AIR</div>
              <div>
                <span className="font-display font-bold text-cream block">Gwalior Airport (GWL) &mdash; 140 KM</span>
                <span className="text-cream-dark/75">Closest commercial aerodrome with 3.5 hrs private chauffeured SUV transfer to resort gates.</span>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-forest rounded-sm border border-gold/10">
              <div className="p-1.5 bg-gold text-forest rounded-full font-bold text-[10px] w-6 h-6 flex items-center justify-center">RAIL</div>
              <div>
                <span className="font-display font-bold text-cream block">Kota Junction or Jhansi Junction</span>
                <span className="text-cream-dark/75">Premier rail links served by luxurious rapid trains. We coordinate flawless station pickup services.</span>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-forest rounded-sm border border-gold/10">
              <div className="p-1.5 bg-gold text-forest rounded-full font-bold text-[10px] w-6 h-6 flex items-center justify-center">HELI</div>
              <div>
                <span className="font-display font-bold text-cream block">Sesaipura Helipad &mdash; 5 KM</span>
                <span className="text-cream-dark/75">Private chopper charter landing services can be booked directly via our relations office.</span>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  const currentTabInfo = tabs.find((t) => t.id === activeTab) || tabs[0];
  const TabIcon = currentTabInfo.icon;

  return (
    <section
      id="about"
      className="relative bg-forest-dark py-24 sm:py-32 overflow-hidden border-b border-gold/15"
    >
      {/* Visual top border styling */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      {/* Decorative Forest Light Orb */}
      <div className="absolute top-1/4 left-1/10 w-80 h-80 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <ShieldAlert className="w-5 h-5 text-gold" />
            <span className="font-mono text-xs tracking-[0.3em] text-gold uppercase font-bold">
              Wilderness Chronology
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-cream">
            The Legend of Kuno National Park
          </h2>
          <div className="mt-4 w-16 h-[2px] bg-gold mx-auto" />
          <p className="mt-6 font-sans text-xs sm:text-sm text-cream-dark/80 leading-relaxed font-light">
            Step beyond visual luxury. Understand the heritage, historical reintroduction miracle, and the deep conservation fabric of India’s most critical ecological landscape.
          </p>
          <div className="mt-6 flex justify-center">
            <button
              onClick={() => setIsChronicleOpen(true)}
              className="px-6 py-2.5 rounded-full border border-gold/40 hover:border-gold bg-forest text-gold text-xs font-mono uppercase tracking-widest font-bold shadow-lg transition-all flex items-center space-x-2 group"
            >
              <span>Read Full Wilderness Chronicle</span>
              <Sparkles className="w-3.5 h-3.5 text-gold group-hover:rotate-45 transition-transform" />
            </button>
          </div>
        </div>

        {/* Dynamic Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: Category Tab List (4 Columns) */}
          <div className="lg:col-span-4 flex flex-col justify-start space-y-2">
            <span className="font-mono text-[9px] text-gold uppercase tracking-[0.25em] pl-3 mb-2 font-bold block">
              Sanctuary Encyclopedia
            </span>
            <div className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left px-5 py-4 rounded-sm border transition-all duration-300 flex items-center justify-between group ${
                      isSelected
                        ? "bg-gold border-gold text-forest font-bold shadow-lg"
                        : "bg-forest-light/10 border-gold/15 text-cream hover:bg-forest-light/30 hover:border-gold/30"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className={`w-4 h-4 shrink-0 ${isSelected ? "text-forest" : "text-gold"}`} />
                      <span className="font-display text-xs sm:text-sm tracking-wide font-medium">
                        {tab.label}
                      </span>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                      isSelected ? "translate-x-1 text-forest" : "opacity-0 group-hover:opacity-100 group-hover:translate-x-1 text-gold"
                    }`} />
                  </button>
                );
              })}
            </div>

            {/* Micro Eco-Metric Card */}
            <div className="mt-6 p-5 rounded-sm bg-forest border border-gold/10 hidden lg:block">
              <div className="flex items-center space-x-2 text-gold mb-2">
                <CloudSun className="w-4.5 h-4.5" />
                <span className="font-mono text-[9px] font-bold uppercase tracking-wider">Atmospheric Feed</span>
              </div>
              <p className="font-sans text-[11px] text-cream-dark/80 leading-relaxed font-light">
                Kuno Valley operates in a dry tropical climate. Current forest moisture levels are being meticulously monitored keying predator tracking safety rules.
              </p>
            </div>
          </div>

          {/* RIGHT: Selected Tab Rich Content (8 Columns) */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-forest-light/15 backdrop-blur-md rounded-sm border border-gold/15 p-6 sm:p-10 flex flex-col justify-between h-full shadow-xl"
              >
                
                {/* Content Header row */}
                <div className="mb-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <TabIcon className="w-5 h-5 text-gold shrink-0" />
                    <span className="font-mono text-[10px] text-gold uppercase tracking-[0.2em] font-bold">
                      {currentTabInfo.subtitle}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-3xl font-bold text-cream">
                    {currentTabInfo.headline}
                  </h3>
                  <div className="h-[1px] w-20 bg-gold/35 mt-3" />
                </div>

                {/* Content Specific Sub-component */}
                <div className="flex-grow my-4">
                  {currentTabInfo.content}
                </div>

                {/* Interactive Action Prompt */}
                <div className="pt-6 border-t border-gold/10 flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-gold animate-pulse" />
                    <span className="font-sans text-[10px] text-cream-dark/60">Want to customize an expert natural history tour?</span>
                  </div>
                  <button
                    onClick={() => {
                      const el = document.getElementById("booking-planner-section");
                      if (el) {
                        el.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                    className="font-mono text-[10px] uppercase font-bold text-gold hover:text-gold-light hover:underline transition-all flex items-center space-x-1"
                  >
                    <span>Inquire Naturalist Outfitting</span>
                    <span>&rarr;</span>
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

        </div>

        {/* Conservation Backdrop Graphic */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-forest-light/10 border border-gold/15 rounded-sm overflow-hidden p-6 sm:p-10 relative">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Award className="w-32 h-32 text-gold" />
          </div>
          <div className="space-y-4">
            <span className="font-mono text-[9px] text-gold uppercase tracking-[0.25em] font-bold block">Exclusive Buffer Protection Zone</span>
            <h4 className="font-display text-lg sm:text-2xl font-bold text-cream">
              The Kuno River Fellowship
            </h4>
            <p className="font-sans text-xs text-cream-dark/80 leading-relaxed font-light">
              Kuno Jungle Resort sits inside a privately restored woodland buffer zone exactly contiguous with the park boundary. Our re-wilding project has successfully planted 12,000 indigenous Kardhai and Tandu saplings, attracting bird corridors and small prey back to once-degraded soil structures.
            </p>
          </div>
          <div className="aspect-video w-full rounded-sm overflow-hidden border border-gold/15 bg-forest shadow-lg">
            <img 
              src={IMAGES.forestMorning} 
              alt="Spectacular Morning Sunbeams in Kuno Dry Deciduous Forest" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

      </div>

      {/* Immersive Chronicle Modal */}
      <AnimatePresence>
        {isChronicleOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-forest-dark border border-gold/40 rounded-sm max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-10 text-cream relative shadow-2xl"
            >
              <button
                onClick={() => setIsChronicleOpen(false)}
                className="absolute top-4 right-4 text-gold hover:text-white p-2 font-mono text-xs uppercase"
              >
                [Close X]
              </button>

              <div className="flex items-center space-x-2 text-gold mb-3">
                <Sparkles className="w-5 h-5" />
                <span className="font-mono text-xs tracking-widest uppercase font-bold">Comprehensive Ecological Dossier</span>
              </div>

              <h3 className="font-display text-2.5xl sm:text-3xl font-bold text-cream mb-6">
                The Sovereign Kuno Chronicle & Reintroduction Blueprint
              </h3>

              <div className="space-y-6 font-sans text-xs sm:text-sm text-cream-dark/90 leading-relaxed font-light">
                <p>
                  Kuno National Park stands as one of the most ambitious wildlife restoration endeavors in modern conservation history. Situated across 748 square kilometers in the Sheopur and Morena districts of Madhya Pradesh, the park forms part of the Khathiar-Gir dry deciduous forests ecoregion.
                </p>
                <div className="p-4 bg-forest rounded-sm border border-gold/15">
                  <h4 className="font-display font-bold text-gold text-base mb-1">Transcontinental Cheetah Initiative (2022)</h4>
                  <p className="text-xs text-cream-dark/85">
                    Following decades of scientific feasibility assessments led by the Wildlife Institute of India, Kuno was selected as the optimal sanctuary due to its expansive undulating grasslands, low human interference, and flourishing ungulate population (chital, sambar, nilgai, and wild boar).
                  </p>
                </div>
                <p>
                  The resort operates in strict synergy with forest management protocols, maintaining dark-sky lighting standards, zero plastic policies, and sustainable water recycling. Every stay directly supports anti-poaching patrols and community welfare initiatives for the indigenous Saharia tribes.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-gold/15 flex justify-end">
                <button
                  onClick={() => setIsChronicleOpen(false)}
                  className="px-6 py-2.5 bg-gold text-forest font-mono text-xs font-bold uppercase rounded-sm hover:bg-gold-light transition-all"
                >
                  Acknowledge & Return
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
