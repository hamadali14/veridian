/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { BookOpen, Calendar, HelpCircle, ArrowRight, ShieldCheck, Sparkles, X, ChevronRight, GraduationCap, Clock, Scale } from "lucide-react";
import { Course } from "../types";
import { COURSES } from "../data/courses";
import { storage, subscribeToDBUpdates } from "../lib/storage";
import CourseThumbnail from "./CourseThumbnail";

interface CourseDetailProps {
  courseId: string;
  onNavigate: (view: string) => void;
  onOpenAuth: () => void;
}

export default function CourseDetail({ courseId, onNavigate, onOpenAuth }: CourseDetailProps) {
  const [activeWeekTab, setActiveWeekTab] = useState(1);
  const [showStripeModal, setShowStripeModal] = useState(false);
  const [currentUser, setCurrentUser] = useState(storage.getCurrentUser());
  const [enrollments, setEnrollments] = useState(storage.getCurrentEnrollments());

  // Input fields for Simulated Stripe checkout
  const [cardHolder, setCardHolder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCVV, setCardCVV] = useState("");
  const [paymentError, setPaymentError] = useState("");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToDBUpdates(() => {
      setCurrentUser(storage.getCurrentUser());
      setEnrollments(storage.getCurrentEnrollments());
    });
    return unsubscribe;
  }, []);

  const course = COURSES.find(c => c.id === courseId);

  if (!course) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <p className="text-gray-500 font-light text-sm">Course syllabus not found under registry parameters.</p>
        <button onClick={() => onNavigate("catalog")} className="text-[#C9A227] text-xs font-semibold uppercase tracking-widest mt-4">
          Return to Registry
        </button>
      </div>
    );
  }

  const isEnrolled = enrollments.some(e => e.courseId === course.id);

  const handleEnrollClick = () => {
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    // Open payment modal
    setShowStripeModal(true);
  };

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError("");

    if (!cardHolder.trim() || !cardNumber.trim() || !cardExpiry.trim() || !cardCVV.trim()) {
      setPaymentError("All compliance fields must be provided.");
      return;
    }

    if (cardNumber.replace(/\s+/g, "").length < 16) {
      setPaymentError("Invalid card digits configuration.");
      return;
    }

    setIsProcessingPayment(true);

    // Simulate Stripe network authorization
    setTimeout(() => {
      const success = storage.enrollInCourse(course.id, cardNumber);
      setIsProcessingPayment(false);
      setShowStripeModal(false);
      if (success) {
        onNavigate("dashboard");
      }
    }, 1500);
  };

  return (
    <div id={`course-page-${course.id}`} className="bg-transparent min-h-screen font-sans">
      
      {/* 1. ACADEMIC HERO */}
      <section className="bg-gradient-to-b from-[#0b1f3a]/5 to-transparent border-b border-gray-100 pt-16 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-8 space-y-6">
              
              {/* Department badge */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[10px] bg-[#0b1f3a]/5 hover:bg-[#0b1f3a]/10 px-3 py-1 font-sans text-gray-500 tracking-wider uppercase font-semibold">
                  {course.department}
                </span>
                <span className="text-[10px] bg-[#C9A227]/10 text-gray-700 px-3 py-1 tracking-wider uppercase font-semibold">
                  Rigor: {course.difficulty}
                </span>
              </div>

              {/* Title */}
              <h1 className="font-serif text-4xl md:text-5xl tracking-tight text-[#0B1F3A] leading-tight font-medium">
                {course.title}
              </h1>

              {/* Short explanation */}
              <p className="text-gray-500 text-sm md:text-base leading-relaxed font-light max-w-3xl">
                {course.longDescription}
              </p>

              {/* Meta information tags */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 text-xs text-gray-500 border-t border-gray-100">
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-gray-400 font-semibold">Term Duration</span>
                  <span className="font-serif font-bold text-sm text-[#0B1F3A] mt-1 block">{course.syllabus.length} Weeks</span>
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-gray-400 font-semibold">Tuition cost</span>
                  <span className="font-serif font-bold text-[#0B1F3A] text-sm mt-1 block">€{course.priceEUR.toLocaleString()}</span>
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-gray-400 font-semibold">Weekly Load</span>
                  <span className="font-serif font-bold text-sm text-[#0B1F3A] mt-1 block">~ {course.estimatedWorkloadHoursPerWeek} Hours</span>
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-gray-400 font-semibold">Certification</span>
                  <span className="font-sans font-semibold text-[#C9A227] mt-1 block">Verifiable Post-Grad</span>
                </div>
              </div>

            </div>

            {/* Active Side CTA card */}
            <div className="lg:col-span-4 bg-white border border-gray-100/80 rounded-xl overflow-hidden shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] flex flex-col">
              
              {/* Abstract Course Thumbnail */}
              <CourseThumbnail courseId={course.id} department={course.department} aspectRatio="16:9" />

              <div className="p-8 space-y-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#C9A227]">Academic Register</span>
                    <p className="text-2xl font-serif font-bold text-[#0B1F3A]">€{course.priceEUR.toLocaleString()} <span className="text-xs text-gray-400 font-sans font-normal">EUR tuition</span></p>
                  </div>

                  <div className="text-xs text-gray-400 font-light space-y-2 leading-relaxed mt-4">
                    <p className="flex items-start gap-2">
                      <span className="text-[#C9A227] mt-0.5 font-bold">✓</span>
                      <span>100% digital validation registry code issues.</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="text-[#C9A227] mt-0.5 font-bold">✓</span>
                      <span>Direct assessment grading feedback.</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="text-[#C9A227] mt-0.5 font-bold">✓</span>
                      <span>Theoretical treatises reviewed by Faculty.</span>
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pt-4">
                  {isEnrolled ? (
                    <button
                      id="det-go-dash-btn"
                      onClick={() => onNavigate("dashboard")}
                      className="w-full bg-[#0B1F3A] text-white hover:bg-[#0B1F3A]/90 py-4.5 text-xs font-sans font-medium tracking-widest uppercase transition-colors text-center block cursor-pointer font-semibold"
                    >
                      Enter Course Dashboard
                    </button>
                  ) : (
                    <button
                      id="det-enroll-trigger"
                      onClick={handleEnrollClick}
                      className="w-full bg-[#C9A227] hover:bg-[#b08d20] text-[#0B1F3A] py-4.5 text-xs font-sans font-semibold tracking-widest uppercase transition-colors text-center block cursor-pointer"
                    >
                      Secure Direct Registration
                    </button>
                  )}

                  <p className="text-[10px] text-center text-gray-300 font-serif italic">
                    Secure SSL connection. Payments managed via Stripe.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 2. SPECIFICATION MATRIX */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Outcomes, Prerequisites & Syllabus */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* Outcomes */}
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-medium text-[#0B1F3A]">Learning Objectives & Outcomes</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {course.learningOutcomes.map((outcome, idx) => (
                    <div key={idx} className="flex gap-3 items-start text-xs text-gray-500 font-light leading-relaxed">
                      <span className="text-[#C9A227] font-semibold text-sm shrink-0">❖</span>
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prerequisites warning */}
              <div className="bg-amber-50/50 border border-[#C9A227]/20 p-6 space-y-3">
                <div className="flex items-center gap-2 text-amber-800">
                  <span className="text-[#C9A227] text-base">⚠️</span>
                  <span className="font-serif text-sm font-semibold text-[#0b1f3a]">Syllabus Prerequisite Parameters</span>
                </div>
                <ul className="text-xs text-gray-500 font-light space-y-1 pl-4 list-disc">
                  {course.prerequisites.map((pre, idx) => (
                    <li key={idx}>{pre}</li>
                  ))}
                </ul>
              </div>

              {/* Interactive Weekly Syllabus Breakdown */}
              <div className="space-y-6">
                
                <div className="flex justify-between items-baseline border-b border-gray-100 pb-3">
                  <h2 className="font-serif text-2xl font-medium text-[#0B1F3A]">Analytical Term Syllabus</h2>
                  <span className="text-xs text-gray-400 font-mono italic">{course.syllabus.length} consecutive weeks</span>
                </div>

                {/* Tabs Row */}
                <div className="flex space-x-1.5 overflow-x-auto pb-2 border-b border-gray-50">
                  {course.syllabus.map((weekItem) => (
                    <button
                      key={weekItem.week}
                      id={`week-tab-${weekItem.week}`}
                      onClick={() => setActiveWeekTab(weekItem.week)}
                      className={`px-4 py-2 text-xs font-semibold tracking-wider font-mono shrink-0 transition-colors cursor-pointer ${
                        activeWeekTab === weekItem.week
                          ? "bg-[#0B1F3A] text-[#C9A227]"
                          : "text-gray-400 hover:text-gray-900 hover:bg-gray-50"
                      }`}
                    >
                      WEEK {weekItem.week}
                    </button>
                  ))}
                </div>

                {/* Tab content panel */}
                {course.syllabus.map((weekItem) => {
                  if (weekItem.week !== activeWeekTab) return null;
                  return (
                    <div key={weekItem.week} className="bg-white border border-gray-100/80 p-8 rounded-xl shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] space-y-6">
                      
                      <div>
                        <span className="text-[10px] tracking-widest text-[#C9A227] font-bold block uppercase mb-1">
                          Week {weekItem.week} Focal Investigation
                        </span>
                        <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
                          {weekItem.topic}
                        </h3>
                        <p className="text-xs text-gray-500 font-light mt-3 leading-relaxed">
                          {weekItem.description}
                        </p>
                      </div>

                      {/* Reading citation */}
                      <div className="bg-white border border-gray-200/60 p-4 border-l-2 border-l-[#C9A227] flex justify-between items-center">
                        <div className="space-y-1.5">
                          <span className="text-[9px] uppercase tracking-wider text-gray-400 font-bold block">Required Academic Reading</span>
                          <span className="font-serif text-xs font-semibold text-[#0B1F3A] block">
                            &quot;{weekItem.reading.title}&quot;
                          </span>
                          <span className="text-[10px] text-gray-500 font-light block">
                            By {weekItem.reading.author} — <span className="italic">{weekItem.reading.pages}</span>
                          </span>
                        </div>
                      </div>

                      {/* Lessons lists preview */}
                      <div className="space-y-3">
                        <span className="text-[9px] uppercase tracking-wider text-gray-400 font-bold">Draft Lecture Modules</span>
                        <div className="space-y-2">
                          {weekItem.lessons.map((les) => (
                            <div key={les.id} className="bg-white p-3 border border-gray-100 flex justify-between items-center hover:border-gray-300 transition-colors">
                              <span className="text-xs text-gray-700 font-medium select-none">{les.title}</span>
                              <span className="text-[10px] text-gray-400 font-mono uppercase bg-gray-50 px-2 py-0.5">{les.type.replace('_', ' ')}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  );
                })}

              </div>

            </div>

            {/* Right sidebar faculty profile & academic guidelines */}
            <div className="lg:col-span-4 space-y-10">
              
              {/* Instructor Biography card */}
              <div className="bg-white border border-gray-100/80 p-8 rounded-xl shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] space-y-6">
                
                <h4 className="font-serif text-lg font-semibold text-[#0B1F3A] border-b border-gray-100 pb-3">
                  Department Faculty
                </h4>

                <div className="flex items-center gap-4">
                  <img
                    src={course.instructor.avatar}
                    alt={course.instructor.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-full border border-gray-200"
                  />
                  <div>
                    <h5 className="font-serif text-base font-semibold text-[#0B1F3A]">{course.instructor.name}</h5>
                    <span className="text-[10px] text-gray-400 block">{course.instructor.title}</span>
                  </div>
                </div>

                <p className="text-xs text-gray-500 font-light leading-relaxed">
                  {course.instructor.bio}
                </p>

              </div>

              {/* Assessment Rigor requirements */}
              <div className="bg-white border border-gray-100/85 p-8 rounded-xl shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] space-y-4">
                
                <h4 className="font-serif text-sm font-semibold text-[#0B1F3A] uppercase tracking-wider">
                  Validation Guidelines
                </h4>

                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  This course incorporates sequential testing checkpoints:
                </p>

                <div className="space-y-2.5 text-xs text-gray-500 font-light">
                  <div className="flex items-center justify-between">
                    <span>• Multi-choice quiz</span>
                    <span className="font-mono text-[10px] bg-white px-2 py-0.5 text-gray-400 border border-gray-100">80% pass threshold</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>• Midterm written checks</span>
                    <span className="font-mono text-[10px] bg-white px-2 py-0.5 text-gray-400 border border-gray-100">80% pass threshold</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>• Case study or analytical essay</span>
                    <span className="font-mono text-[10px] bg-white px-2 py-0.5 text-gray-400 border border-gray-100">Department evaluated</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>• Coding algorithm (where required)</span>
                    <span className="font-mono text-[10px] bg-white px-2 py-0.5 text-gray-400 border border-gray-100">Auto-compiled checks</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>• Comprehensive final examination</span>
                    <span className="font-mono text-[10px] bg-white px-2 py-0.5 text-gray-400 border border-gray-100">80% pass threshold</span>
                  </div>
                </div>

              </div>

              {/* Student reviews block */}
              <div className="space-y-6">
                <h4 className="font-serif text-lg font-semibold text-[#0B1F3A] border-b border-gray-100 pb-3">
                  Scholar Reviews
                </h4>
                {course.reviews.map((rev) => (
                  <div key={rev.id} className="border-b border-gray-100 pb-4 space-y-2 last:border-b-0">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-serif font-bold text-[#0B1F3A]">{rev.studentName}</span>
                      <span className="text-xs font-semibold text-[#C9A227]">★ {rev.rating}</span>
                    </div>
                    <p className="text-xs text-gray-400 font-light italic leading-loose">
                      &quot;{rev.comment}&quot;
                    </p>
                    <span className="text-[9px] text-gray-300 font-mono block">{rev.date}</span>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 3. SIMULATED STRIPE CHECKOUT MODAL */}
      {showStripeModal && (
        <div id="stripe-checkout-modal" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-gray-200 max-w-md w-full rounded-sm shadow-2xl p-8 relative space-y-6">
            
            {/* Close */}
            <button
              onClick={() => setShowStripeModal(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-[#0B1F3A] cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Header */}
            <div>
              <span className="text-[10px] tracking-widest text-[#C9A227] font-semibold block uppercase">Simulated Stripe Direct Checkout</span>
              <h3 className="font-serif text-xl font-bold text-[#0B1F3A] mt-1">Academic Registration Fee</h3>
            </div>

            {/* Order total */}
            <div className="bg-gray-50 p-4 border border-gray-100 flex justify-between items-center text-xs">
              <span className="text-gray-500">{course.title} tuition</span>
              <span className="font-serif font-bold text-sm text-[#0B1F3A]">€{course.priceEUR.toLocaleString()} EUR</span>
            </div>

            {paymentError && (
              <div className="p-3 bg-red-50 text-red-600 rounded-xs text-xs font-sans">
                ⚠️ {paymentError}
              </div>
            )}

            {/* Stripe Card inputs */}
            <form onSubmit={handleProcessPayment} className="space-y-4">
              
              <div>
                <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-2">Billing Account Full Name</label>
                <input
                  id="checkout-name-input"
                  type="text"
                  placeholder="e.g. Elena Lindqvist"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  className="w-full bg-white border border-gray-200 px-3 py-2.5 text-xs text-gray-800 placeholder-gray-300 focus:outline-hidden focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227]"
                />
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-2">Card Configuration Number</label>
                <input
                  id="checkout-card-input"
                  type="text"
                  placeholder="4242 4242 4242 4242"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full bg-white border border-gray-200 px-3 py-2.5 text-xs text-gray-800 placeholder-gray-300 focus:outline-hidden focus:border-[#C9A227]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-2">Expiry Year (MM/YY)</label>
                  <input
                    id="checkout-expiry-input"
                    type="text"
                    placeholder="12/28"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full bg-white border border-gray-200 px-3 py-2.5 text-xs text-gray-800 placeholder-gray-300 focus:outline-hidden focus:border-[#C9A227]"
                  />
                </div>
                <div>
                  <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-2">Security CVV</label>
                  <input
                    id="checkout-cvv-input"
                    type="text"
                    placeholder="248"
                    value={cardCVV}
                    onChange={(e) => setCardCVV(e.target.value)}
                    className="w-full bg-white border border-gray-200 px-3 py-2.5 text-xs text-gray-800 placeholder-gray-300 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Action */}
              <button
                id="checkout-process-btn"
                type="submit"
                disabled={isProcessingPayment}
                className={`w-full bg-[#0B1F3A] hover:bg-[#0b1f3a]/90 text-[#C9A227] font-semibold text-xs tracking-widest uppercase py-4 mt-6 cursor-pointer flex items-center justify-center gap-2 ${
                  isProcessingPayment ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {isProcessingPayment ? (
                  <span>Processing secure checkout...</span>
                ) : (
                  <>
                    <span>Execute Transaction</span>
                    <ArrowRight size={12} />
                  </>
                )}
              </button>

            </form>

            <span className="text-[10px] text-center text-gray-400 block font-light leading-relaxed">
              Standard TLS encryption. Your payment is compiled securely on Stripe servers in reference to Veridien. Refund window is open up to 7 days.
            </span>

          </div>
        </div>
      )}

    </div>
  );
}
