'use client';

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, Send, Terminal, AlertTriangle, AlertCircle, CheckCircle, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const IncidentView: React.FC = () => {
  const { suggestions, securityLogs, currentRole, addSuggestion, triggerSecurityAnomaly } = useAuth();
  
  // Form States
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('SUGGESTION');

  const isAdmin = currentRole === 'SUPER_ADMIN' || currentRole === 'ADMIN' || currentRole === 'HR';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    addSuggestion(title, description, type);
    setTitle('');
    setDescription('');
    
    // Alert on success
    alert('Thank you! Your feedback has been logged in the system.');
  };

  // Trigger cybercrime brute force simulation
  const handleSimulateBruteForce = () => {
    const randomIP = `185.220.101.${Math.floor(Math.random() * 250 + 1)}`;
    const randomEmail = 'malicious_agent@hackergroup.ru';
    triggerSecurityAnomaly(randomIP, randomEmail);
    alert(`[SECURITY NOTICE] Simulated cybercrime login failure triggered from blacklisted Tor IP: ${randomIP}. Check the incident registry board!`);
  };

  return (
    <div className="space-y-6 page-transition">
      {/* 2 column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Suggestion & Issue Box Form (2 cols width) */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl border border-sage-light/20 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-sage-light/20 pb-3 mb-4">
              <HelpCircle className="w-5 h-5 text-sage animate-bounce" />
              <h3 className="text-sm font-bold text-slate-800 heading-outfit">Suggestion & Incident Form</h3>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              If you have any platform suggestion or notice security issues / login anomalies, immediately record them using the form below.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 text-slate-700">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Incident Category</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-2.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage bg-slate-50"
                  >
                    <option value="SUGGESTION">General Suggestion</option>
                    <option value="UI_ISSUE">UI or Layout bug</option>
                    <option value="SECURITY_INCIDENT">Security vulnerability report</option>
                    <option value="CYBERCRIME_ALERT">Cybercrime intrusion log</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Report Subject</label>
                  <input
                    required
                    type="text"
                    placeholder="Short description of issue..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Full Description / Evidence</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Provide logs, copy-paste errors, or design suggestions here..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage resize-none"
                />
              </div>

              <button
                type="submit"
                className="bg-sage hover:bg-sage-dark text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer ml-auto"
              >
                <Send className="w-4 h-4" /> Submit Report
              </button>
            </form>
          </div>
        </div>

        {/* Security anomalies telemetry (1 col width) */}
        <div className="glass-card p-6 rounded-3xl border border-sage-light/20 flex flex-col justify-between h-[390px]">
          <div>
            <div className="flex items-center justify-between border-b border-sage-light/20 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-slate-700" />
                <h3 className="text-sm font-bold text-slate-800 heading-outfit">Security Console</h3>
              </div>
              <span className="text-[9px] bg-red-100 text-red-500 px-2 py-0.5 rounded font-extrabold uppercase tracking-wide">
                Secure SSL
              </span>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              Security telemetry detects credentials spray and blacklisted proxy logins in real-time.
            </p>

            <div className="space-y-3 max-h-[180px] overflow-y-auto pr-1">
              {securityLogs.slice(0, 4).map((log, idx) => (
                <div key={idx} className={`border p-2.5 rounded-xl text-[10px] flex flex-col gap-0.5 ${
                  log.isAnomaly ? 'bg-red-50 border-red-200 text-red-700' : 'bg-slate-50 border-slate-100 text-slate-600'
                }`}>
                  <div className="flex justify-between items-center font-bold">
                    <span className="flex items-center gap-1">
                      {log.isAnomaly ? <AlertTriangle className="w-3.5 h-3.5 text-red-500 animate-bounce" /> : <ShieldCheck className="w-3.5 h-3.5 text-sage" />}
                      {log.action}
                    </span>
                    <span>{log.ipAddress}</span>
                  </div>
                  {log.metadata && <span className="text-[8px] text-slate-400 font-semibold">{log.metadata}</span>}
                  <span className="text-[8px] text-slate-400">{new Date(log.timestamp).toLocaleTimeString()}</span>
                </div>
              ))}
            </div>
          </div>
          
          <button
            onClick={handleSimulateBruteForce}
            className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs py-3 rounded-2xl flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-colors"
          >
            <AlertCircle className="w-4 h-4 text-accent-coral animate-pulse" /> Simulate Cybercrime Attack
          </button>
        </div>
      </div>

      {/* Suggestion registry board */}
      <div className="glass-card p-6 rounded-3xl border border-sage-light/20">
        <h3 className="text-sm font-bold text-slate-800 border-b border-sage-light/20 pb-3 mb-4 heading-outfit">Suggestions & Security Board</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100">
                <th className="py-2.5">Category</th>
                <th className="py-2.5">Subject</th>
                <th className="py-2.5">Description Summary</th>
                <th className="py-2.5">Reporter</th>
                <th className="py-2.5">Log Date</th>
                <th className="py-2.5">Investigation Status</th>
              </tr>
            </thead>
            <tbody className="text-slate-600 font-semibold divide-y divide-slate-50">
              {suggestions.map((sug, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50">
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                      sug.type.includes('ALERT') || sug.type.includes('SECURITY') 
                        ? 'bg-red-50 text-red-500 border border-red-200' 
                        : 'bg-sage/10 text-sage-dark'
                    }`}>
                      {sug.type.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3 text-slate-800 font-bold max-w-[150px] truncate">{sug.title}</td>
                  <td className="py-3 text-slate-400 max-w-[280px] truncate">{sug.description}</td>
                  <td className="py-3 text-slate-700 font-medium">{sug.reporterName}</td>
                  <td className="py-3 text-slate-400">{new Date(sug.createdAt).toLocaleDateString()}</td>
                  <td className="py-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                      sug.status === 'RESOLVED' 
                        ? 'bg-emerald-50 text-emerald-500' 
                        : sug.status === 'UNDER_INVESTIGATION' 
                          ? 'bg-red-50 text-red-500 animate-pulse' 
                          : 'bg-amber-50 text-amber-500'
                    }`}>
                      {sug.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
