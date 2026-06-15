/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface LogoProps {
  size?: number;
  showText?: boolean;
  variant?: "light" | "dark" | "gold";
  className?: string;
  horizontal?: boolean;
}

export default function Logo({
  size = 44,
  showText = false,
  variant = "gold",
  className = "",
  horizontal = true
}: LogoProps) {
  // Branding Colors matching official brand guidelines
  const isDark = variant === "dark";
  const textColor = isDark ? "text-white" : "text-[#0B1F3A]";
  const subColor = isDark ? "text-gray-350" : "text-gray-400";

  return (
    <div className={`flex ${horizontal ? "flex-row items-center gap-3" : "flex-col items-center text-center gap-4"} ${className}`}>
      {/* Double-Stripe Serif V-Logo */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 select-none drop-shadow-xs"
        id="official-veridien-logo-svg"
      >
        <defs>
          <linearGradient id="veridien-gold-metallic" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5DF9E" />
            <stop offset="40%" stopColor="#C9A227" />
            <stop offset="70%" stopColor="#B38E1E" />
            <stop offset="100%" stopColor="#8A6B11" />
          </linearGradient>
        </defs>

        <g fill="url(#veridien-gold-metallic)">
          {/* Left Serif Slab Head */}
          <path d="M 12 18 H 40 V 22 H 12 Z" />
          {/* Right Serif Slab Head */}
          <path d="M 60 18 H 88 V 22 H 60 Z" />
          
          {/* Left Stem - Left Diagonal Stripe */}
          <path d="M 16 22 L 43 80 H 48 L 21 22 Z" />
          {/* Left Stem - Right Diagonal Stripe (Parallel Split) */}
          <path d="M 31 22 L 49 60 H 53 L 36 22 Z" />
          
          {/* Right Stem - Right Diagonal Stripe */}
          <path d="M 84 22 L 57 80 H 52 L 79 22 Z" />
          {/* Right Stem - Left Diagonal Stripe (Parallel Split) */}
          <path d="M 69 22 L 51 60 H 47 L 64 22 Z" />
          
          {/* Bottom Slab/Point Connection */}
          <path d="M 40 80 H 60 L 50 94 Z" />
        </g>
      </svg>

      {showText && (
        <div className={horizontal ? "text-left" : "text-center"}>
          <span 
            className={`font-serif tracking-widest font-semibold block uppercase ${
              horizontal ? "text-base lg:text-lg" : "text-2xl"
            } ${textColor}`}
          >
            Veridien
          </span>
          <span 
            className={`font-sans tracking-widest block uppercase font-bold ${
              horizontal ? "text-[9px] lg:text-[10px]" : "text-xs mt-1"
            } ${horizontal ? "text-gray-400" : "text-[#C9A227]"}`}
          >
            University
          </span>
          {!horizontal && (
            <span className="font-serif text-[9px] tracking-widest text-gray-400 block uppercase mt-2">
              Founded 1874
            </span>
          )}
        </div>
      )}
    </div>
  );
}
