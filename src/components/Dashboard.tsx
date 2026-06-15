/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Award,
  Clock,
  User,
  Shield,
  HelpCircle,
  TrendingUp,
  Sliders,
  ChevronRight,
  FileCheck,
  CheckCircle,
  Mail,
  Lock,
  Printer,
  X,
  CreditCard,
  Bell,
  MessageSquare,
  Search,
  Scale
} from "lucide-react";
import { COURSES } from "../data/courses";
import { storage, subscribeToDBUpdates } from "../lib/storage";
import { Course, CourseEnrollment, Certificate, PaymentInvoice, SupportTicket } from "../types";
import AssessmentConsole from "./AssessmentConsole";
import CertificateViewer from "./CertificateViewer";
import CourseThumbnail from "./CourseThumbnail";

interface DashboardProps {
  onNavigate: (view: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  // Database trackers
  const [currentUser, setCurrentUser] = useState(storage.getCurrentUser());
  const [enrollments, setEnrollments] = useState(storage.getCurrentEnrollments());
  const [invoices, setInvoices] = useState(storage.getInvoices());
  const [tickets, setTickets] = useState(storage.getDB().tickets.filter(t => t.userEmail === currentUser?.email));
  const [certificates, setCertificates] = useState(storage.getDB().certificates.filter(c => c.studentName === currentUser?.name));

  // Dashboard Subview Tabs
  // "courses" | "grades" | "account" | "support"
  const [activeTab, setActiveTab] = useState<"courses" | "grades" | "account" | "support">("courses");

  // Learning Hub Focus states (when a user selects an active course to study)
  const [activeLearningCourse, setActiveLearningCourse] = useState<Course | null>(null);
  const [learningWeekIndex, setLearningWeekIndex] = useState(1);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  // Assessment trigger states
  const [activeAssessmentType, setActiveAssessmentType] = useState<"quiz" | "midterm" | "finalExam" | "essay" | "coding" | null>(null);

  // Certificate popup states
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  // Edit Security profile states
  const [editBio, setEditBio] = useState(currentUser?.bio || "");
  const [editInterests, setEditInterests] = useState<string[]>(currentUser?.academicInterests || []);
  const [verificationInput, setVerificationInput] = useState("");
  const [verCodeError, setVerCodeError] = useState("");

  // Support ticket inputs
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketMessage, setTicketMessage] = useState("");
  const [ticketSuccessMsg, setTicketSuccessMsg] = useState("");

  useEffect(() => {
    const unsubscribe = subscribeToDBUpdates(() => {
      const u = storage.getCurrentUser();
      setCurrentUser(u);
      setEnrollments(storage.getCurrentEnrollments());
      setInvoices(storage.getInvoices());
      setTickets(storage.getDB().tickets.filter(t => t.userEmail === u?.email));
      setCertificates(storage.getDB().certificates.filter(c => c.studentName === u?.name));
    });
    return unsubscribe;
  }, []);

