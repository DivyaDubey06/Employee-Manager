'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Clock, Play, Pause, LogOut, CheckCircle, AlertCircle, FileText, UserCheck, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export const AttendanceView: React.FC = () => {
  const { currentUser, currentRole, leaves, addLeave, updateLeaveStatus } = useAuth();
  
  // Punch States
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [isOnBreak, setIsOnBreak] = useState(false);
  const [checkInTime, setCheckInTime] = useState<string | null>(null);
  const [checkOutTime, setCheckOutTime] = useState<string | null>(null);
  
  // Timers (Seconds)
  const [workSeconds, setWorkSeconds] = useState(0);
  const [breakSeconds, setBreakSeconds] = useState(0);
  
  // Punches history list
  const [punches, setPunches] = useState<any[]>([
    { date: '2026-06-05', in: '09:00 AM', out: '06:05 PM', breaks: '45 mins', total: '8 hrs 20 mins', status: 'Present' },
    { date: '2026-06-04', in: '09:12 AM', out: '06:00 PM', breaks: '50 mins', total: '7 hrs 58 mins', status: 'Present' },
    { date: '2026-06-03', in: '08:55 AM', out: '06:15 PM', breaks: '1 hr 02 mins', total: '8 hrs 18 mins', status: 'Present' },
    { date: '2026-06-02', in: '---', out: '---', breaks: '0 mins', total: '0 hrs', status: 'Absent' },
  ]);

  // Leave Form states
  const [showApplyLeave, setShowApplyLeave] = useState(false);
  const [leaveType, setLeaveType] = useState('Casual Leave');
  const [startDate, setStartDate] = useState('2026-06-15');
  const [endDate, setEndDate] = useState('2026-06-16');
  const [leaveReason, setLeaveReason] = useState('');

  // Working Hours Timer loop
  useEffect(() => {
    let interval: any;
    if (isCheckedIn && !isOnBreak) {
      interval = setInterval(() => {
        setWorkSeconds(prev => prev + 1);
      }, 1000);
    } else if (isCheckedIn && isOnBreak) {
      interval = setInterval(() => {
        setBreakSeconds(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isCheckedIn, isOnBreak]);

  const formatTimer = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handlePunchIn = () => {
    setIsCheckedIn(true);
    setCheckOutTime(null);
    setCheckInTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  };

  const handleBreakToggle = () => {
    setIsOnBreak(!isOnBreak);
  };

  const handlePunchOut = () => {
    const outTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setCheckOutTime(outTimeStr);
    setIsCheckedIn(false);
    setIsOnBreak(false);

    // Append to punch logs
    const totalHoursStr = `${Math.floor(workSeconds / 3600)} hrs ${Math.floor((workSeconds % 3600) / 60)} mins`;
    const breakMinsStr = `${Math.floor(breakSeconds / 60)} mins`;

    const newPunch = {
      date: new Date().toISOString().split('T')[0],
      in: checkInTime,
      out: outTimeStr,
      breaks: breakMinsStr,
      total: totalHoursStr,
      status: 'Present'
    };
    setPunches(prev => [newPunch, ...prev]);
  };

  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leaveReason.trim()) return;

    addLeave({
      employeeId: currentUser?.id || 'emp-6',
      employeeName: currentUser?.name || 'Chloe Chen',
      leaveType,
      startDate,
      endDate,
      reason: leaveReason
    });

    setLeaveReason('');
    setShowApplyLeave(false);
  };

  // Mock heatmap calendar data (last 30 days)
  const heatmapDays = Array.from({ length: 30 }, (_, i) => {
    const dayNum = i + 1;
    let status = 'present'; // present, absent, leave, holiday
    if (dayNum === 7 || dayNum === 14 || dayNum === 21 || dayNum === 28) status = 'holiday';
    else if (dayNum === 2) status = 'absent';
    else if (dayNum === 10 || dayNum === 11) status = 'leave';
    return { day: dayNum, status };
  });

  const getHeatmapColor = (status: string) => {
    switch (status) {
      case 'present': return 'bg-sage hover:bg-sage-dark';      // Sage Green
      case 'absent': return 'bg-accent-coral/30 hover:bg-accent-coral/55'; // Coral Pink
      case 'leave': return 'bg-accent-skyblue/40 hover:bg-accent-skyblue/65'; // Sky Blue
      case 'holiday': return 'bg-slate-100 hover:bg-slate-200'; // Gray
      default: return 'bg-slate-50';
    }
  };

  return (
    <div className="space-y-6 page-transition">
      {/* Punch Action and Live Stopwatch */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Punch Card */}
        <div className="glass-card p-6 rounded-3xl border border-sage-light/20 flex flex-col justify-between h-[230px]">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Real-time punch portal</span>
            <h3 className="text-base font-bold text-slate-800 heading-outfit mt-1">Punch Attendance</h3>
            <p className="text-xs text-slate-500 mt-1">Punch in, manage breaks, and record total checkout hours.</p>
          </div>

          <div className="flex gap-3">
            {!isCheckedIn ? (
              <button
                onClick={handlePunchIn}
                className="flex-1 bg-sage hover:bg-sage-dark text-white font-bold text-xs py-3 rounded-2xl flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-colors"
              >
                <Play className="w-4 h-4 fill-white" /> Check In
              </button>
            ) : (
              <div className="flex-1 flex gap-2">
                <button
                  onClick={handleBreakToggle}
                  className={`flex-1 font-bold text-xs py-3 rounded-2xl flex items-center justify-center gap-1.5 shadow-sm cursor-pointer transition-colors ${
                    isOnBreak ? 'bg-emerald-500 hover:bg-emerald-600 text-white' : 'bg-accent-gold/20 hover:bg-accent-gold/30 text-slate-700'
                  }`}
                >
                  {isOnBreak ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                  {isOnBreak ? 'Resume Work' : 'Break Time'}
                </button>
                <button
                  onClick={handlePunchOut}
                  className="flex-1 bg-accent-coral hover:bg-accent-coral/90 text-white font-bold text-xs py-3 rounded-2xl flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-colors"
                >
                  <LogOut className="w-4 h-4" /> Check Out
                </button>
              </div>
            )}
            
            <button
              onClick={() => setShowApplyLeave(true)}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-4 py-3 rounded-2xl shadow-inner cursor-pointer"
            >
              Apply Leave
            </button>
          </div>
        </div>

        {/* Live Counters */}
        <div className="glass-card p-6 rounded-3xl border border-sage-light/20 flex flex-col justify-between h-[230px] bg-white/70">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Live punch timer</span>
            <h3 className="text-base font-bold text-slate-800 heading-outfit mt-1">Punch Activity Logs</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Work Hours</span>
              <p className="text-2xl font-extrabold text-slate-700 heading-outfit tabular-nums">{formatTimer(workSeconds)}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Break Timer</span>
              <p className="text-2xl font-extrabold text-slate-400 heading-outfit tabular-nums">{formatTimer(breakSeconds)}</p>
            </div>
          </div>

          <div className="text-[10px] bg-slate-50 border border-slate-100 p-2.5 rounded-xl text-slate-500">
            {isCheckedIn && (
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-sage" /> In office since {checkInTime}. Break state: {isOnBreak ? 'ACTIVE' : 'IDLE'}.
              </span>
            )}
            {!isCheckedIn && checkOutTime && (
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-sage" /> Punch out successful at {checkOutTime}. Shift Completed.
              </span>
            )}
            {!isCheckedIn && !checkOutTime && (
              <span className="flex items-center gap-1 text-slate-400">
                <AlertCircle className="w-3.5 h-3.5" /> Shift not started. Please check in.
              </span>
            )}
          </div>
        </div>

        {/* Leave status widget */}
        <div className="glass-card p-6 rounded-3xl border border-sage-light/20 flex flex-col justify-between h-[230px]">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Leave balances summary</span>
            <h3 className="text-base font-bold text-slate-800 heading-outfit mt-1">Leaves Status</h3>
          </div>
          <div className="space-y-2 mt-2">
            <div className="flex justify-between text-xs font-semibold text-slate-600">
              <span>Sick Leaves</span>
              <span>4 / 10 remaining</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-accent-skyblue rounded-full" style={{ width: '40%' }}></div>
            </div>
            <div className="flex justify-between text-xs font-semibold text-slate-600 mt-2">
              <span>Casual Leaves</span>
              <span>14 / 20 remaining</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-sage rounded-full" style={{ width: '70%' }}></div>
            </div>
          </div>
          <div className="text-[9px] text-slate-400 font-semibold uppercase text-right tracking-wider">
            Total Used: 12 Leaves this year
          </div>
        </div>
      </div>

      {/* Grid containing Monthly Heatmap and Punch History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Heatmap (2 columns width) */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl border border-sage-light/20">
          <div className="flex items-center justify-between border-b border-sage-light/20 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-sage" />
              <h3 className="text-sm font-bold text-slate-800 heading-outfit">Attendance Grid (Last 30 days)</h3>
            </div>
            <div className="flex gap-3 text-[9px] text-slate-400 font-bold uppercase">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-sage"></span>Present</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-accent-coral/30"></span>Absent</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-accent-skyblue/40"></span>Leave</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-slate-100"></span>Holiday</span>
            </div>
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-10 gap-3.5 py-2">
            {heatmapDays.map(d => (
              <div
                key={d.day}
                className={`${getHeatmapColor(d.status)} h-10 rounded-xl flex items-center justify-center text-[10px] text-slate-600 font-extrabold cursor-pointer transition-all shadow-sm`}
                title={`Day ${d.day} - Status: ${d.status}`}
              >
                {d.day}
              </div>
            ))}
          </div>
        </div>

        {/* Manager/Admin leave reviews */}
        <div className="glass-card p-6 rounded-3xl border border-sage-light/20 flex flex-col">
          <div className="flex items-center gap-2 border-b border-sage-light/20 pb-3 mb-4">
            <FileText className="w-5 h-5 text-sage" />
            <h3 className="text-sm font-bold text-slate-800 heading-outfit">Leaves Dashboard</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-3.5 max-h-[200px]">
            {leaves.map((leave, idx) => (
              <div key={idx} className="bg-ivory border border-slate-100 p-3 rounded-2xl flex flex-col gap-1.5 shadow-sm">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-slate-800">{leave.employeeName}</span>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md ${
                    leave.status === 'Approved' ? 'bg-sage/20 text-sage-dark' : leave.status === 'Pending' ? 'bg-accent-gold/20 text-amber-600 animate-pulse' : 'bg-accent-coral/20 text-accent-coral'
                  }`}>
                    {leave.status}
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 font-semibold">{leave.leaveType}: {leave.startDate} to {leave.endDate}</p>
                <p className="text-[10px] text-slate-400 italic">"{leave.reason}"</p>
                
                {leave.status === 'Pending' && (currentRole === 'MANAGER' || currentRole === 'ADMIN' || currentRole === 'SUPER_ADMIN') && (
                  <div className="flex gap-2 justify-end mt-1.5">
                    <button
                      onClick={() => updateLeaveStatus(leave.id, 'Rejected')}
                      className="bg-accent-coral/10 hover:bg-accent-coral/20 text-accent-coral font-bold text-[9px] px-2.5 py-1.5 rounded-lg cursor-pointer"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => updateLeaveStatus(leave.id, 'Approved')}
                      className="bg-sage/20 hover:bg-sage/35 text-sage-dark font-bold text-[9px] px-2.5 py-1.5 rounded-lg cursor-pointer"
                    >
                      Approve
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Punches History */}
      <div className="glass-card p-6 rounded-3xl border border-sage-light/20">
        <h3 className="text-sm font-bold text-slate-800 border-b border-sage-light/20 pb-3 mb-4 heading-outfit">Punch Registry Logs</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100">
                <th className="py-2.5">Date</th>
                <th className="py-2.5">Check In</th>
                <th className="py-2.5">Check Out</th>
                <th className="py-2.5">Break Durations</th>
                <th className="py-2.5">Total Shifts Time</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="text-slate-600 font-semibold divide-y divide-slate-50">
              {punches.map((p, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50">
                  <td className="py-3">{p.date}</td>
                  <td className="py-3 text-slate-800">{p.in}</td>
                  <td className="py-3 text-slate-800">{p.out}</td>
                  <td className="py-3 text-slate-400">{p.breaks}</td>
                  <td className="py-3 font-bold text-slate-700">{p.total}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      p.status === 'Present' ? 'bg-sage/20 text-sage-dark' : 'bg-accent-coral/20 text-accent-coral'
                    }`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Apply Leave Modal */}
      {showApplyLeave && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 mx-4"
          >
            <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 heading-outfit">Apply for Leave</h3>
            
            <form onSubmit={handleLeaveSubmit} className="space-y-4 text-slate-700">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Leave Category</label>
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-2.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage bg-slate-50"
                >
                  <option value="Casual Leave">Casual Leave (14 left)</option>
                  <option value="Sick Leave">Sick Leave (4 left)</option>
                  <option value="Emergency Leave">Emergency Leave (3 left)</option>
                  <option value="Paid Leave">Paid Leave (10 left)</option>
                  <option value="Maternity Leave">Maternity Leave (90 left)</option>
                  <option value="Paternity Leave">Paternity Leave (15 left)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Start Date</label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">End Date</label>
                  <input
                    type="date"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Reason / Description</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Provide supporting explanation for approval..."
                  value={leaveReason}
                  onChange={(e) => setLeaveReason(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage resize-none"
                />
              </div>

              <div className="flex gap-2 justify-end pt-4">
                <button
                  type="button"
                  onClick={() => setShowApplyLeave(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="bg-sage hover:bg-sage-dark text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md cursor-pointer"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};
