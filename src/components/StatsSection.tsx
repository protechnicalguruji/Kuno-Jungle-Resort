import React from "react";
import { motion } from "motion/react";
import { Users, Compass, Compass as WildIcon, Calendar, Trophy } from "lucide-react";
import { RESORT_STATS } from "../data";

export default function StatsSection() {
  const stats = [
    {
      id: "guests",
      label: "Guests Hosted",
      value: RESORT_STATS.guests,
      description: "Discerning luxury travelers",
      icon: Users,
    },
    {
      id: "safaris",
      label: "Safari Journeys",
      value: RESORT_STATS.safaris,
      description: "Successful tracking expeditions",
      icon: Compass,
    },
    {
      id: "sightings",
      label: "Wildlife Sightings",
      value: RESORT_STATS.sightings,
      description: "Guests reporting big cats & cheetahs",
      icon: WildIcon,
    },
    {
      id: "hospitality",
      label: "Years of Hospitality",
      value: RESORT_STATS.years,
      description: "Pioneering eco-tourism in Kuno",
      icon: Calendar,
    },
  ];

  return (
    <section
      id="stats"
      className="relative bg-forest border-b border-gold/15 py-16 sm:py-20 overflow-hidden"
    >
      {/* Abstract warm golden orb lighting in background */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-80 h-80 rounded-full bg-gold-light/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Subtle decorative separator header */}
        <div className="flex items-center justify-center space-x-3 mb-12 sm:mb-16">
          <div className="h-[1px] w-12 sm:w-20 bg-gold/40" />
          <span className="font-mono text-[10px] sm:text-xs tracking-[0.3em] text-gold uppercase text-center">
            Pristine hospitality stats since dawn of reintroduction
          </span>
          <div className="h-[1px] w-12 sm:w-20 bg-gold/40" />
        </div>

        {/* Real-time stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.15, ease: "easeOut" }}
                className="relative group p-6 sm:p-8 rounded-sm bg-forest-dark/40 border border-gold/10 hover:border-gold/30 transition-all duration-300 flex flex-col items-center text-center shadow-md hover:shadow-xl"
              >
                {/* Background glow hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-sm" />

                {/* Stat Icon */}
                <div className="p-3 rounded-full bg-forest-light border border-gold/20 text-gold mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                {/* Big Stat Value */}
                <div className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-gold tracking-tight mb-2 group-hover:text-gold-light transition-colors duration-300">
                  {stat.value}
                </div>

                {/* Label */}
                <div className="font-sans text-xs sm:text-sm font-semibold tracking-wide text-cream mb-1">
                  {stat.label}
                </div>

                {/* Helper Description */}
                <div className="font-sans text-[10px] sm:text-xs text-cream-dark/60 italic font-light">
                  {stat.description}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Editorial introductory pull-quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="mt-16 text-center max-w-3xl mx-auto border-t border-gold/10 pt-10"
        >
          <p className="font-display text-lg sm:text-xl md:text-2xl italic text-cream-dark/90 leading-relaxed font-light">
            &ldquo;We don't merely host safaris; we preserve pristine Central Indian habitats alongside indigenous tribes, ensuring that cheetahs roam once more in their majestic native grasslands.&rdquo;
          </p>
          <div className="mt-4 font-sans text-[10px] sm:text-xs tracking-[0.2em] uppercase text-gold">
            &mdash; Maharaja Gajsingh, Conservation Advisor
          </div>
        </motion.div>
      </div>
    </section>
  );
}
