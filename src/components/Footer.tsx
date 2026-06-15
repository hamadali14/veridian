/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Landmark, Scale, ShieldCheck, Mail, Printer } from "lucide-react";

interface FooterProps {
  onNavigate: (view: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [searchCertId, setSearchCertId] = useState("");

  const handleVerifyQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchCertId.trim()) {
      onNavigate(`verify-portal?id=${encodeURIComponent(searchCertId.trim())}`);
    }
  };

  return (
    <footer id="app-footer" className="bg-[#0B1F3A] text-gray-300 mt-24 border-t-2 border-[#C9A227]/40 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Main Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/5 pb-12">
          
          {/* Identity column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-[#0B1F3A] text-[#C9A227] p-2 rounded-sm border border-[#C9A227]/30">
                <Landmark size={20} />
              </div>
              <div>
                <span className="font-serif text-base text-white tracking-widest font-semibold block uppercase">
                  Veridian
                </span>
                <span className="text-[9px] tracking-widest text-[#C9A227] font-semibold block uppercase">
                  University Board
                </span>
              </div>
            </div>
            
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              Elegance, rigor, and verified validation. Providing international post-graduate instruction designed for strict scientific competence.
            </p>

            <div className="pt-2 text-xs text-gray-400 space-y-1">
              <span className="block italic hover:text-[#C9A227] transition-colors">Provost registry: No. 7482-A-E</span>
              <span className="block hover:text-[#C9A227] transition-colors">Scholarly Council on Transnational Science</span>
            </div>
          </div>

          {/* Departments column */}
          <div>
            <h4 className="font-serif text-sm tracking-wider font-semibold text-white uppercase mb-4">
              Academic Departments
            </h4>
            <ul className="text-xs space-y-2.5 font-light text-gray-400">
              <li><span className="hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate("catalog")}>Systems & Infrastructure Research</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate("catalog")}>Mathematical Statistics & Physics</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate("catalog")}>Comparative Transnational Jurisprudence</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate("catalog")}>Molecular Biochemistry & Oncology</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate("catalog")}>Theoretical Epistemology & Logic</span></li>
            </ul>
          </div>

          {/* Quick Registry search */}
          <div>
            <h4 className="font-serif text-sm tracking-wider font-semibold text-white uppercase mb-4">
              Academic Verification
            </h4>
            <p className="text-xs text-gray-400 mb-3 font-light leading-relaxed">
              Query the absolute ledger to search student certificates status.
            </p>
            <form onSubmit={handleVerifyQuickSearch} className="space-y-2">
              <input
                id="footer-search-input"
                type="text"
                placeholder="Certificate ID (e.g. VERI-1102)"
                value={searchCertId}
                onChange={(e) => setSearchCertId(e.target.value)}
                className="w-full bg-white/5 border border-white/10 px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-hidden focus:ring-1 focus:ring-[#C9A227] focus:border-[#C9A227]"
              />
              <button
                type="submit"
                className="w-full bg-[#C9A227] hover:bg-[#b08d20] text-[#0B1F3A] font-medium tracking-wider text-[10px] uppercase py-2 cursor-pointer transition-colors"
              >
                Validate ID
              </button>
            </form>
          </div>

          {/* Transparency Panel */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm tracking-wider font-semibold text-white uppercase">
              Regulatory Disclosures
            </h4>
            <div className="bg-white/5 border border-white/5 p-4 space-y-3">
              <div className="flex gap-2.5 items-start text-[11px] text-gray-400 font-light leading-relaxed">
                <Scale size={16} className="text-[#C9A227] shrink-0 mt-0.5" />
                <span>
                  <strong>Legal Status:</strong> Credentials issued by this ledger certify internal technical validation by Veridian University.
                </span>
              </div>
              <div className="flex gap-2.5 items-start text-[11px] text-gray-400 font-light leading-relaxed">
                <ShieldCheck size={16} className="text-[#C9A227] shrink-0 mt-0.5" />
                <span>
                  This platform is a private academic provider and does not claim official state university accreditation.
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-[11px] text-gray-400 font-light">
          <p>© {new Date().getFullYear()} Veridian University. All rights reserved. Registered under global structural code No. 892-V.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:text-white transition-colors cursor-pointer">Syllabus Guidelines</span>
            <span className="hover:text-white transition-colors cursor-pointer">Sovereign Treaty Disputes</span>
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policies</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
