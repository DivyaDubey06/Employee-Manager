'use client';

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { CalendarDays, Filter, ChevronLeft, ChevronRight, Plus, MapPin, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface CalendarEvent {
  id: string;
  title: string;
  type: 'meeting' | 'task' | 'event' | 'deadline' | 'holiday';
  date: string; // YYYY-MM-DD
  time?: string;
  color: string; // Tailwind color matching logic
  details?: string;
}

export const CalendarView: React.FC = () => {
  const { tasks, projects, leaves } = useAuth();
  
  // States
  const [currentMonth, setCurrentMonth] = useState(5); // June (0-indexed 5)
  const [currentYear, setCurrentYear] = useState(2026);
  const [selectedFilters, setSelectedFilters] = useState<string[]>(['meeting', 'task', 'event', 'deadline', 'holiday', 'leave']);
  
  // Show new event dialog state
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<'meeting' | 'task' | 'event'>('meeting');
  const [newDate, setNewDate] = useState('2026-06-08');
  const [newTime, setNewTime] = useState('14:00');
  
  // Calendar Days Logic
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay(); // day of week

  // Initial events list
  const [events, setEvents] = useState<CalendarEvent[]>([
    { id: '1', title: 'Q2 Sprint Planning', type: 'meeting', date: '2026-06-08', time: '10:00 AM', color: 'bg-emerald-500', details: 'Room Alpha & Zoom link' },
    { id: '2', title: 'Ryan Birthday Party', type: 'event', date: '2026-06-15', time: '4:00 PM', color: 'bg-purple-500', details: 'Cafeteria snacks' },
    { id: '3', title: 'Independence Day Prep', type: 'holiday', date: '2026-07-04', color: 'bg-yellow-500', details: 'National Holiday' },
    { id: '4', title: 'CoreSync Frontend Launch', type: 'deadline', date: '2026-06-30', color: 'bg-orange-500', details: 'Vercel Deployment deadline' },
    { id: '5', title: 'Executive Board Alignment', type: 'meeting', date: '2026-06-12', time: '11:30 AM', color: 'bg-emerald-500', details: 'Executive boardroom' },
  ]);

  // Map tasks and leaves dynamically into calendar events
  const allEvents = [...events];
  
  tasks.forEach(task => {
    allEvents.push({
      id: `task-event-${task.id}`,
      title: `Task: ${task.name}`,
      type: 'task',
      date: task.deadline,
      color: 'bg-blue-500',
      details: `Progress: ${task.progress}%, Status: ${task.status}`
    });
  });

  projects.forEach(project => {
    allEvents.push({
      id: `proj-end-${project.id}`,
      title: `Deadline: ${project.name}`,
      type: 'deadline',
      date: project.endDate,
      color: 'bg-orange-500',
      details: `Project target wrap date`
    });
  });

  leaves.forEach(leave => {
    if (leave.status === 'Approved') {
      allEvents.push({
        id: `leave-event-${leave.id}`,
        title: `${leave.employeeName} on Leave`,
        type: 'event', // mapped to leave list
        date: leave.startDate,
        color: 'bg-amber-400',
        details: leave.reason
      });
    }
  });

  // Filter events
  const filteredEvents = allEvents.filter(e => selectedFilters.includes(e.type));

  const toggleFilter = (filterType: string) => {
    setSelectedFilters(prev =>
      prev.includes(filterType) ? prev.filter(t => t !== filterType) : [...prev, filterType]
    );
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(prev => prev - 1);
    } else {
      setCurrentMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(prev => prev + 1);
    } else {
      setCurrentMonth(prev => prev + 1);
    }
  };

  const handleAddEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    let eventColor = 'bg-emerald-500';
    if (newType === 'task') eventColor = 'bg-blue-500';
    if (newType === 'event') eventColor = 'bg-purple-500';

    const newEv: CalendarEvent = {
      id: `custom-${Date.now()}`,
      title: newTitle,
      type: newType,
      date: newDate,
      time: newTime,
      color: eventColor,
      details: 'Created by user'
    };

    setEvents(prev => [...prev, newEv]);
    setShowAddEvent(false);
    setNewTitle('');
  };

  // Grid builder
  const renderCalendarCells = () => {
    const cells = [];
    
    // Blank padding cells for days before the 1st of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      cells.push(<div key={`empty-${i}`} className="min-h-[90px] border border-slate-100 bg-slate-50/35"></div>);
    }

    // Days in current month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayString = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dayEvents = filteredEvents.filter(e => e.date === dayString);

      cells.push(
        <div key={`day-${day}`} className="min-h-[95px] border border-slate-100 bg-white/70 p-2 hover:bg-sage-light/10 transition-colors flex flex-col justify-between group">
          <div className="flex justify-between items-center">
            <span className={`text-xs font-bold ${
              dayString === '2026-06-08' ? 'bg-sage text-white w-5 h-5 flex items-center justify-center rounded-full shadow-sm' : 'text-slate-700'
            }`}>
              {day}
            </span>
          </div>

          <div className="flex-1 mt-1.5 space-y-1 overflow-y-auto max-h-[60px] scrollbar-none">
            {dayEvents.map((ev, idx) => (
              <div
                key={idx}
                title={ev.details || ev.title}
                className={`${ev.color} text-[9px] text-white font-semibold px-1.5 py-0.5 rounded-md truncate max-w-full leading-tight cursor-pointer shadow-sm`}
              >
                {ev.time ? `${ev.time.split(' ')[0]} ${ev.title}` : ev.title}
              </div>
            ))}
          </div>
        </div>
      );
    }
    return cells;
  };

  return (
    <div className="space-y-6 page-transition">
      {/* Filters and Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Calendar Nav */}
        <div className="flex items-center gap-4 bg-white/60 p-2.5 rounded-3xl border border-sage-light/20 shadow-sm">
          <button onClick={handlePrevMonth} className="w-8 h-8 rounded-xl bg-white hover:bg-sage hover:text-white flex items-center justify-center text-slate-600 transition-all cursor-pointer">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-extrabold text-slate-800 heading-outfit w-36 text-center select-none">
            {monthNames[currentMonth]} {currentYear}
          </span>
          <button onClick={handleNextMonth} className="w-8 h-8 rounded-xl bg-white hover:bg-sage hover:text-white flex items-center justify-center text-slate-600 transition-all cursor-pointer">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 items-center">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold uppercase tracking-wider mr-2">
            <Filter className="w-4 h-4 text-slate-400" /> Filter:
          </div>
          {[
            { id: 'meeting', label: 'Meetings', color: 'bg-emerald-500' },
            { id: 'task', label: 'Tasks', color: 'bg-blue-500' },
            { id: 'event', label: 'Events/Leaves', color: 'bg-purple-500' },
            { id: 'deadline', label: 'Deadlines', color: 'bg-orange-500' },
            { id: 'holiday', label: 'Holidays', color: 'bg-yellow-500' },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => toggleFilter(f.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase transition-all shadow-sm cursor-pointer border ${
                selectedFilters.includes(f.id)
                  ? `${f.color} text-white border-transparent`
                  : 'bg-white text-slate-500 border-slate-100 hover:bg-slate-50'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${selectedFilters.includes(f.id) ? 'bg-white' : f.color}`}></span>
              {f.label}
            </button>
          ))}
          
          <button
            onClick={() => setShowAddEvent(true)}
            className="bg-sage text-white font-bold text-xs px-4 py-2 rounded-xl hover:bg-sage-dark flex items-center gap-1.5 shadow-md cursor-pointer ml-4"
          >
            <Plus className="w-4 h-4" /> Schedule
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Grid (7 cols) */}
        <div className="lg:col-span-3 glass-card rounded-3xl overflow-hidden border border-sage-light/30 shadow-md">
          {/* Days of Week */}
          <div className="grid grid-cols-7 bg-sage-light/20 border-b border-sage-light/30 py-3 text-center text-xs font-bold text-sage-dark tracking-wider">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d}>{d}</div>
            ))}
          </div>

          {/* Grid Cells */}
          <div className="grid grid-cols-7 border-collapse">
            {renderCalendarCells()}
          </div>
        </div>

        {/* Daily Schedule Summary list */}
        <div className="glass-card p-6 rounded-3xl border border-sage-light/20 flex flex-col justify-between h-[450px]">
          <div>
            <div className="flex items-center gap-2 border-b border-sage-light/20 pb-3 mb-4">
              <CalendarDays className="w-5 h-5 text-sage" />
              <h3 className="text-sm font-bold text-slate-800 heading-outfit">Today's Timeline</h3>
            </div>
            
            <div className="space-y-4 overflow-y-auto max-h-[300px] pr-1">
              {filteredEvents.filter(e => e.date === '2026-06-08').map((e, idx) => (
                <div key={idx} className="bg-ivory border-l-4 border-sage p-3.5 rounded-2xl flex flex-col gap-1.5 shadow-inner">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-800 truncate max-w-[140px]">{e.title}</span>
                    <span className="text-[9px] bg-sage/20 text-sage-dark px-2 py-0.5 rounded font-bold uppercase tracking-wide">
                      {e.type}
                    </span>
                  </div>
                  {e.time && (
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 font-semibold">
                      <Clock className="w-3.5 h-3.5" /> {e.time}
                    </div>
                  )}
                  {e.details && <p className="text-[10px] text-slate-500 leading-relaxed">{e.details}</p>}
                </div>
              ))}
              {filteredEvents.filter(e => e.date === '2026-06-08').length === 0 && (
                <p className="text-xs text-slate-400 text-center py-8">No scheduled activities for today.</p>
              )}
            </div>
          </div>
          
          <div className="bg-sage-light/20 p-3 rounded-2xl border border-sage-light/30 text-[10px] text-slate-500 leading-normal">
            💡 <strong>ProTip:</strong> Click the <strong>Schedule</strong> button to record new sprint reviews or group alignment calls.
          </div>
        </div>
      </div>

      {/* Add Event Dialog Modal */}
      {showAddEvent && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 mx-4"
          >
            <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 heading-outfit">Schedule Meeting / Event</h3>
            
            <form onSubmit={handleAddEventSubmit} className="space-y-4 text-slate-700">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Event Title</label>
                <input
                  required
                  type="text"
                  placeholder="Sprint Review, Team lunch..."
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-sage"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Category</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as any)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-2.5 py-2 focus:outline-none focus:ring-1 focus:ring-sage"
                  >
                    <option value="meeting">Meeting (Green)</option>
                    <option value="task">Task (Blue)</option>
                    <option value="event">Corporate Event (Purple)</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Target Time</label>
                  <input
                    type="time"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Target Date</label>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-sage"
                />
              </div>

              <div className="flex gap-2 justify-end pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddEvent(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-sage hover:bg-sage-dark text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md cursor-pointer"
                >
                  Confirm Event
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};
