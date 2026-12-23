import React, { useState, useEffect } from 'react';
import { X, ArrowLeft, Calendar, Clock, User, Phone, CheckCircle, Sparkles, MessageSquare } from 'lucide-react';
import { SERVICES_DATA, SALON_INFO } from '../data/salonData';
import { AppointmentFormData } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceCategory?: string;
  initialServiceName?: string;
  initialPrice?: string;
  initialDetails?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialServiceCategory,
  initialServiceName,
  initialPrice,
  initialDetails
}) => {
  const [formData, setFormData] = useState<AppointmentFormData>({
    name: '',
    phone: '',
    gender: 'Female',
    serviceCategory: initialServiceCategory || 'hair-care',
    specificService: initialServiceName || 'Signature Haircut & Blowout',
    stylistPreference: 'Ms. Sonam (Founder & Senior Stylist)',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // tomorrow
    timeSlot: '11:00 AM',
    notes: initialDetails || ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [appointmentId, setAppointmentId] = useState('');

  React.useEffect(() => {
    if (!isOpen) return;
    const matchedCat =
      (initialServiceCategory && SERVICES_DATA.find((s) => s.id === initialServiceCategory)) ||
      SERVICES_DATA[0];
    setFormData((prev) => ({
      ...prev,
      serviceCategory: matchedCat.id,
      specificService: initialServiceName || matchedCat.popularServices[0].name,
      notes: initialDetails || '',
      gender: initialDetails?.startsWith("Men's Studio") ? 'Male' : prev.gender
    }));
    setIsSubmitted(false);
    setAppointmentId('');
  }, [isOpen, initialServiceName, initialServiceCategory, initialDetails]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentCategory = SERVICES_DATA.find((s) => s.id === formData.serviceCategory) || SERVICES_DATA[0];

  const timeSlots = [
    '09:00 AM', '10:30 AM', '12:00 PM', '01:30 PM',
    '03:00 PM', '04:30 PM', '06:00 PM', '07:30 PM'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const token = 'MP-' + Math.floor(100000 + Math.random() * 900000);
    setAppointmentId(token);
    setIsSubmitted(true);
  };

  const whatsappShareHref = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Makeover Place Salon! I would like to confirm my appointment:\n- Booking ID: ${appointmentId}\n- Name: ${formData.name}\n- Service: ${formData.specificService}\n- Specialist: ${formData.stylistPreference}\n- Date: ${formData.date}\n- Time: ${formData.timeSlot}\n- Phone: ${formData.phone}`
  )}`;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl max-h-[92dvh] bg-[#12100e] border border-amber-500/40 rounded-2xl shadow-2xl shadow-black flex flex-col overflow-hidden text-stone-200"
      >
        {/* Sticky Top Navigation Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-amber-900/30 bg-[#171410] shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-cinzel font-semibold tracking-wider text-amber-300 hover:text-amber-200 transition-colors cursor-pointer"
            aria-label="Back to website"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-amber-300 hover:bg-stone-800 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto p-5 sm:p-8">

        {!isSubmitted ? (
          <div>
            {/* Header */}
            <div className="mb-6 text-left">
              <span className="font-cinzel text-xs tracking-[0.25em] text-amber-400 font-semibold uppercase block">
                MAKEOVER PLACE RESERVATIONS
              </span>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-100 mt-1">
                Book Your Salon Experience
              </h3>
              <p className="text-xs text-stone-400 mt-1">
                {SALON_INFO.shortAddress} · Ph: {SALON_INFO.phone1}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Category & Specific Service */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-cinzel text-amber-300/90 mb-1.5 uppercase tracking-wider">
                    Service Category
                  </label>
                  <select
                    value={formData.serviceCategory}
                    onChange={(e) => {
                      const newCat = SERVICES_DATA.find((s) => s.id === e.target.value);
                      setFormData({
                        ...formData,
                        serviceCategory: e.target.value,
                        specificService: newCat ? newCat.popularServices[0].name : ''
                      });
                    }}
                    className="w-full bg-[#1c1813] border border-amber-900/50 rounded-lg px-3 py-2.5 text-xs text-stone-200 focus:outline-none focus:border-amber-400"
                  >
                    {SERVICES_DATA.map((cat) => (
                      <option key={cat.id} value={cat.id} className="bg-[#12100e]">
                        {cat.title} {cat.subtitle}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-cinzel text-amber-300/90 mb-1.5 uppercase tracking-wider">
                    Select Service
                  </label>
                  <select
                    value={formData.specificService}
                    onChange={(e) => setFormData({ ...formData, specificService: e.target.value })}
                    className="w-full bg-[#1c1813] border border-amber-900/50 rounded-lg px-3 py-2.5 text-xs text-stone-200 focus:outline-none focus:border-amber-400"
                  >
                    {/* Include custom offer option if selected from special offers */}
                    {!currentCategory.popularServices.some((s) => s.name === formData.specificService) && (
                      <option value={formData.specificService} className="bg-[#12100e]">
                        ★ {formData.specificService}
                      </option>
                    )}
                    {currentCategory.popularServices.map((srv, idx) => (
                      <option key={idx} value={srv.name} className="bg-[#12100e]">
                        {srv.name} ({srv.price})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Special Offer Notes Badge if present */}
              {formData.notes && (
                <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
                  <span className="font-semibold text-amber-300 block mb-0.5">Offer Details:</span>
                  <span className="text-[11px] text-stone-300">{formData.notes}</span>
                </div>
              )}

              {/* Specialist Preference */}
              <div>
                <label className="block text-xs font-cinzel text-amber-300/90 mb-1.5 uppercase tracking-wider">
                  Preferred Specialist
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    'Ms. Sonam (Founder & Senior Stylist)',
                    'Senior Aesthetician',
                    'Bridal Specialist',
                    'Any Available Artist'
                  ].map((specialist) => (
                    <button
                      type="button"
                      key={specialist}
                      onClick={() => setFormData({ ...formData, stylistPreference: specialist })}
                      className={`px-2.5 py-2 rounded-lg text-left text-xs border transition-all ${
                        formData.stylistPreference === specialist
                          ? 'border-amber-400 bg-amber-500/15 text-amber-200 font-semibold shadow-sm'
                          : 'border-stone-800 bg-[#171410] text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      {specialist}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-cinzel text-amber-300/90 mb-1.5 uppercase tracking-wider">
                    Select Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-[#1c1813] border border-amber-900/50 rounded-lg px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-cinzel text-amber-300/90 mb-1.5 uppercase tracking-wider">
                    Select Time Slot
                  </label>
                  <select
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className="w-full bg-[#1c1813] border border-amber-900/50 rounded-lg px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-400"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot} className="bg-[#12100e]">
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-cinzel text-amber-300/90 mb-1.5 uppercase tracking-wider">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priya Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#1c1813] border border-amber-900/50 rounded-lg px-3 py-2.5 text-xs text-stone-200 placeholder-stone-600 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-cinzel text-amber-300/90 mb-1.5 uppercase tracking-wider">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 73409 39827"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#1c1813] border border-amber-900/50 rounded-lg px-3 py-2.5 text-xs text-stone-200 placeholder-stone-600 focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>
              </div>

              {/* Gender Preference for Service */}
              <div>
                <label className="block text-xs font-cinzel text-amber-300/90 mb-1.5 uppercase tracking-wider">
                  Guest Gender
                </label>
                <div className="flex gap-4">
                  {(['Female', 'Male', 'Unisex'] as const).map((g) => (
                    <label key={g} className="flex items-center gap-2 text-xs text-stone-300 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        checked={formData.gender === g}
                        onChange={() => setFormData({ ...formData, gender: g })}
                        className="accent-amber-500"
                      />
                      <span>{g}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#d9aa43] via-[#c29332] to-[#a87a22] text-[#120d04] font-bold text-xs tracking-widest uppercase shadow-lg shadow-amber-950/60 hover:from-[#ecc464] hover:to-[#bd8c2d] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-[#1a1306]" />
                  <span>CONFIRM APPOINTMENT REQUEST</span>
                </button>
                <p className="text-[10px] text-stone-400 text-center mt-2">
                  No advance payment needed. Free rescheduling up to 2 hours prior.
                </p>
              </div>

            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="py-6 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-400/40 flex items-center justify-center mx-auto shadow-lg shadow-emerald-950/40">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div>
              <span className="font-cinzel text-xs text-amber-400 tracking-widest uppercase">
                APPOINTMENT RESERVED
              </span>
              <h3 className="font-serif-luxury text-3xl font-bold text-stone-100 mt-1">
                We Can’t Wait to Welcome You!
              </h3>
              <p className="text-stone-300 text-xs mt-1">
                Your reservation token is <span className="font-mono text-amber-300 font-bold">{appointmentId}</span>
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-[#1a1714] border border-amber-900/50 rounded-xl p-4 text-left text-xs space-y-2 font-mono">
              <div className="flex justify-between py-1 border-b border-stone-800">
                <span className="text-stone-400">Guest:</span>
                <span className="text-stone-200 font-sans font-semibold">{formData.name}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-800">
                <span className="text-stone-400">Service:</span>
                <span className="text-amber-300 font-sans">{formData.specificService}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-800">
                <span className="text-stone-400">Specialist:</span>
                <span className="text-stone-200 font-sans">{formData.stylistPreference}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-800">
                <span className="text-stone-400">Schedule:</span>
                <span className="text-amber-200">{formData.date} at {formData.timeSlot}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-stone-400">Location:</span>
                <span className="text-stone-300 text-right font-sans text-[11px]">
                  {SALON_INFO.shortAddress}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <a
                href={whatsappShareHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-[#075e54] hover:bg-[#128c7e] text-white font-semibold text-xs tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-emerald-300" />
                <span>CONFIRM ON WHATSAPP WITH SALON</span>
              </a>

              <button
                onClick={onClose}
                className="w-full py-2.5 px-4 rounded-xl border border-stone-800 hover:border-amber-400/40 text-stone-300 hover:text-amber-200 text-xs transition-colors"
              >
                Done / Back to Website
              </button>
            </div>
          </div>
        )}
        </div>

      </div>
    </div>
  );
};
