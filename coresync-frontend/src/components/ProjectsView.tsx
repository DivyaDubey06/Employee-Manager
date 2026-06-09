'use client';

import React, { useState } from 'react';
import { useAuth, ProjectData, TaskData, EmployeeProfile } from '../context/AuthContext';
import { FolderKanban, CheckSquare, Plus, ChevronRight, MessageSquare, Paperclip, ArrowRightLeft, AlignLeft, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export const ProjectsView: React.FC = () => {
  const { projects, tasks, employees, currentRole, currentUser, addProject, addTask, updateTaskStatus } = useAuth();
  
  // Tab selector inside Projects Tab
  const [projectSubTab, setProjectSubTab] = useState<'board' | 'gantt' | 'list'>('board');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('proj-1');

  // Modal forms
  const [showAddProject, setShowAddProject] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);

  // New Project Form
  const [projName, setProjName] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projStart, setProjStart] = useState('2026-06-08');
  const [projEnd, setProjEnd] = useState('2026-09-30');
  const [projPriority, setProjPriority] = useState<'Low' | 'Medium' | 'High' | 'Urgent'>('Medium');
  const [projBudget, setProjBudget] = useState(25000);
  const [projMembers, setProjMembers] = useState<string[]>(['emp-5', 'emp-6']);

  // New Task Form
  const [taskName, setTaskName] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskDeadline, setTaskDeadline] = useState('2026-06-25');
  const [taskPriority, setTaskPriority] = useState<'Low' | 'Medium' | 'High' | 'Urgent'>('Medium');
  const [taskAssignee, setTaskAssignee] = useState('emp-6');

  // Active Project Ref
  const activeProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  // Calculations for project progress
  const getProjectProgress = (pId: string) => {
    const projTasks = tasks.filter(t => t.projectId === pId);
    if (projTasks.length === 0) return 0;
    const totalProgress = projTasks.reduce((acc, t) => acc + t.progress, 0);
    return Math.round(totalProgress / projTasks.length);
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projName.trim()) return;

    addProject({
      name: projName,
      description: projDesc,
      startDate: projStart,
      endDate: projEnd,
      status: 'In Progress',
      priority: projPriority,
      budget: projBudget,
      managerId: currentUser?.id || 'emp-4',
      members: projMembers
    });

    setShowAddProject(false);
    setProjName('');
    setProjDesc('');
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName.trim()) return;

    addTask({
      projectId: selectedProjectId,
      name: taskName,
      description: taskDesc,
      deadline: taskDeadline,
      priority: taskPriority,
      status: 'To Do',
      progress: 0,
      assigneeId: taskAssignee
    });

    setShowAddTask(false);
    setTaskName('');
    setTaskDesc('');
  };

  const advanceTask = (task: TaskData) => {
    let nextStatus: TaskData['status'] = 'To Do';
    let progress = 0;

    if (task.status === 'To Do') {
      nextStatus = 'In Progress';
      progress = 25;
    } else if (task.status === 'In Progress') {
      nextStatus = 'Under Review';
      progress = 75;
    } else if (task.status === 'Under Review') {
      nextStatus = 'Completed';
      progress = 100;
    } else {
      nextStatus = 'To Do';
      progress = 0;
    }

    updateTaskStatus(task.id, nextStatus, progress);
  };

  // Kanban Filtered Lists
  const projectTasks = tasks.filter(t => t.projectId === selectedProjectId);
  const todoTasks = projectTasks.filter(t => t.status === 'To Do');
  const progressTasks = projectTasks.filter(t => t.status === 'In Progress');
  const reviewTasks = projectTasks.filter(t => t.status === 'Under Review');
  const completedTasks = projectTasks.filter(t => t.status === 'Completed');

  // Can manage projects (Manager/Admin roles)
  const isManagerOrAdmin = currentRole === 'SUPER_ADMIN' || currentRole === 'ADMIN' || currentRole === 'MANAGER' || currentRole === 'TEAM_LEAD';

  return (
    <div className="space-y-6 page-transition">
      {/* Selector and Sub-tabs */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-sage-light/20 pb-3">
        <div className="flex gap-2 items-center">
          <label className="text-xs font-bold text-slate-500 mr-2">Active Project:</label>
          <select
            value={selectedProjectId}
            onChange={(e) => setSelectedProjectId(e.target.value)}
            className="text-xs font-bold bg-white text-slate-700 p-2 rounded-xl border border-sage-light focus:outline-none focus:ring-1 focus:ring-sage shadow-sm"
          >
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setProjectSubTab('board')}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
              projectSubTab === 'board' ? 'bg-sage text-white shadow-md' : 'bg-white text-slate-500 hover:bg-slate-50'
            }`}
          >
            Kanban Board
          </button>
          <button
            onClick={() => setProjectSubTab('gantt')}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              projectSubTab === 'gantt' ? 'bg-sage text-white shadow-md' : 'bg-white text-slate-500 hover:bg-slate-50'
            }`}
          >
            <Calendar className="w-4 h-4" /> Gantt Timeline
          </button>
          <button
            onClick={() => setProjectSubTab('list')}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
              projectSubTab === 'list' ? 'bg-sage text-white shadow-md' : 'bg-white text-slate-500 hover:bg-slate-50'
            }`}
          >
            Projects Directory
          </button>
        </div>

        <div className="flex gap-2">
          {isManagerOrAdmin && (
            <>
              <button
                onClick={() => setShowAddTask(true)}
                className="bg-white border border-sage text-sage-dark font-bold text-xs px-4 py-2 rounded-xl hover:bg-sage/10 transition-colors shadow-sm cursor-pointer"
              >
                Add Task
              </button>
              <button
                onClick={() => setShowAddProject(true)}
                className="bg-sage hover:bg-sage-dark text-white font-bold text-xs px-4 py-2 rounded-xl shadow-md flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> New Project
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Views */}
      {projectSubTab === 'board' && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[460px] overflow-hidden">
          {/* TO DO COLUMN */}
          <div className="bg-slate-50/60 rounded-3xl p-4 flex flex-col h-full border border-slate-100/50 shadow-inner">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-200/40">
              <h4 className="text-xs font-extrabold text-slate-700 tracking-wide uppercase">To Do ({todoTasks.length})</h4>
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
            </div>
            
            <div className="flex-1 space-y-3 overflow-y-auto pr-1">
              {todoTasks.map(task => (
                <div key={task.id} className="bg-white border border-slate-100 p-3.5 rounded-2xl shadow-sm space-y-2 group">
                  <div className="flex justify-between items-start">
                    <h5 className="text-xs font-bold text-slate-800 leading-tight truncate max-w-[120px]">{task.name}</h5>
                    <span className="text-[8px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-bold uppercase">{task.priority}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">{task.description}</p>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-[8px] font-bold text-slate-400">Due: {task.deadline}</span>
                    <button
                      onClick={() => advanceTask(task)}
                      className="w-6 h-6 rounded-lg bg-sage-light/25 hover:bg-sage flex items-center justify-center text-sage hover:text-white transition-all cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* IN PROGRESS */}
          <div className="bg-slate-50/60 rounded-3xl p-4 flex flex-col h-full border border-slate-100/50 shadow-inner">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-200/40">
              <h4 className="text-xs font-extrabold text-slate-700 tracking-wide uppercase">In Progress ({progressTasks.length})</h4>
              <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse"></span>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto pr-1">
              {progressTasks.map(task => (
                <div key={task.id} className="bg-white border border-slate-100 p-3.5 rounded-2xl shadow-sm space-y-2">
                  <div className="flex justify-between items-start">
                    <h5 className="text-xs font-bold text-slate-800 leading-tight truncate max-w-[120px]">{task.name}</h5>
                    <span className="text-[8px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-bold uppercase">{task.priority}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">{task.description}</p>
                  
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] text-slate-500 font-bold">
                      <span>Task Progress</span>
                      <span>{task.progress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-400 rounded-full" style={{ width: `${task.progress}%` }}></div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <span className="text-[8px] font-bold text-slate-400">Due: {task.deadline}</span>
                    <button
                      onClick={() => advanceTask(task)}
                      className="w-6 h-6 rounded-lg bg-sage-light/25 hover:bg-sage flex items-center justify-center text-sage hover:text-white transition-all cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* UNDER REVIEW */}
          <div className="bg-slate-50/60 rounded-3xl p-4 flex flex-col h-full border border-slate-100/50 shadow-inner">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-200/40">
              <h4 className="text-xs font-extrabold text-slate-700 tracking-wide uppercase">Under Review ({reviewTasks.length})</h4>
              <span className="w-2.5 h-2.5 rounded-full bg-accent-gold"></span>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto pr-1">
              {reviewTasks.map(task => (
                <div key={task.id} className="bg-white border border-slate-100 p-3.5 rounded-2xl shadow-sm space-y-2">
                  <div className="flex justify-between items-start">
                    <h5 className="text-xs font-bold text-slate-800 leading-tight truncate max-w-[120px]">{task.name}</h5>
                    <span className="text-[8px] bg-amber-50 text-amber-600 px-1.5 py-0.5 rounded font-bold uppercase">{task.priority}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">{task.description}</p>
                  
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-[8px] font-bold text-slate-400">Due: {task.deadline}</span>
                    <button
                      onClick={() => advanceTask(task)}
                      className="w-6 h-6 rounded-lg bg-sage-light/25 hover:bg-sage flex items-center justify-center text-sage hover:text-white transition-all cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* COMPLETED */}
          <div className="bg-slate-50/60 rounded-3xl p-4 flex flex-col h-full border border-slate-100/50 shadow-inner">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-200/40">
              <h4 className="text-xs font-extrabold text-slate-700 tracking-wide uppercase">Completed ({completedTasks.length})</h4>
              <span className="w-2.5 h-2.5 rounded-full bg-sage"></span>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto pr-1">
              {completedTasks.map(task => (
                <div key={task.id} className="bg-white border border-slate-100 p-3.5 rounded-2xl shadow-sm space-y-2 opacity-75">
                  <div className="flex justify-between items-start">
                    <h5 className="text-xs font-bold text-slate-800 leading-tight truncate max-w-[120px]">{task.name}</h5>
                    <span className="text-[8px] bg-sage/20 text-sage-dark px-1.5 py-0.5 rounded font-bold uppercase">{task.priority}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed line-through">{task.description}</p>
                  
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-[8px] font-bold text-slate-400">Done: {task.deadline}</span>
                    <button
                      onClick={() => advanceTask(task)}
                      className="w-6 h-6 rounded-lg bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-all cursor-pointer"
                      title="Reset task to To Do"
                    >
                      <ArrowRightLeft className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Gantt Timeline View */}
      {projectSubTab === 'gantt' && (
        <div className="glass-card p-6 rounded-3xl border border-sage-light/20 min-h-[350px]">
          <div className="flex items-center gap-2 border-b border-sage-light/20 pb-3 mb-6">
            <FolderKanban className="w-5 h-5 text-sage" />
            <h3 className="text-sm font-bold text-slate-800 heading-outfit">Corporate Project Schedules</h3>
          </div>

          <div className="space-y-6">
            {/* Timeline Axis */}
            <div className="grid grid-cols-5 text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">
              <div>April 2026</div>
              <div>May 2026</div>
              <div>June 2026</div>
              <div>July 2026</div>
              <div>August 2026</div>
            </div>

            {/* Gantt bars */}
            {projects.map((proj) => {
              const progressVal = getProjectProgress(proj.id);
              // Simple positioning calculations based on project name for prototype rendering
              let flexStartOffset = 'col-start-1';
              let widthSpan = 'col-span-3';

              if (proj.name.includes('Security')) {
                flexStartOffset = 'col-start-2';
                widthSpan = 'col-span-2';
              } else if (proj.name.includes('Automation')) {
                flexStartOffset = 'col-start-3';
                widthSpan = 'col-span-3';
              }

              return (
                <div key={proj.id} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold text-slate-700">
                    <span>{proj.name}</span>
                    <span className="text-sage-dark">{progressVal}% Progress</span>
                  </div>
                  <div className="grid grid-cols-5 bg-slate-50 rounded-xl py-2 px-1">
                    <div className={`${flexStartOffset} ${widthSpan} h-8 rounded-xl bg-sage-light/30 border border-sage shadow-sm flex items-center justify-between px-3 relative overflow-hidden`}>
                      {/* Active progress color slide inside the Gantt bar */}
                      <div className="absolute left-0 top-0 h-full bg-sage/20 transition-all duration-500" style={{ width: `${progressVal}%` }}></div>
                      
                      <span className="text-[10px] font-bold text-slate-700 truncate z-10 leading-none">{proj.startDate} to {proj.endDate}</span>
                      <span className="text-[9px] bg-white text-sage-dark px-1.5 py-0.5 rounded font-extrabold z-10 shadow-sm leading-none">
                        {proj.priority}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Projects Directory List */}
      {projectSubTab === 'list' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map(proj => {
            const progressVal = getProjectProgress(proj.id);
            const managerName = employees.find(e => e.id === proj.managerId)?.name || 'N/A';
            return (
              <div key={proj.id} className="glass-card p-5 rounded-3xl border border-sage-light/20 flex flex-col justify-between h-[250px]">
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 leading-tight">{proj.name}</h4>
                      <span className="text-[9px] text-slate-400 mt-1 block font-semibold uppercase">Led by {managerName}</span>
                    </div>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                      proj.priority === 'Urgent' ? 'bg-accent-coral/20 text-accent-coral' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {proj.priority}
                    </span>
                  </div>
                  
                  <p className="text-[10px] text-slate-500 mt-3.5 leading-relaxed line-clamp-2">{proj.description}</p>
                </div>

                <div className="space-y-2.5">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold text-slate-600">
                      <span>Project Completion</span>
                      <span className="text-sage-dark">{progressVal}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-sage rounded-full" style={{ width: `${progressVal}%` }}></div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-semibold text-slate-400">
                    <span>Budget: ${proj.budget.toLocaleString()}</span>
                    <span>Deadline: {proj.endDate}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Project Dialog */}
      {showAddProject && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 mx-4 max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 heading-outfit">Create New Project</h3>
            
            <form onSubmit={handleCreateProject} className="space-y-4 text-slate-700">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Project Name</label>
                <input
                  required
                  type="text"
                  placeholder="Employee Loyalty Index, Mobile Portal..."
                  value={projName}
                  onChange={(e) => setProjName(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Description</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Outline core objectives, sprints, and timeline targets..."
                  value={projDesc}
                  onChange={(e) => setProjDesc(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Start Date</label>
                  <input
                    type="date"
                    required
                    value={projStart}
                    onChange={(e) => setProjStart(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">End Date</label>
                  <input
                    type="date"
                    required
                    value={projEnd}
                    onChange={(e) => setProjEnd(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Priority</label>
                  <select
                    value={projPriority}
                    onChange={(e) => setProjPriority(e.target.value as any)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-2 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage bg-slate-50"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Allocated Budget ($)</label>
                  <input
                    type="number"
                    value={projBudget}
                    onChange={(e) => setProjBudget(parseFloat(e.target.value))}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddProject(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-sage hover:bg-sage-dark text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md cursor-pointer"
                >
                  Confirm Project
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Add Task Dialog */}
      {showAddTask && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 mx-4 max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 heading-outfit">Create Sprint Task</h3>
            
            <form onSubmit={handleCreateTask} className="space-y-4 text-slate-700">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Task Title</label>
                <input
                  required
                  type="text"
                  placeholder="Refactor auth route, complete audit list..."
                  value={taskName}
                  onChange={(e) => setTaskName(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Instructions / Description</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Detail sprint checkpoints and deliverables needed..."
                  value={taskDesc}
                  onChange={(e) => setTaskDesc(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Priority</label>
                  <select
                    value={taskPriority}
                    onChange={(e) => setTaskPriority(e.target.value as any)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-2 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage bg-slate-50"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Deadline</label>
                  <input
                    type="date"
                    required
                    value={taskDeadline}
                    onChange={(e) => setTaskDeadline(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Team Assignee</label>
                <select
                  value={taskAssignee}
                  onChange={(e) => setTaskAssignee(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-2 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage bg-slate-50"
                >
                  {employees.filter(e => e.department === 'Engineering').map(e => (
                    <option key={e.id} value={e.id}>{e.name} ({e.designation})</option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddTask(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-sage hover:bg-sage-dark text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md cursor-pointer"
                >
                  Assign Task
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};
