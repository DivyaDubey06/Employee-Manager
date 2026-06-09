'use client';

import React, { useState } from 'react';
import { useAuth, Role } from '../context/AuthContext';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Calendar,
  Clock,
  Users,
  FolderKanban,
  CheckSquare,
  TrendingUp,
  BarChart3,
  Award,
  ShieldAlert,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { currentUser, currentRole, switchRole } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'calendar', name: 'Calendar', icon: Calendar },
    { id: 'attendance', name: 'Attendance', icon: Clock },
    { id: 'employees', name: 'Employees & Org', icon: Users },
    { id: 'projects', name: 'Projects', icon: FolderKanban },
    { id: 'tasks', name: 'Task Manager', icon: CheckSquare },
    { id: 'performance', name: 'Performance', icon: TrendingUp },
    { id: 'reports', name: 'Reports & Analytics', icon: BarChart3 },
    { id: 'achievements', name: 'Achievements', icon: Award },
    { id: 'suggestions', name: 'Incident Center', icon: ShieldAlert },
  ];

  return (
    <motion.div
      animate={{ width: isCollapsed ? '80px' : '280px' }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="h-screen sticky top-0 flex flex-col glass-panel border-r border-sage-light text-slate-800 z-30"
    >
      {/* Brand Header */}
      <div className="p-6 flex items-center justify-between border-b border-sage-light/30">
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <div className="w-9 h-9 rounded-xl bg-sage flex items-center justify-center text-white shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-none heading-outfit text-slate-800">CoreSync AI</h1>
              <span className="text-[10px] text-sage-dark font-semibold tracking-wider uppercase">Workforce Sync</span>
            </div>
          </motion.div>
        )}
        {isCollapsed && (
          <div className="w-9 h-9 rounded-xl bg-sage flex items-center justify-center text-white mx-auto shadow-md">
            <Sparkles className="w-5 h-5" />
          </div>
        )}
        
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-7 w-6 h-6 rounded-full bg-white border border-sage-light flex items-center justify-center text-slate-500 hover:text-sage shadow-md transition-colors"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all duration-200 relative group ${
                isActive 
                  ? 'bg-sage text-white font-semibold shadow-md' 
                  : 'hover:bg-sage/15 text-slate-600 hover:text-slate-800'
              }`}
            >
              <IconComponent className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-sage'}`} />
              {!isCollapsed && (
                <span className="text-sm font-medium tracking-wide truncate">{item.name}</span>
              )}
              {isCollapsed && (
                <div className="absolute left-16 bg-slate-800 text-white text-xs px-2.5 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap shadow-md">
                  {item.name}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Dashboard Role Switcher & Profile info */}
      <div className="p-4 border-t border-sage-light/30 bg-white/30 backdrop-blur-sm">
        {/* Role Switcher Widget */}
        {!isCollapsed && (
          <div className="mb-4 bg-sage-light/20 p-2.5 rounded-2xl border border-sage-light/40">
            <label className="block text-[10px] font-bold text-sage-dark uppercase tracking-wider mb-1.5">
              Portal Mode (Dev Switcher)
            </label>
            <select
              value={currentRole}
              onChange={(e) => switchRole(e.target.value as Role)}
              className="w-full text-xs font-semibold bg-white text-slate-700 p-1.5 rounded-lg border border-sage-light focus:outline-none focus:ring-1 focus:ring-sage shadow-sm"
            >
              <option value="SUPER_ADMIN">CEO / Super Admin</option>
              <option value="ADMIN">Operations Admin</option>
              <option value="HR">HR Director</option>
              <option value="MANAGER">Engineering Manager</option>
              <option value="TEAM_LEAD">Frontend Lead</option>
              <option value="EMPLOYEE">Developer (Chloe)</option>
            </select>
          </div>
        )}

        {/* Profile Card */}
        <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
          <img
            src={currentUser?.profilePicture || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"}
            alt={currentUser?.name}
            className="w-10 h-10 rounded-full border border-sage object-cover shadow-sm"
          />
          {!isCollapsed && (
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800 truncate leading-tight">{currentUser?.name}</p>
              <span className="text-[10px] font-bold text-sage-dark uppercase tracking-wider truncate block mt-0.5">
                {currentUser?.role.replace('_', ' ')}
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
