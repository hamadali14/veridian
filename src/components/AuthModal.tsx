/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { X, ArrowRight, ShieldCheck, Lock, Landmark } from "lucide-react";
import { storage, hashPassword } from "../lib/storage";
import Logo from "./Logo";

interface AuthModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function AuthModal({ onClose, onSuccess }: AuthModalProps) {
  const [isLoginView, setIsLoginView] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState("");

  // 2FA challenge flow
  const [showTwoFactorChallenge, setShowTwoFactorChallenge] = useState(false);
  const [twoFactorCode, setTwoFactorCode] = useState("");
  const [pendingLoginEmail, setPendingLoginEmail] = useState("");

  const interestsList = [
    "Computer Science",
    "Artificial Intelligence",
    "Mathematics",
    "Statistics",
    "Economics",
    "Law",
    "Medicine"
  ];

  const handleInterestToggle = (item: string) => {
    if (selectedInterests.includes(item)) {
      setSelectedInterests(selectedInterests.filter(i => i !== item));
    } else {
      setSelectedInterests([...selectedInterests, item]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (isLoginView) {
      if (!email.trim() || !password.trim()) {
        setErrorMsg("Email address and password are required.");
        return;
      }

      const db = storage.getDB();
      const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
      if (!user) {
        setErrorMsg("No matching student credential verified.");
        return;
      }

      // Check password matches
      if (user.passwordHash && user.passwordHash !== hashPassword(password.trim())) {
        setErrorMsg("Incorrect secret credential password.");
        return;
      }

      // Check if 2FA enabled
      if (user.isTwoFactorEnabled) {
        setPendingLoginEmail(user.email);
        setShowTwoFactorChallenge(true);
        return;
      }

      // Login directly
      storage.login(email.trim(), password.trim());
      onSuccess();
    } else {
      // Register
      if (!name.trim() || !email.trim() || !bio.trim() || !password.trim()) {
        setErrorMsg("All information parameters and password are required.");
        return;
      }

      const res = storage.register(name.trim(), email.trim(), bio.trim(), selectedInterests, password.trim());
      if (res.success) {
        onSuccess();
      } else {
        setErrorMsg(res.error || "Registration rejected.");
      }
    }
  };

  const handle2FASubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    
    const db = storage.getDB();
    const user = db.users.find(u => u.email === pendingLoginEmail);
    if (user && user.twoFactorSecret === twoFactorCode.trim()) {
      storage.login(pendingLoginEmail);
      onSuccess();
    } else {
      setErrorMsg("Invalid 2FA challenge code context.");
    }
  };

  return (
    <div id="auth-modal-screen" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <div className="bg-white border border-gray-200 max-w-lg w-full rounded-sm shadow-2xl p-8 relative space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-black cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* 2FA CHALLENGE RENDER OVERRIDE */}
        {showTwoFactorChallenge ? (
          <form onSubmit={handle2FASubmit} className="space-y-6">
            <div className="text-center space-y-2">
              <div className="flex justify-center text-[#C9A227]">
                <Lock size={36} className="stroke-[1.3]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#0B1F3A]">Two-Factor security Challenge</h3>
              <p className="text-xs text-gray-400 font-light max-w-sm mx-auto leading-relaxed">
                Enter your 2FA cryptographic passcode to decode educational credentials.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-50 text-red-600 rounded-xs text-xs font-semibold">
                ⚠️ {errorMsg}
              </div>
            )}

            <div>
              <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-2">My 2FA Secret Key</label>
              <input
                id="challenge-2fa-input"
                type="text"
                placeholder="e.g. VERI-7105-ZKP"
                value={twoFactorCode}
                onChange={(e) => setTwoFactorCode(e.target.value)}
                className="w-full bg-white border border-gray-200 px-3 py-3 text-xs text-center font-mono focus:outline-hidden"
              />
            </div>

            <button
              id="challenge-2fa-submit"
              type="submit"
              className="w-full bg-[#0B1F3A] hover:bg-[#0b1f3a]/90 text-[#C9A227] font-semibold text-xs tracking-widest uppercase py-4 cursor-pointer"
            >
              Verify & Enter Academy
            </button>
          </form>
        ) : (
          /* STANDARD LOGIN AND REGISTRATION VIEW */
          <div className="space-y-6">
            
            {/* Logo */}
            <div className="flex flex-col items-center justify-center text-center pb-2">
              <Logo size={48} showText={true} horizontal={false} variant="gold" />
            </div>

            {/* View Switch */}
            <div className="flex border-b border-gray-100 text-center text-xs text-gray-450 select-none">
              <button
                id="auth-view-login-btn"
                onClick={() => { setIsLoginView(true); setErrorMsg(""); setPassword(""); }}
                className={`w-1/2 pb-3 cursor-pointer transition-colors uppercase tracking-widest font-semibold ${
                  isLoginView ? "border-[#C9A227] border-b-2 text-[#0B1F3A]" : "text-gray-400 hover:text-black"
                }`}
              >
                Sign In
              </button>
              <button
                id="auth-view-register-btn"
                onClick={() => { setIsLoginView(false); setErrorMsg(""); setPassword(""); }}
                className={`w-1/2 pb-3 cursor-pointer transition-colors uppercase tracking-widest font-semibold ${
                  !isLoginView ? "border-[#C9A227] border-b-2 text-[#0B1F3A]" : "text-gray-400 hover:text-black"
                }`}
              >
                Scholar Registration
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-50 text-red-600 rounded-xs text-xs font-semibold">
                ⚠️ {errorMsg}
              </div>
            )}

