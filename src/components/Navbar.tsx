/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { BookOpen, User, Bell, LogOut, ShieldAlert, FileCheck, Landmark } from "lucide-react";
import { storage, subscribeToDBUpdates } from "../lib/storage";

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onOpenAuth: () => void;
}

export default function Navbar({ currentView, onNavigate, onOpenAuth }: NavbarProps) {
  const [currentUser, setCurrentUser] = useState(storage.getCurrentUser());
  const [notifications, setNotifications] = useState(storage.getNotifications());
  const [showBellDropdown, setShowBellDropdown] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToDBUpdates(() => {
      setCurrentUser(storage.getCurrentUser());
      setNotifications(storage.getNotifications());
    });
    return unsubscribe;
  }, []);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleMarkRead = () => {
    storage.markNotificationsRead();
    setShowBellDropdown(false);
  };

  const handleLogout = () => {
    storage.logout();
    onNavigate("home");
  };

  return (
    <nav id="app-navbar" className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate("home")}>
            <div className="flex items-center gap-3">
              <div className="bg-[#0B1F3A] text-[#C9A227] p-2.5 rounded-sm shadow-xs border border-[#C9A227]/20">
                <Landmark size={22} className="stroke-[1.5]" />
              </div>
              <div>
                <span className="font-serif text-lg tracking-widest text-[#0B1F3A] font-semibold block uppercase">
                  Veridian
                </span>
                <span className="font-sans text-[10px] tracking-widest text-gray-400 block uppercase font-medium">
                  University
                </span>
              </div>
            </div>
          </div>

          {/* Nav Items */}
          <div className="hidden md:flex items-center space-x-10">
            <button
              id="nav-home"
              onClick={() => onNavigate("home")}
              className={`font-sans text-xs tracking-widest uppercase font-medium transition-colors cursor-pointer ${
                currentView === "home" ? "text-[#C9A227] font-semibold" : "text-gray-500 hover:text-[#0B1F3A]"
              }`}
            >
              Overview
            </button>
            <button
              id="nav-catalog"
              onClick={() => onNavigate("catalog")}
              className={`font-sans text-xs tracking-widest uppercase font-medium transition-colors cursor-pointer ${
                currentView === "catalog" ? "text-[#C9A227] font-semibold" : "text-gray-500 hover:text-[#0B1F3A]"
              }`}
            >
              Academic Catalog
            </button>
            
            <button
              id="nav-verify"
              onClick={() => onNavigate("verify-portal")}
              className={`flex items-center gap-1 font-sans text-xs tracking-widest uppercase font-medium transition-colors cursor-pointer ${
                currentView === "verify-portal" ? "text-[#C9A227] font-semibold" : "text-gray-500 hover:text-[#0b1f3a]"
              }`}
            >
              <FileCheck size={14} className="text-[#C9A227]" />
              Verify Credentials
            </button>
          </div>

          {/* User Controls */}
          <div className="flex items-center space-x-6">
            
            {currentUser && (
              <div className="relative">
                <button
                  id="navbar-bell-btn"
                  onClick={() => setShowBellDropdown(!showBellDropdown)}
                  className="p-2 text-gray-400 hover:text-[#0B1F3A] transition-colors relative cursor-pointer"
                >
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 block h-2.5 w-2.5 rounded-full bg-[#C9A227] ring-2 ring-white" />
                  )}
                </button>

                {showBellDropdown && (
                  <div className="absolute right-0 mt-3 w-80 bg-white border border-gray-100 shadow-xl rounded-sm py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-50 flex justify-between items-center bg-[#0B1F3A]/5">
                      <span className="font-sans text-xs uppercase tracking-wider font-semibold text-[#0B1F3A]">Notifications</span>
                      {unreadCount > 0 && (
                        <button onClick={handleMarkRead} className="font-sans text-[10px] text-[#C9A227] hover:underline cursor-pointer">
                          Mark all as read
                        </button>
                      )}
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <p className="p-4 text-center text-xs text-gray-400">No recent announcements</p>
                      ) : (
                        notifications.map(n => (
                          <div key={n.id} className={`p-4 border-b border-gray-50 text-xs transition-colors ${!n.isRead ? 'bg-[#C9A227]/5' : ''}`}>
                            <p className="font-semibold text-[#0B1F3A]">{n.title}</p>
                            <p className="text-gray-500 mt-1">{n.message}</p>
                            <span className="text-[10px] text-gray-300 mt-2 block">{new Date(n.date).toLocaleDateString()}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {currentUser ? (
              <div className="flex items-center space-x-5">
                <button
                  id="navbar-dashboard-btn"
                  onClick={() => onNavigate(currentUser.isAdmin ? "admin-panel" : "dashboard")}
                  className={`flex items-center gap-1.5 font-sans text-xs tracking-widest uppercase font-medium cursor-pointer py-2 px-3 border border-gray-200 transition-colors ${
                    currentView === "dashboard" || currentView === "admin-panel"
                      ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                      : "hover:bg-gray-50 hover:text-[#0B1F3A]"
                  }`}
                >
                  <User size={13} />
                  <span>{currentUser.isAdmin ? "Provost Panel" : "My Academy"}</span>
                </button>

                <button
                  id="navbar-logout-btn"
                  onClick={handleLogout}
                  title="Logout"
                  className="p-2 text-gray-400 hover:text-[#0B1F3A] transition-colors cursor-pointer"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <button
                id="navbar-login-btn"
                onClick={onOpenAuth}
                className="bg-[#0B1F3A] text-white border border-[#0B1F3A] hover:bg-transparent hover:text-[#0B1F3A] transition-all px-5 py-2.5 text-xs font-sans font-medium tracking-widest uppercase rounded-xs cursor-pointer"
              >
                Enrollment Registration
              </button>
            )}

          </div>

        </div>
      </div>
    </nav>
  );
}
