'use client';

import React from 'react';
import { useAuth } from '../context/AuthContext';
import { FileText, TrendingUp, DollarSign, Calendar, BarChart3 } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  CartesianGrid,
  Legend
} from 'recharts';

export const ReportsView: React.FC = () => {
  const { projects, employees } = useAuth();

  // Mock data
  const budgetVsSpend = projects.map(p => ({
    name: p.name.split(' ')[0],
    budget: p.budget,
    spend: p.budget * 0.72 // simulated spend rate
  }));

  const retentionHistory = [
    { year: '2022', rate: 94 },
    { year: '2023', rate: 95 },
    { year: '2024', rate: 97 },
    { year: '2025', rate: 96 },
    { year: '2026', rate: 98 },
  ];

  const deptSalaryRatio = [
    { name: 'Engineering', value: 450000, color: '#A8D5BA' },
    { name: 'Operations', value: 180000, color: '#95D5B2' },
    { name: 'Human Resources', value: 95000, color: '#E2D4F0' },
    { name: 'Design', value: 110000, color: '#A8DADC' },
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 page-transition">
      {/* Header and Print Control */}
      <div className="flex justify-between items-center border-b border-sage-light/20 pb-3">
        <div>
          <h3 className="text-sm font-bold text-slate-800 heading-outfit">Corporate Intelligence Reports</h3>
          <p className="text-[10px] text-slate-400">Download and compile organizational telemetry logs.</p>
        </div>
        <button
          onClick={handlePrint}
          className="bg-sage hover:bg-sage-dark text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer"
        >
          <FileText className="w-4 h-4" /> Export PDF Summary
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/80 p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-sage-light/20 flex items-center justify-center text-sage">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Total Project Budget</span>
            <p className="text-lg font-extrabold text-slate-800 heading-outfit mt-0.5">$135,000</p>
          </div>
        </div>

        <div className="bg-white/80 p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-500">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Average Appraisal Rating</span>
            <p className="text-lg font-extrabold text-slate-800 heading-outfit mt-0.5">4.32 / 5.0</p>
          </div>
        </div>

        <div className="bg-white/80 p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-500">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Annual Retention Level</span>
            <p className="text-lg font-extrabold text-slate-800 heading-outfit mt-0.5">98.2%</p>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Project budgets */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl border border-sage-light/20 h-[330px] flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-slate-800 heading-outfit">Project Budgets vs Spendings</h4>
            <span className="text-[9px] text-slate-400">Comparing total allocated budget with active spending.</span>
          </div>
          <div className="flex-1 w-full h-[230px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={budgetVsSpend}>
                <XAxis dataKey="name" stroke="#A0AEC0" fontSize={10} tickLine={false} />
                <YAxis stroke="#A0AEC0" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px' }} />
                <Legend verticalAlign="top" height={36} iconSize={8} iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
                <Bar dataKey="budget" name="Budget ($)" fill="#A8D5BA" radius={[4, 4, 0, 0]} />
                <Bar dataKey="spend" name="Spend ($)" fill="#A8DADC" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Salary cost shares */}
        <div className="glass-card p-6 rounded-3xl border border-sage-light/20 h-[330px] flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-slate-800 heading-outfit">Payroll Allocation shares</h4>
            <span className="text-[9px] text-slate-400">Cost division across primary department units.</span>
          </div>
          <div className="flex-1 w-full h-[200px] mt-2 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deptSalaryRatio}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {deptSalaryRatio.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[8px] text-slate-400 font-bold uppercase">
            {deptSalaryRatio.map((d, i) => (
              <div key={i} className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }}></span>
                {d.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Retention line chart */}
      <div className="glass-card p-6 rounded-3xl border border-sage-light/20 h-[280px] flex flex-col justify-between">
        <div>
          <h4 className="text-xs font-bold text-slate-800 heading-outfit">Employee Annual Retention Rate (%)</h4>
          <span className="text-[9px] text-slate-400">Total rate over past 5 corporate calendar cycles.</span>
        </div>
        <div className="flex-1 w-full h-[180px] mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={retentionHistory}>
              <defs>
                <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A8D5BA" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#A8D5BA" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="year" stroke="#A0AEC0" fontSize={10} tickLine={false} />
              <YAxis domain={[90, 100]} stroke="#A0AEC0" fontSize={10} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px' }} />
              <Area type="monotone" dataKey="rate" name="Retention %" stroke="#95D5B2" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRate)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
