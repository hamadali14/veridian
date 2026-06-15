/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";

interface CourseThumbnailProps {
  courseId: string;
  department: string;
  className?: string;
  aspectRatio?: "16:9" | "4:3" | "1:1";
}

export default function CourseThumbnail({
  courseId,
  department,
  className = "",
  aspectRatio = "16:9"
}: CourseThumbnailProps) {
  const prefix = (courseId || "").split("-")[0].toLowerCase();
  
  // Choose category layout based on prefix
  let category: "tech" | "math" | "law" | "med" | "humanities" = "humanities";
  if (["cs", "ai", "ml", "sec", "se", "cc", "blk", "dsc"].includes(prefix)) {
    category = "tech";
  } else if (["sta", "mth", "fin", "eco", "bus"].includes(prefix)) {
    category = "math";
  } else if (["law", "pol", "his"].includes(prefix)) {
    category = "law";
  } else if (["med", "bio", "chm", "psy"].includes(prefix)) {
    category = "med";
  }

  // Set aspect ratio class
  const aspectClass = 
    aspectRatio === "4:3" ? "aspect-4/3" :
    aspectRatio === "1:1" ? "aspect-square" :
    "aspect-video";

  return (
    <div className={`relative overflow-hidden w-full bg-[#040D1A] ${aspectClass} ${className} group/thumb`}>
      {/* Background Gradients & Subtle Noise Grid Overlay */}
      <div className="absolute inset-0 select-none pointer-events-none z-0">
        {/* Department-driven rich dark background colors */}
        {category === "tech" && (
          <div className="absolute inset-0 bg-gradient-to-tr from-[#010712] via-[#0D1F3A] to-[#040D1A]" />
        )}
        {category === "math" && (
          <div className="absolute inset-0 bg-gradient-to-tr from-[#010d06] via-[#0B2516] to-[#02140A]" />
        )}
        {category === "law" && (
          <div className="absolute inset-0 bg-gradient-to-tr from-[#120106] via-[#2F0B15] to-[#120002]" />
        )}
        {category === "med" && (
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0b0114] via-[#210B30] to-[#08010E]" />
        )}
        {category === "humanities" && (
          <div className="absolute inset-0 bg-gradient-to-tr from-[#020912] via-[#142338] to-[#09111c]" />
        )}

        {/* Technical Coordinate Matrix overlay */}
        <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(rgba(201,162,39,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(201,162,39,0.15)_1px,transparent_1px)] bg-[size:16px_16px]" />
        
        {/* Ambient golden circular lens flares */}
        <div className="absolute top-1/4 left-1/3 w-32 h-32 rounded-full bg-[#C9A227]/10 blur-2xl transform -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 rounded-full bg-[#F5DF9E]/5 blur-xl transform translate-x-1/2 translate-y-1/2" />
      </div>

      {/* Exquisite SVG Artistic Geometry */}
      <svg
        className="absolute inset-0 w-full h-full z-10 p-6 select-none pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 400 225"
        fill="none"
      >
        <defs>
          <linearGradient id="thumb-gold-metallic" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5DF9E" />
            <stop offset="40%" stopColor="#C9A227" />
            <stop offset="70%" stopColor="#B38E1E" />
            <stop offset="100%" stopColor="#8A6B11" />
          </linearGradient>
          <linearGradient id="thumb-gold-subtle" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C9A227" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#8A6B11" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. TECH ARCHITECTURE SVG */}
        {category === "tech" && (
          <g>
            {/* Hexagonal Core Grid */}
            <path
              d="M 200,60 L 260,95 L 260,165 L 200,200 L 140,165 L 140,95 Z"
              stroke="url(#thumb-gold-metallic)"
              strokeWidth="1"
              strokeDasharray="4 4"
              className="opacity-40"
            />
            <path
              d="M 200,75 L 247,102 L 247,157 L 200,185 L 153,157 L 153,102 Z"
              stroke="url(#thumb-gold-metallic)"
              strokeWidth="1.5"
              className="opacity-60"
            />
            
            {/* Intersecting data bus paths */}
            <line x1="200" y1="20" x2="200" y2="75" stroke="url(#thumb-gold-metallic)" strokeWidth="0.75" />
            <line x1="140" y1="95" x2="60" y2="95" stroke="url(#thumb-gold-metallic)" strokeWidth="0.75" />
            <line x1="260" y1="95" x2="340" y2="95" stroke="url(#thumb-gold-metallic)" strokeWidth="0.75" />
            <line x1="140" y1="165" x2="80" y2="210" stroke="url(#thumb-gold-metallic)" strokeWidth="0.75" />
            <line x1="260" y1="165" x2="320" y2="210" stroke="url(#thumb-gold-metallic)" strokeWidth="0.75" />

            {/* Glowing lattice nodes */}
            <circle cx="200" cy="75" r="3" fill="#F5DF9E" className="animate-pulse" />
            <circle cx="247" cy="102" r="2.5" fill="#C9A227" />
            <circle cx="247" cy="157" r="2.5" fill="#C9A227" />
            <circle cx="200" cy="185" r="3.5" fill="#F5DF9E" />
            <circle cx="153" cy="157" r="2.5" fill="#C9A227" />
            <circle cx="153" cy="102" r="2.5" fill="#C9A227" />

            {/* Minor tech accent specs */}
            <text x="50" y="40" className="fill-[#C9A227]/30 font-mono text-[6px] tracking-widest uppercase">SYS_LOG: STATUS_CONVERGED</text>
            <text x="310" y="195" className="fill-[#C9A227]/30 font-mono text-[6px] tracking-widest uppercase">CLK_REF: {courseId}</text>
          </g>
        )}

        {/* 2. MATHEMATICS / STATISTICS SVG */}
        {category === "math" && (
          <g>
            {/* Elegant Sine / Cosine Wave Interference Patterns */}
            <path
              d="M 20,112.5 C 100,50 140,175 200,112.5 C 260,50 300,175 380,112.5"
              stroke="url(#thumb-gold-metallic)"
              strokeWidth="2"
              className="opacity-80"
            />
            <path
              d="M 20,112.5 C 80,150 120,40 200,112.5 C 280,185 320,40 380,112.5"
              stroke="url(#thumb-gold-subtle)"
              strokeWidth="1"
              strokeDasharray="2 2"
              className="opacity-40"
            />
            
            {/* Elegant Golden Spiral Curve (Fibonacci representation) */}
            <path
              d="M 200,112.5 A 10,10 0 0,1 210,122.5 A 20,20 0 0,1 190,142.5 A 40,40 0 0,1 150,102.5 A 80,80 0 0,1 230,22.5"
              stroke="url(#thumb-gold-metallic)"
              strokeWidth="1.2"
              strokeLinecap="round"
              className="opacity-50"
            />

            {/* Coordinate grid accents */}
            <line x1="200" y1="15" x2="200" y2="210" stroke="rgba(201,162,39,0.15)" strokeWidth="0.5" />
            <line x1="15" y1="112.5" x2="385" y2="112.5" stroke="rgba(201,162,39,0.15)" strokeWidth="0.5" />

            {/* Mathematical annotations */}
            <text x="210" y="35" className="fill-[#C9A227]/40 font-serif italic text-[9px] font-semibold">f(x) = ∫ E(x) dW_t</text>
            <text x="30" y="195" className="fill-[#C9A227]/30 font-mono text-[6px] tracking-wider uppercase">COORDINATES: σ → ∞</text>
          </g>
        )}

        {/* 3. LAW / POLICY SVG */}
        {category === "law" && (
          <g>
            {/* Symmetrical Pillars Pediment Frame */}
            <path
              d="M 120,70 L 200,45 L 280,70 Z"
              fill="url(#thumb-gold-subtle)"
              stroke="url(#thumb-gold-metallic)"
              strokeWidth="1.5"
            />
            {/* Architrave line */}
            <line x1="110" y1="75" x2="290" y2="75" stroke="url(#thumb-gold-metallic)" strokeWidth="2.5" />
            
            {/* Pillars columns in 4 vertical rods */}
            <line x1="140" y1="75" x2="140" y2="160" stroke="url(#thumb-gold-metallic)" strokeWidth="1.5" strokeDasharray="30 4 30" />
            <line x1="180" y1="75" x2="180" y2="160" stroke="url(#thumb-gold-metallic)" strokeWidth="1.5" strokeDasharray="30 4 30" />
            <line x1="220" y1="75" x2="220" y2="160" stroke="url(#thumb-gold-metallic)" strokeWidth="1.5" strokeDasharray="30 4 30" />
            <line x1="260" y1="75" x2="260" y2="160" stroke="url(#thumb-gold-metallic)" strokeWidth="1.5" strokeDasharray="30 4 30" />
            
            {/* Foundation base podium */}
            <path d="M 110,160 H 290 V 170 H 110 Z" fill="url(#thumb-gold-subtle)" stroke="url(#thumb-gold-metallic)" strokeWidth="1.5" />
            <line x1="100" y1="174" x2="300" y2="174" stroke="url(#thumb-gold-metallic)" strokeWidth="2" />

            {/* Latin policy accent */}
            <text x="200" y="195" textAnchor="middle" className="fill-[#C9A227]/50 font-serif italic text-[8px] tracking-widest uppercase">LEX ET SCIENTIA VERITAS</text>
            <text x="320" y="35" className="fill-[#C9A227]/30 font-mono text-[5px] tracking-widest uppercase">CODEX: {courseId}</text>
          </g>
        )}

        {/* 4. CLINICAL MEDICINE & ONCOLOGY SVG */}
        {category === "med" && (
          <g>
            {/* Dynamic Gold Double-Helix loop */}
            <path
              d="M 50,112.5 C 100,50 120,175 170,112.5 C 220,50 240,175 290,112.5 C 340,50 350,112.5 370,112.5"
              stroke="url(#thumb-gold-metallic)"
              strokeWidth="2"
              className="opacity-80"
            />
            <path
              d="M 50,112.5 C 100,175 120,50 170,112.5 C 220,175 240,50 290,112.5 C 340,175 350,112.5 370,112.5"
              stroke="#F5DF9E"
              strokeWidth="1"
              className="opacity-50"
            />
            
            {/* Helix ladder rungs bonding lines */}
            <line x1="110" y1="85" x2="110" y2="140" stroke="url(#thumb-gold-metallic)" strokeWidth="0.75" strokeDasharray="2 3" />
            <line x1="170" y1="112.5" x2="170" y2="112.5" stroke="url(#thumb-gold-subtle)" strokeWidth="2" />
            <line x1="230" y1="85" x2="230" y2="140" stroke="url(#thumb-gold-metallic)" strokeWidth="0.75" strokeDasharray="2 3" />
            
            {/* Nucleotide gene sequence codes */}
            <circle cx="110" cy="81" r="3.5" fill="#F5DF9E" />
            <circle cx="110" cy="144" r="3" fill="#C9A227" />
            <circle cx="230" cy="81" r="3" fill="#C9A227" />
            <circle cx="230" cy="144" r="3.5" fill="#F5DF9E" />

            {/* Cellular organic geometry circle */}
            <circle cx="320" cy="70" r="16" stroke="rgba(201,162,39,0.25)" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="320" cy="70" r="12" stroke="url(#thumb-gold-metallic)" strokeWidth="0.75" />
            <circle cx="316" cy="66" r="1.5" fill="#F5DF9E" />
            <circle cx="324" cy="74" r="2" fill="#F5DF9E" />

            {/* Protein identifier tags */}
            <text x="320" y="105" textAnchor="middle" className="fill-[#C9A227]/40 font-mono text-[6px] tracking-wider font-semibold">STRUCTURE: p53_MAPK</text>
          </g>
        )}

        {/* 5. GENERAL HUMANITIES LOBBY SVG */}
        {category === "humanities" && (
          <g>
            {/* Dynamic Star Constellation Design with Concentric Rings */}
            <circle cx="200" cy="112.5" r="70" stroke="url(#thumb-gold-subtle)" strokeWidth="0.5" />
            <circle cx="200" cy="112.5" r="45" stroke="url(#thumb-gold-metallic)" strokeWidth="0.75" strokeDasharray="6 4" className="opacity-60" />
            <circle cx="200" cy="112.5" r="20" stroke="url(#thumb-gold-metallic)" strokeWidth="0.5" />

            {/* Radiating Compass Lines */}
            <line x1="200" y1="20" x2="200" y2="205" stroke="rgba(201,162,39,0.2)" strokeWidth="0.75" />
            <line x1="100" y1="112.5" x2="300" y2="112.5" stroke="rgba(201,162,39,0.2)" strokeWidth="0.75" />
            
            {/* Golden Star vertices */}
            <polygon
              points="200,65 204,90 225,90 208,103 214,125 200,112 186,125 192,103 175,90 196,90"
              fill="url(#thumb-gold-metallic)"
              className="opacity-70"
            />

            {/* Subtle bento-compartments framing lines */}
            <path d="M 30,30 L 30,195 L 370,195 L 370,30 Z" stroke="rgba(201,162,39,0.1)" strokeWidth="1" />

            {/* Foundation mark */}
            <text x="200" y="200" textAnchor="middle" className="fill-[#C9A227]/50 font-serif text-[7.5px] tracking-[4px] uppercase font-semibold">VERIDIEN EST. 1874</text>
          </g>
        )}
      </svg>

      {/* Floating Glassmorphic Monogram Tag overlay (Bottom Left) */}
      <div className="absolute bottom-4 left-4 z-20 bg-[#0B1F3A]/60 backdrop-blur-md px-3 py-1.5 rounded-sm border border-white/10 select-none shadow-md">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-[#C9A227] animate-pulse" />
          <span className="font-mono text-[9px] text-[#F5DF9E] font-extrabold uppercase tracking-widest">
            {courseId}
          </span>
          <span className="text-white/40 text-[9px] font-sans">|</span>
          <span className="font-sans text-[8px] text-gray-300 font-semibold tracking-wider truncate max-w-[120px] uppercase">
            {(department || "Core").replace(" & Engineering", "").replace(" & Statistics", "")}
          </span>
        </div>
      </div>

      {/* Luxury Golden Edge Framing line on Hover */}
      <div className="absolute inset-0 border border-transparent group-hover/thumb:border-[#C9A227]/50 transition-all duration-300 pointer-events-none z-30" />
    </div>
  );
}
