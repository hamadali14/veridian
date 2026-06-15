/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Catalog from "./components/Catalog";
import CourseDetail from "./components/CourseDetail";
import Dashboard from "./components/Dashboard";
import AdminPanel from "./components/AdminPanel";
import VerifyPortal from "./components/VerifyPortal";
import AuthModal from "./components/AuthModal";
import { storage, subscribeToDBUpdates } from "./lib/storage";

export default function App() {
  // Navigation Routing State System
  // Views: "home" | "catalog" | "course-detail" | "dashboard" | "admin-panel" | "verify-portal"
  const [currentView, setCurrentView] = useState<string>("home");
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  
  // Modals
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState(storage.getCurrentUser());

  // Listen to deep localStorage updates
  useEffect(() => {
    const unsubscribe = subscribeToDBUpdates(() => {
      setCurrentUser(storage.getCurrentUser());
    });
    return unsubscribe;
  }, []);

  // Handle high-fidelity routing transitions
  const handleNavigate = (view: string, id?: string) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    // Quick parse of verify-portal queries
    if (view.startsWith("verify-portal")) {
      // Extract queries parameters if applicable
      const parts = view.split("?id=");
      if (parts.length > 1) {
        // Force state parameters adjustments
        const targetId = decodeURIComponent(parts[1]);
        setCurrentView("verify-portal");
        // We will append to window query history safely without page reloads
        window.history.pushState({}, "", `?id=${encodeURIComponent(targetId)}`);
        return;
      }
      setCurrentView("verify-portal");
      return;
    }

    setCurrentView(view);
    if (id) {
      setActiveCourseId(id);
    }
  };

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    const userNow = storage.getCurrentUser();
    if (userNow) {
      if (userNow.isAdmin) {
        handleNavigate("admin-panel");
      } else {
        handleNavigate("dashboard");
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFDFB] text-gray-900 selection:bg-[#C9A227] selection:text-[#0B1F3A]">
      
      {/* 1. BRANDED NAVIGATION */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenAuth={() => setShowAuthModal(true)}
      />

      {/* 2. DYNAMIC VIEW CARRIER */}
      <main className="flex-grow">
        {currentView === "home" && (
          <Home
            onNavigate={handleNavigate}
            onOpenAuth={() => setShowAuthModal(true)}
          />
        )}

        {currentView === "catalog" && (
          <Catalog
            onNavigate={handleNavigate}
          />
        )}

        {currentView === "course-detail" && (
          <CourseDetail
            courseId={activeCourseId || "cs-501"}
            onNavigate={handleNavigate}
            onOpenAuth={() => setShowAuthModal(true)}
          />
        )}

        {currentView === "dashboard" && (
          <Dashboard
            onNavigate={handleNavigate}
          />
        )}

        {currentView === "admin-panel" && (
          <AdminPanel />
        )}

        {currentView === "verify-portal" && (
          <VerifyPortal />
        )}
      </main>

      {/* 3. ELEGANT FOOTER */}
      <Footer onNavigate={handleNavigate} />

      {/* 4. MODALS OVERLAYS */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
        />
      )}

    </div>
  );
}
