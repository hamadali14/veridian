/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from "react";
import { Landmark, Printer, Download, Share2, ShieldCheck } from "lucide-react";
import { Certificate } from "../types";

interface CertificateViewerProps {
  certificate: Certificate;
  onClose?: () => void;
  standalone?: boolean;
}

export default function CertificateViewer({ certificate, onClose, standalone = false }: CertificateViewerProps) {
  const printAreaRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const printContent = printAreaRef.current?.innerHTML;
    const originalContent = document.body.innerHTML;
    
    if (printContent) {
      const printWindow = window.open("", "_blank");
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>Certificate - ${certificate.studentName}</title>
              <style>
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=JetBrains+Mono&display=swap');
                body {
                  margin: 0;
                  padding: 20px;
                  background: white;
                  font-family: 'Inter', sans-serif;
                }
                .cert-container {
                  border: 10px double #C9A227;
                  padding: 50px;
                  text-align: center;
                  max-width: 800px;
                  margin: auto;
                  position: relative;
                }
                .title {
                  font-family: 'Playfair Display', serif;
                  font-size: 28px;
                  color: #0b1f3a;
                }
                .gold-text {
                  color: #C9A227;
                }
                .mono {
                  font-family: 'JetBrains Mono', monospace;
                  font-size: 11px;
                }
              </style>
            </head>
            <body>
              <div class="cert-container">
                ${printContent}
              </div>
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => {
          printWindow.print();
          printWindow.close();
        }, 500);
      }
    }
  };

  return (
    <div id={`cert-wrapper-${certificate.certificateId}`} className="bg-white p-6 max-w-4xl mx-auto font-sans relative">
      
      {/* 1. DOCUMENT CANVAS */}
      <div
        ref={printAreaRef}
        className="relative bg-amber-50/10 border-[12px] border-double border-[#C9A227]/40 p-12 sm:p-16 text-center shadow-xl space-y-10"
      >
        {/* Subtle background seal */}
        <div className="absolute inset-0 opacity-[0.02] flex items-center justify-center pointer-events-none select-none">
          <Landmark size={300} className="text-[#0B1F3A]" />
        </div>

        {/* Crest */}
        <div className="flex justify-center flex-col items-center">
          <div className="bg-[#0B1F3A] p-3 text-[#C9A227] rounded-full border border-[#C9A227]/30 shadow-md">
            <Landmark size={32} className="stroke-[1.2]" />
          </div>
          <p className="font-serif text-[10px] tracking-widest text-[#0B1F3A] font-semibold uppercase mt-4">
            Veridian University
          </p>
          <div className="h-0.5 w-16 bg-[#C9A227] mt-2"></div>
        </div>

        {/* Certificate title statements */}
        <div className="space-y-4">
          <span className="font-sans text-[11px] tracking-[0.2em] font-semibold uppercase text-[#C9A227] block">
            Verifiable Certificate of Competency
          </span>
          <p className="text-xs text-gray-400 font-light font-sans tracking-wide">
            This document certifies that the academic board has verified complete course validation by
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#0B1F3A] tracking-wide italic font-medium">
            {certificate.studentName}
          </h2>
          <p className="text-xs text-gray-400 font-light tracking-wide max-w-xl mx-auto leading-relaxed">
            who has completed all research briefs, multi-variable examinations, practical compiling challenges, and theoretical peer assessments corresponding to
          </p>
          <h3 className="font-serif text-lg sm:text-2xl font-bold tracking-tight text-[#0B1F3A] max-w-lg mx-auto">
            {certificate.courseName}
          </h3>
        </div>

        {/* Signatures & stamp configurations */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 pt-6 items-end text-xs text-gray-500 font-sans max-w-3xl mx-auto">
          
          {/* Signature 1 */}
          <div className="space-y-2 text-center">
            <p className="font-serif text-[#0b1f3a] text-sm italic">{certificate.instructorSignature}</p>
            <div className="h-px bg-gray-200 w-full"></div>
            <span className="block text-[9px] uppercase tracking-wider text-gray-400">Department Chair Signature</span>
          </div>

          {/* Golden Seal stamp */}
          <div className="hidden sm:flex justify-center items-center">
            <div className="w-18 h-18 rounded-full border-2 border-dashed border-[#C9A227]/70 flex items-center justify-center text-[#C9A227] font-semibold text-[10px] tracking-widest uppercase font-serif rotate-[-12deg] select-none p-1">
              <span className="text-center">Veridian Board Seal</span>
            </div>
          </div>

          {/* Date stamp */}
          <div className="space-y-2 text-center">
            <p className="font-mono text-[10px] text-gray-900 font-bold">{certificate.issueDate}</p>
            <div className="h-px bg-gray-200 w-full"></div>
            <span className="block text-[9px] uppercase tracking-wider text-gray-400">Registry Authentication Date</span>
          </div>

        </div>

        {/* Verifiable ledger string metadata */}
        <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center text-[10px] text-gray-400 font-mono gap-4">
          <div className="text-center sm:text-left space-y-1">
            <span className="block">CR-ID: <strong className="text-gray-700">{certificate.certificateId}</strong></span>
            <span className="block italic text-[9.5px]">Validation Status: ACCREDITED ACTIVE REGISTRY</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 border border-[#C9A227]/30 flex items-center justify-center p-0.5 bg-white select-none">
              {/* Mock QR graphic */}
              <div className="w-full h-full bg-linear-to-br from-[#0B1F3A] via-transparent to-[#C9A227] border border-gray-200 relative">
                <div className="absolute top-1 left-1 w-2 h-2 bg-[#0B1F3A]" />
                <div className="absolute top-1 right-1 w-2 h-2 bg-[#C9A227]" />
                <div className="absolute bottom-1 left-1 w-2 h-2 bg-[#0B1F3A]" />
              </div>
            </div>
            <span className="text-[10px] font-sans font-light max-w-[140px] text-left leading-normal block select-none">
              Verifiably secure. Scan QR to validate under Ledger registry.
            </span>
          </div>
        </div>

        {/* Mandatory legal regulatory disclaimer */}
        <div className="pt-4 text-[9.5px] font-sans font-light text-gray-300 leading-normal border-t border-gray-50 flex justify-center items-center gap-2 select-none">
          <ShieldCheck size={14} className="text-[#C9A227] shrink-0" />
          <span>
            <strong>Registry disclosure:</strong> This degree validates internal post-graduate standards on our private university platform. It does not qualify for regional state accreditation boards.
          </span>
        </div>

      </div>

      {/* 2. ACTIONS TOOLBAR */}
      {!standalone && (
        <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-100 bg-white">
          <button
            onClick={onClose}
            className="text-xs uppercase font-semibold text-gray-500 hover:text-[#0B1F3A] cursor-pointer"
          >
            Close document
          </button>
          
          <div className="flex gap-4">
            <button
              onClick={handlePrint}
              className="bg-[#0B1F3A] text-white hover:bg-[#0B1F3A]/90 px-4 py-3 text-xs tracking-wider font-sans font-medium uppercase transition-all flex items-center gap-2 cursor-pointer"
            >
              <Printer size={14} />
              <span>Print Diploma</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
