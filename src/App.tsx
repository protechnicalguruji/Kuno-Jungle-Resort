/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsSection from "./components/StatsSection";
import WhyChooseUs from "./components/WhyChooseUs";
import AccommodationSection from "./components/AccommodationSection";
import SafariSection from "./components/SafariSection";
import ExperiencesSection from "./components/ExperiencesSection";
import GallerySection from "./components/GallerySection";
import PackagesSection from "./components/PackagesSection";
import AboutKuno from "./components/AboutKuno";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import BookingInquiryModal from "./components/BookingInquiryModal";
import FloatingActions from "./components/FloatingActions";

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string | undefined>(undefined);
  const [selectedPackageId, setSelectedPackageId] = useState<string | undefined>(undefined);

  // Trigger booking with optional preselected selections
  const handleOpenBooking = (roomId?: string, packageId?: string) => {
    setSelectedRoomId(roomId);
    setSelectedPackageId(packageId);
    setIsBookingOpen(true);
  };

  const handleInquireRoom = (roomId: string) => {
    handleOpenBooking(roomId, undefined);
  };

  const handleInquirePackage = (packageId: string) => {
    handleOpenBooking(undefined, packageId);
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-forest text-cream selection:bg-gold selection:text-forest-dark overflow-x-hidden antialiased">
      {/* Sticky Premium Navigation Header */}
      <Navbar onOpenBooking={() => handleOpenBooking(undefined, undefined)} />

      {/* Hero Interactive Stage */}
      <Hero
        onOpenBooking={() => handleOpenBooking(undefined, undefined)}
        onScrollToSection={handleScrollToSection}
      />

      {/* Real-time statistics milestones */}
      <StatsSection />

      {/* Pillars of Refinement */}
      <WhyChooseUs />

      {/* Residences and Suites Lounge */}
      <AccommodationSection onBookRoom={handleInquireRoom} />

      {/* Wilderness Telemetry Range & Live Sighting Feed */}
      <SafariSection />

      {/* Guided Lifestyle and Wilderness Rituals */}
      <ExperiencesSection />

      {/* Masonry Framed Photography Gallery */}
      <GallerySection />

      {/* Comprehensive Photographic Expedition Packages */}
      <PackagesSection onInquirePackage={handleInquirePackage} />

      {/* Editorial Conservation Chronology of Kuno */}
      <AboutKuno />

      {/* Transportation details, FAQs and Letters Dispatch */}
      <ContactSection />

      {/* Compliance notices and resort brand directory */}
      <Footer />

      {/* Bespoke interactive floating action links */}
      <FloatingActions />

      {/* Simulated Live Booking Inquiry Calculator Modal */}
      <BookingInquiryModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedRoomId={selectedRoomId}
        preselectedPackageId={selectedPackageId}
      />
    </div>
  );
}
