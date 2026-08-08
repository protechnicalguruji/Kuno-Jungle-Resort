import React, { useState, useEffect } from "react";
import { X, Calendar, Users, Briefcase, FileCheck, HelpCircle, Loader2, Compass } from "lucide-react";
import { ACCOMMODATIONS, SAFARI_PACKAGES } from "../data";
import { BookingInquiry } from "../types";

interface BookingInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedRoomId?: string;
  preselectedPackageId?: string;
}

export default function BookingInquiryModal({
  isOpen,
  onClose,
  preselectedRoomId,
  preselectedPackageId,
}: BookingInquiryModalProps) {
  // Initialize state with default values
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    preselectedRoomId || ACCOMMODATIONS[0].id
  );
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    preselectedPackageId || "none"
  );
  
  // Date selections default
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 3);

  const formatDateString = (d: Date) => {
    return d.toISOString().split("T")[0];
  };

  const [checkIn, setCheckIn] = useState<string>(formatDateString(today));
  const [checkOut, setCheckOut] = useState<string>(formatDateString(tomorrow));
  const [guests, setGuests] = useState<number>(2);

  // User details
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [specialRequests, setSpecialRequests] = useState<string>("");

  // UI state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<BookingInquiry | null>(null);
  const [reservationCode, setReservationCode] = useState<string>("");

  // Update room selection if prop changes
  useEffect(() => {
    if (preselectedRoomId) {
      setSelectedRoomId(preselectedRoomId);
    }
  }, [preselectedRoomId]);

  // Update package selection if prop changes
  useEffect(() => {
    if (preselectedPackageId) {
      setSelectedPackageId(preselectedPackageId);
    }
  }, [preselectedPackageId]);

  if (!isOpen) return null;

  // Real-time pricing math
  const selectedRoom = ACCOMMODATIONS.find((r) => r.id === selectedRoomId) || ACCOMMODATIONS[0];
  const selectedPackage = SAFARI_PACKAGES.find((p) => p.id === selectedPackageId);

  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  // Calculate nights count
  let nights = 3;
  if (checkOutDate > checkInDate) {
    const diffTime = Math.abs(checkOutDate.getTime() - checkInDate.getTime());
    nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  const roomTotal = selectedRoom.pricePerNight * nights;
  const packageTotal = selectedPackage ? selectedPackage.pricePerPerson * guests : 0;
  const subtotal = roomTotal + packageTotal;
  const luxuryTax = subtotal * 0.18; // 18% luxury GST + local forest cess
  const estimatedGrandTotal = subtotal + luxuryTax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) return;

    setIsSubmitting(true);

    // Simulate luxury API call with timeout
    setTimeout(() => {
      const mockResult: BookingInquiry = {
        checkIn,
        checkOut,
        guestsCount: guests,
        roomId: selectedRoomId,
        packageId: selectedPackageId !== "none" ? selectedPackageId : undefined,
        fullName,
        email,
        phone,
        specialRequests,
        totalEstimatedPrice: estimatedGrandTotal,
      };

      // Generate funny regal customized booking code
      const customCode = `KUNO-${Math.floor(100 + Math.random() * 900)}-${selectedRoom.name
        .substring(0, 3)
        .toUpperCase()}`;

      setSubmittedInquiry(mockResult);
      setReservationCode(customCode);
      setIsSubmitting(false);
    }, 1800);
  };

  const handleReset = () => {
    setSubmittedInquiry(null);
    setReservationCode("");
    setFullName("");
    setEmail("");
    setPhone("");
    setSpecialRequests("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-dark/95 backdrop-blur-md overflow-y-auto">
      
      {/* Central Modal Container */}
      <div className="relative bg-forest text-cream w-full max-w-4xl rounded-sm border border-gold/20 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col md:flex-row">
        
        {/* Right Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-cream hover:text-gold hover:bg-white/10 rounded-full transition-all z-10 border border-gold/15"
          aria-label="Close booking planner"
        >
          <X className="w-5 h-5" />
        </button>

        {/* If successfully submitted */}
        {submittedInquiry ? (
          <div className="p-8 sm:p-12 w-full text-center flex flex-col items-center justify-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-forest text-gold border border-gold/30 flex items-center justify-center animate-bounce">
              <FileCheck className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="font-mono text-xs text-gold uppercase tracking-[0.25em] block">
                Bespoke Inquiry Authenticated
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-cream">
                Awaiting Wildlife Ambassador
              </h2>
            </div>

            <div className="p-6 bg-forest-light/20 border border-gold/20 rounded-sm max-w-lg w-full text-left space-y-3 shadow-md">
              <div className="flex justify-between items-center border-b border-gold/15 pb-2">
                <span className="font-mono text-[10px] text-cream-dark/60 uppercase">Registry Reference</span>
                <span className="font-mono text-xs text-gold font-bold">{reservationCode}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-sans text-xs text-cream-dark/80 font-medium">Lodge Suite</span>
                <span className="font-sans text-xs text-gold font-bold">{selectedRoom.name}</span>
              </div>
              {selectedPackage && (
                <div className="flex justify-between items-center">
                  <span className="font-sans text-xs text-cream-dark/80 font-medium">Safari Package</span>
                  <span className="font-sans text-xs text-gold font-bold">{selectedPackage.name}</span>
                </div>
              )}
              <div className="flex justify-between items-center">
                <span className="font-sans text-xs text-cream-dark/80 font-medium">Occupancy Range</span>
                <span className="font-sans text-xs text-cream-dark font-bold">
                  {submittedInquiry.guestsCount} Guests ({nights} nights)
                </span>
              </div>
              <div className="flex justify-between items-center border-t border-gold/10 pt-2 font-display">
                <span className="text-sm text-cream font-bold">Estimated Tariff Charge</span>
                <span className="text-lg text-gold font-bold">
                  ${submittedInquiry.totalEstimatedPrice?.toFixed(2)} USD
                </span>
              </div>
            </div>

            <p className="font-sans text-xs sm:text-sm text-earthy/80 max-w-md leading-relaxed font-light">
              Thank you, <span className="font-bold">{submittedInquiry.fullName}</span>. A private luxury concierge advisor is verifying entry gate authorization permits and will contact you at <span className="font-bold">{submittedInquiry.email}</span> within 2 to 3 hours to arrange custom Gwalior airport transit, dietaries, and naturalist guides.
            </p>

            <button
              onClick={handleReset}
              className="px-8 py-3 bg-forest text-gold hover:bg-forest-light text-xs font-mono uppercase tracking-widest font-bold border border-gold/20 rounded-sm transition-all shadow-md"
            >
              Return To Sanctuary Page
            </button>
          </div>
        ) : (
          <>
            {/* LEFT 5 COLUMNS: Pricing receipt layout context */}
            <div className="w-full md:w-5/12 bg-forest text-cream p-6 sm:p-8 flex flex-col justify-between border-r border-gold/15">
              <div className="space-y-6">
                <div>
                  <span className="font-mono text-[9px] text-gold uppercase tracking-[0.2em] block mb-1">
                    BESPOKE INQUIRY RETREAT
                  </span>
                  <h3 className="font-display text-2.5xl font-bold tracking-tight text-white">
                    Retreat Bill Valuation
                  </h3>
                  <div className="h-[1px] w-12 bg-gold mt-2" />
                </div>

                {/* Selected Villa / Package Context */}
                <div className="space-y-4">
                  <div className="p-4 bg-forest-dark/50 border border-gold/10 rounded-sm">
                    <span className="text-[9px] font-mono text-gold uppercase block">Residence Choice</span>
                    <span className="text-xs sm:text-sm text-white font-medium">{selectedRoom.name}</span>
                    <div className="text-[10px] text-gold/80 font-mono mt-1">
                      ${selectedRoom.pricePerNight} USD / Night
                    </div>
                  </div>

                  <div className="p-4 bg-forest-dark/50 border border-gold/10 rounded-sm">
                    <span className="text-[9px] font-mono text-gold uppercase block">Expedition Package</span>
                    <span className="text-xs sm:text-sm text-white font-medium">
                      {selectedPackage ? selectedPackage.name : "Accommodations Only"}
                    </span>
                    {selectedPackage && (
                      <div className="text-[10px] text-gold/80 font-mono mt-1">
                        ${selectedPackage.pricePerPerson} USD / Person
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* ESTIMATOR ITEMIZED TOTAL breakdown */}
              <div className="border-t border-gold/15 pt-6 mt-8 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-cream-dark/60">Residence Tab ({nights} nights)</span>
                  <span className="font-mono font-medium">${roomTotal} USD</span>
                </div>
                {selectedPackage && (
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-cream-dark/60">Safari Supplement ({guests} persons)</span>
                    <span className="font-mono font-medium">${packageTotal} USD</span>
                  </div>
                )}
                <div className="flex justify-between items-center text-xs">
                  <span className="text-cream-dark/60">Tourism GST & Buffer Levy (18%)</span>
                  <span className="font-mono font-medium">${luxuryTax.toFixed(2)} USD</span>
                </div>
                
                <div className="h-[1px] bg-gold/15 my-2" />

                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-[9px] font-mono text-gold uppercase block leading-none">
                      Estimated Valuation
                    </span>
                    <span className="text-[11px] font-sans text-cream-dark/50 italic">
                      Includes all reserve passes
                    </span>
                  </div>
                  <span className="font-display text-xl sm:text-2xl font-bold text-gold">
                    ${estimatedGrandTotal.toFixed(2)} USD
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT 7 COLUMNS: Inquiry Form details */}
            <div className="w-full md:w-7/12 p-6 sm:p-8 overflow-y-auto max-h-[80vh] md:max-h-[92vh] bg-forest-dark/30">
              <div className="mb-6">
                <h4 className="font-display text-md sm:text-lg font-bold text-cream">
                  Sanctuary Reservation Calendar
                </h4>
                <p className="font-sans text-xs text-cream-dark/70 mt-0.5">
                  Complete the billing and guide variables below to block your dates.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Checkin / Checkout date pickers */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] font-mono text-gold-light uppercase font-semibold mb-1">
                      Check-In Date
                    </label>
                    <input
                      type="date"
                      required
                      value={checkIn}
                      min={formatDateString(today)}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full px-3 py-2 bg-forest-dark text-cream border border-gold/20 text-xs focus:outline-none focus:border-gold rounded-sm block"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-mono text-gold-light uppercase font-semibold mb-1">
                      Check-Out Date
                    </label>
                    <input
                      type="date"
                      required
                      value={checkOut}
                      min={checkIn}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full px-3 py-2 bg-forest-dark text-cream border border-gold/20 text-xs focus:outline-none focus:border-gold rounded-sm block"
                    />
                  </div>
                </div>

                {/* Rooms selection dropdown */}
                <div>
                  <label className="block text-[9px] font-mono text-gold-light uppercase font-semibold mb-1">
                    Select Residence Suite
                  </label>
                  <select
                    value={selectedRoomId}
                    onChange={(e) => setSelectedRoomId(e.target.value)}
                    className="w-full px-3 py-2 bg-forest-dark text-cream border border-gold/20 text-xs focus:outline-none focus:border-gold rounded-sm"
                  >
                    {ACCOMMODATIONS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} (${r.pricePerNight} / night)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Package selection dropdown */}
                <div>
                  <label className="block text-[9px] font-mono text-gold-light uppercase font-semibold mb-1">
                    Add Curated Safari Program
                  </label>
                  <select
                    value={selectedPackageId}
                    onChange={(e) => setSelectedPackageId(e.target.value)}
                    className="w-full px-3 py-2 bg-forest-dark text-cream border border-gold/20 text-xs focus:outline-none focus:border-gold rounded-sm"
                  >
                    <option value="none">Accommodations Lounge Only (No guided safaris)</option>
                    {SAFARI_PACKAGES.map((p) => (
                      <option key={p.id} value={p.id} className="bg-forest-dark text-cream">
                        {p.name} (+${p.pricePerPerson} / person)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Guest Slider */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[9px] font-mono text-gold-light uppercase font-semibold">
                      Number of Guests Included
                    </label>
                    <span className="font-mono text-xs text-gold font-bold">{guests} Guests</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="6"
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="w-full accent-gold cursor-pointer"
                  />
                </div>

                {/* Personal Information */}
                <div className="space-y-3 pt-2 border-t border-gold/10">
                  <span className="font-mono text-[9px] text-gold-light uppercase block">
                    Contact coordinator details
                  </span>

                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name (Lady / Lord / Mr / Ms)"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3 py-2 bg-forest-dark text-cream border border-gold/20 text-xs focus:outline-none focus:border-gold rounded-sm placeholder-cream/30"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      required
                      placeholder="Your Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-forest-dark text-cream border border-gold/20 text-xs focus:outline-none focus:border-gold rounded-sm placeholder-cream/30"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Your Mobile Phone (with Country Code)"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 bg-forest-dark text-cream border border-gold/20 text-xs focus:outline-none focus:border-gold rounded-sm placeholder-cream/30"
                    />
                  </div>
                </div>

                {/* Special wishes */}
                <div>
                  <textarea
                    placeholder="Dietaries, allergies, airport runway coordinates, bed settings, or special tracking targets (e.g. tracking cheetah cubs)..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 bg-forest-dark text-cream border border-gold/20 text-xs focus:outline-none focus:border-gold rounded-sm resize-none placeholder-cream/30"
                  />
                </div>

                {/* Button Submit inquiry */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gold text-forest hover:bg-gold-light text-xs font-mono uppercase tracking-[0.2em] font-bold rounded-sm transition-all shadow-lg flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-gold" />
                      <span>Transmitting secure reservation inquiry...</span>
                    </>
                  ) : (
                    <span>Submit Sanctuary Booking Request</span>
                  )}
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
