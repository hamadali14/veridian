/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BookOpen, Award, GraduationCap, ShieldCheck, ArrowRight, Compass, HardHat, ShieldAlert, Library, Sparkles, Landmark } from "lucide-react";
import Logo from "./Logo";
import { COURSES } from "../data/courses";
import { motion } from "motion/react";
import CourseThumbnail from "./CourseThumbnail";

interface HomeProps {
  onNavigate: (view: string, courseId?: string) => void;
  onOpenAuth: () => void;
}

export default function Home({ onNavigate, onOpenAuth }: HomeProps) {
  // Take 3 high-profile courses to feature on the front page
  const featuredCourses = COURSES.slice(0, 3);

  const categories = [
    { title: "Computer Science", count: "3 Rigorous Programs", icon: Library },
    { title: "Mathematics & Statistics", count: "2 Advanced Degrees", icon: Compass },
    { title: "Economics & Finance", count: "4 Specialized Paths", icon: Award },
    { title: "Law & Jurisprudence", count: "2 Doctoral Foundations", icon: ShieldCheck },
    { title: "Medicine & Chemistry", count: "3 Clinical Modules", icon: GraduationCap }
  ];

  return (
    <div id="home-view" className="bg-transparent text-[#0B1F3A] font-sans">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0b1f3a]/5 to-[#FDFDFB] pt-24 pb-20 border-b border-gray-100/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="max-w-3xl space-y-8">
            
            {/* Elegant micro-badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0b1f3a]/5 border border-[#0b1f3a]/10">
              <Sparkles size={12} className="text-[#C9A227]" />
              <span className="font-sans text-[10px] tracking-widest uppercase font-semibold text-[#0B1F3A]">
                Academic Validation Reimagined
              </span>
            </div>

            {/* Title */}
            <h1 className="font-serif text-5xl md:text-6xl tracking-tight text-[#0B1F3A] leading-[1.10] font-medium">
              We do not provide casual lectures. <br />
              <span className="text-[#C9A227] font-light italic">We demand academic mastery.</span>
            </h1>

            {/* Description */}
            <p className="text-gray-500 text-base md:text-lg max-w-2xl leading-relaxed font-light">
              Welcome to Veridien University. We host uncompromisingly difficult, graduate-level instruction in systems infrastructure, stochastic statistics, transnational commercial doctrine, and molecular oncology. Zero social networks; zero casual learning. Only verifiable, digital proof of physical knowledge.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                id="hero-view-courses-btn"
                onClick={() => onNavigate("catalog")}
                className="bg-[#0B1F3A] hover:bg-[#0B1F3A]/90 text-white font-medium tracking-widest text-xs uppercase px-8 py-4.5 transition-all text-center flex items-center justify-center gap-2 cursor-pointer shadow-md rounded-xs font-sans"
              >
                <span>Examine Academic Catalog</span>
                <ArrowRight size={14} className="text-[#C9A227]" />
              </button>
              
              <button
                id="hero-verify-btn"
                onClick={() => onNavigate("verify-portal")}
                className="bg-transparent hover:bg-gray-50 border border-gray-300 hover:border-[#0B1F3A] text-[#0B1F3A] font-medium tracking-widest text-xs uppercase px-8 py-4.5 transition-all text-center cursor-pointer rounded-xs"
              >
                Enrollment Registration
              </button>
            </div>

          </div>

        </div>

        {/* Decorative corner seal */}
        <div className="absolute right-[-100px] bottom-[-50px] opacity-[0.06] select-none pointer-events-none hidden lg:block">
          <Logo size={420} showText={false} variant="gold" />
        </div>
      </section>

      {/* 2. UNIVERSITY MISSION STATEMENT */}
      <section className="py-24 border-b border-gray-100/40 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            <div className="lg:col-span-4 border-l-2 border-[#C9A227] pl-8 space-y-4">
              <span className="text-[11px] tracking-widest text-[#C9A227] font-bold uppercase block">
                The Veridien Charter
              </span>
              <h2 className="font-serif text-3xl font-medium tracking-tight text-[#0B1F3A]">
                Excellence with Absolute Proof
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="text-gray-500 font-light leading-relaxed text-base md:text-lg mb-6">
                Unlike traditional, volume-based educational distributors, Veridien University is structured around singular competence verification. Each course represents a highly structured academic milestone designed by research directors.
              </p>
              <p className="text-gray-500 font-light leading-relaxed text-base">
                Our grading software maintains automated compilations, mathematical reviews, and multi-layered assessments. A graduate-level validation coefficient of <strong>80%</strong> is our minimum standard. Only those who verify are logged in our digital registry.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 3. DYNAMIC STATS PANEL */}
      <section className="bg-[#0B1F3A] text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center md:text-left">
            
            <div className="space-y-2">
              <span className="block text-4xl font-serif font-semibold text-[#C9A227]">€2,850</span>
              <span className="block text-[11px] tracking-widest uppercase text-gray-400 font-medium">Average Tuition Fee</span>
            </div>

            <div className="space-y-20" style={{ margin: 0 }}>
              <div className="space-y-2">
                <span className="block text-4xl font-serif font-semibold text-[#C9A227]">14.8%</span>
                <span className="block text-[11px] tracking-widest uppercase text-gray-400 font-medium">Syllabus Completion Rate</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-4xl font-serif font-semibold text-[#C9A227]">100%</span>
              <span className="block text-[11px] tracking-widest uppercase text-gray-400 font-medium">Cryptographically Verifiable</span>
            </div>

            <div className="space-y-2">
              <span className="block text-4xl font-serif font-semibold text-[#C9A227]">5,480</span>
              <span className="block text-[11px] tracking-widest uppercase text-gray-400 font-medium">Academic Members Enrolled</span>
            </div>

          </div>

        </div>
      </section>

      {/* 4. POPULAR CATEGORIES */}
      <section className="py-24 bg-[#0b1f3a]/5 border-b border-gray-100/40 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] tracking-widest uppercase font-bold text-[#C9A227]">Academic Specializations</span>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-[#0B1F3A]">Departments of Research</h2>
            <div className="w-12 h-0.5 bg-[#C9A227] mx-auto mt-2"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {categories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div
                  key={idx}
                  onClick={() => onNavigate("catalog")}
                  className="bg-white border border-gray-200/50 p-8 rounded-xl shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] hover:border-[#C9A227]/40 hover:shadow-[0_12px_45px_-12px_rgba(11,31,58,0.12)] transition-all cursor-pointer group"
                >
                  <div className="bg-[#0b1f3a]/5 text-[#0b1f3a] p-3 w-10 h-10 rounded-xs flex items-center justify-center group-hover:bg-[#C9A227] group-hover:text-white transition-colors">
                    <Icon size={18} className="stroke-[1.5]" />
                  </div>
                  <h3 className="font-serif text-sm font-semibold text-[#0B1F3A] mt-6 select-none">{cat.title}</h3>
                  <p className="text-[11px] text-gray-400 mt-2 font-light">{cat.count}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. FEATURED Rigorous COURSES */}
      <section className="py-24 bg-transparent border-b border-gray-100/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-4">
            <div className="space-y-2">
              <span className="text-[10px] tracking-widest uppercase font-bold text-[#C9A227]">Rigorous Academics</span>
              <h2 className="font-serif text-3xl font-medium tracking-tight text-[#0B1F3A]">Curated Programs</h2>
            </div>
            
            <button
              onClick={() => onNavigate("catalog")}
              className="group text-xs font-semibold tracking-widest uppercase text-[#0B1F3A] hover:text-[#C9A227] flex items-center gap-1.5 cursor-pointer"
            >
              <span>Explore full catalog</span>
              <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {featuredCourses.map((course) => (
              <div
                id={`featured-card-${course.id}`}
                key={course.id}
                onClick={() => onNavigate("course-detail", course.id)}
                className="bg-white border border-gray-100/80 rounded-xl overflow-hidden shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] hover:shadow-[0_12px_45px_-12px_rgba(11,31,58,0.12)] hover:-translate-y-1 hover:border-[#C9A227]/40 transition-all cursor-pointer flex flex-col group h-full"
              >
                {/* Course Abstract Thumbnail */}
                <CourseThumbnail courseId={course.id} department={course.department} aspectRatio="16:9" />

                {/* Course Header */}
                <div className="p-8 border-b border-gray-50 flex-grow">
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-[10px] bg-gray-50 px-2.5 py-1 text-gray-500 font-sans tracking-wider uppercase font-medium">
                      {course.department}
                    </span>
                    <span className="text-xs font-semibold text-[#C9A227] font-sans">
                      €{course.priceEUR.toLocaleString()}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-medium text-[#0B1F3A] mt-4 line-clamp-2 leading-snug group-hover:text-[#C9A227] transition-colors">
                    {course.title}
                  </h3>

                  <p className="text-xs font-light text-gray-400 mt-3 line-clamp-3 leading-relaxed">
                    {course.shortDescription}
                  </p>
                </div>

                {/* Course Meta Row */}
                <div className="px-8 py-5 bg-gray-50/50 border-t border-gray-50 text-[11px] text-gray-500 font-sans grid grid-cols-3 gap-2 rounded-b-xl">
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-gray-400 font-medium">Syllabus</span>
                    <span className="font-semibold block text-[#0B1F3A]">{course.syllabus.length} Weeks</span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-gray-400 font-medium">Rigor</span>
                    <span className="font-semibold block text-[#0B1F3A] truncate">{course.difficulty}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-gray-400 font-medium">Instructor</span>
                    <span className="font-semibold block text-[#0B1F3A] truncate">{course.instructor.name.split(' ').pop()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. SCHOLAR SUCCESS STORIES & TESTIMONIALS */}
      <section className="py-24 bg-[#0b1f3a]/5 border-b border-gray-100/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-[10px] tracking-widest uppercase font-bold text-[#C9A227]">Academic Validation</span>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-[#0B1F3A]">Testimonial Case Studies</h2>
            <div className="w-12 h-0.5 bg-[#C9A227] mx-auto mt-2"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            <div className="bg-white p-10 border border-gray-100/80 rounded-xl shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] relative">
              <span className="absolute top-6 right-8 text-6xl text-[#C9A227]/10 font-serif select-none">“</span>
              <p className="text-xs font-light italic text-gray-500 leading-relaxed mb-6">
                &quot;The distributed systems syllabus was structured with surgical clarity. The midterm on FLP guarantees and Raft state transitions required four separate mathematical derivations. Achieving state-machine consensus was some of the most satisfying work I have completed in my systems career. Verifying the certificate ID immediately confirmed my competence to our lead infrastructure board.&quot;
              </p>
              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
                  alt="Elena"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full border border-gray-200"
                />
                <div>
                  <h4 className="font-serif text-sm font-semibold text-[#0B1F3A]">Elena Rostova</h4>
                  <span className="text-[10px] text-gray-400 font-medium block">Lead DevOps @ Rostova Lab</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-10 border border-gray-100/80 rounded-xl shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] relative">
              <span className="absolute top-6 right-8 text-6xl text-[#C9A227]/10 font-serif select-none">“</span>
              <p className="text-xs font-light italic text-gray-500 leading-relaxed mb-6">
                &quot;I enrolled in molecular oncology to prepare for my medical pathology specialization exam. The depth of protein MAP-kinase cell structures and tyrosine kinase covalent inhibitor designs surpassed standard academic lecture courses. After an eighty-eight percent final evaluation, I confidently printed my certificate with QR validation. This is structural education for true analytical goals.&quot;
              </p>
              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
                  alt="Julian"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full border border-gray-200"
                />
                <div>
                  <h4 className="font-serif text-sm font-semibold text-[#0B1F3A]">Dr. Julian Park, MD</h4>
                  <span className="text-[10px] text-gray-400 font-medium block">Pathology Fellow</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 7. CALL TO ACTION PRE-REGISTRATION */}
      <section className="py-28 bg-transparent text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <h2 className="font-serif text-4xl font-medium tracking-tight text-[#0B1F3A]">
            Begin Your Academic Certification
          </h2>
          
          <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed font-light">
            Enrolling commits you to structured weekly assignments, reading regimens, and final testing. Secure your verification under the board today.
          </p>

          <div className="pt-4">
            <button
              id="cta-register-btn"
              onClick={onOpenAuth}
              className="bg-[#0B1F3A] hover:bg-[#0B1F3A]/90 text-[#C9A227] font-medium tracking-widest text-xs uppercase px-10 py-5 transition-all text-center rounded-xs cursor-pointer inline-flex items-center gap-2 border border-[#C9A227]/30"
            >
              <span>Initialize Scholar Registration</span>
              <ArrowRight size={14} />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
