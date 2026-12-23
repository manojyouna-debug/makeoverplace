/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesMarqueeSection } from './components/ServicesMarqueeSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutAcademySplit } from './components/AboutAcademySplit';
import { StatsCounter } from './components/StatsCounter';
import { ReviewsSection } from './components/ReviewsSection';
import { InstagramSection } from './components/InstagramSection';
import { LocationMapSection } from './components/LocationMapSection';
import { TransformBanner } from './components/TransformBanner';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { AcademyModal } from './components/AcademyModal';
import { ServicesDrawer } from './components/ServicesDrawer';
import { GalleryModal } from './components/GalleryModal';
import { AboutModal } from './components/AboutModal';
import { MapModal } from './components/MapModal';
import { FloatingActions } from './components/FloatingActions';
import { SpecialOffersSection } from './components/SpecialOffersSection';
import { TransformationsSection } from './components/TransformationsSection';
import { MobileBottomNav } from './components/MobileBottomNav';
import { MensGroomingSection } from './components/MensGroomingSection';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [academyModalOpen, setAcademyModalOpen] = useState(false);
  const [servicesDrawerOpen, setServicesDrawerOpen] = useState(false);
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [mapModalOpen, setMapModalOpen] = useState(false);
  const [showAnnouncementBar, setShowAnnouncementBar] = useState(true);

  // Pre-selected service state for booking
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<{
    name?: string;
    category?: string;
  }>({});

  const [selectedOfferDetails, setSelectedOfferDetails] = useState<{
    price?: string;
    notes?: string;
  }>({});

  const handleOpenBooking = (serviceName?: string, category?: string) => {
    setSelectedServiceForBooking({ name: serviceName, category });
    setSelectedOfferDetails({});
    setBookingModalOpen(true);
  };

  const handleBookSpecialOffer = (offerName: string, category: string, price?: string, details?: string) => {
    setSelectedServiceForBooking({ name: offerName, category });
    setSelectedOfferDetails({ price, notes: details });
    setBookingModalOpen(true);
  };

  const handleOpenServicesMenu = (categoryId?: string) => {
    setSelectedServiceForBooking((prev) => ({ ...prev, category: categoryId }));
    setServicesDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0908] text-stone-200 font-sans selection:bg-amber-500/30 selection:text-amber-200 flex flex-col">
      {/* Top Offers Announcement Bar */}
      {showAnnouncementBar && (
        <AnnouncementBar
          onClose={() => setShowAnnouncementBar(false)}
          onOpenBooking={() => handleOpenBooking()}
        />
      )}

      {/* Top Navigation */}
      <Header
        hasAnnouncementBar={showAnnouncementBar}
        onOpenBooking={() => handleOpenBooking()}
        onOpenServicesMenu={() => handleOpenServicesMenu()}
        onOpenAcademy={() => setAcademyModalOpen(true)}
        onOpenGallery={() => setGalleryModalOpen(true)}
        onOpenMap={() => setMapModalOpen(true)}
      />

      {/* Main Page Flow */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          hasAnnouncementBar={showAnnouncementBar}
          onOpenBooking={() => handleOpenBooking()}
          onOpenServicesMenu={() => handleOpenServicesMenu()}
          onOpenReviews={() => {
            document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 2. Interactive Services Auto-Scroll Marquee */}
        <ServicesMarqueeSection
          onOpenServicesMenu={(catId) => handleOpenServicesMenu(catId)}
          onBookService={handleBookSpecialOffer}
        />

        {/* 3. Before & After Transformation Results (Priority Showcase) */}
        <TransformationsSection onBookService={handleBookSpecialOffer} />

        {/* 4. Special Offers & Festive Packages (Extracted from Salon Promo Flyers) */}
        <SpecialOffersSection onBookSpecialOffer={handleBookSpecialOffer} />

        {/* 4. Luxury Beauty & Grooming Services */}
        <ServicesSection
          onOpenServicesMenu={(catId) => handleOpenServicesMenu(catId)}
          onSelectServiceForBooking={(name, cat) => handleOpenBooking(name, cat)}
        />

        {/* 4b. Dedicated Men's Grooming, Hair & Spa Lounge */}
        <MensGroomingSection onBookService={handleBookSpecialOffer} />

        {/* 5. About Us & Makeover Place Training Split Cards */}
        <AboutAcademySplit
          onOpenAbout={() => setAboutModalOpen(true)}
          onOpenAcademy={() => setAcademyModalOpen(true)}
        />

        {/* 6. Metrics Counter Bar */}
        <StatsCounter />

        {/* 7. Client Love & Verified Google Reviews */}
        <ReviewsSection />

        {/* 7b. Compact Official Instagram Section (just above Google Map) */}
        <InstagramSection />

        {/* 7c. Interactive Google Maps Location */}
        <LocationMapSection />

        {/* 8. Ready to Transform Pre-Footer Strip */}
        <TransformBanner onOpenBooking={() => handleOpenBooking()} />
      </main>

      {/* 9. Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onOpenServices={(catId) => handleOpenServicesMenu(catId)}
        onOpenAcademy={() => setAcademyModalOpen(true)}
        onOpenGallery={() => setGalleryModalOpen(true)}
        onOpenMap={() => setMapModalOpen(true)}
      />

      {/* Floating Action Buttons (WhatsApp, Quick Call, Scroll To Top) */}
      <FloatingActions onOpenBooking={() => handleOpenBooking()} />

      {/* Mobile Bottom Navigation Bar */}
      <MobileBottomNav
        onOpenBooking={() => handleOpenBooking()}
        onOpenServicesMenu={() => handleOpenServicesMenu()}
        onOpenMap={() => setMapModalOpen(true)}
      />

      {/* Interactive Modals & Drawers */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialServiceCategory={selectedServiceForBooking.category}
        initialServiceName={selectedServiceForBooking.name}
        initialPrice={selectedOfferDetails.price}
        initialDetails={selectedOfferDetails.notes}
      />

      <AcademyModal
        isOpen={academyModalOpen}
        onClose={() => setAcademyModalOpen(false)}
      />

      <ServicesDrawer
        isOpen={servicesDrawerOpen}
        onClose={() => setServicesDrawerOpen(false)}
        initialCategoryId={selectedServiceForBooking.category}
        onBookService={(name, cat) => handleOpenBooking(name, cat)}
      />

      <GalleryModal
        isOpen={galleryModalOpen}
        onClose={() => setGalleryModalOpen(false)}
        onBookService={() => handleOpenBooking()}
      />

      <AboutModal
        isOpen={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
        onOpenBooking={() => handleOpenBooking()}
      />

      <MapModal
        isOpen={mapModalOpen}
        onClose={() => setMapModalOpen(false)}
      />
    </div>
  );
}
