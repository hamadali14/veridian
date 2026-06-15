/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Search, ShieldCheck, Landmark, CheckCircle, HelpCircle, FileCheck, Printer } from "lucide-react";
import { storage } from "../lib/storage";
import { Certificate } from "../types";
import CertificateViewer from "./CertificateViewer";

export default function VerifyPortal() {
  const [searchId, setSearchId] = useState("");
  const [queriedCertificate, setQueriedCertificate] = useState<Certificate | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  // Auto-search if query params exist in window URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get("id");
    if (idParam) {
      setSearchId(idParam);
      handleSearchVerify(idParam);
    }
  }, []);

  const handleSearchVerify = (idToSearch: string) => {
    setErrorMessage("");
    setQueriedCertificate(null);

    const matchId = idToSearch.trim();
    if (!matchId) return;

    const db = storage.getDB();
    const result = db.certificates.find(
      c => c.certificateId.toUpperCase() === matchId.toUpperCase()
    );

    if (result) {
      setQueriedCertificate(result);
    } else {
      setErrorMessage(`Academic credential #${matchId} is not verified in our registry records.`);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearchVerify(searchId);
  };

  return (
    <div id="verify-ledger-view" className="bg-transparent min-h-screen py-16 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-12">
        
        {/* Header Block */}
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="bg-[#0B1F3A] text-[#C9A227] p-3 rounded-full border border-[#C9A227]/30 shadow-md">
              <FileCheck size={26} className="stroke-[1.3]" />
            </div>
          </div>
          <span className="text-[10px] tracking-widest text-[#C9A227] font-bold block uppercase font-mono">Academic Ledger Audit</span>
          <h1 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-[#0B1F3A]">Veridian Certificate Verification</h1>
          <p className="text-gray-400 text-xs max-w-lg mx-auto font-light leading-relaxed">
            Search our digital cryptographically-logged registry to authenticate student achievements and coursework validation profiles directly.
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleFormSubmit} className="max-w-md mx-auto space-y-3">
          <div className="flex gap-2.5">
            <input
              id="verify-search-input"
              type="text"
              placeholder="Certificate ID (e.g., VERI-3105-AC)"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="w-full bg-white border border-gray-200 px-4 py-3.5 text-xs text-gray-800 focus:outline-hidden focus:border-[#C9A227] placeholder-gray-400 font-mono shadow-sm"
            />
            <button
              id="verify-search-submit"
              type="submit"
              className="bg-[#0B1F3A] hover:bg-[#0b1f3a]/90 text-white font-sans text-xs uppercase tracking-widest font-semibold px-6 py-3.5 cursor-pointer shrink-0 transition-colors"
            >
              Search Registry
            </button>
          </div>
        </form>

        {/* Display Outcomes */}
        <div className="pt-6">
          
          {/* CRITICAL ERRORS */}
          {errorMessage && (
            <div className="bg-red-50/50 border border-red-200 p-8 max-w-md mx-auto rounded-sm space-y-4">
              <span className="text-2xl block">⚠️</span>
              <h4 className="font-serif text-base font-bold text-red-900">Credential Audit Match Failed</h4>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                {errorMessage} Verify that the alphanumeric characters of the certificate match the diploma stamp perfectly.
              </p>
            </div>
          )}

          {/* DYNAMIC RETRIEVED DIPLOMA CARD */}
          {queriedCertificate && (
            <div className="space-y-6">
              <div className="bg-emerald-50 border border-emerald-200 p-4 max-w-sm mx-auto rounded-sm flex items-center justify-center gap-2 text-emerald-800 text-[11px] font-semibold uppercase">
                <CheckCircle size={15} />
                <span>Academic Registry Match Validated</span>
              </div>
              
              <div className="border border-gray-150 p-4 rounded-sm shadow-lg max-w-4xl mx-auto">
                <CertificateViewer
                  certificate={queriedCertificate}
                  standalone={true}
                />
              </div>
            </div>
          )}

          {/* If no search is perform yet, showcase static help board */}
          {!errorMessage && !queriedCertificate && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto pt-10 text-left text-xs font-sans text-gray-500">
              <div className="border border-gray-100/80 p-6 space-y-3 bg-white rounded-xl shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] hover:-translate-y-0.5 transition-all">
                <h4 className="font-serif font-bold text-[#0B1F3A]">Continuous Ledger Security</h4>
                <p className="font-light leading-relaxed">We record certificate issuances upon passing our 80% mark. Once a validation record is generated, it cannot be modified or retroactively altered by any administrator.</p>
              </div>
              <div className="border border-gray-100/80 p-6 space-y-3 bg-white rounded-xl shadow-[0_10px_40px_-15px_rgba(11,31,58,0.08)] hover:-translate-y-0.5 transition-all">
                <h4 className="font-serif font-bold text-[#0B1F3A]">Verification Disclaimers</h4>
                <p className="font-light leading-relaxed">Academic degrees verify course qualifications issued strictly by Veridian. We maintain transparent private operations and do not issue accredited state certifications.</p>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
