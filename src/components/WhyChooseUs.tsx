import React from "react";
import { motion } from "motion/react";
import { Trees, Home, ShieldCheck, Gem, Sparkles, Heart } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      id: "closest-experience",
      title: "Closest Wildlife Experience",
      description: "Positioned directly adjacent to the pristine buffer gate of Kuno National Park. While other lodges demand hours of commute, our guests entry is swift, placing you in prime tracking zones during the magical first light of dawn.",
      icon: Trees,
      badge: "Prime Location",
    },
    {
      id: "premium-stay",
      title: "Premium Accommodation",
      description: "Our signature pavilions, Royal Shikar suites, and elevated tree-villas represent the highest pinnacle of Indian safari luxury. Crafted with recycled teak, hand-worked copper, and private heated plunge pools overlooking the jungle canopy.",
      icon: Home,
      badge: "Aman-Inspired Design",
    },
    {
      id: "authentic-adventures",
      title: "Authentic Jungle Adventures",
      description: "Accompany veteran third-generation jungle naturalists. With custom open-topped luxury 4x4 vehicles and permission to explore secluded conservation tracks, gain intimate exposure to the reintroduced Asiatic Cheetahs and elusive big cats.",
      icon: Sparkles,
      badge: "Expert naturalists",
    },
    {
      id: "family-family",
      title: "Family Friendly Environment",
      description: "An inclusive sanctuary where young minds are nurtured into nature ambassadors. From junior tracker workshops, clay pottery lessons with Saharia craftspeople, to protected evening bonfire stargazing directly from your deck.",
      icon: Heart,
      badge: "Wilderness Legacies",
    },
  ];

  return (
    <section
      id="why-choose-us"
      className="relative bg-forest-dark py-24 sm:py-32 overflow-hidden border-b border-gold/15"
    >
      {/* Dynamic line art backdrop */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#C5A059" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-2 mb-3"
          >
            <Gem className="w-4.5 h-4.5 text-gold animate-pulse" />
            <span className="font-mono text-xs tracking-[0.3em] text-gold uppercase font-semibold">
              The Standard of Wilderness Excellence
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-cream"
          >
            Why Choose Kuno Jungle Resort
          </motion.h2>
          <div className="mt-4 w-16 h-[2px] bg-gold mx-auto" />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mt-6 font-sans text-sm sm:text-base text-cream-dark/80 leading-relaxed font-light"
          >
            Bridging the raw, wild majesty of Madhya Pradesh's newly famous grasslands with uncompromising world-class luxury and five-star Indian hospitality heritage.
          </motion.p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
                className="group relative bg-forest-light/30 backdrop-blur-md border border-gold/15 p-8 lg:p-10 rounded-sm hover:border-gold hover:bg-forest-light/50 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between"
              >
                {/* Visual Accent Corner lines inside the card */}
                <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-4 right-4 w-4 h-[1px] bg-gold" />
                  <div className="absolute top-4 right-4 h-4 w-[1px] bg-gold" />
                </div>

                <div>
                  {/* Card Header row */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-4 rounded-sm bg-forest-dark text-gold border border-gold/10 group-hover:bg-gold group-hover:text-forest transition-all duration-500">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-gold font-bold px-3 py-1 bg-forest-dark/50 rounded-sm border border-gold/10">
                      {feat.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-cream mb-4 group-hover:text-gold transition-colors duration-300">
                    {feat.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-xs sm:text-sm text-earthy/85 leading-relaxed font-light">
                    {feat.description}
                  </p>
                </div>

                {/* Micro CTA indicator footer */}
                <div className="mt-8 pt-4 border-t border-gold/10 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-gold opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span>Wilderness Authenticated</span>
                  <div className="h-[1px] w-12 bg-gold" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
