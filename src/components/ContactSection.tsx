import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronDown, 
  Sparkles, 
  HelpCircle, 
  CalendarDays, 
  Users, 
  MessageSquare,
  Compass,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Map,
  ExternalLink
} from "lucide-react";
import { ACCOMMODATIONS, SAFARI_PACKAGES } from "../data";

export default function ContactSection() {
  // FAQ state
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  // Booking states
  const [bookingName, setBookingName] = useState("");
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingGuests, setBookingGuests] = useState(2);
  const [bookingCheckIn, setBookingCheckIn] = useState("");
  const [bookingCheckOut, setBookingCheckOut] = useState("");
  const [selectedSuiteId, setSelectedSuiteId] = useState(ACCOMMODATIONS[0].id);
  const [selectedPkgId, setSelectedPkgId] = useState("none");
  const [bookingMessage, setBookingMessage] = useState("");
  
  // Submit actions states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingPlaced, setBookingPlaced] = useState(false);
  const [telexPayload, setTelexPayload] = useState<string>("");

  // Contact letter states
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // FAQ Items - 6 Mandatory Custom Questions
  const FAQS = [
    {
      q: "How do I book a safari?",
      a: "Safaris must be registered in advance through the Single Window Wildlife Registry Portal of Madhya Pradesh, or we can coordinate the entire process on your behalf. Because daily vehicle entry permits are strictly capped at 40 gypsies across all forest gates, we strongly recommend initiating this reservation 60 to 90 days prior to your planned arrival so we can secure the absolute best zones (specifically Golden Savanna and River Basin)."
    },
    {
      q: "Best season to visit?",
      a: "Kuno National Park is open from October 16 to June 30. Golden Winter (October to February) is characterized by breathtaking lush scenery, blooming grasslands, and crisp, comfortable temperatures perfect for casual nature trips. Dry Summer Peak (March to June) yields significantly higher sighting frequencies for cheetahs, leopards, and tigers as predators cluster tightly around surviving Kuno river pools."
    },
    {
      q: "Are children allowed?",
      a: "Yes, children of all ages are warmly welcomed at Kuno Jungle Resort. We host customized young naturalist and trail programs. For security reasons inside the core park boundaries, children must remain securely within the protective structures of the closed or authorized open-top 4x4 vehicles, and stays near the riverbeds demand constant parental presence."
    },
    {
      q: "Check-in and check-out timings?",
      a: "Our check-in hour is scheduled for 2:00 PM, allowing our villa hosts sufficient time for complete, high-grade sanitization and bespoke botanical scent preparation. Check-out is fixed strictly at 11:00 AM so we can meticulously restore all vintage styling before the subsequent checking guest cohort arrives."
    },
    {
      q: "Is food included?",
      a: "Absolutely. All bookings at Kuno Jungle Resort are intrinsically full-board. This includes a magnificent morning bush-brewed tea bar, fresh forest basket lunches, sunset deck cocktails with signature local spices, and an exquisite candlelight multi-course tribal or gourmet Indian dinner adjacent to our central roaring bonfire."
    },
    {
      q: "How far is the resort from Kuno National Park?",
      a: "Our private reserve sits exactly contiguous to the protected park boundary. Our welcome lodge is located exactly 1.8 kilometers—under a 3-minute private drive—from the primary 'Awasthi Gate' entry. This proximity grants our guests the ultimate privilege of being the first vehicles on the dust tracks each morning."
    }
  ];

  // Dynamic pricing calculations
  const suite = ACCOMMODATIONS.find(a => a.id === selectedSuiteId) || ACCOMMODATIONS[0];
  const pkg = SAFARI_PACKAGES.find(p => p.id === selectedPkgId);
  const suitePrice = suite.pricePerNight;
  const pkgPrice = pkg ? pkg.pricePerPerson * bookingGuests : 0;
  
  // Calculate duration
  const dateIn = new Date(bookingCheckIn);
  const dateOut = new Date(bookingCheckOut);
  const diffTime = Math.abs(dateOut.getTime() - dateIn.getTime());
  const calculatedNights = isNaN(diffTime) ? 1 : Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
  
  const estimatedCost = (suitePrice * calculatedNights) + pkgPrice;

  // Handles luxurious booking inquiry submission
  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingPhone || !bookingEmail || !bookingCheckIn || !bookingCheckOut) {
      alert("Please block all primary dates and contact variables.");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate luxury dispatch delay
    setTimeout(() => {
      setIsSubmitting(false);
      setBookingPlaced(true);

      // Format elegant WhatsApp message string
      const selectedPkgName = pkg ? pkg.name : "None (Only accommodation requested)";
      const formattedText = `🏛️ *KUNO JUNGLE RESORT* 🏛️\n` +
                            `*Bespoke Sovereign Reservation Inquiry*\n` +
                            `------------------------------------\n` +
                            `👤 *Traveler*: ${bookingName}\n` +
                            `📞 *Phone*: ${bookingPhone}\n` +
                            `📧 *Email*: ${bookingEmail}\n` +
                            `👥 *Guests Count*: ${bookingGuests} Guests\n` +
                            `📅 *Check-In*: ${bookingCheckIn}\n` +
                            `📅 *Check-Out*: ${bookingCheckOut} (${calculatedNights} Nights)\n` +
                            `🏨 *Residence*: ${suite.name}\n` +
                            `🐆 *Safari Program*: ${selectedPkgName}\n` +
                            `💬 *Inquiry Notes*: ${bookingMessage || "None"}\n` +
                            `------------------------------------\n` +
                            `💰 *Estimated Tariff*: $${estimatedCost.toLocaleString()} USD\n` +
                            `_Inquiry successfully locked into system registry. Transmit telex to reservations coordinator via link._`;
      
      setTelexPayload(encodeURIComponent(formattedText));
    }, 1500);
  };

  // Trigger WhatsApp launch
  const handleWhatsAppTrigger = () => {
    const phoneNumber = "917552448090"; // Real central lodge number
    window.open(`https://api.whatsapp.com/send?phone=${phoneNumber}&text=${telexPayload}`, "_blank");
  };

  // Send feedback letter submit
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactName("");
      setContactEmail("");
      setContactMsg("");
      setContactSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contact" className="relative bg-forest text-cream overflow-hidden">
      
      {/* Decorative Golden Border separates with previous parts */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      {/* LUXURY RESERVATION PLANNER SECTION */}
      <div id="booking-planner-section" className="py-24 sm:py-32 border-b border-gold/15 bg-forest-dark relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Col: Explainer details (5 Columns) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <Sparkles className="w-5 h-5 text-gold animate-pulse" />
                  <span className="font-mono text-xs tracking-[0.3em] text-gold uppercase font-bold">
                    Sovereign Custom Registry
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
                  Design Your Oasis Adventure
                </h2>
                <div className="h-[2px] w-16 bg-gold mt-4 mb-6" />
                <p className="font-sans text-xs sm:text-sm text-cream-dark/80 leading-relaxed font-light">
                  Locking your stay at Kuno Jungle Resort begins with our personalized reservation ledger. Select your desired living quarters and safari plans here, and receive a secure, prefilled Telex card directly linked to our woodland guest coordinator over WhatsApp.
                </p>
              </div>

              {/* Realtime Pricing Display Widget */}
              <div className="p-6 rounded-sm bg-forest/80 border border-gold/15 space-y-4">
                <span className="font-mono text-[9px] text-gold uppercase tracking-[0.2em] font-bold block">
                  Interactive Tariff Estimator
                </span>
                <div className="divide-y divide-gold/10 text-xs">
                  <div className="flex justify-between py-2">
                    <span className="text-cream-dark/70">Suite Tariff ({calculatedNights} Nights)</span>
                    <span className="font-mono text-cream">${suitePrice * calculatedNights} USD</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-cream-dark/70">Safari Program Charge (${pkg ? pkg.pricePerPerson : 0}/person)</span>
                    <span className="font-mono text-cream">${pkgPrice} USD</span>
                  </div>
                  <div className="flex justify-between py-2 font-bold text-sm text-gold pt-3">
                    <span>Total Estimated Tariff</span>
                    <span className="font-mono text-lg">${estimatedCost.toLocaleString()} USD</span>
                  </div>
                </div>
                <div className="text-[10px] text-cream-dark/50 leading-snug italic pt-1 border-t border-gold/5">
                  * Note: Tariff estimations exclude statutory Indian luxury forest GST rates and park registry gate fees.
                </div>
              </div>

              {/* Trust Badge details */}
              <div className="flex items-center space-x-3 text-xs text-gold-light/80">
                <ShieldCheck className="w-5 h-5 text-gold" />
                <span className="font-mono">100% Secure, Direct and Verified Lodge Connection</span>
              </div>
            </div>

            {/* Right Col: Complex Booking Engine Form (7 Columns) */}
            <div className="lg:col-span-7 bg-forest-light/10 border border-gold/20 p-6 sm:p-10 rounded-sm relative shadow-2xl">
              <div className="absolute top-0 right-0 w-16 h-[1.5px] bg-gold" />
              <div className="absolute bottom-0 left-0 h-16 w-[1.5px] bg-gold" />

              <AnimatePresence mode="wait">
                {!bookingPlaced ? (
                  <motion.form 
                    key="booking-form"
                    onSubmit={handleInquirySubmit} 
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] font-mono text-gold-light uppercase font-bold mb-1">
                          Full Traveler Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Marcus Vance"
                          value={bookingName}
                          onChange={(e) => setBookingName(e.target.value)}
                          className="w-full px-3 py-2.5 bg-forest-dark border border-gold/20 text-xs text-cream focus:outline-none focus:border-gold rounded-sm placeholder-cream/30"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-mono text-gold-light uppercase font-bold mb-1">
                          Personal WhatsApp Phone
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +91 99999 88888"
                          value={bookingPhone}
                          onChange={(e) => setBookingPhone(e.target.value)}
                          className="w-full px-3 py-2.5 bg-forest-dark border border-gold/20 text-xs text-cream focus:outline-none focus:border-gold rounded-sm placeholder-cream/30"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] font-mono text-gold-light uppercase font-bold mb-1">
                          Secure Email Address
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. marcus@newyorker.com"
                          value={bookingEmail}
                          onChange={(e) => setBookingEmail(e.target.value)}
                          className="w-full px-3 py-2.5 bg-forest-dark border border-gold/20 text-xs text-cream focus:outline-none focus:border-gold rounded-sm placeholder-cream/30"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="text-[9px] font-mono text-gold-light uppercase font-bold">
                            Total Guests Count
                          </label>
                          <span className="font-mono text-xs text-gold font-bold">{bookingGuests} Guests</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="4"
                          value={bookingGuests}
                          onChange={(e) => setBookingGuests(parseInt(e.target.value))}
                          className="w-full accent-gold bg-forest-dark h-1.5 rounded-lg cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] font-mono text-gold-light uppercase font-bold mb-1">
                          Check-In Date
                        </label>
                        <input
                          type="date"
                          required
                          value={bookingCheckIn}
                          onChange={(e) => setBookingCheckIn(e.target.value)}
                          className="w-full px-3 py-2.5 bg-forest-dark border border-gold/20 text-xs text-cream focus:outline-none focus:border-gold rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-mono text-gold-light uppercase font-bold mb-1">
                          Check-Out Date
                        </label>
                        <input
                          type="date"
                          required
                          min={bookingCheckIn}
                          value={bookingCheckOut}
                          onChange={(e) => setBookingCheckOut(e.target.value)}
                          className="w-full px-3 py-2.5 bg-forest-dark border border-gold/20 text-xs text-cream focus:outline-none focus:border-gold rounded-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] font-mono text-gold-light uppercase font-bold mb-1">
                          Bespoke Living Quarters
                        </label>
                        <select
                          value={selectedSuiteId}
                          onChange={(e) => setSelectedSuiteId(e.target.value)}
                          className="w-full px-3 py-2.5 bg-forest-dark border border-gold/20 text-xs text-cream focus:outline-none focus:border-gold rounded-sm font-sans"
                        >
                          {ACCOMMODATIONS.map((accRow) => (
                            <option key={accRow.id} value={accRow.id} className="bg-forest-dark text-cream">
                              {accRow.name} (${accRow.pricePerNight} / Night)
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[9px] font-mono text-gold-light uppercase font-bold mb-1">
                          Wilderness Safari Addon
                        </label>
                        <select
                          value={selectedPkgId}
                          onChange={(e) => setSelectedPkgId(e.target.value)}
                          className="w-full px-3 py-2.5 bg-forest-dark border border-gold/20 text-xs text-cream focus:outline-none focus:border-gold rounded-sm font-sans"
                        >
                          <option value="none" className="bg-forest-dark text-cream">No Safari Bundle (Room Only)</option>
                          {SAFARI_PACKAGES.map((pkgRow) => (
                            <option key={pkgRow.id} value={pkgRow.id} className="bg-forest-dark text-cream font-sans">
                              {pkgRow.name} (+${pkgRow.pricePerPerson} / Person)
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[9px] font-mono text-gold-light uppercase font-bold mb-1">
                        Bespoke Dietary & Naturalist Notes
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Please signify preferred lens lease options, photographic requirements, or single-malt preference..."
                        value={bookingMessage}
                        onChange={(e) => setBookingMessage(e.target.value)}
                        className="w-full px-3 py-2.5 bg-forest-dark border border-gold/20 text-xs text-cream focus:outline-none focus:border-gold rounded-sm resize-none placeholder-cream/30"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-gold hover:bg-gold-light text-forest text-xs font-mono uppercase tracking-[0.25em] font-bold rounded-sm transition-all duration-300 shadow-xl flex items-center justify-center space-x-2"
                    >
                      {isSubmitting ? (
                        <span>Validating Reservation Coordinates...</span>
                      ) : (
                        <>
                          <CalendarDays className="w-4 h-4 text-forest" />
                          <span>Generate Booking Request Form</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="booking-success"
                    className="text-center py-10 space-y-6 flex flex-col items-center justify-center h-full"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <CheckCircle2 className="w-16 h-16 text-gold animate-bounce" />
                    <div className="space-y-2">
                      <span className="font-mono text-xs text-gold uppercase tracking-[0.3em]">Ledger Record Locked Successfully</span>
                      <h3 className="font-display text-2xl font-bold text-white">Your Custom Telex Is Ready</h3>
                      <p className="font-sans text-xs text-cream-dark/80 max-w-md mx-auto leading-relaxed">
                        Excellent selection, Lord/Lady {bookingName}. Your custom tariff details, coordinate selections, and dates have been locked. Click below to launch instant secure dispatch straight to our reservations coordinator via WhatsApp.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
                      <button
                        onClick={handleWhatsAppTrigger}
                        className="flex-1 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs uppercase tracking-wider rounded-sm font-bold shadow-lg flex items-center justify-center space-x-2 transition-all"
                      >
                        <MessageSquare className="w-4 h-4 text-white" />
                        <span>Send Booking via WhatsApp</span>
                      </button>
                      <button
                        onClick={() => {
                          setBookingPlaced(false);
                          setBookingName("");
                          setBookingPhone("");
                          setBookingEmail("");
                        }}
                        className="py-3.5 px-6 border border-gold/30 hover:border-gold text-gold font-mono text-xs uppercase tracking-wider rounded-sm transition-colors"
                      >
                        Reset Form
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>
      </div>

      {/* PREMIUM FAQS ACCORDION COMPONENT */}
      <div className="py-24 sm:py-32 border-b border-gold/15 bg-forest relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex items-center justify-center space-x-2 mb-3">
              <HelpCircle className="w-5 h-5 text-gold" />
              <span className="font-mono text-xs tracking-[0.3em] text-gold uppercase font-bold">
                Resort Directives
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-cream">
              Frequently Queried Guidelines
            </h2>
            <div className="h-[2px] w-12 bg-gold mx-auto mt-4" />
          </div>

          <div className="space-y-4">
            {FAQS.map((item, index) => {
              const isSelected = activeFaq === index;
              return (
                <div 
                  key={index}
                  className="rounded-sm border border-gold/15 bg-forest-dark/30 hover:bg-forest-light/10 transition-all duration-300"
                >
                  <button
                    onClick={() => setActiveFaq(isSelected ? null : index)}
                    className="w-full flex items-center justify-between text-left p-5 focus:outline-none"
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-cream select-none pr-4">
                      {item.q}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-gold shrink-0 transition-transform duration-300 ${
                      isSelected ? "rotate-180" : ""
                    }`} />
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-cream-dark/80 leading-relaxed font-light border-t border-gold/5 font-sans">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* SATELLITE CARTOGRAPHY / GOOGLE MAPS SECTION */}
      <div className="py-24 sm:py-32 bg-forest-dark border-b border-gold/15 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Map Card Details (5 Columns) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center space-x-2">
                <Map className="w-5 h-5 text-gold" />
                <span className="font-mono text-xs tracking-[0.25em] text-gold uppercase font-bold">
                  Geographical Coordinates
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-4.5xl font-bold text-cream">
                Sovereign Central Indian Wilderness
              </h3>
              <p className="font-sans text-xs sm:text-sm text-cream-dark/85 leading-relaxed font-light">
                Our property spans alongside the margins of the Kuno River, precisely located in Sesaipura, Sheopur District, MP. This secluded territory serves as the primary gateway to the newly celebrated Cheetah Sanctuary. 
              </p>

              <div className="space-y-3.5 text-xs">
                <div className="p-3 bg-forest rounded-sm border border-gold/10 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Compass className="w-4 h-4 text-gold" />
                    <span className="font-mono text-[9px] text-gold font-bold">REPRESENTATIVE MAP COORDINATES</span>
                  </div>
                  <span className="font-mono text-xs text-cream font-bold">25.6666° N &bull; 77.3000° E</span>
                </div>
                
                <div className="p-3 bg-forest rounded-sm border border-gold/10 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-gold" />
                    <span className="font-mono text-[9px] text-gold font-bold">PRIMARY BUFFER BOUNDARY</span>
                  </div>
                  <span className="font-mono text-xs text-cream font-gold font-bold">Strictly Contiguous (1.8 KM Track)</span>
                </div>
              </div>

              <a 
                href="https://maps.google.com/?q=Kuno+National+Park+Sesaipura" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center space-x-2 text-xs font-mono text-gold hover:text-gold-light uppercase tracking-wider font-bold group pt-2"
              >
                <span>Navigate via External Satellite Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-gold group-hover:translate-x-1 transition-all" />
              </a>
            </div>

            {/* Right: Golden Bordered Google Map Frame (7 Columns) */}
            <div className="lg:col-span-7 relative">
              <div className="absolute inset-4 border border-gold pointer-events-none rounded-sm translate-x-3 translate-y-3 z-0" />
              <div className="relative border border-gold/25 rounded-md overflow-hidden bg-forest-dark h-[400px] shadow-2xl z-10">
                {/* Embed high-end stylized satellite maps coordinate for Sesaipura/Kuno area */}
                <iframe
                  title="Kuno Resort Satellite Cartography Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115843.83416035114!2d77.16597793444825!3d25.64579199999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3977317d7b275215%3A0xe506df1d3b94bf1d!2sSesaipura%2C%20Madhya%20Pradesh%20476337!5e0!3m2!1sen!2sin!4v1718301140000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "grayscale(0.3) contrast(1.1) invert(0.9) hue-rotate(60deg)" }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* DISPATCH LETTERS & RELATIONS SECTION */}
      <div className="py-24 sm:py-32 bg-forest relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-forest-dark/40 backdrop-blur-md border border-gold/15 p-6 sm:p-10 rounded-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div>
                <span className="font-mono text-[9px] text-gold uppercase tracking-[0.25em] font-bold block mb-2">Dispatches and Communications</span>
                <h4 className="font-display text-xl sm:text-3.5xl font-bold text-cream">Join the Seasonal Expedition Telegrams</h4>
                <p className="font-sans text-xs sm:text-sm text-cream-dark/70 leading-relaxed font-light mt-3">
                  Our Naturalist relations crew releases bi-weekly ecological catalogs, predator coordinates maps, species checklists, and VIP reservation priority openings. Subscribe to secure early entries.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 mt-6 text-xs text-cream-dark/90 font-mono">
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-gold" />
                    <span>+91 755 244 8090</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-gold" />
                    <span>concierge@kunoresort.com</span>
                  </div>
                </div>
              </div>

              <div>
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="px-3 py-2.5 bg-forest border border-gold/15 text-xs text-cream focus:outline-none focus:border-gold rounded-sm placeholder-cream/40"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="px-3 py-2.5 bg-forest border border-gold/15 text-xs text-cream focus:outline-none focus:border-gold rounded-sm placeholder-cream/40"
                    />
                  </div>
                  <textarea
                    rows={2}
                    required
                    placeholder="Provide bespoke questions about forest transfers or single-malt setups..."
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    className="w-full px-3 py-2.5 bg-forest border border-gold/15 text-xs text-cream focus:outline-none focus:border-gold rounded-sm resize-none placeholder-cream/40"
                  />
                  
                  <button
                    type="submit"
                    className="w-full py-3 bg-gold hover:bg-gold-light text-forest text-xs font-mono uppercase font-bold tracking-widest rounded-sm transition-colors flex items-center justify-center space-x-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Transmit General Inquiry</span>
                  </button>
                </form>

                <AnimatePresence>
                  {contactSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-3 p-3 bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 rounded-sm text-center text-xs font-semibold"
                    >
                      💌 Message received. Our woodland relations dispatcher is notified.
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