            {/* Core Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* Only for Registration */}
              {!isLoginView && (
                <>
                  <div>
                    <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-1.5">Scholar Name</label>
                    <input
                      id="auth-name-input"
                      type="text"
                      placeholder="e.g. Elena Lindqvist"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white border border-gray-200 px-3 py-2.5 text-xs text-gray-700 placeholder-gray-300 focus:outline-hidden focus:border-[#C9A227]"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-1.5">Biography summary</label>
                    <textarea
                      id="auth-bio-input"
                      rows={2}
                      placeholder="Undergraduate researcher focusing on Distributed Fabrics..."
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full bg-white border border-gray-200 px-3 py-2 text-xs text-gray-700 placeholder-gray-300 focus:outline-hidden"
                    />
                  </div>
                </>
              )}

              {/* Email (Applicable to both) */}
              <div>
                <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-1.5">Academy Email Address</label>
                <input
                  id="auth-email-input"
                  type="email"
                  placeholder="student@veridien.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-gray-200 px-3 py-2.5 text-xs text-gray-700 placeholder-gray-300 focus:outline-hidden focus:border-[#C9A227]"
                />
              </div>

              {/* Password (Applicable to both) */}
              <div>
                <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-1.5">Institutional Access Password</label>
                <input
                  id="auth-password-input"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white border border-gray-200 px-3 py-2.5 text-xs text-gray-700 placeholder-gray-300 focus:outline-hidden focus:border-[#C9A227]"
                />
              </div>

              {/* Only for Registration - Interests selecting */}
              {!isLoginView && (
                <div className="space-y-2">
                  <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold">Research Subjects interests</label>
                  <div className="flex flex-wrap gap-1.5 pt-1 text-[9px] font-mono uppercase">
                    {interestsList.map((interest) => {
                      const isCh = selectedInterests.includes(interest);
                      return (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => handleInterestToggle(interest)}
                          className={`px-2.5 py-1 border transition-colors cursor-pointer select-none ${
                            isCh ? "bg-[#0B1F3A] text-white border-[#0B1F3A]" : "bg-white text-gray-400 border-gray-200"
                          }`}
                        >
                          {interest}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <button
                id="auth-submit-btn"
                type="submit"
                className="w-full bg-[#0B1F3A] hover:bg-[#0b1f3a]/90 text-[#C9A227] font-semibold text-xs tracking-widest uppercase py-4 cursor-pointer mt-6 flex items-center justify-center gap-2 border border-[#C9A227]/20 shadow-xs"
              >
                <span>{isLoginView ? "Log In" : "Register Credentials"}</span>
                <ArrowRight size={13} />
              </button>

            </form>

            <span className="text-[10px] text-center text-gray-300 block font-light leading-relaxed select-none">
              By connecting, you authorize Veridien University to audit, generate, and cryptographically log and verify educational achievements in our registry.
            </span>

          </div>
        )}

      </div>
    </div>
  );
}
