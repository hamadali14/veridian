/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Difficulty {
  Introductory = "Introductory",
  Intermediate = "Intermediate",
  Advanced = "Advanced",
  Rigorous = "Rigorous Graduate"
}

export interface Teacher {
  id: string;
  name: string;
  title: string;
  avatar: string;
  bio: string;
  department: string;
}

export interface Review {
  id: string;
  studentName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: "reading" | "lecture_transcript" | "case_study";
  content: string;
  readTime: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  type: "essay" | "coding" | "case_study_report";
  gradingCriteria: string;
  wordCount?: number;
  starterCode?: string;
  submitContent?: string;
  grade?: number;
  feedback?: string;
  status: "pending" | "submitted" | "graded";
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AssessmentConfig {
  quiz: {
    id: string;
    title: string;
    timeLimitMinutes: number;
    questions: QuizQuestion[];
  };
  midterm: {
    id: string;
    title: string;
    timeLimitMinutes: number;
    questions: QuizQuestion[];
  };
  finalExam: {
    id: string;
    title: string;
    timeLimitMinutes: number;
    questions: QuizQuestion[];
  };
}

export interface SyllabusItem {
  week: number;
  topic: string;
  description: string;
  lessons: Lesson[];
  reading: {
    title: string;
    author: string;
    pages: string;
  };
}

export interface Course {
  id: string;
  title: string;
  department: string;
  difficulty: Difficulty;
  durationWeeks: number;
  priceEUR: number;
  rating: number;
  enrollmentsCount: number;
  shortDescription: string;
  longDescription: string;
  instructor: Teacher;
  syllabus: SyllabusItem[];
  learningOutcomes: string[];
  prerequisites: string[];
  estimatedWorkloadHoursPerWeek: number;
  hasCertificate: boolean;
  reviews: Review[];
  assessments: AssessmentConfig;
}

export interface User {
  id: string;
  email: string;
  name: string;
  bio: string;
  avatar?: string;
  academicInterests: string[];
  isTwoFactorEnabled: boolean;
  twoFactorSecret?: string;
  isVerified: boolean;
  verificationCode?: string;
  isAdmin: boolean;
  passwordHash?: string;
}

export interface CourseEnrollment {
  id: string; // userEmail-courseId
  userEmail: string;
  courseId: string;
  enrolledAt: string;
  progressPercentage: number; // 0 to 100
  completedWeeks: number[]; // Array of week indexes (1-based)
  quizScore?: number; // percentage
  midtermScore?: number; // percentage
  finalScore?: number; // percentage
  essaySubmission?: string;
  essayGrade?: number; // percentage
  essayStatus: "not_started" | "submitted" | "graded";
  codingSubmission?: string;
  codingGrade?: number;
  codingStatus: "not_started" | "submitted" | "graded";
  isCompleted: boolean;
  certificateId?: string;
}

export interface Certificate {
  id: string;
  studentName: string;
  courseName: string;
  courseId: string;
  issueDate: string;
  certificateId: string; // unique academic string
  qrCodeValue: string; // url to verification page
  instructorSignature: string;
  universityBranding: string;
}

export interface PaymentInvoice {
  id: string;
  userEmail: string;
  courseId: string;
  courseTitle: string;
  amountEUR: number;
  paymentMethod: string;
  date: string;
  status: "paid" | "refunded" | "refund_requested";
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  date: string;
  isRead: boolean;
}

export interface SupportTicket {
  id: string;
  userEmail: string;
  subject: string;
  message: string;
  status: "open" | "resolved";
  date: string;
}
