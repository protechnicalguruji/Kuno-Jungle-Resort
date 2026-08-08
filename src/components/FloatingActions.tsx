import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, MessageSquare, CalendarDays, Compass } from "lucide-react";

export default function FloatingActions() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Auto expand on load and close on scroll
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1500);

    const handleScroll = () => {
      if (window.scrollY > 300) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScrollToBooking = () => {
    const el = document.getElementById("booking-planner-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3">
      
      {/* Expanded Actions Stack */}
      <AnimatePresence>
        {isOpen && (
          <div className="flex flex-col items-end space-y-3 mb-2">
            
            {/* Action 1: WhatsApp Telegram Telex */}
            <motion.a
              href="https://api.whatsapp.com/send?phone=917552448090&text=Greetings%20Kuno%20Jungle%20Resort.%20I%20am%20seeking%20booking%20inquiry%20details%20for%20a%20stay.%20Please%20verify."
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 15, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.9 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full px-4 py-2.5 shadow-xl border border-emerald-500/25 justify-center font-mono text-[10px] tracking-wider uppercase font-semibold transition-all group duration-300"
            >
              <span className="max-w-0 overflow-hidden group-hover:max-w-[120px] transition-all duration-500 whitespace-nowrap block">
                WhatsApp Chat
              </span>
              <MessageSquare className="w-4 h-4" />
            </motion.a>

            {/* Action 2: Direct Lodge Call line */}
            <motion.a
              href="tel:+917552448090"
              initial={{ opacity: 0, y: 15, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.9 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2.5 bg-gold hover:bg-gold-light text-forest rounded-full px-4 py-2.5 shadow-xl border border-gold/25 justify-center font-mono text-[10px] tracking-wider uppercase font-semibold transition-all group duration-300"
            >
              <span className="max-w-0 overflow-hidden group-hover:max-w-[120px] transition-all duration-500 whitespace-nowrap block">
                Call Direct Line
              </span>
              <Phone className="w-4 h-4 text-forest" />
            </motion.a>

            {/* Action 3: Inquire stay direct scroll */}
            <motion.button
              onClick={handleScrollToBooking}
              initial={{ opacity: 0, y: 15, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2.5 bg-forest-light text-gold rounded-full px-4 py-2.5 shadow-xl border border-gold/30 justify-center font-mono text-[10px] tracking-wider uppercase font-semibold transition-all group duration-300"
            >
              <span className="max-w-0 overflow-hidden group-hover:max-w-[120px] transition-all duration-500 whitespace-nowrap block">
                Book Safari
              </span>
              <CalendarDays className="w-4 h-4 text-gold" />
            </motion.button>

          </div>
        )}
      </AnimatePresence>

      {/* Main Orchestrator Capsule Toggle button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-forest-dark border border-gold text-gold shadow-2xl flex items-center justify-center relative cursor-pointer focus:outline-none transition-shadow group hover:shadow-gold/25"
        aria-label="Toggle luxury relations capsule"
      >
        <span className="absolute -inset-0.5 rounded-full border border-gold/30 animate-ping opacity-35 group-hover:opacity-60" />
        <Compass className={`w-6 h-6 text-gold transition-transform duration-700 ${
          isOpen ? "rotate-135" : "rotate-0 animate-pulse"
        }`} />
      </motion.button>

    </div>
  );
}
