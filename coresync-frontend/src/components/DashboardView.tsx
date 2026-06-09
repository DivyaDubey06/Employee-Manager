'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Users,
  FolderKanban,
  CheckSquare,
  Award,
  Clock,
  TrendingUp,
  CloudSun,
  CalendarDays,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

export const DashboardView: React.FC = () => {
  const { currentUser, currentRole, employees, projects, tasks, reviews, leaves } = useAuth();
  
  // Local Time & Simulated Weather State
  const [time, setTime] = useState('');
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Analytics Datasets
  const workforceGrowthData = [
    { name: 'Jan', count: 420 },
    { name: 'Feb', count: 450 },
    { name: 'Mar', count: 490 },
    { name: 'Apr', count: 530 },
    { name: 'May', count: 590 },
    { name: 'Jun', count: 650 },
  ];

  const departmentData = [
    { name: 'Engineering', value: 380, color: '#A8D5BA' }, // Sage Green
    { name: 'Operations', value: 120, color: '#95D5B2' },  // Forest Mist
    { name: 'HR', value: 50, color: '#E2D4F0' },          // Lavender
    { name: 'Design', value: 70, color: '#A8DADC' },        // Sky Blue
    { name: 'Finance', value: 30, color: '#FFE066' },       // Gold
  ];

  const attendanceTrends = [
    { day: 'Mon', checkedIn: 98, onBreak: 12 },
    { day: 'Tue', checkedIn: 96, onBreak: 8 },
    { day: 'Wed', checkedIn: 99, onBreak: 15 },
    { day: 'Thu', checkedIn: 95, onBreak: 10 },
    { day: 'Fri', checkedIn: 92, onBreak: 18 },
  ];

  const teamPerformanceData = [
    { skill: 'Technical', score: 4.5 },
    { skill: 'Teamwork', score: 4.8 },
    { skill: 'Adaptability', score: 4.2 },
    { skill: 'Leadership', score: 3.8 },
    { skill: 'Problem Solving', score: 4.6 },
    { skill: 'Time Mgmt', score: 4.1 },
  ];

  // Helper counts
  const totalEmployees = employees.length;
  const activeProjects = projects.filter(p => p.status === 'In Progress').length;
  const pendingLeaves = leaves.filter(l => l.status === 'Pending').length;
  const pendingReviewsCount = 4; // Mock review requests

  // Render appropriate view based on role
  const isAdmin = currentRole === 'SUPER_ADMIN' || currentRole === 'ADMIN' || currentRole === 'HR';
  const isManager = currentRole === 'MANAGER' || currentRole === 'TEAM_LEAD';

  return (
    <div className="space-y-6 page-transition">
      {/* 1. Header & Weather Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl flex items-center justify-between border border-sage-light/30">
          <div className="space-y-2">
            <span className="text-[10px] bg-sage/20 text-sage-dark font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              System Live Portal
            </span>
            <h2 className="text-2xl font-bold heading-outfit text-slate-800">
              Welcome back, {currentUser?.name}!
            </h2>
            <p className="text-xs text-slate-500">
              Your profile is verified. Department: <strong className="text-sage-dark">{currentUser?.department}</strong> | Role: <strong className="text-sage-dark">{currentUser?.role.replace('_', ' ')}</strong>
            </p>
          </div>
          <div className="text-right hidden sm:block">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest block">Local Server Time</span>
            <span className="text-2xl font-extrabold text-slate-800 heading-outfit tabular-nums">{time}</span>
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl flex items-center gap-4 border border-sage-light/30 bg-mint-light/65">
          <div className="w-12 h-12 rounded-2xl bg-white shadow-inner flex items-center justify-center text-accent-gold">
            <CloudSun className="w-7 h-7" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800 heading-outfit">Corporate Headquarter</h4>
            <p className="text-2xl font-extrabold text-slate-700 leading-tight">24°C <span className="text-xs font-normal text-slate-500">Sunny</span></p>
            <p className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5">June 8, 2026 | New Delhi</p>
          </div>
        </div>
      </div>

      {/* 2. Admin Dashboards */}
      {isAdmin && (
        <div className="space-y-6">
          {/* Executive Widgets */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-card p-5 rounded-3xl border border-sage-light/20 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Headcount</span>
                <Users className="w-5 h-5 text-sage" />
              </div>
              <div className="mt-4">
                <span className="text-2xl font-extrabold text-slate-800 block heading-outfit">650</span>
                <span className="text-[10px] text-emerald-500 font-bold mt-1 block">▲ +12% this quarter</span>
              </div>
            </div>

            <div className="glass-card p-5 rounded-3xl border border-sage-light/20 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Projects</span>
                <FolderKanban className="w-5 h-5 text-accent-skyblue" />
              </div>
              <div className="mt-4">
                <span className="text-2xl font-extrabold text-slate-800 block heading-outfit">{projects.length}</span>
                <span className="text-[10px] text-slate-400 font-medium block">All schedules track in green</span>
              </div>
            </div>

            <div className="glass-card p-5 rounded-3xl border border-sage-light/20 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Attendance Rate</span>
                <Clock className="w-5 h-5 text-accent-lavender" />
              </div>
              <div className="mt-4">
                <span className="text-2xl font-extrabold text-slate-800 block heading-outfit">97.4%</span>
                <span className="text-[10px] text-emerald-500 font-bold mt-1 block">▲ Optimal corporate levels</span>
              </div>
            </div>

            <div className="glass-card p-5 rounded-3xl border border-sage-light/20 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pending Tasks</span>
                <CheckSquare className="w-5 h-5 text-accent-peach" />
              </div>
              <div className="mt-4">
                <span className="text-2xl font-extrabold text-slate-800 block heading-outfit">18</span>
                <span className="text-[10px] text-accent-coral font-bold mt-1 block">▲ 3 milestones due today</span>
              </div>
            </div>
          </div>

          {/* Admin Executive Graphs */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 glass-card p-6 rounded-3xl border border-sage-light/20 h-[320px] flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-800 heading-outfit">Workforce Growth Trend</h3>
                <p className="text-[10px] text-slate-400">Total active employee payroll history logs.</p>
              </div>
              <div className="flex-1 w-full h-[220px] mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={workforceGrowthData}>
                    <defs>
                      <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#A8D5BA" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#A8D5BA" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#A0AEC0" fontSize={10} tickLine={false} />
                    <YAxis stroke="#A0AEC0" fontSize={10} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: '#FFF', borderRadius: '12px', fontSize: '11px', border: '1px solid #E2E8F0' }} />
                    <Area type="monotone" dataKey="count" stroke="#A8D5BA" strokeWidth={2.5} fillOpacity={1} fill="url(#colorCount)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-sage-light/20 h-[320px] flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-800 heading-outfit">Department Distribution</h3>
                <p className="text-[10px] text-slate-400">Proportional representation of employees.</p>
              </div>
              <div className="flex-1 w-full h-[200px] mt-4 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={departmentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={75}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {departmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '8px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[9px] text-slate-500 font-semibold uppercase">
                {departmentData.map((d, i) => (
                  <div key={i} className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }}></span>
                    {d.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. Manager Dashboards */}
      {isManager && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-5 rounded-3xl border border-sage-light/20 flex flex-col justify-between bg-white/70">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Team Capacity</span>
                <Users className="w-5 h-5 text-sage" />
              </div>
              <div className="mt-4">
                <span className="text-2xl font-extrabold text-slate-800 block heading-outfit">8 Members</span>
                <span className="text-[10px] text-slate-500 mt-1 block">Engineering - Frontend Unit</span>
              </div>
            </div>

            <div className="glass-card p-5 rounded-3xl border border-sage-light/20 flex flex-col justify-between bg-white/70">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pending Team Reviews</span>
                <Award className="w-5 h-5 text-accent-gold" />
              </div>
              <div className="mt-4">
                <span className="text-2xl font-extrabold text-slate-800 block heading-outfit">2 Pending</span>
                <span className="text-[10px] text-accent-coral font-bold mt-1 block">Cycle due in 4 days</span>
              </div>
            </div>

            <div className="glass-card p-5 rounded-3xl border border-sage-light/20 flex flex-col justify-between bg-white/70">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Leave Approvals</span>
                <Clock className="w-5 h-5 text-accent-lavender" />
              </div>
              <div className="mt-4">
                <span className="text-2xl font-extrabold text-slate-800 block heading-outfit">{pendingLeaves} Requests</span>
                <span className="text-[10px] text-slate-400 mt-1 block">Requires manager resolution</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 glass-card p-6 rounded-3xl border border-sage-light/20 h-[320px] flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-800 heading-outfit">Daily Team Attendance Breakdown</h3>
                <p className="text-[10px] text-slate-400">Weekly representation of logs and active breaks.</p>
              </div>
              <div className="flex-1 w-full h-[220px] mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={attendanceTrends}>
                    <XAxis dataKey="day" stroke="#A0AEC0" fontSize={10} tickLine={false} />
                    <YAxis stroke="#A0AEC0" fontSize={10} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px' }} />
                    <Legend verticalAlign="top" height={36} iconSize={8} iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
                    <Bar dataKey="checkedIn" name="Present %" fill="#A8D5BA" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="onBreak" name="Active Breaks %" fill="#FFE066" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-sage-light/20 h-[320px] flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-800 heading-outfit">Team Performance Averages</h3>
                <p className="text-[10px] text-slate-400">Skill index averages for reporting unit.</p>
              </div>
              <div className="mt-4 flex-1 space-y-3.5 overflow-y-auto">
                {teamPerformanceData.map((skillData, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-slate-700">
                      <span>{skillData.skill}</span>
                      <span className="text-sage-dark">{skillData.score} / 5.0</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-sage rounded-full" style={{ width: `${(skillData.score / 5) * 100}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Employee Dashboards */}
      {!isAdmin && !isManager && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="glass-card p-5 rounded-3xl border border-sage-light/20 flex flex-col justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Assigned Projects</span>
              <div className="mt-4">
                <span className="text-2xl font-extrabold text-slate-800 block heading-outfit">1 Active</span>
                <span className="text-xs text-slate-500 font-semibold">{projects[0].name}</span>
              </div>
            </div>

            <div className="glass-card p-5 rounded-3xl border border-sage-light/20 flex flex-col justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Leave Balance</span>
              <div className="mt-4">
                <span className="text-2xl font-extrabold text-slate-800 block heading-outfit">18 Days</span>
                <span className="text-xs text-slate-500 font-semibold">14 Casual, 4 Sick remaining</span>
              </div>
            </div>

            <div className="glass-card p-5 rounded-3xl border border-sage-light/20 flex flex-col justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Latest Appraisal Score</span>
              <div className="mt-4">
                <span className="text-2xl font-extrabold text-slate-800 block heading-outfit">4.6 / 5.0</span>
                <span className="text-xs text-emerald-500 font-bold">Excellent Grade</span>
              </div>
            </div>

            <div className="glass-card p-5 rounded-3xl border border-sage-light/20 flex flex-col justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Today's Check-in</span>
              <div className="mt-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-base font-bold text-slate-800 block">Checked In</span>
              </div>
              <span className="text-[10px] text-slate-400 mt-1 block">Logged at 9:02 AM</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 glass-card p-6 rounded-3xl border border-sage-light/20 h-[320px] flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-800 heading-outfit">Personal Skill Distribution</h3>
                <p className="text-[10px] text-slate-400">Breakdown of latest quarterly performance appraisal.</p>
              </div>
              <div className="flex-1 w-full h-[220px] mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { skill: 'Tech', rating: 5 },
                    { skill: 'Comm', rating: 4 },
                    { skill: 'Teamwork', rating: 5 },
                    { skill: 'Problem Solv', rating: 5 },
                    { skill: 'Leadership', rating: 4 },
                    { skill: 'Time Mgmt', rating: 4 },
                    { skill: 'Adaptability', rating: 5 },
                    { skill: 'Innovation', rating: 5 }
                  ]}>
                    <XAxis dataKey="skill" stroke="#A0AEC0" fontSize={9} tickLine={false} />
                    <YAxis domain={[0, 5]} stroke="#A0AEC0" fontSize={10} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px' }} />
                    <Bar dataKey="rating" fill="#A8D5BA" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-sage-light/20 h-[320px] flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-800 heading-outfit">Today's Assigned Tasks</h3>
                <p className="text-[10px] text-slate-400">Keep focus on key deliverables.</p>
              </div>
              <div className="mt-4 flex-1 space-y-3 overflow-y-auto">
                {tasks.filter(t => t.assigneeId === currentUser?.id).map((task, idx) => (
                  <div key={idx} className="bg-ivory border border-slate-100 p-3 rounded-2xl flex items-center justify-between">
                    <div>
                      <h5 className="text-xs font-bold text-slate-800 truncate max-w-[160px]">{task.name}</h5>
                      <span className="text-[9px] text-slate-400 uppercase tracking-wide font-semibold block mt-0.5">Due: {task.deadline}</span>
                    </div>
                    <span className={`text-[9px] font-bold px-2 py-1 rounded-md ${
                      task.priority === 'Urgent' ? 'bg-accent-coral/20 text-accent-coral' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {task.priority}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
