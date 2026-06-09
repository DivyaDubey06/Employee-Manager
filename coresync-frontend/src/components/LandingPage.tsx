'use client';

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Users, Calendar, Target, Award, ArrowRight, Bot, Cpu, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface LandingPageProps {
  onStart: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  // Live Counters State
  const [employeesCount, setEmployeesCount] = useState(13900);
  const [projectsCount, setProjectsCount] = useState(940);
  const [reviewsCount, setReviewsCount] = useState(3020);
  const [attendanceCount, setAttendanceCount] = useState(481900);

  // Animate live counters on mount
  useEffect(() => {
    const timer = setInterval(() => {
      setEmployeesCount(prev => prev + Math.floor(Math.random() * 3));
      setProjectsCount(prev => prev + (Math.random() > 0.8 ? 1 : 0));
      setReviewsCount(prev => prev + (Math.random() > 0.95 ? 1 : 0));
      setAttendanceCount(prev => prev + Math.floor(Math.random() * 5));
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const features = [
    { title: 'Intelligent RBAC Dashboards', desc: 'Custom portals mapped for CEO, Admin, HR, Manager, Team Lead, and Employees.', icon: Users },
    { title: 'Calendar & Scheduler', desc: 'A unified planner synced with leaves, tasks, birthdays, and deadlines.', icon: Calendar },
    { title: 'Attendance Analytics', desc: 'Real-time check-in, check-out, break-time telemetry, and monthly heatmaps.', icon: Target },
    { title: 'Advanced Performance Matrix', desc: '5-star reviews across 8 technical/soft skill vectors with historical growth trends.', icon: Award },
    { title: 'Core AI Co-Pilot', desc: 'An on-board chatbot answering policy guidelines, reviewing tasks, and suggesting improvements.', icon: Bot },
    { title: 'Cybercrime Anomaly Logging', desc: 'Securing employee directories with brute-force trackers and automated incident logging.', icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAFAF5] via-[#E8F5E9] to-[#FAFAF5]">
      {/* Navigation */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-sage-light/20 bg-white/40 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-sage flex items-center justify-center text-white font-bold">C</div>
          <span className="font-bold text-lg heading-outfit text-slate-800">CoreSync AI</span>
        </div>
        <button
          onClick={onStart}
          className="bg-sage text-white font-semibold text-xs px-5 py-2.5 rounded-xl hover:bg-sage-dark transition-colors shadow-md cursor-pointer"
        >
          Enter Platform
        </button>
      </header>

      {/* Hero Section */}
      <section className="px-6 py-20 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 bg-sage-light/30 border border-sage-light px-3.5 py-1.5 rounded-full">
            <Cpu className="w-4 h-4 text-sage-dark animate-spin" style={{ animationDuration: '6s' }} />
            <span className="text-[10px] font-bold uppercase tracking-wider text-sage-dark">Enterprise Ecosystem v2.0</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold heading-outfit leading-tight text-slate-800">
            Connecting People, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sage-dark to-forest-dark">Performance, Projects</span>, <br />
            and Corporate Growth.
          </h1>
          <p className="text-sm md:text-base text-slate-600 max-w-xl leading-relaxed">
            CoreSync AI is a premium SaaS Employee Performance & Management Ecosystem. Built with sage glassmorphism aesthetics, real-time analytics, automated hierarchy tracking, and on-board AI assist.
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={onStart}
              className="bg-sage text-white font-bold text-sm px-6 py-3 rounded-2xl hover:bg-sage-dark transition-colors shadow-lg cursor-pointer flex items-center gap-2 group"
            >
              Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a href="#features" className="text-slate-600 hover:text-sage text-sm font-semibold transition-colors">
              Learn More
            </a>
          </div>
        </div>

        {/* Visual Showcase Card */}
        <div className="flex-1 w-full max-w-md bg-white/50 backdrop-blur-md rounded-3xl p-6 border border-white shadow-2xl relative">
          <div className="absolute -top-4 -left-4 bg-accent-peach/80 border border-accent-peach rounded-2xl px-3.5 py-1.5 shadow-md flex items-center gap-1.5 text-xs font-bold text-slate-800">
            <Bot className="w-4 h-4 text-slate-700 animate-bounce" /> Core AI Ready
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 border-b border-sage-light/20 pb-4">
              <div className="w-10 h-10 rounded-full bg-slate-200 object-cover overflow-hidden">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250" alt="Sophia" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800 leading-none">Sophia Vance</p>
                <span className="text-[9px] text-sage-dark font-semibold">CEO Portal</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="bg-sage/10 p-3 rounded-2xl border border-sage/20 text-xs">
                <p className="font-semibold text-sage-dark">Today's Executive Dashboard Summary:</p>
                <p className="text-slate-600 mt-1">Active Projects: 98% in target scope. Anomaly log: 0 alerts active.</p>
              </div>
              <div className="flex gap-2">
                <div className="flex-1 bg-white p-3 rounded-2xl border border-slate-100 text-center shadow-sm">
                  <span className="text-lg font-extrabold text-slate-700 block">{employeesCount.toLocaleString()}</span>
                  <span className="text-[9px] text-slate-400 font-semibold uppercase">Employees</span>
                </div>
                <div className="flex-1 bg-white p-3 rounded-2xl border border-slate-100 text-center shadow-sm">
                  <span className="text-lg font-extrabold text-slate-700 block">{projectsCount.toLocaleString()}</span>
                  <span className="text-[9px] text-slate-400 font-semibold uppercase">Projects</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Stats Counters */}
      <section className="bg-sage/10 border-y border-sage-light/30 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-800 heading-outfit">{employeesCount.toLocaleString()}</h3>
            <p className="text-xs font-bold text-sage-dark uppercase tracking-wider mt-1">Employees Managed</p>
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-800 heading-outfit">{projectsCount.toLocaleString()}</h3>
            <p className="text-xs font-bold text-sage-dark uppercase tracking-wider mt-1">Active Projects</p>
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-800 heading-outfit">{reviewsCount.toLocaleString()}</h3>
            <p className="text-xs font-bold text-sage-dark uppercase tracking-wider mt-1">Performance Reviews</p>
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-800 heading-outfit">{attendanceCount.toLocaleString()}</h3>
            <p className="text-xs font-bold text-sage-dark uppercase tracking-wider mt-1">Attendance Records</p>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section id="features" className="px-6 py-20 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl font-bold heading-outfit text-slate-800">Engineered for Premium Workforce Intelligence</h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Move beyond static directories. Connect check-in schedules, tasks boards, goal achievement trends, and security checks under a single pastel design system.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div key={index} className="bg-white/60 hover:bg-white rounded-3xl p-6 border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 group">
                <div className="w-10 h-10 rounded-2xl bg-sage-light/20 flex items-center justify-center text-sage group-hover:bg-sage group-hover:text-white transition-all duration-300 shadow-inner">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-800 mt-4 heading-outfit">{feat.title}</h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* AI Bot Showcase Widget */}
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-sage to-forest-dark rounded-3xl p-8 md:p-12 text-white shadow-2xl flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-white/20 border border-white/30 px-3 py-1 rounded-full text-xs font-semibold">
              <Bot className="w-4 h-4" /> AI Assistant Co-Pilot
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold heading-outfit">Meet "Core" - Your HR Companion</h2>
            <p className="text-xs md:text-sm text-white/80 leading-relaxed max-w-lg">
              Empower employees to check leaf details, update task priorities, search project calendars, and receive direct performance enhancement reviews using conversational guidelines.
            </p>
          </div>
          <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden text-slate-800 border border-slate-100 flex flex-col h-[280px]">
            <div className="p-3 bg-slate-50 border-b border-slate-100 flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
              <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Core Assistant Workspace</span>
            </div>
            <div className="flex-1 p-4 text-xs space-y-3 overflow-y-auto">
              <div className="flex justify-end">
                <span className="bg-sage text-white p-2.5 rounded-2xl rounded-tr-none max-w-[80%] block leading-tight">What are our sick leave guidelines?</span>
              </div>
              <div className="flex justify-start">
                <span className="bg-slate-100 p-2.5 rounded-2xl rounded-tl-none max-w-[80%] block leading-normal text-slate-600 font-medium">
                  Hi Chloe! Under Section 4 of CoreSync HR Policy, employees get 10 Sick Leaves annually. You can submit medical docs via the Attendance panel.
                </span>
              </div>
            </div>
            <div className="p-2 border-t border-slate-50 bg-slate-50/50 flex gap-2">
              <input disabled type="text" placeholder="Ask Core..." className="flex-1 text-[10px] bg-white border border-slate-100 rounded-lg px-2 py-1.5 focus:outline-none" />
              <button disabled className="bg-sage text-white text-[10px] px-3 py-1.5 rounded-lg font-bold opacity-60">Send</button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="px-6 py-20 bg-white/40 border-y border-sage-light/10">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-lg mx-auto space-y-3">
            <h2 className="text-2xl font-bold heading-outfit text-slate-800">Clear Pricing, Scale Confidently</h2>
            <p className="text-xs text-slate-500">Choose a package matching your organizational matrix size.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-md flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-800">Team Starter</h3>
                <p className="text-2xl font-bold mt-2 text-slate-800">$49<span className="text-xs text-slate-400">/mo</span></p>
                <p className="text-xs text-slate-500 mt-2">Up to 25 team members with standard calendar and widgets.</p>
                <div className="space-y-2 mt-6">
                  {['Admin Dashboard', 'Basic Attendance check', 'Kanban task planner', 'Standard Email support'].map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                      <CheckCircle className="w-4 h-4 text-sage" /> {f}
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={onStart} className="w-full bg-slate-100 hover:bg-sage hover:text-white transition-all text-xs font-bold py-2.5 rounded-xl text-slate-700 mt-8 cursor-pointer">
                Start Trial
              </button>
            </div>
            
            <div className="bg-white rounded-3xl p-8 border-2 border-sage shadow-xl relative flex flex-col justify-between transform scale-105">
              <div className="absolute -top-3.5 right-6 bg-sage text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Popular</div>
              <div>
                <h3 className="text-base font-bold text-slate-800">Professional Scale</h3>
                <p className="text-2xl font-bold mt-2 text-slate-800">$189<span className="text-xs text-slate-400">/mo</span></p>
                <p className="text-xs text-slate-500 mt-2">Up to 250 members. Detailed performance and AI chatbot access.</p>
                <div className="space-y-2 mt-6">
                  {['Hierarchy tree mapping', 'Monthly attendance heatmap', '8-skill rating logs', 'Core AI Chatbot enabled', 'Priority support channel'].map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                      <CheckCircle className="w-4 h-4 text-sage" /> {f}
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={onStart} className="w-full bg-sage hover:bg-sage-dark transition-all text-xs font-bold py-2.5 rounded-xl text-white mt-8 cursor-pointer">
                Get Started
              </button>
            </div>
            
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-md flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-800">Enterprise Core</h3>
                <p className="text-2xl font-bold mt-2 text-slate-800">Custom</p>
                <p className="text-xs text-slate-500 mt-2">Unlimited accounts with dedicated telemetry and API access.</p>
                <div className="space-y-2 mt-6">
                  {['All Platform features', 'Dedicated cybercrime tracker', 'NestJS / Prisma API source', 'Raw telemetry exports', '24/7 Enterprise SLAs'].map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                      <CheckCircle className="w-4 h-4 text-sage" /> {f}
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={onStart} className="w-full bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold py-2.5 rounded-xl mt-8 cursor-pointer">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 py-20 max-w-4xl mx-auto space-y-12">
        <h2 className="text-2xl font-bold text-center heading-outfit text-slate-800">Frequently Answered Queries</h2>
        <div className="space-y-4">
          <div className="bg-white/60 rounded-2xl p-5 border border-slate-100">
            <h4 className="text-sm font-bold text-slate-800">Does CoreSync run entirely client-side for sandbox review?</h4>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Yes! To facilitate seamless evaluation, we ship the dashboard with an **Interactive Sandbox Mode** using local state and memory. This ensures you can switch roles instantly and check all features without setting up databases. We also ship full NestJS, Prisma, and WebSockets backend modules for production deployment.
            </p>
          </div>
          <div className="bg-white/60 rounded-2xl p-5 border border-slate-100">
            <h4 className="text-sm font-bold text-slate-800">How does the cybercrime/security logging function?</h4>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Our backend code tracks authentication logs and flags high-frequency failures from specific IP addresses. On breach, the system automatically files an incident record, lists it on the security reports dashboard, and blocks consecutive brute force attempts.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-sage-light/20 text-center text-xs text-slate-400 bg-white/20">
        <p>© 2026 CoreSync AI Corporation. Designed for premium workforce synergy and secure performance management.</p>
      </footer>
    </div>
  );
};
