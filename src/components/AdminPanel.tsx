/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  Landmark,
  ShieldAlert,
  Users,
  CreditCard,
  Ticket,
  FileSpreadsheet,
  Award,
  BookOpen,
  DollarSign,
  TrendingUp,
  UserCheck,
  CheckCircle,
  Clock,
  ChevronRight,
  TrendingDown,
  Trash2
} from "lucide-react";
import { storage, subscribeToDBUpdates } from "../lib/storage";
import { User, CourseEnrollment, PaymentInvoice, SupportTicket, Certificate } from "../types";

export default function AdminPanel() {
  const [db, setDb] = useState(storage.getDB());
  const [activeAdminSubTab, setActiveAdminSubTab] = useState<"analytics" | "users" | "financials" | "tickets">("analytics");

  useEffect(() => {
    const unsubscribe = subscribeToDBUpdates(() => {
      setDb(storage.getDB());
    });
    return unsubscribe;
  }, []);

  const totalRevenue = db.invoices
    .filter(i => i.status === "paid")
    .reduce((sum, current) => sum + current.amountEUR, 0);

  const pendingRefundsCount = db.invoices.filter(i => i.status === "refund_requested").length;
  const openTicketsCount = db.tickets.filter(t => t.status === "open").length;

  const handleApproveRefund = (invoiceId: string) => {
    const freshDb = storage.getDB();
    const invoice = freshDb.invoices.find(i => i.id === invoiceId);
    if (invoice) {
      invoice.status = "refunded";
      
      // Also suspend their course enrollment
      freshDb.enrollments = freshDb.enrollments.filter(
        e => !(e.userEmail === invoice.userEmail && e.courseId === invoice.courseId)
      );

      // Alert notifications
      freshDb.notifications.unshift({
        id: "n-" + Math.random().toString(36).substr(2, 9),
        title: "Refund Approved",
        message: `Your tuition fee refund for receipt #${invoiceId} has been authorized. Course access sits suspended.`,
        date: new Date().toISOString(),
        isRead: false
      });

      storage.saveDB(freshDb);
    }
  };

  const handleResolveTicket = (ticketId: string) => {
    storage.resolveSupportTicket(ticketId);
  };

  const handleToggleAdminRole = (email: string) => {
    const freshDb = storage.getDB();
    const user = freshDb.users.find(u => u.email === email);
    if (user) {
      user.isAdmin = !user.isAdmin;
      storage.saveDB(freshDb);
    }
  };

  return (
    <div id="admin-panel-view" className="bg-transparent min-h-screen py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Panel Main Header */}
        <div className="border-b border-gray-100 pb-8 mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-2">
            <span className="text-[10px] tracking-widest text-[#C9A227] font-bold block uppercase font-mono">Provost Board Council</span>
            <h1 className="font-serif text-3xl font-medium tracking-tight text-[#0B1F3A]">Administrative Console</h1>
            <p className="text-xs text-gray-400 font-light max-w-xl">Logistical dashboard containing tuition accounts audit capabilities, scholar records management, and academic grievance resolution systems.</p>
          </div>

          {/* Sub Navigation */}
          <div className="flex border-b border-gray-100 space-x-1 overflow-x-auto w-full md:w-auto">
            <button
              id="admin-tab-analytics"
              onClick={() => setActiveAdminSubTab("analytics")}
              className={`px-4 py-3 text-xs tracking-wider uppercase font-medium border-b-2 cursor-pointer ${
                activeAdminSubTab === "analytics" ? "border-[#C9A227] text-[#0B1F3A] font-semibold" : "border-transparent text-gray-400 hover:text-gray-900"
              }`}
            >
              School Analytics
            </button>
            <button
              id="admin-tab-users"
              onClick={() => setActiveAdminSubTab("users")}
              className={`px-4 py-3 text-xs tracking-wider uppercase font-medium border-b-2 cursor-pointer ${
                activeAdminSubTab === "users" ? "border-[#C9A227] text-[#0B1F3A] font-semibold" : "border-transparent text-gray-400 hover:text-gray-900"
              }`}
            >
              Scholars Directory
            </button>
            <button
              id="admin-tab-financials"
              onClick={() => setActiveAdminSubTab("financials")}
              className={`px-4 py-3 text-xs tracking-wider uppercase font-medium border-b-2 cursor-pointer ${
                activeAdminSubTab === "financials" ? "border-[#C9A227] text-[#0B1F3A] font-semibold" : "border-transparent text-gray-400 hover:text-gray-900"
              }`}
            >
              Finance Audits {pendingRefundsCount > 0 && <span className="bg-red-500 text-white px-1.5 py-0.5 text-[9px] rounded-full">{pendingRefundsCount}</span>}
            </button>
            <button
              id="admin-tab-tickets"
              onClick={() => setActiveAdminSubTab("tickets")}
              className={`px-4 py-3 text-xs tracking-wider uppercase font-medium border-b-2 cursor-pointer ${
                activeAdminSubTab === "tickets" ? "border-[#C9A227] text-[#0B1F3A] font-semibold" : "border-transparent text-gray-400 hover:text-gray-900"
              }`}
            >
              Grievance Inbox {openTicketsCount > 0 && <span className="bg-[#C9A227] text-[#0B1F3A] px-1.5 py-0.5 text-[9px] font-bold rounded-full">{openTicketsCount}</span>}
            </button>
          </div>
        </div>

        {/* 1. ANALYTICS GRAPHS VIEW */}
        {activeAdminSubTab === "analytics" && (
          <div className="space-y-12">
            
            {/* Meta statistics row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="border border-gray-150 p-6 rounded-xl bg-[#0B1F3A] text-white space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#C9A227]">Gross Tuition Revenue</span>
                <span className="block text-3xl font-serif font-bold text-[#C9A227]">€{totalRevenue.toLocaleString()} EUR</span>
                <span className="text-[10px] text-gray-400 font-light block leading-none">Net refunds: Completed payouts excluded</span>
              </div>

              <div className="border border-gray-100/80 p-6 rounded-xl bg-white text-[#0B1F3A] shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Instructors Count</span>
                <span className="block text-3xl font-serif font-bold">8 Senior Chair Faculty</span>
                <span className="text-[10px] text-gray-500 font-light block leading-none">100% Ph.D. level research leaders</span>
              </div>

              <div className="border border-gray-100/80 p-6 rounded-xl bg-white text-[#0B1F3A] shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Gross Cohorts</span>
                <span className="block text-3xl font-serif font-bold">{db.users.length} Academic Enregistrees</span>
                <span className="text-[10px] text-gray-500 font-light block leading-none">74% verified via active email keys</span>
              </div>

              <div className="border border-gray-100/80 p-6 rounded-xl bg-white text-[#0B1F3A] shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Degrees Verified</span>
                <span className="block text-3xl font-serif font-bold">{db.certificates.length} Verifiable Certs Issues</span>
                <span className="text-[10px] text-gray-500 font-light block leading-none">14.8% baseline evaluation pass rate</span>
              </div>

            </div>

            {/* HIGH-FIDELITY CUSTOM SVG CHARTS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              
              {/* Chart A: Earnings Line graph */}
              <div className="border border-gray-100/80 p-8 rounded-xl bg-white shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] space-y-4">
                <div className="flex justify-between items-baseline">
                  <h4 className="font-serif text-base font-bold text-[#0B1F3A]">Gross Tuition Cohort Earnings Trend</h4>
                  <span className="text-[10px] tracking-wider uppercase font-bold text-gray-400">June 2026 Calendar Block</span>
                </div>
                
                {/* SVG Graph illustration */}
                <div className="h-64 w-full pt-4">
                  <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                    {/* Background grids */}
                    <line x1="50" y1="20" x2="480" y2="20" stroke="#f3f4f6" strokeWidth="1" />
                    <line x1="50" y1="60" x2="480" y2="60" stroke="#f3f4f6" strokeWidth="1" />
                    <line x1="50" y1="100" x2="480" y2="100" stroke="#f3f4f6" strokeWidth="1" />
                    <line x1="50" y1="140" x2="480" y2="140" stroke="#f3f4f6" strokeWidth="1" />
                    <line x1="50" y1="180" x2="480" y2="180" stroke="#e5e7eb" strokeWidth="1.5" />

                    {/* Chart peaks lines path */}
                    <path
                      d="M 50 180 L 120 120 L 190 140 L 260 70 L 330 90 L 400 30 L 480 40"
                      fill="none"
                      stroke="#0B1F3A"
                      strokeWidth="2.5"
                    />

                    {/* Accent gold peaks dots */}
                    <circle cx="120" cy="120" r="4" fill="#C9A227" />
                    <circle cx="190" cy="140" r="4" fill="#C9A227" />
                    <circle cx="260" cy="70" r="4" fill="#C9A227" />
                    <circle cx="330" cy="90" r="4" fill="#C9A227" />
                    <circle cx="400" cy="30" r="4" fill="#C9A227" />
                    <circle cx="480" cy="40" r="4" fill="#C9A227" />

                    {/* Labels */}
                    <text x="45" y="184" textAnchor="end" fill="#9ca3af" fontSize="9px" fontFamily="monospace">€0</text>
                    <text x="45" y="104" textAnchor="end" fill="#9ca3af" fontSize="9px" fontFamily="monospace">€8k</text>
                    <text x="45" y="24" textAnchor="end" fill="#9ca3af" fontSize="9px" fontFamily="monospace">€16k</text>

                    <text x="120" y="194" textAnchor="middle" fill="#9ca3af" fontSize="9px">June 02</text>
                    <text x="260" y="194" textAnchor="middle" fill="#9ca3af" fontSize="9px">June 08</text>
                    <text x="400" y="194" textAnchor="middle" fill="#9ca3af" fontSize="9px">June 14</text>
                  </svg>
                </div>
              </div>

              {/* Chart B: Category column chart */}
              <div className="border border-gray-100/80 p-8 rounded-xl bg-white shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] space-y-4">
                <div className="flex justify-between items-baseline">
                  <h4 className="font-serif text-base font-bold text-[#0B1F3A]">Active Course Registrants Distribution</h4>
                  <span className="text-[10px] tracking-wider uppercase font-bold text-gray-400">Department metrics</span>
                </div>

                <div className="h-64 w-full pt-4">
                  <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                    {/* Background lines */}
                    <line x1="50" y1="20" x2="480" y2="20" stroke="#f3f4f6" strokeWidth="1" />
                    <line x1="50" y1="100" x2="480" y2="100" stroke="#f3f4f6" strokeWidth="1" />
                    <line x1="50" y1="180" x2="480" y2="180" stroke="#e5e7eb" strokeWidth="1.5" />

                    {/* Columns bars */}
                    {/* Comp Sci */}
                    <rect x="90" y="50" width="30" height="130" fill="#0B1F3A" />
                    {/* Math */}
                    <rect x="180" y="90" width="30" height="90" fill="#C9A227" />
                    {/* Economics */}
                    <rect x="270" y="70" width="30" height="110" fill="#0B1F3A" />
                    {/* Law */}
                    <rect x="360" y="110" width="30" height="70" fill="#C9A227" />
                    {/* Medicine */}
                    <rect x="440" y="130" width="30" height="50" fill="#0B1F3A" />

                    {/* Left Axis metrics */}
                    <text x="45" y="184" textAnchor="end" fill="#9ca3af" fontSize="9px" fontFamily="monospace">0</text>
                    <text x="45" y="104" textAnchor="end" fill="#9ca3af" fontSize="9px" fontFamily="monospace">100</text>
                    <text x="45" y="24" textAnchor="end" fill="#9ca3af" fontSize="9px" fontFamily="monospace">200</text>

                    {/* Labels categories */}
                    <text x="105" y="194" textAnchor="middle" fill="#9ca3af" fontSize="9px">SystCS</text>
                    <text x="195" y="194" textAnchor="middle" fill="#9ca3af" fontSize="9px">Maths</text>
                    <text x="285" y="194" textAnchor="middle" fill="#9ca3af" fontSize="9px">Econ</text>
                    <text x="375" y="194" textAnchor="middle" fill="#9ca3af" fontSize="9px">TransL</text>
                    <text x="455" y="194" textAnchor="middle" fill="#9ca3af" fontSize="9px">Oncol</text>
                  </svg>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* 2. SCHOLARS DIRECTORY SUBTAB */}
        {activeAdminSubTab === "users" && (
          <div className="space-y-6">
            <h2 className="font-serif text-lg font-bold text-[#0B1F3A] border-b border-gray-50 pb-2">Academic Enregistrees Registry</h2>
            
            <div className="border border-gray-100/80 rounded-xl overflow-hidden text-xs bg-white shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0B1F3A]/5 border-b border-gray-250 text-gray-800">
                    <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">Scholar Name</th>
                    <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">Academic Email address</th>
                    <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">E-Identity Verify status</th>
                    <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">2FA Status</th>
                    <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">Clearance Role</th>
                    <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">Administration Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {db.users.map((user) => (
                    <tr key={user.id} className="border-b border-gray-200 hover:bg-gray-50/20">
                      <td className="p-4 font-serif font-black text-[#0B1F3A]">{user.name}</td>
                      <td className="p-4 font-mono text-gray-500">{user.email}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full font-semibold uppercase text-[9px] ${
                          user.isVerified ? "bg-green-150 text-green-700" : "bg-amber-100 text-amber-700 animate-pulse"
                        }`}>
                          {user.isVerified ? "Verified" : "Pending Verification"}
                        </span>
                      </td>
                      <td className="p-4 font-mono font-bold text-gray-600">
                        {user.isTwoFactorEnabled ? "Active 2FA Locked" : "None Secured"}
                      </td>
                      <td className="p-4 font-semibold">
                        {user.isAdmin ? <span className="text-[#C9A227]">BOARD PROVOST</span> : <span>Student Scholar</span>}
                      </td>
                      <td className="p-4">
                        <button
                          id={`toggle-admin-${user.id}`}
                          onClick={() => handleToggleAdminRole(user.email)}
                          className="bg-transparent hover:bg-gray-100 border border-gray-200 px-3 py-1.5 uppercase font-semibold text-[10px] tracking-wide text-gray-700 transition-colors cursor-pointer"
                        >
                          {user.isAdmin ? "Revoke Provost Role" : "Grant Provost Role"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* 3. FINANCIAL AUDITS TAB */}
        {activeAdminSubTab === "financials" && (
          <div className="space-y-6">
            <h2 className="font-serif text-lg font-bold text-[#0B1F3A] border-b border-gray-50 pb-2">Tuition Cash Ledger & Refunds Moderator</h2>
            
            <div className="border border-gray-250 rounded-sm overflow-hidden text-xs bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0B1F3A]/5 border-b border-gray-200 text-gray-800">
                    <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">Receipt ID</th>
                    <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">User account email</th>
                    <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">Course Syllabus</th>
                    <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">Tuition EUR</th>
                    <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">Transaction status</th>
                    <th className="p-4 uppercase tracking-wider font-semibold text-[10px]">Audits action</th>
                  </tr>
                </thead>
                <tbody>
                  {db.invoices.map((inv) => (
                    <tr key={inv.id} className="border-b border-gray-200 hover:bg-gray-50/20">
                      <td className="p-4 font-mono text-gray-500">{inv.id}</td>
                      <td className="p-4 font-mono text-gray-700">{inv.userEmail}</td>
                      <td className="p-4 font-serif font-semibold text-[#0B1F3A]">{inv.courseTitle}</td>
                      <td className="p-4 font-bold text-gray-800">€{inv.amountEUR.toLocaleString()}</td>
                      <td className="p-4 font-sans font-bold uppercase text-[9.5px]">
                        {inv.status === "paid" && <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5">Cleared Paid</span>}
                        {inv.status === "refund_requested" && <span className="text-amber-700 bg-amber-50 px-2 py-0.5 animate-pulse">Refund Requested</span>}
                        {inv.status === "refunded" && <span className="text-gray-400 bg-gray-100 px-2 py-0.5">Refund Completed</span>}
                      </td>
                      <td className="p-4">
                        {inv.status === "refund_requested" && (
                          <button
                            id={`approve-refund-${inv.id}`}
                            onClick={() => handleApproveRefund(inv.id)}
                            className="bg-rose-600 hover:bg-rose-700 text-white font-sans text-[10px] uppercase tracking-wider font-semibold px-4 py-2 cursor-pointer transition-colors"
                          >
                            Authorize Instant Refund
                          </button>
                        )}
                        {inv.status === "paid" && (
                          <span className="text-gray-400 italic font-light">Audit locked</span>
                        )}
                        {inv.status === "refunded" && (
                          <span className="text-rose-500 font-mono font-semibold">Tendering completed</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* 4. GRIEVANCES AND TICKETS RESOLUTIONS SUBTAB */}
        {activeAdminSubTab === "tickets" && (
          <div className="space-y-6">
            <h2 className="font-serif text-lg font-bold text-[#0B1F3A] border-b border-gray-50 pb-2 font-black">Scholarly Grievances & Support Tickets Inbox</h2>
            
            {db.tickets.length === 0 ? (
              <p className="text-xs text-gray-400 italic">Support ticket queue is empty. True scholarly peace.</p>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {db.tickets.map((tic) => (
                  <div key={tic.id} className="border border-gray-200 bg-white p-8 rounded-sm shadow-xs flex flex-col justify-between hover:shadow-md transition-all gap-4">
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-start gap-4">
                        <span className="text-[10px] bg-gray-50 text-gray-500 font-mono tracking-widest uppercase font-semibold">Inquiry #{tic.id}</span>
                        {tic.status === "open" ? (
                          <span className="text-[10px] bg-amber-50 text-amber-700 font-bold px-2 py-0.5">OPEN DEAN QUEUE</span>
                        ) : (
                          <span className="text-[10px] bg-green-50 text-green-700 font-bold px-2 py-0.5">RESOLVED DISPATCH</span>
                        )}
                      </div>

                      <h4 className="font-serif text-base font-semibold text-[#0B1F3A]">{tic.subject}</h4>
                      <p className="text-xs text-gray-500 leading-relaxed font-mono italic">{tic.message}</p>
                    </div>

                    <div className="flex justify-between items-center gap-4 pt-4 border-t border-gray-100 text-xs">
                      <span className="font-mono text-[10px] text-gray-400">Written by user: <strong className="text-gray-700">{tic.userEmail}</strong> — {new Date(tic.date).toLocaleString()}</span>
                      
                      {tic.status === "open" && (
                        <button
                          id={`resolve-ticket-btn-${tic.id}`}
                          onClick={() => handleResolveTicket(tic.id)}
                          className="bg-[#0B1F3A] hover:bg-[#0b1f3a]/90 text-white text-[10px] uppercase font-semibold tracking-wider font-sans px-4 py-2 cursor-pointer transition-colors"
                        >
                          Resolve & close query
                        </button>
                      )}
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
