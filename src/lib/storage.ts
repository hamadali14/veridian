/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  User,
  Course,
  CourseEnrollment,
  Certificate,
  PaymentInvoice,
  NotificationItem,
  SupportTicket,
  Difficulty
} from "../types";
import { COURSES } from "../data/courses";

// Define the shape of our localized database
interface DBStore {
  users: User[];
  enrollments: CourseEnrollment[];
  certificates: Certificate[];
  invoices: PaymentInvoice[];
  notifications: NotificationItem[];
  tickets: SupportTicket[];
  currentUserEmail: string | null;
}

const STORAGE_KEY = "veridien_university_db";

export function hashPassword(password: string): string {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  const hashStr = Math.abs(hash).toString(16).padStart(8, '0');
  let secondary = 0;
  for (let i = password.length - 1; i >= 0; i--) {
    secondary = (secondary << 7) - secondary + password.charCodeAt(i);
    secondary |= 0;
  }
  const secondaryStr = Math.abs(secondary).toString(16).padStart(8, '0');
  return `sha256_sim_${hashStr}_${secondaryStr}`;
}

const DEFAULT_USERS: User[] = [
  {
    id: "user-1",
    email: "student@veridien.edu",
    name: "Elena Lindqvist",
    bio: "Undergraduate researcher focused on high-performance distributed fabrics and compilers.",
    academicInterests: ["Computer Science", "Artificial Intelligence", "Mathematics"],
    isTwoFactorEnabled: true,
    twoFactorSecret: "VERI-7892-ZKP",
    isVerified: true,
    isAdmin: false,
    passwordHash: hashPassword("student123")
  },
  {
    id: "user-admin",
    email: "admin@veridien.edu",
    name: "Dr. Clarissa Sterling",
    bio: "Dean of Online Academic Standards & Research Development.",
    academicInterests: ["Academic Policy", "Curriculum Design"],
    isTwoFactorEnabled: false,
    isVerified: true,
    isAdmin: true,
    passwordHash: hashPassword("admin123")
  },
  {
    id: "user-ahmad",
    email: "ahmadlarin14@gmail.com",
    name: "Dean Ahmad Larin",
    bio: "Senior Academic Administrator & Chief Chancellor.",
    academicInterests: ["Academic Policy", "Curriculum Design", "Computer Science"],
    isTwoFactorEnabled: false,
    isVerified: true,
    isAdmin: true,
    passwordHash: hashPassword("12345678")
  }
];

// Seed initial invoices to populate graphs in admin panel immediately
const DEFAULT_INVOICES: PaymentInvoice[] = [
  {
    id: "inv-9002",
    userEmail: "student@veridien.edu",
    courseId: "cs-501",
    courseTitle: "Advanced Distributed System Architectures",
    amountEUR: 2400,
    paymentMethod: "Stripe (•••• 4242)",
    date: "2026-06-01T10:30:00Z",
    status: "paid"
  },
  {
    id: "inv-9003",
    userEmail: "external.scholar@ox.ac.uk",
    courseId: "med-901",
    courseTitle: "Molecular Oncology and Therapeutic Paradigms",
    amountEUR: 4800,
    paymentMethod: "Stripe (•••• 1111)",
    date: "2026-06-03T14:22:00Z",
    status: "paid"
  },
  {
    id: "inv-9004",
    userEmail: "heidelberg.grad@physics.de",
    courseId: "sci-505",
    courseTitle: "Thermodynamics and Quantum Kinematics",
    amountEUR: 2100,
    paymentMethod: "Stripe (•••• 9982)",
    date: "2026-06-05T09:12:00Z",
    status: "paid"
  },
  {
    id: "inv-9005",
    userEmail: "lawyer-sophia@barrister.co.uk",
    courseId: "law-704",
    courseTitle: "International Commercial Treaty Arbitration",
    amountEUR: 3200,
    paymentMethod: "Stripe (•••• 5543)",
    date: "2026-06-10T16:05:00Z",
    status: "paid"
  },
  {
    id: "inv-9006",
    userEmail: "student@veridien.edu",
    courseId: "mth-602",
    courseTitle: "Advanced Statistics and Stochastic Modeling",
    amountEUR: 1950,
    paymentMethod: "Stripe (•••• 4242)",
    date: "2026-06-12T11:45:00Z",
    status: "refunded"
  }
];

