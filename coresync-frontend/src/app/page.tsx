'use client';

import React, { useState } from 'react';
import { useAuth, Role } from '../context/AuthContext';
import { LandingPage } from '../components/LandingPage';
import { Sidebar } from '../components/Sidebar';
import { AiChat } from '../components/AiChat';
import { DashboardView } from '../components/DashboardView';
import { CalendarView } from '../components/CalendarView';
import { AttendanceView } from '../components/AttendanceView';
import { EmployeesView } from '../components/EmployeesView';
import { ProjectsView } from '../components/ProjectsView';
import { PerformanceView } from '../components/PerformanceView';
import { ReportsView } from '../components/ReportsView';
import { IncidentView } from '../components/IncidentView';
import { LogOut, Sun, Bell, Settings, Sparkles, HelpCircle, Lock, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const { currentUser, loginUser, currentRole } = useAuth();
  
  // View states
  const [showPlatform, setShowPlatform] = useState(false); // false = landing page
  const [authScreen, setAuthScreen] = useState<'login' | 'signup' | 'forgot'>('login');
  
  // Dashboard states
  const [activeTab, setActiveTab] = useState('dashboard');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');

  // Notifications bell simulation
  const [showNotifications, setShowNotifications] = useState(false);
  const mockNotifications = [
    { title: 'Task Review Due', desc: 'Gantt chart refactor requires manager approval.', date: '10 mins ago' },
    { title: 'Leave Application Filed', desc: 'Chloe Chen requested Sick Leave for June 10.', date: '1 hour ago' },
    { title: 'Achievement Unlocked', desc: 'Chloe Chen won the Top Performer badge!', date: '3 hours ago' },
  ];

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;

    const success = loginUser(emailInput);
    if (success) {
      // Direct into platform
      setShowPlatform(true);
    } else {
      alert('Email not recognized. For sandbox review, use ceo/manager/employee emails e.g., sophia@coresync.com, david@coresync.com, chloe@coresync.com');
    }
  };

  // Switch tabs
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'calendar':
        return <CalendarView />;
      case 'attendance':
        return <AttendanceView />;
      case 'employees':
        return <EmployeesView />;
      case 'projects':
        return <ProjectsView />;
      case 'tasks':
        return <ProjectsView />; // Shared component with Kanban/Tasks
      case 'performance':
        return <PerformanceView />;
      case 'reports':
        return <ReportsView />;
      case 'achievements':
        return <DashboardView />; // Fallback or summary
      case 'suggestions':
        return <IncidentView />;
      default:
        return <DashboardView />;
    }
  };

  // 1. Landing Page State
  if (!showPlatform && !currentUser) {
    return <LandingPage onStart={() => setShowPlatform(true)} />;
  }

  // 2. Authentication Portal State
  if (showPlatform && !currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-tr from-[#FAFAF5] via-[#E8F5E9] to-[#FAFAF5] flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white/60 backdrop-blur-md rounded-3xl p-8 border border-white shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="text-center space-y-2 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-sage flex items-center justify-center text-white font-extrabold mx-auto shadow-md">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <h2 className="text-2xl font-bold heading-outfit text-slate-800">Welcome to CoreSync</h2>
            <p className="text-xs text-slate-400">Secure Workforce Performance Ecosystem</p>
          </div>

          {/* Login Screen */}
          {authScreen === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" /> Corporate Email
                </label>
                <input
                  required
                  type="email"
                  placeholder="sophia@coresync.com, chloe@coresync.com..."
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage bg-white"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5" /> Secret Key
                  </label>
                  <button type="button" onClick={() => setAuthScreen('forgot')} className="text-[10px] text-sage-dark font-bold hover:underline">
                    Forgot Password?
                  </button>
                </div>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-sage hover:bg-sage-dark text-white font-bold text-xs py-3 rounded-2xl shadow-md cursor-pointer transition-colors mt-6"
              >
                Sign In
              </button>

              <div className="text-center pt-4 text-[10px] text-slate-400 font-semibold uppercase tracking-wide">
                New Hire?{' '}
                <button type="button" onClick={() => setAuthScreen('signup')} className="text-sage-dark font-extrabold hover:underline">
                  Sign Up Here
                </button>
              </div>
            </form>
          )}

          {/* Signup Screen */}
          {authScreen === 'signup' && (
            <form onSubmit={(e) => { e.preventDefault(); alert('For demo, please log in with standard email: sophia@coresync.com'); setAuthScreen('login'); }} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Full Name</label>
                <input required type="text" placeholder="John Doe" className="w-full text-xs border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none bg-white" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Corporate Email</label>
                <input required type="email" placeholder="john@coresync.com" className="w-full text-xs border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none bg-white" />
              </div>
              <button type="submit" className="w-full bg-sage hover:bg-sage-dark text-white font-bold text-xs py-3 rounded-2xl shadow-md mt-4">
                Register Profile
              </button>
              <div className="text-center pt-2 text-[10px] text-slate-400 font-semibold uppercase tracking-wide">
                Already registered?{' '}
                <button type="button" onClick={() => setAuthScreen('login')} className="text-sage-dark font-extrabold hover:underline">
                  Sign In
                </button>
              </div>
            </form>
          )}

          {/* Forgot Password */}
          {authScreen === 'forgot' && (
            <form onSubmit={(e) => { e.preventDefault(); alert('Reset OTP sent to inbox.'); setAuthScreen('login'); }} className="space-y-4">
              <p className="text-[11px] text-slate-500 text-center leading-relaxed">
                Provide your corporate email. We will dispatch an OTP verification link to reset access.
              </p>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Corporate Email</label>
                <input required type="email" placeholder="sophia@coresync.com" className="w-full text-xs border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none bg-white" />
              </div>
              <button type="submit" className="w-full bg-sage hover:bg-sage-dark text-white font-bold text-xs py-3 rounded-2xl shadow-md mt-4">
                Send Reset Link
              </button>
              <div className="text-center pt-2 text-[10px] text-slate-400 font-semibold uppercase tracking-wide">
                Return to{' '}
                <button type="button" onClick={() => setAuthScreen('login')} className="text-sage-dark font-extrabold hover:underline">
                  Sign In
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    );
  }

  // 3. Authenticated Dashboard Layout Shell
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#FAFAF5] to-[#E8F5E9]">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Navbar */}
        <header className="px-8 py-5 border-b border-sage-light/20 bg-white/20 backdrop-blur-md flex items-center justify-between sticky top-0 z-20">
          <div>
            <h2 className="text-base font-bold text-slate-800 heading-outfit capitalize leading-none">
              {activeTab === 'suggestions' ? 'Security & Incident Center' : `${activeTab.replace('_', ' ')} Workspace`}
            </h2>
            <span className="text-[9px] text-slate-400 font-semibold tracking-wide block mt-1 uppercase">
              CoreSync Intelligent Workforce Suite
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Quick stats indicator */}
            <div className="hidden md:flex items-center gap-1.5 bg-sage-light/25 border border-sage-light/40 px-3 py-1.5 rounded-full text-[10px] font-bold text-sage-dark">
              <Sparkles className="w-3.5 h-3.5" /> Portal Role: {currentRole}
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="w-9 h-9 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-500 hover:text-sage transition-all shadow-sm cursor-pointer"
              >
                <Bell className="w-4.5 h-4.5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent-peach"></span>
              </button>
              
              {/* Notifications Dropdown */}
              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    className="absolute right-0 mt-3.5 w-72 bg-white rounded-3xl p-4 shadow-xl border border-slate-100 flex flex-col gap-3 z-50 text-slate-800"
                  >
                    <h4 className="text-xs font-bold border-b border-slate-100 pb-2">Active Notifications</h4>
                    <div className="space-y-3">
                      {mockNotifications.map((n, i) => (
                        <div key={i} className="text-[10px] space-y-0.5 leading-normal">
                          <p className="font-bold text-slate-700">{n.title}</p>
                          <p className="text-slate-400">{n.desc}</p>
                          <span className="text-[8px] text-slate-300 block">{n.date}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Logout button */}
            <button
              onClick={() => window.location.reload()}
              className="w-9 h-9 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-500 hover:text-accent-coral transition-all shadow-sm cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-4.5 h-4.5" />
            </button>
          </div>
        </header>

        {/* Workspace content wrapper */}
        <main className="p-8 flex-1 max-w-7xl w-full mx-auto">
          {renderTabContent()}
        </main>
      </div>

      {/* Floating AI chatbot */}
      <AiChat />
    </div>
  );
}