  if (!currentUser) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <p className="text-gray-500 font-light text-sm">Access denied. Please register or login to view your student portal.</p>
        <button onClick={() => onNavigate("home")} className="text-[#C9A227] text-xs font-semibold uppercase mt-4">
          Return Home
        </button>
      </div>
    );
  }

  // Helper calculations
  const getCourseProgress = (courseId: string) => {
    const en = enrollments.find(e => e.courseId === courseId);
    return en ? en.progressPercentage : 0;
  };

  const getWeekEnrollment = (courseId: string) => {
    return enrollments.find(e => e.courseId === courseId);
  };

  const handleVerifySubmission = (e: React.FormEvent) => {
    e.preventDefault();
    setVerCodeError("");
    if (storage.verifyEmail(currentUser.email, verificationInput)) {
      setVerificationInput("");
    } else {
      setVerCodeError("No record matched that verification sequence.");
    }
  };

  const handleToggle2FA = () => {
    storage.toggle2FA();
  };

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    storage.updateProfile(editBio, editInterests);
  };

  const handleSupportTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ticketSubject.trim() && ticketMessage.trim()) {
      storage.submitSupportTicket(ticketSubject, ticketMessage);
      setTicketSubject("");
      setTicketMessage("");
      setTicketSuccessMsg("Inquiry catalogued successfully under the board.");
      setTimeout(() => setTicketSuccessMsg(""), 3000);
    }
  };

  const handleRefundTrigger = (courseId: string) => {
    if (window.confirm("Submit formal refund request for this syllabus tuition fee? Access to curriculum materials will be suspended.")) {
      storage.requestRefund(courseId);
    }
  };

  const getTopicColor = (type: string) => {
    switch (type) {
      case "lecture_transcript": return "bg-sky-50 text-sky-700 border-sky-100";
      case "case_study": return "bg-purple-50 text-purple-700 border-purple-100";
      default: return "bg-amber-50 text-amber-700 border-amber-100";
    }
  };

  return (
    <div id="student-portal" className="bg-transparent min-h-screen py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Active Assessment screen overrides */}
        {activeLearningCourse && activeAssessmentType && (
          <AssessmentConsole
            course={activeLearningCourse}
            enrollment={enrollments.find(e => e.courseId === activeLearningCourse.id)!}
            assessmentType={activeAssessmentType}
            onClose={() => setActiveAssessmentType(null)}
          />
        )}

        {/* STUDY HUB OVERVIEW OVERRIDE (Open a course syllabus learning deck) */}
        {!activeAssessmentType && activeLearningCourse ? (
          <div className="space-y-10">
            
            {/* Study Hub header */}
            <div className="border-b border-gray-100 pb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="space-y-2">
                <button
                  onClick={() => setActiveLearningCourse(null)}
                  className="text-xs font-semibold text-gray-400 hover:text-[#0B1F3A] uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                >
                  ← Quit Study hub
                </button>
                <h1 className="font-serif text-3xl font-medium tracking-tight text-[#0B1F3A]">{activeLearningCourse.title}</h1>
                <p className="text-xs text-gray-400 max-w-xl font-light leading-relaxed">Logged in. Mark lessons as complete to calculate weekly progression bounds.</p>
              </div>

              {/* Progress counter */}
              <div className="flex items-center gap-4 border border-gray-100 p-4 bg-white rounded-xl shadow-sm">
                <div className="font-mono text-center">
                  <span className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold">Progression</span>
                  <span className="text-xl font-bold text-[#0B1F3A]">{getCourseProgress(activeLearningCourse.id)}%</span>
                </div>
                <div className="w-16 bg-gray-200 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#C9A227] h-full transition-all duration-500"
                    style={{ width: `${getCourseProgress(activeLearningCourse.id)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Hub grid layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              
              {/* Weeks navigation panel & Syllabus Accordion */}
              <div className="lg:col-span-4 border border-gray-100/50 p-6 space-y-6 bg-white rounded-xl shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)]">
                
                <h3 className="font-serif text-sm font-semibold tracking-wider text-[#0B1F3A] uppercase border-b border-gray-200/60 pb-3">
                  Syllabus Roadmap
                </h3>

                <div className="space-y-2">
                  {activeLearningCourse.syllabus.map((weekItem) => {
                    const isWeekDone = getWeekEnrollment(activeLearningCourse.id)?.completedWeeks.includes(weekItem.week);
                    return (
                      <button
                        key={weekItem.week}
                        id={`learning-week-btn-${weekItem.week}`}
                        onClick={() => {
                          setLearningWeekIndex(weekItem.week);
                          setActiveLessonId(null);
                        }}
                        className={`w-full text-left px-4 py-3 text-xs font-medium tracking-wider font-mono transition-colors flex justify-between items-center cursor-pointer ${
                          learningWeekIndex === weekItem.week
                            ? "bg-[#0B1F3A] text-[#C9A227]"
                            : "bg-white text-gray-500 hover:bg-gray-100 border border-gray-100"
                        }`}
                      >
                        <span>WEEK {weekItem.week}: {weekItem.topic.slice(0, 24)}...</span>
                        {isWeekDone && <span className="text-[#C9A227] text-[10px]">✓ Done</span>}
                      </button>
                    );
                  })}
                </div>

                {/* RIGOROUS TESTING CHECKPOINTS */}
                <div className="border-t border-gray-200/60 pt-6 space-y-3">
                  <h4 className="font-serif text-[11px] tracking-wider font-semibold text-gray-400 uppercase">Assessment Hub</h4>
                  <p className="text-[10px] text-gray-450 leading-relaxed font-light">Completing these is required for credential validation.</p>
                  
                  <div className="grid grid-cols-1 gap-2 text-xs">
                    
                    <button
                      id="hub-quiz-btn"
                      onClick={() => setActiveAssessmentType("quiz")}
                      className="w-full bg-white hover:bg-gray-100 border border-gray-200 px-3 py-2.5 text-left text-[11px] font-medium text-gray-700 flex justify-between cursor-pointer"
                    >
                      <span>1. Topic Quiz</span>
                      <span className="text-[#C9A227] font-mono">
                        {getWeekEnrollment(activeLearningCourse.id)?.quizScore !== undefined
                          ? `${getWeekEnrollment(activeLearningCourse.id)?.quizScore}%`
                          : "Locked"}
                      </span>
                    </button>

                    <button
                      id="hub-midterm-btn"
                      onClick={() => setActiveAssessmentType("midterm")}
                      disabled={getWeekEnrollment(activeLearningCourse.id)!.completedWeeks.length < 2}
                      className="w-full bg-white hover:bg-gray-100 border border-gray-200 px-3 py-2.5 text-left text-[11px] font-medium text-gray-700 flex justify-between cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <span>2. Midterm Written Exam</span>
                      <span className="text-[#C9A227] font-mono">
                        {getWeekEnrollment(activeLearningCourse.id)?.midtermScore !== undefined
                          ? `${getWeekEnrollment(activeLearningCourse.id)?.midtermScore}%`
                          : "Requires Week 2"}
                      </span>
                    </button>

                    <button
                      id="hub-essay-btn"
                      onClick={() => setActiveAssessmentType("essay")}
                      className="w-full bg-white hover:bg-gray-100 border border-gray-200 px-3 py-2.5 text-left text-[11px] font-medium text-gray-700 flex justify-between cursor-pointer"
                    >
                      <span>3. Case Study Essay</span>
                      <span className="text-[#C9A227]">
                        {getWeekEnrollment(activeLearningCourse.id)?.essayStatus === "graded"
                          ? `${getWeekEnrollment(activeLearningCourse.id)?.essayGrade}%`
                          : getWeekEnrollment(activeLearningCourse.id)?.essayStatus === "submitted" ? "Submitted" : "Pending"}
                      </span>
                    </button>

                    {/* CS or Security courses features compiler console */}
                    {["cs-501", "sec-702"].includes(activeLearningCourse.id) && (
                      <button
                        id="hub-coding-btn"
                        onClick={() => setActiveAssessmentType("coding")}
                        className="w-full bg-white hover:bg-gray-100 border border-gray-200 px-3 py-2.5 text-left text-[11px] font-medium text-gray-700 flex justify-between cursor-pointer"
                      >
                        <span>4. Compiler Algorithm</span>
                        <span className="text-[#C9A227]">
                          {getWeekEnrollment(activeLearningCourse.id)?.codingStatus === "graded"
                            ? `${getWeekEnrollment(activeLearningCourse.id)?.codingGrade}%`
                            : getWeekEnrollment(activeLearningCourse.id)?.codingStatus === "submitted" ? "Submitted" : "Terminal console"}
                        </span>
                      </button>
                    )}

                    <button
                      id="hub-final-btn"
                      onClick={() => setActiveAssessmentType("finalExam")}
                      disabled={getWeekEnrollment(activeLearningCourse.id)!.completedWeeks.length < activeLearningCourse.syllabus.length}
                      className="w-full bg-[#0B1F3A] hover:bg-[#0b1f3a]/90 text-[#C9A227] text-center py-2.5 text-xs font-semibold uppercase tracking-widest block cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                    >
                      5. Submit Final Examination
                    </button>

                  </div>
                </div>

              </div>

              {/* Lesson Viewer display space */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Active Week detail overview */}
                {activeLearningCourse.syllabus.map((weekItem) => {
                  if (weekItem.week !== learningWeekIndex) return null;
                  return (
                    <div key={weekItem.week} className="space-y-6">
                      
                      {/* Syllabus Header detail */}
                      <div className="bg-white border border-gray-100/80 p-8 rounded-xl space-y-3">
                        <span className="text-[10px] tracking-widest text-[#C9A227] font-bold block uppercase font-mono">Week {weekItem.week} Active Curriculum</span>
                        <h2 className="font-serif text-xl font-bold text-[#0B1F3A]">{weekItem.topic}</h2>
                        <p className="text-xs text-gray-500 font-light leading-relaxed">{weekItem.description}</p>

                        <div className="pt-2">
                          <button
                            id={`mark-week-${weekItem.week}-complete`}
                            onClick={() => storage.markWeekCompleted(activeLearningCourse.id, weekItem.week)}
                            disabled={getWeekEnrollment(activeLearningCourse.id)?.completedWeeks.includes(weekItem.week)}
                            className="bg-[#C9A227]/10 hover:bg-[#C9A227]/25 text-gray-800 border border-[#C9A227]/20 transition-colors px-4 py-2 text-[10px] font-sans font-semibold tracking-wider uppercase cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {getWeekEnrollment(activeLearningCourse.id)?.completedWeeks.includes(weekItem.week)
                              ? "✓ Week progress saved"
                              : "Mark week lectures as studied"}
                          </button>
                        </div>
                      </div>

                      {/* Required reading citation */}
                      <div className="bg-white border border-gray-100/80 p-6 space-y-3 border-l-4 border-[#C9A227] rounded-r-xl rounded-l shadow-sm">
                        <span className="text-[9px] uppercase tracking-wider text-gray-400 font-bold block">Required Academic Reading Assignment</span>
                        <p className="font-serif text-sm font-semibold text-[#0B1F3A] leading-normal italic">&quot;{weekItem.reading.title}&quot;</p>
                        <span className="text-xs text-gray-500 font-light block">By {weekItem.reading.author} — Reference bounds: <strong className="font-mono">{weekItem.reading.pages}</strong></span>
                      </div>

                      {/* Lectures transcript list */}
                      <div className="space-y-4">
                        <h4 className="font-serif text-lg font-semibold text-[#0B1F3A] border-b border-gray-100 pb-3">Syllabus Lectures Transcripts</h4>
                        
                        <div className="space-y-3">
                          {weekItem.lessons.map((les) => (
                            <div key={les.id} className="border border-gray-100/80 rounded-xl overflow-hidden bg-white shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] mb-3">
                              
                              <button
                                onClick={() => setActiveLessonId(activeLessonId === les.id ? null : les.id)}
                                className="w-full text-left p-4 hover:bg-gray-50/50 flex justify-between items-center transition-colors cursor-pointer"
                              >
                                <div className="space-y-1">
                                  <span className="text-xs font-semibold text-[#0B1F3A] block">{les.title}</span>
                                  <span className="text-[10px] text-gray-400 block font-light">Duration: {les.duration} — read time ~ {les.readTime}</span>
                                </div>
                                <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 border ${getTopicColor(les.type)}`}>
                                  {les.type.replace('_', ' ')}
                                </span>
                              </button>

                              {activeLessonId === les.id && (
                                <div className="p-6 bg-gray-50/30 border-t border-gray-100 text-xs text-gray-600 leading-relaxed font-light whitespace-pre-wrap space-y-2">
                                  {les.content}
                                </div>
                              )}

                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  );
                })}

              </div>

            </div>

          </div>
        ) : (

          /* GENERAL STUDENT PORTAL (Courses dashboard, Invoices, Account Settings tabs) */
          <div>
            
            {/* Main Portal Dashboard headers */}
            <div className="border-b border-gray-100 pb-10 mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div className="space-y-2">
                <span className="text-[10px] tracking-widest text-[#C9A227] font-bold block uppercase font-sans">Student Portal Dashboard</span>
                <h1 className="font-serif text-3xl font-medium tracking-tight text-[#0B1F3A]">Academic Workspace</h1>
                
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-gray-400 font-light">
                  <span>Scholar ID: <strong className="font-mono text-gray-700">AETH-SM-2026</strong></span>
                  <span>•</span>
                  <span className={currentUser.isVerified ? "text-green-600 font-semibold" : "text-amber-500 font-semibold animate-pulse"}>
                    {currentUser.isVerified ? "Account Verified Successfully" : "Awaiting Verification Code"}
                  </span>
                </div>
              </div>

              {/* Navigation Tabs bar */}
              <div className="flex border-b border-gray-100 space-x-1 overflow-x-auto w-full md:w-auto">
                <button
                  id="tab-btn-courses"
                  onClick={() => setActiveTab("courses")}
                  className={`px-4 py-3 text-xs tracking-wider uppercase font-medium border-b-2 cursor-pointer transition-colors ${
                    activeTab === "courses" ? "border-[#C9A227] text-[#0B1F3A] font-semibold" : "border-transparent text-gray-400 hover:text-gray-900"
                  }`}
                >
                  My Syllabi
                </button>
                <button
                  id="tab-btn-grades"
                  onClick={() => setActiveTab("grades")}
                  className={`px-4 py-3 text-xs tracking-wider uppercase font-medium border-b-2 cursor-pointer transition-colors ${
                    activeTab === "grades" ? "border-[#C9A227] text-[#0B1F3A] font-semibold" : "border-transparent text-gray-400 hover:text-gray-900"
                  }`}
                >
                  Academic Grades Sheet
                </button>
                <button
                  id="tab-btn-account"
                  onClick={() => setActiveTab("account")}
                  className={`px-4 py-3 text-xs tracking-wider uppercase font-medium border-b-2 cursor-pointer transition-colors ${
                    activeTab === "account" ? "border-[#C9A227] text-[#0B1F3A] font-semibold" : "border-transparent text-gray-400 hover:text-gray-900"
                  }`}
                >
                  Account Profile
                </button>
                <button
                  id="tab-btn-support"
                  onClick={() => setActiveTab("support")}
                  className={`px-4 py-3 text-xs tracking-wider uppercase font-medium border-b-2 cursor-pointer transition-colors ${
                    activeTab === "support" ? "border-[#C9A227] text-[#0B1F3A] font-semibold" : "border-transparent text-gray-400 hover:text-gray-900"
                  }`}
                >
                  Help & Inquiries
                </button>
              </div>
            </div>

            {/* TAB CONTENT PANELS */}

            {/* A. MY COURSES TAB */}
            {activeTab === "courses" && (
              <div className="space-y-12">
                
                {enrollments.length === 0 ? (
                  <div className="text-center py-24 border border-dashed border-gray-200 rounded-sm">
                    <BookOpen size={40} className="text-gray-300 mx-auto stroke-[1.2] mb-4" />
                    <p className="text-gray-400 text-sm font-light">You are currently not registered in any active academic course.</p>
                    <button
                      onClick={() => onNavigate("catalog")}
                      className="bg-[#0B1F3A] text-white hover:bg-[#0b1f3a]/90 font-sans text-xs uppercase tracking-widest font-semibold px-8 py-4 mt-6 cursor-pointer"
                    >
                      Examine Syllabus Registry
                    </button>
                  </div>
                ) : (
                  <div className="space-y-10">
                    
                    <div className="space-y-4">
                      <h2 className="font-serif text-lg font-bold text-[#0B1F3A] border-b border-gray-50 pb-2">Active Syllabi Deck</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {enrollments.map((en) => {
                          const courseDetails = COURSES.find(c => c.id === en.courseId);
                          if (!courseDetails) return null;
                          return (
                            <div
                              id={`active-enrol-${courseDetails.id}`}
                              key={en.id}
                              className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
                            >
                              <CourseThumbnail courseId={courseDetails.id} department={courseDetails.department} aspectRatio="16:9" />
                              
                              <div className="p-6 flex-grow flex flex-col justify-between gap-6">
                                <div className="space-y-3">
                                  <div className="flex justify-between items-start gap-4">
                                    <span className="text-[10px] bg-gray-50 px-2 py-1 text-gray-500 font-sans uppercase font-medium">{courseDetails.department}</span>
                                    {en.isCompleted ? (
                                      <span className="text-[10px] bg-green-50 text-green-700 font-bold px-2.5 py-1">ACCREDITED EXCELLENT</span>
                                    ) : (
                                      <span className="text-[10px] bg-amber-50 text-amber-700 font-bold px-2.5 py-1">STUDY TERM ACTIVE</span>
                                    )}
                                  </div>
                                  
                                  <h3 className="font-serif text-lg font-semibold text-[#0B1F3A] line-clamp-2 leading-snug">{courseDetails.title}</h3>
                                  <p className="text-xs text-gray-400 font-light leading-relaxed line-clamp-2">{courseDetails.shortDescription}</p>
                                </div>

                                {/* Progress bar info */}
                                <div className="space-y-2">
                                  <div className="flex justify-between items-center text-xs text-gray-400 font-sans">
                                    <span>Curriculum progress:</span>
                                    <strong className="text-gray-800">{en.progressPercentage}% complete</strong>
                                  </div>
                                  <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                    <div className="bg-[#C9A227] h-full transition-all duration-300" style={{ width: `${en.progressPercentage}%` }} />
                                  </div>
                                </div>

                                <div className="flex justify-between items-center gap-4 border-t border-gray-100 pt-4">
                                  <span className="text-xs text-gray-400 font-light font-mono italic">Reg: {new Date(en.enrolledAt).toLocaleDateString()}</span>
                                  <button
                                    id={`study-hub-trigger-${courseDetails.id}`}
                                    onClick={() => {
                                      setActiveLearningCourse(courseDetails);
                                      setLearningWeekIndex(1);
                                      setActiveLessonId(null);
                                    }}
                                    className="bg-[#0B1F3A] hover:bg-[#0b1f3a]/90 text-white font-sans text-xs uppercase tracking-widest font-semibold px-5 py-3 transition-colors cursor-pointer"
                                  >
                                    Open Study Hub
                                  </button>
                                </div>
                              </div>

                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* DYNAMIC VERIFIABLE ACADEMIC CERTIFICATES PANEL */}
                    {certificates.length > 0 && (
                      <div className="space-y-6">
                        <div className="border-b border-gray-50 pb-2 flex items-baseline gap-2">
                          <Award size={18} className="text-[#C9A227]" />
                          <h2 className="font-serif text-lg font-bold text-[#0B1F3A]">Degree Registries Verified</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          {certificates.map((cert) => (
                            <div
                              key={cert.id}
                              className="bg-white border border-[#C9A227]/30 rounded-xl p-6 flex flex-col justify-between hover:border-[#C9A227]/55 hover:shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] transition-all gap-4"
                            >
                              <div className="space-y-2">
                                <span className="text-[9px] font-mono tracking-widest text-[#C9A227] font-semibold block uppercase">AETH-VERIFIED LEDGER CREDENTIAL</span>
                                <h3 className="font-serif text-base font-bold text-[#0B1F3A]">{cert.courseName}</h3>
                                <p className="text-xs text-gray-400 font-light font-sans">Issued to student {cert.studentName} on {cert.issueDate}. Verifiably secure registry ID: <span className="font-mono font-medium text-gray-800">{cert.certificateId}</span></p>
                              </div>

                              <div className="flex gap-4 border-t border-gray-250 pt-4 items-center justify-between">
                                <span className="text-[10px] text-green-700 font-semibold uppercase flex items-center gap-1">
                                  <CheckCircle size={12} /> Active Credential registry
                                </span>
                                <button
                                  id={`view-cert-trigger-${cert.certificateId}`}
                                  onClick={() => setSelectedCertificate(cert)}
                                  className="bg-[#0B1F3A] hover:bg-[#0b1f3a]/90 text-[#C9A227] font-sans text-[10px] uppercase tracking-widest font-semibold px-4 py-2 cursor-pointer"
                                >
                                  View Verified Certificate
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                )}

              </div>
            )}

            {/* B. GRADES TAB */}
            {activeTab === "grades" && (
              <div className="space-y-8">
                <h2 className="font-serif text-lg font-bold text-[#0B1F3A] border-b border-gray-50 pb-2">Academic Validation Ledger</h2>
                
                {enrollments.length === 0 ? (
                  <p className="text-xs text-gray-400 font-light italic">No grade registries generated. Enroll in structured syllabi to generate evaluation logs.</p>
                ) : (
                  <div className="border border-gray-100/80 rounded-xl overflow-hidden text-xs bg-white shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)]">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#0B1F3A]/5 text-gray-700 border-b border-gray-200">
                          <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">Academic Curriculum Course</th>
                          <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">Quizzes (10%)</th>
                          <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">Midterm (20%)</th>
                          <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">Task Essays (20%)</th>
                          <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">Coding Algorithm (10%)</th>
                          <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">Finals (40%)</th>
                          <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">Outcome Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {enrollments.map((en) => {
                          const details = COURSES.find(c => c.id === en.courseId);
                          if (!details) return null;
                          return (
                            <tr key={en.id} className="border-b border-gray-200 hover:bg-gray-50/50">
                              <td className="p-4 font-serif font-semibold text-[#0B1F3A]">{details.title}</td>
                              <td className="p-4 font-mono">{en.quizScore !== undefined ? `${en.quizScore}%` : "—"}</td>
                              <td className="p-4 font-mono">{en.midtermScore !== undefined ? `${en.midtermScore}%` : "—"}</td>
                              <td className="p-4 font-mono">
                                {en.essayGrade !== undefined ? `${en.essayGrade}%` : en.essayStatus === "submitted" ? "Evaluating" : "—"}
                              </td>
                              <td className="p-4 font-mono">
                                {["cs-501", "sec-702"].includes(details.id)
                                  ? (en.codingGrade !== undefined ? `${en.codingGrade}%` : en.codingStatus === "submitted" ? "Evaluating" : "—")
                                  : "N/A"}
                              </td>
                              <td className="p-4 font-mono">{en.finalScore !== undefined ? `${en.finalScore}%` : "—"}</td>
                              <td className="p-4 font-sans font-semibold">
                                {en.isCompleted ? (
                                  <span className="text-green-700">Validated Pass</span>
                                ) : (
                                  <span className="text-amber-600">Pending completions</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* C. GENERAL ACCOUNT TAB */}
            {activeTab === "account" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                
                {/* Profile revision column */}
                <div className="lg:col-span-8 space-y-8">
                  
                  {/* Bio details revisions */}
                  <div className="border border-gray-100/80 p-8 rounded-xl bg-white shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] space-y-6">
                    <h3 className="font-serif text-lg font-bold text-[#0B1F3A] border-b border-gray-100 pb-3">Scholar Profile Details</h3>
                    
                    <form onSubmit={handleUpdateProfile} className="space-y-4">
                      
                      <div>
                        <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-2">My Academic Biography</label>
                        <textarea
                          id="account-bio-input"
                          rows={4}
                          value={editBio}
                          onChange={(e) => setEditBio(e.target.value)}
                          className="w-full bg-white border border-gray-200 px-3 py-2 text-xs text-gray-800 focus:outline-hidden focus:border-[#C9A227] leading-relaxed"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-2">Sovereign Academic Interests</label>
                        <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10px]">
                          {["Computer Science", "Artificial Intelligence", "Mathematics", "Statistics", "Economics", "Law", "Medicine"].map((topic) => {
                            const isCh = editInterests.includes(topic);
                            return (
                              <button
                                key={topic}
                                type="button"
                                onClick={() => {
                                  if (isCh) {
                                    setEditInterests(editInterests.filter(t => t !== topic));
                                  } else {
                                    setEditInterests([...editInterests, topic]);
                                  }
                                }}
                                className={`px-3 py-1 border transition-colors cursor-pointer select-none ${
                                  isCh ? "bg-[#0B1F3A] text-white border-[#0B1F3A]" : "bg-white text-gray-500 border-gray-200"
                                }`}
                              >
                                {topic}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <button
                        id="account-save-profile-btn"
                        type="submit"
                        className="bg-[#0B1F3A] text-white hover:bg-[#0b1f3a]/90 text-xs font-sans tracking-widest uppercase font-semibold px-6 py-3 cursor-pointer"
                      >
                        Commit Changes
                      </button>

                    </form>
                  </div>

                  {/* FINANCIAL TUITION INVOICES LEDGER */}
                  <div className="border border-gray-200 p-8 rounded-sm bg-white space-y-4">
                    <h3 className="font-serif text-lg font-bold text-[#0B1F3A] border-b border-gray-100 pb-2">Financial Billings & Receipts</h3>
                    
                    {invoices.length === 0 ? (
                      <p className="text-xs text-gray-400 font-light italic">No billing transactions compiled.</p>
                    ) : (
                      <div className="space-y-3.5 text-xs text-gray-500 font-sans">
                        {invoices.map((inv) => (
                          <div key={inv.id} className="bg-gray-50 border border-gray-100 p-4 rounded-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div className="space-y-1">
                              <span className="font-mono text-[10px] text-gray-400 block">RECEIPT ID: {inv.id} — {new Date(inv.date).toLocaleDateString()}</span>
                              <span className="font-serif font-bold text-[#0B1F3A] block">{inv.courseTitle}</span>
                              <span className="text-[10px] text-gray-500 block">Tuition Method: {inv.paymentMethod}</span>
                            </div>

                            <div className="text-left sm:text-right space-y-2 shrink-0">
                              <span className="font-bold text-[#0B1F3A] block">€{inv.amountEUR.toLocaleString()}</span>
                              
                              {/* Refund actions logs */}
                              {inv.status === "paid" && (
                                <button
                                  id={`refund-btn-${inv.courseId}`}
                                  onClick={() => handleRefundTrigger(inv.courseId)}
                                  className="text-[10px] tracking-wider uppercase font-semibold text-rose-600 hover:underline block cursor-pointer"
                                >
                                  Request Refund
                                </button>
                              )}
                              
                              {inv.status === "refund_requested" && (
                                <span className="text-amber-600 font-mono text-[10px] tracking-wide block uppercase font-medium">Refund analysis pending</span>
                              )}

                              {inv.status === "refunded" && (
                                <span className="text-gray-400 font-mono text-[10px] tracking-wide block uppercase font-light">Tuition Refunded successfully</span>
                              )}

                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>

                {/* Account Security column */}
                <div className="lg:col-span-4 space-y-8">
                  
                  {/* Email verification activations */}
                  {!currentUser.isVerified && (
                    <div className="border border-amber-200 bg-amber-50/50 p-6 rounded-sm space-y-4">
                      <div className="flex gap-2 items-center text-amber-800">
                        <span>⚠️</span>
                        <h4 className="font-serif text-sm font-semibold text-[#0B1F3A]">Identity Verification Required</h4>
                      </div>
                      
                      <p className="text-xs text-gray-500 font-light leading-relaxed">
                        An identity confirmation code has been dispatched. Enter the numerical logic to verify your academic records.
                      </p>

                      {verCodeError && (
                        <p className="text-red-500 text-[11px] font-semibold">⚠️ {verCodeError}</p>
                      )}

                      <form onSubmit={handleVerifySubmission} className="flex gap-2">
                        <input
                          id="sec-code-input"
                          type="text"
                          placeholder="e.g. 548102"
                          value={verificationInput}
                          onChange={(e) => setVerificationInput(e.target.value)}
                          className="bg-white border border-gray-200 px-3.5 py-2 w-full text-xs"
                        />
                        <button
                          type="submit"
                          className="bg-[#0B1F3A] text-white px-4 py-2 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                        >
                          Verify
                        </button>
                      </form>
                    </div>
                  )}

                  {/* Two factor authentication toggle */}
                  <div className="border border-gray-200 p-6 rounded-sm space-y-4">
                    <h4 className="font-serif text-sm font-semibold text-[#0B1F3A]">Two-Factor Cryptographic ID</h4>
                    <p className="text-xs text-gray-500 font-light leading-relaxed">
                      Secures your grading sheets and examination credentials with state validations.
                    </p>

                    <div className="flex items-center justify-between border-t border-gray-50 pt-4">
                      <span className="text-xs text-gray-700">2FA System status:</span>
                      <button
                        id="twofactor-toggle-btn"
                        onClick={handleToggle2FA}
                        className={`px-3 py-1 text-[10px] font-mono tracking-widest uppercase font-semibold border cursor-pointer select-none transition-colors ${
                          currentUser.isTwoFactorEnabled
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-red-50 text-red-700 border-red-200"
                        }`}
                      >
                        {currentUser.isTwoFactorEnabled ? "2FA SECURED ACTIVE" : "2FA UNPROTECTED"}
                      </button>
                    </div>

                    {currentUser.isTwoFactorEnabled && (
                      <div className="bg-gray-50 border border-gray-100 p-3 flex justify-between items-center text-[11px] text-gray-500 font-mono">
                        <span>Secret:</span>
                        <strong className="text-gray-900">{currentUser.twoFactorSecret}</strong>
                      </div>
                    )}
                  </div>

                </div>

              </div>
            )}

            {/* D. SUPPORT TICKETS TAB */}
            {activeTab === "support" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                
                {/* Submit query */}
                <div className="lg:col-span-6 border border-gray-200 p-8 rounded-sm bg-white space-y-6">
                  <h3 className="font-serif text-lg font-bold text-[#0B1F3A] border-b border-gray-100 pb-3">Sovereign Scholarly Inquiries</h3>
                  <p className="text-xs text-gray-400 font-light leading-relaxed">Syllabi questions or tuition billing clarifications are addressed by the provost within 24 working hours.</p>
                  
                  {ticketSuccessMsg && (
                    <div className="p-3 bg-emerald-50 text-emerald-700 rounded-xs text-xs font-semibold">
                      ✓ {ticketSuccessMsg}
                    </div>
                  )}

                  <form onSubmit={handleSupportTicketSubmit} className="space-y-4">
                    
                    <div>
                      <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-2">Subject Inquiry Area</label>
                      <input
                        id="ticket-subject"
                        type="text"
                        placeholder="e.g. Paxos logical complexity questions"
                        value={ticketSubject}
                        onChange={(e) => setTicketSubject(e.target.value)}
                        className="w-full bg-white border border-gray-200 px-3.5 py-2.5 text-xs text-gray-800 focus:outline-hidden focus:border-[#C9A227]"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-2">Message Body (Draft carefully)</label>
                      <textarea
                        id="ticket-message"
                        rows={5}
                        placeholder="Detail your question..."
                        value={ticketMessage}
                        onChange={(e) => setTicketMessage(e.target.value)}
                        className="w-full bg-white border border-gray-200 px-3.5 py-2 text-xs text-gray-800 focus:outline-hidden focus:border-[#C9A227] leading-relaxed"
                      />
                    </div>

                    <button
                      id="ticket-submit-btn"
                      type="submit"
                      className="bg-[#0B1F3A] hover:bg-[#0b1f3a]/90 text-white font-sans text-xs uppercase tracking-widest font-semibold px-6 py-3 cursor-pointer"
                    >
                      Dispatch Inquiry to Board
                    </button>

                  </form>
                </div>

                {/* Ticket logs */}
                <div className="lg:col-span-6 space-y-6">
                  <h3 className="font-serif text-lg font-bold text-[#0B1F3A] border-b border-gray-105 pb-3">My Catalogued Queries</h3>
                  
                  {tickets.length === 0 ? (
                    <p className="text-xs text-gray-400 font-light italic">No historic inquires registered.</p>
                  ) : (
                    <div className="space-y-4">
                      {tickets.map((tic) => (
                        <div key={tic.id} className="bg-gray-50 border border-gray-100 p-5 rounded-sm space-y-2">
                          <div className="flex justify-between items-baseline">
                            <span className="font-serif font-bold text-xs text-[#0B1F3A]">{tic.subject}</span>
                            <span className={`px-2 py-0.5 text-[9px] font-mono uppercase tracking-wide border font-bold ${
                              tic.status === "open" ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-emerald-50 text-emerald-700 border-emerald-200"
                            }`}>
                              {tic.status}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 font-light leading-relaxed font-mono">{tic.message}</p>
                          <span className="text-[9px] text-gray-350 block">{new Date(tic.date).toLocaleDateString()}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}

          </div>
        )}

        {/* VERIFIABLE DIPLOMA LIGHTBOX POPUP */}
        {selectedCertificate && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white max-w-4xl w-full rounded-sm shadow-2xl relative p-4">
              <button
                onClick={() => setSelectedCertificate(null)}
                className="absolute top-4 right-4 bg-gray-100 p-2 text-gray-500 hover:text-black hover:bg-gray-200 transition-colors z-50 cursor-pointer rounded-full"
              >
                <X size={16} />
              </button>
              <div className="max-h-[85vh] overflow-y-auto">
                <CertificateViewer
                  certificate={selectedCertificate}
                  onClose={() => setSelectedCertificate(null)}
                />
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