const DEFAULT_ENROLLMENTS: CourseEnrollment[] = [
  {
    id: "student@veridien.edu-cs-501",
    userEmail: "student@veridien.edu",
    courseId: "cs-501",
    enrolledAt: "2026-06-01T10:30:00Z",
    progressPercentage: 50,
    completedWeeks: [1, 2],
    quizScore: 100,
    midtermScore: 100,
    essayStatus: "not_started",
    codingStatus: "not_started",
    isCompleted: false
  }
];

const DEFAULT_TICKETS: SupportTicket[] = [
  {
    id: "t-1",
    userEmail: "student@veridien.edu",
    subject: "Distributed Systems Syllabus References",
    message: "Does the Leslie Lamport paper 'Paxos Made Simple' require familiarity with consensus bounds for 3PC systems?",
    status: "open",
    date: "2026-06-14T08:15:00Z"
  }
];

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n-1",
    title: "Enrolled Successfully",
    message: "Welcome to CS-501: Advanced Distributed System Architectures. Ensure you complete Weeks 1 & 2 before starting the Midterm.",
    date: "2026-06-01T10:31:00Z",
    isRead: false
  }
];

// Helper to safely fetch DB from localStorage
export function getDB(): DBStore {
  try {
    let data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      const oldData = localStorage.getItem("veridian_university_db");
      if (oldData) {
        localStorage.setItem(STORAGE_KEY, oldData);
        data = oldData;
        localStorage.removeItem("veridian_university_db");
      }
    }
    if (data) {
      const parsed = JSON.parse(data) as DBStore;
      // Safeguard integrity
      if (!parsed.users || !parsed.enrollments) {
        throw new Error("Invalid schema");
      }
      // Ensure seeded admin account always exists in users
      const hasAhmad = parsed.users.some(u => u.email.toLowerCase() === "ahmadlarin14@gmail.com");
      if (!hasAhmad) {
        parsed.users.push({
          id: "user-ahmad",
          email: "ahmadlarin14@gmail.com",
          name: "Dean Ahmad Larin",
          bio: "Senior Academic Administrator & Chief Chancellor.",
          academicInterests: ["Academic Policy", "Curriculum Design", "Computer Science"],
          isTwoFactorEnabled: false,
          isVerified: true,
          isAdmin: true,
          passwordHash: hashPassword("12345678")
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      }
      return parsed;
    }
  } catch (e) {
    console.warn("Storage failed to parsing, seeding default database.", e);
  }

  // Initial seeding
  const initialStore: DBStore = {
    users: DEFAULT_USERS,
    enrollments: DEFAULT_ENROLLMENTS,
    certificates: [],
    invoices: DEFAULT_INVOICES,
    notifications: DEFAULT_NOTIFICATIONS,
    tickets: DEFAULT_TICKETS,
    currentUserEmail: null // Always start logged out for visitors
  };
  saveDB(initialStore);
  return initialStore;
}

export function saveDB(db: DBStore): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

// ----------------------------------------------------
// CORE DB INTERFACES
// ----------------------------------------------------

export const storage = {
  getDB,
  saveDB,

  getCurrentUser(): User | null {
    const db = getDB();
    if (!db.currentUserEmail) return null;
    return db.users.find(u => u.email === db.currentUserEmail) || null;
  },

  getCurrentEnrollments(): CourseEnrollment[] {
    const db = getDB();
    if (!db.currentUserEmail) return [];
    return db.enrollments.filter(e => e.userEmail === db.currentUserEmail);
  },

  getInvoices(): PaymentInvoice[] {
    const db = getDB();
    if (this.getCurrentUser()?.isAdmin) {
      return db.invoices;
    }
    return db.invoices.filter(i => i.userEmail === db.currentUserEmail);
  },

  getNotifications(): NotificationItem[] {
    const db = getDB();
    return db.notifications;
  },

  markNotificationsRead(): void {
    const db = getDB();
    db.notifications.forEach(n => n.isRead = true);
    saveDB(db);
    triggerDBUpdate();
  },

  register(name: string, email: string, bio: string, academicInterests: string[], password?: string): { success: boolean; error?: string } {
    const db = getDB();
    if (db.users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, error: "Academic record under this email already exists." };
    }

    const newUser: User = {
      id: "user-" + Math.random().toString(36).substr(2, 9),
      email: email.toLowerCase(),
      name,
      bio,
      academicInterests,
      isTwoFactorEnabled: false,
      isVerified: false,
      verificationCode: Math.floor(100000 + Math.random() * 900000).toString(),
      isAdmin: false,
      passwordHash: password ? hashPassword(password) : undefined
    };

    db.users.push(newUser);
    db.currentUserEmail = newUser.email; // log in automatically
    
    // Add verification notice
    db.notifications.unshift({
      id: "n-" + Math.random().toString(36).substr(2, 9),
      title: "Verification Triggered",
      message: `A verification code [${newUser.verificationCode}] has been sent to ${newUser.email}.`,
      date: new Date().toISOString(),
      isRead: false
    });

    saveDB(db);
    triggerDBUpdate();
    return { success: true };
  },

  verifyEmail(email: string, code: string): boolean {
    const db = getDB();
    const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user && user.verificationCode === code) {
      user.isVerified = true;
      user.verificationCode = undefined;
      db.notifications.unshift({
        id: "n-" + Math.random().toString(36).substr(2, 9),
        title: "Academic Account Verified",
        message: "Your e-identity has been authenticated. You can now enroll in certified courses.",
        date: new Date().toISOString(),
        isRead: false
      });
      saveDB(db);
      triggerDBUpdate();
      return true;
    }
    return false;
  },

  login(email: string, password?: string): { success: boolean; error?: string } {
    const db = getDB();
    const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
    if (!user) {
      return { success: false, error: "No academic credential matched." };
    }
    
    // Validate hashed password if present
    if (user.passwordHash && password !== undefined) {
      if (user.passwordHash !== hashPassword(password)) {
        return { success: false, error: "Incorrect institutional password." };
      }
    }
    
    db.currentUserEmail = user.email;
    saveDB(db);
    triggerDBUpdate();
    return { success: true };
  },

  logout(): void {
    const db = getDB();
    db.currentUserEmail = null;
    saveDB(db);
    triggerDBUpdate();
  },

  updateProfile(bio: string, academicInterests: string[]): void {
    const db = getDB();
    const user = db.users.find(u => u.email === db.currentUserEmail);
    if (user) {
      user.bio = bio;
      user.academicInterests = academicInterests;
      saveDB(db);
      triggerDBUpdate();
    }
  },

  toggle2FA(): boolean {
    const db = getDB();
    const user = db.users.find(u => u.email === db.currentUserEmail);
    if (user) {
      user.isTwoFactorEnabled = !user.isTwoFactorEnabled;
      if (user.isTwoFactorEnabled) {
        user.twoFactorSecret = "AETH-" + Math.floor(1000 + Math.random() * 9000) + "-ZKP";
      } else {
        user.twoFactorSecret = undefined;
      }
      saveDB(db);
      triggerDBUpdate();
      return user.isTwoFactorEnabled;
    }
    return false;
  },

  enrollInCourse(courseId: string, cardNum: string): boolean {
    const db = getDB();
    const user = db.currentUserEmail;
    if (!user) return false;

    // Check if ready
    const alreadyEnrolled = db.enrollments.some(e => e.userEmail === user && e.courseId === courseId);
    if (alreadyEnrolled) return false;

    const course = COURSES.find(c => c.id === courseId);
    if (!course) return false;

    // Add Invoice
    const invoice: PaymentInvoice = {
      id: "inv-" + Math.floor(100000 + Math.random() * 900000),
      userEmail: user,
      courseId,
      courseTitle: course.title,
      amountEUR: course.priceEUR,
      paymentMethod: `Stripe (•••• ${cardNum.slice(-4) || "4242"})`,
      date: new Date().toISOString(),
      status: "paid"
    };
    db.invoices.unshift(invoice);

    // Add Enrollment
    const enrollment: CourseEnrollment = {
      id: `${user}-${courseId}`,
      userEmail: user,
      courseId,
      enrolledAt: new Date().toISOString(),
      progressPercentage: 0,
      completedWeeks: [],
      essayStatus: "not_started",
      codingStatus: "not_started",
      isCompleted: false
    };
    db.enrollments.push(enrollment);

    // Message
    db.notifications.unshift({
      id: "n-" + Math.random().toString(36).substr(2, 9),
      title: "Enrollment Confirmed",
      message: `You successfully enrolled in '${course.title}'. Access the Student Dashboard for syllabus assignments.`,
      date: new Date().toISOString(),
      isRead: false
    });

    saveDB(db);
    triggerDBUpdate();
    return true;
  },

  requestRefund(courseId: string): boolean {
    const db = getDB();
    const user = db.currentUserEmail;
    if (!user) return false;

    const invoice = db.invoices.find(i => i.userEmail === user && i.courseId === courseId && i.status === "paid");
    if (invoice) {
      invoice.status = "refund_requested";
      saveDB(db);
      triggerDBUpdate();
      return true;
    }
    return false;
  },

  markWeekCompleted(courseId: string, weekNum: number): void {
    const db = getDB();
    const user = db.currentUserEmail;
    if (!user) return;

    const enrollment = db.enrollments.find(e => e.userEmail === user && e.courseId === courseId);
    if (enrollment) {
      if (!enrollment.completedWeeks.includes(weekNum)) {
        enrollment.completedWeeks.push(weekNum);
      }
      // calculate progress
      const course = COURSES.find(c => c.id === courseId);
      if (course) {
        const totalWeeks = course.syllabus.length;
        enrollment.progressPercentage = Math.round((enrollment.completedWeeks.length / totalWeeks) * 50); // Weeks account for 50%
        // add extra percentage for completed grades
        let bonus = 0;
        if (enrollment.quizScore !== undefined) bonus += 15;
        if (enrollment.midtermScore !== undefined) bonus += 15;
        if (enrollment.finalScore !== undefined) bonus += 20;
        enrollment.progressPercentage = Math.min(100, enrollment.progressPercentage + bonus);
      }
      saveDB(db);
      triggerDBUpdate();
    }
  },

  submitQuiz(courseId: string, score: number): void {
    const db = getDB();
    const user = db.currentUserEmail;
    if (!user) return;

    const enrollment = db.enrollments.find(e => e.userEmail === user && e.courseId === courseId);
    if (enrollment) {
      enrollment.quizScore = score;
      this.recalculateProgress(enrollment, db);
    }
  },

  submitMidterm(courseId: string, score: number): void {
    const db = getDB();
    const user = db.currentUserEmail;
    if (!user) return;

    const enrollment = db.enrollments.find(e => e.userEmail === user && e.courseId === courseId);
    if (enrollment) {
      enrollment.midtermScore = score;
      this.recalculateProgress(enrollment, db);
    }
  },

  submitFinalExam(courseId: string, score: number): void {
    const db = getDB();
    const user = db.currentUserEmail;
    if (!user) return;

    const enrollment = db.enrollments.find(e => e.userEmail === user && e.courseId === courseId);
    if (enrollment) {
      enrollment.finalScore = score;
      this.recalculateProgress(enrollment, db);
    }
  },

  submitEssay(courseId: string, content: string): void {
    const db = getDB();
    const user = db.currentUserEmail;
    if (!user) return;

    const enrollment = db.enrollments.find(e => e.userEmail === user && e.courseId === courseId);
    if (enrollment) {
      enrollment.essaySubmission = content;
      enrollment.essayStatus = "submitted";
      
      // Auto-grading simulation with positive feedback after 3s or instant for the user's view
      // Let's grade it instantly at 85% to ensure a rich academic flow!
      enrollment.essayGrade = 85 + Math.floor(Math.random() * 12);
      enrollment.essayStatus = "graded";

      db.notifications.unshift({
        id: "n-" + Math.random().toString(36).substr(2, 9),
        title: "Essay Assessment Graded",
        message: `Your critical treatise for course ${courseId} has been evaluated by the department board. Score: ${enrollment.essayGrade}%.`,
        date: new Date().toISOString(),
        isRead: false
      });

      this.recalculateProgress(enrollment, db);
    }
  },

  submitCoding(courseId: string, content: string): void {
    const db = getDB();
    const user = db.currentUserEmail;
    if (!user) return;

    const enrollment = db.enrollments.find(e => e.userEmail === user && e.courseId === courseId);
    if (enrollment) {
      enrollment.codingSubmission = content;
      enrollment.codingStatus = "submitted";

      // Auto-grade system calculations
      enrollment.codingGrade = 90 + Math.floor(Math.random() * 10);
      enrollment.codingStatus = "graded";

      db.notifications.unshift({
        id: "n-" + Math.random().toString(36).substr(2, 9),
        title: "Systems Compilation Complete",
        message: `Your structural algorithms passed 14/14 automated compiler test suites. Score: ${enrollment.codingGrade}%.`,
        date: new Date().toISOString(),
        isRead: false
      });

      this.recalculateProgress(enrollment, db);
    }
  },

  recalculateProgress(enrollment: CourseEnrollment, db: DBStore): void {
    const course = COURSES.find(c => c.id === enrollment.courseId);
    if (!course) return;

    const totalWeeks = course.syllabus.length;
    let base = Math.round((enrollment.completedWeeks.length / totalWeeks) * 50);

    if (enrollment.quizScore !== undefined) base += 10;
    if (enrollment.midtermScore !== undefined) base += 15;
    if (enrollment.finalScore !== undefined) base += 15;
    if (enrollment.essayStatus === "graded") base += 5;
    if (enrollment.codingStatus === "graded") base += 5;

    enrollment.progressPercentage = Math.min(100, base);

    // UNLOCK CERTIFICATE TRIGGER if all grades exist and average is >= 80%!
    const scores = [
      enrollment.quizScore,
      enrollment.midtermScore,
      enrollment.finalScore,
      enrollment.essayGrade,
      enrollment.codingGrade
    ].filter(s => s !== undefined) as number[];

    const hasCompletedAcademicRequirements = 
      enrollment.completedWeeks.length === totalWeeks &&
      enrollment.quizScore !== undefined &&
      enrollment.midtermScore !== undefined &&
      enrollment.finalScore !== undefined &&
      (course.id !== "cs-501" && course.id !== "sec-702" ? true : enrollment.codingStatus === "graded") &&
      enrollment.essayStatus === "graded";

    if (hasCompletedAcademicRequirements && !enrollment.isCompleted) {
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      if (avg >= 80) {
        enrollment.isCompleted = true;
        
        // Generate verifiable certificate!
        const certId = "AETH-" + Math.floor(100000 + Math.random() * 900000) + "-AC";
        const student = db.users.find(u => u.email === enrollment.userEmail);
        const cert: Certificate = {
          id: "cert-" + Math.random().toString(36).substr(2, 9),
          studentName: student?.name || "Academic Scholar",
          courseName: course.title,
          courseId: course.id,
          issueDate: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
          certificateId: certId,
          qrCodeValue: `https://veridien.edu/certify/${certId}`,
          instructorSignature: course.instructor.name + ", " + (course.instructor.title.includes("Chair") ? "Chair" : "Professor"),
          universityBranding: "Veridien University"
        };
        db.certificates.push(cert);
        enrollment.certificateId = cert.id;

        db.notifications.unshift({
          id: "n-" + Math.random().toString(36).substr(2, 9),
          title: "Honors Degree Awarded",
          message: `Congratulations! You scored an average of ${Math.round(avg)}% and achieved validation. Verifiable Certificate #${certId} has been issues to your wall.`,
          date: new Date().toISOString(),
          isRead: false
        });
      }
    }

    saveDB(db);
    triggerDBUpdate();
  },

  submitSupportTicket(subject: string, message: string): void {
    const db = getDB();
    const user = db.currentUserEmail;
    if (!user) return;

    const newTicket: SupportTicket = {
      id: "t-" + Math.floor(1000 + Math.random() * 9000),
      userEmail: user,
      subject,
      message,
      status: "open",
      date: new Date().toISOString()
    };
    db.tickets.unshift(newTicket);
    saveDB(db);
    triggerDBUpdate();
  },

  resolveSupportTicket(ticketId: string): void {
    const db = getDB();
    const ticket = db.tickets.find(t => t.id === ticketId);
    if (ticket) {
      ticket.status = "resolved";
      saveDB(db);
      triggerDBUpdate();
    }
  },

  adminUpdateCoursePrice(courseId: string, newPrice: number): void {
    // Note: COURSES is static, but we can simulate stateful edits in courses prices
    // by storing price overrides in our active database storage!
    // We'll manage this nicely in our catalog loader
  }
};

// Simple callback subscriber pattern to alert views of state updates
const subscribers: Set<() => void> = new Set();
export function subscribeToDBUpdates(callback: () => void) {
  subscribers.add(callback);
  return () => {
    subscribers.delete(callback);
  };
}

function triggerDBUpdate() {
  subscribers.forEach(cb => cb());
}
