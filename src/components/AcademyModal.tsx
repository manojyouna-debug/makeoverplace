import React, { useState, useEffect } from 'react';
import { X, ArrowLeft, GraduationCap, CheckCircle2, Award, BookOpen, Clock, Send, Sparkles } from 'lucide-react';
import { ACADEMY_COURSES, SALON_INFO } from '../data/salonData';

interface AcademyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AcademyModal: React.FC<AcademyModalProps> = ({ isOpen, onClose }) => {
  const [selectedCourse, setSelectedCourse] = useState(ACADEMY_COURSES[0].id);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentCourse = ACADEMY_COURSES.find((c) => c.id === selectedCourse) || ACADEMY_COURSES[0];

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappInquiryHref = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Makeover Place Salon, Mohali! I am interested in training details for:\n- Program: ${currentCourse.title}\n- Name: ${inquiryName}\n- Phone: ${inquiryPhone}\nPlease share batch schedule and fee details.`
  )}`;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[92dvh] bg-[#12100e] border border-amber-500/40 rounded-2xl shadow-2xl shadow-black flex flex-col overflow-hidden text-stone-200"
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

        <div className="overflow-y-auto p-5 sm:p-8">

        {/* Modal Header */}
        <div className="mb-8 text-left">
          <div className="flex items-center gap-2">
            <span className="font-cinzel text-xs tracking-[0.25em] text-amber-400 font-semibold uppercase">
              MAKEOVER PLACE BEAUTY TRAINING · MOHALI
            </span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-100 mt-1">
            Build Your Career with Experienced Salon Professionals
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm mt-1 max-w-2xl font-light">
            Practical hair, skin, and makeup training programs in Shivalik City, Mohali. Hands-on practice on live models with mentorship from Ms. Sonam and our senior team.
          </p>
        </div>

        {/* Course Tabs Navigation */}
        <div className="flex overflow-x-auto gap-2 pb-2 mb-6 border-b border-amber-900/40">
          {ACADEMY_COURSES.map((course) => (
            <button
              key={course.id}
              onClick={() => {
                setSelectedCourse(course.id);
                setSubmitted(false);
              }}
              className={`px-4 py-2.5 rounded-lg text-xs font-cinzel font-semibold tracking-wider whitespace-nowrap transition-all ${
                selectedCourse === course.id
                  ? 'bg-gradient-to-r from-amber-500/25 to-amber-700/25 text-amber-200 border border-amber-400/60 shadow-md'
                  : 'text-stone-400 hover:text-stone-200 border border-transparent'
              }`}
            >
              {course.title.split(' ')[0]} {course.title.split(' ')[1]} {course.title.split(' ')[2]}
            </button>
          ))}
        </div>

        {/* Course Detail & Inquiry Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Course Syllabus & Features (7 cols) */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div>
              <span className="text-[11px] font-mono text-amber-300 uppercase tracking-widest bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                {currentCourse.level}
              </span>
              <h3 className="font-serif-luxury text-2xl font-bold text-stone-100 mt-2">
                {currentCourse.title}
              </h3>
              <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed mt-2">
                {currentCourse.description}
              </p>
            </div>

            {/* Key Meta Badges */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-[#191612] border border-amber-900/30 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-stone-400 uppercase tracking-wider block">Duration</span>
                  <span className="text-stone-200 font-semibold">{currentCourse.duration}</span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#191612] border border-amber-900/30 flex items-center gap-2.5">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-stone-400 uppercase tracking-wider block">Certification</span>
                  <span className="text-stone-200 font-semibold">ISO Recognised</span>
                </div>
              </div>
            </div>

            {/* Curriculum Modules */}
            <div>
              <h4 className="font-cinzel text-xs font-bold text-amber-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                Curriculum Highlights
              </h4>
              <ul className="space-y-2">
                {currentCourse.features.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-300">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Placement Promise */}
            <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-950/30 to-transparent border border-amber-500/30 text-xs flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
              <p className="text-stone-300">
                <strong className="text-amber-200 font-semibold">100% Placement & Internship Support:</strong> Graduates are placed across top unisex salons in Mohali, Chandigarh, and Panchkula.
              </p>
            </div>
          </div>

          {/* Right: Admission & Syllabus Request Form (5 cols) */}
          <div className="lg:col-span-5 bg-[#171410] border border-amber-900/50 rounded-xl p-5 sm:p-6 text-left">
            <h4 className="font-cinzel text-sm font-bold text-amber-200 uppercase tracking-wider mb-1">
              Enroll / Get Prospectus
            </h4>
            <p className="text-xs text-stone-400 mb-4">
              Get detailed fee breakdown, batch schedules & scholarship details.
            </p>

            {!submitted ? (
              <form onSubmit={handleInquirySubmit} className="space-y-3.5">
                <div>
                  <label className="block text-[11px] font-cinzel text-stone-300 uppercase mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    className="w-full bg-[#100e0c] border border-amber-900/50 rounded-lg px-3 py-2 text-xs text-stone-200 placeholder-stone-600 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-cinzel text-stone-300 uppercase mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 73409 39827"
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    className="w-full bg-[#100e0c] border border-amber-900/50 rounded-lg px-3 py-2 text-xs text-stone-200 placeholder-stone-600 focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-cinzel text-stone-300 uppercase mb-1">
                    Questions or Batch Timing Preference
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Morning / Evening / Weekend batches"
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    className="w-full bg-[#100e0c] border border-amber-900/50 rounded-lg px-3 py-2 text-xs text-stone-200 placeholder-stone-600 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-amber-400 to-amber-600 text-stone-950 font-bold text-xs tracking-wider uppercase shadow-md shadow-amber-950/40 hover:from-amber-300 hover:to-amber-500 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5 text-stone-950" />
                  <span>REQUEST BROCHURE & CALLBACK</span>
                </button>
              </form>
            ) : (
              <div className="py-4 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h5 className="font-cinzel text-sm font-bold text-amber-200">
                  Thank you, {inquiryName}!
                </h5>
                <p className="text-xs text-stone-300">
                  Our academy counselor will contact you within 2 business hours with course syllabus and fee details.
                </p>

                <a
                  href={whatsappInquiryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-lg bg-[#075e54] text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#128c7e] cursor-pointer"
                >
                  <span>Chat on WhatsApp Directly</span>
                </a>
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-stone-800 text-[11px] text-stone-400 text-center">
              <span>Direct Academy Helpline: </span>
              <a href={`tel:${SALON_INFO.phoneRaw1}`} className="text-amber-300 font-mono font-semibold">
                {SALON_INFO.phone1}
              </a>
            </div>

          </div>

        </div>
        </div>

      </div>
    </div>
  );
};
