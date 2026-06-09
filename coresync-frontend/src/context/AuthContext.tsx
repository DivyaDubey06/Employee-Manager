'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'HR' | 'MANAGER' | 'TEAM_LEAD' | 'EMPLOYEE';

export interface EmployeeProfile {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  role: Role;
  department: string;
  designation: string;
  joiningDate: string;
  contactNumber: string;
  profilePicture: string;
  skills: string[];
  certifications: string[];
  managerId: string | null;
  teamLeadId: string | null;
}

export interface SecurityEvent {
  id: string;
  action: string;
  ipAddress: string;
  userAgent: string;
  timestamp: string;
  isAnomaly: boolean;
  metadata?: string;
}

export interface ProjectData {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  status: 'Not Started' | 'In Progress' | 'Completed' | 'On Hold';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  budget: number;
  managerId: string;
  members: string[];
}

export interface TaskData {
  id: string;
  projectId: string;
  name: string;
  description: string;
  deadline: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'To Do' | 'In Progress' | 'Under Review' | 'Completed';
  progress: number; // 0, 25, 50, 75, 100
  assigneeId: string;
}

export interface ReviewData {
  id: string;
  revieweeId: string;
  reviewerId: string;
  reviewerName: string;
  technicalSkills: number; // 1-5
  communication: number; // 1-5
  teamwork: number; // 1-5
  problemSolving: number; // 1-5
  leadership: number; // 1-5
  timeManagement: number; // 1-5
  adaptability: number; // 1-5
  innovation: number; // 1-5
  overallScore: number;
  grade: string;
  strengths: string;
  improvement: string;
  goals: string;
  recommendPromotion: boolean;
  recommendTraining: boolean;
  comments: string;
  period: string;
  date: string;
}

export interface LeaveData {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  createdAt: string;
}

interface AuthContextType {
  currentUser: EmployeeProfile | null;
  currentRole: Role;
  employees: EmployeeProfile[];
  projects: ProjectData[];
  tasks: TaskData[];
  reviews: ReviewData[];
  leaves: LeaveData[];
  securityLogs: SecurityEvent[];
  suggestions: any[];
  switchRole: (role: Role) => void;
  loginUser: (email: string) => boolean;
  addEmployee: (emp: Omit<EmployeeProfile, 'id'>) => void;
  editEmployee: (id: string, emp: Partial<EmployeeProfile>) => void;
  deleteEmployee: (id: string) => void;
  addProject: (proj: Omit<ProjectData, 'id'>) => void;
  addTask: (task: Omit<TaskData, 'id'>) => void;
  updateTaskStatus: (taskId: string, status: TaskData['status'], progress: number) => void;
  addReview: (rev: Omit<ReviewData, 'id' | 'overallScore' | 'grade'>) => void;
  addLeave: (leave: Omit<LeaveData, 'id' | 'status' | 'createdAt'>) => void;
  updateLeaveStatus: (leaveId: string, status: LeaveData['status']) => void;
  addSuggestion: (title: string, description: string, type: string) => void;
  triggerSecurityAnomaly: (ip: string, email: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Initial Mock Employees Data representing the Hierarchy
const INITIAL_EMPLOYEES: EmployeeProfile[] = [
  {
    id: 'emp-1',
    employeeId: 'CS-001',
    name: 'Sophia Vance',
    email: 'sophia@coresync.com',
    role: 'SUPER_ADMIN',
    department: 'Executive',
    designation: 'CEO',
    joiningDate: '2022-01-15',
    contactNumber: '+1 (555) 019-2831',
    profilePicture: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
    skills: ['Strategic Planning', 'Leadership', 'Venture Capital', 'Business Development'],
    certifications: ['Executive MBA', 'PMP'],
    managerId: null,
    teamLeadId: null,
  },
  {
    id: 'emp-2',
    employeeId: 'CS-002',
    name: 'Marcus Sterling',
    email: 'marcus@coresync.com',
    role: 'ADMIN',
    department: 'Operations',
    designation: 'VP of Operations',
    joiningDate: '2022-06-10',
    contactNumber: '+1 (555) 014-9922',
    profilePicture: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=250',
    skills: ['Operations Management', 'Resource Planning', 'Enterprise Security'],
    certifications: ['ITIL Master', 'CISSP'],
    managerId: 'emp-1',
    teamLeadId: null,
  },
  {
    id: 'emp-3',
    employeeId: 'CS-003',
    name: 'Emily Watson',
    email: 'emily@coresync.com',
    role: 'HR',
    department: 'Human Resources',
    designation: 'HR Director',
    joiningDate: '2023-02-18',
    contactNumber: '+1 (555) 018-8833',
    profilePicture: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
    skills: ['Talent Acquisition', 'Conflict Resolution', 'Compensation & Benefits'],
    certifications: ['SHRM-SCP', 'PHR'],
    managerId: 'emp-1',
    teamLeadId: null,
  },
  {
    id: 'emp-4',
    employeeId: 'CS-004',
    name: 'David Miller',
    email: 'david@coresync.com',
    role: 'MANAGER',
    department: 'Engineering',
    designation: 'Engineering Manager',
    joiningDate: '2022-09-01',
    contactNumber: '+1 (555) 011-2345',
    profilePicture: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=250',
    skills: ['System Architecture', 'Agile Methodology', 'Team Management', 'Node.js'],
    certifications: ['Scrum Alliance CSP', 'AWS Solutions Architect'],
    managerId: 'emp-2',
    teamLeadId: null,
  },
  {
    id: 'emp-5',
    employeeId: 'CS-005',
    name: 'Alex Johnson',
    email: 'alex@coresync.com',
    role: 'TEAM_LEAD',
    department: 'Engineering',
    designation: 'Tech Lead - Frontend',
    joiningDate: '2023-05-12',
    contactNumber: '+1 (555) 013-4567',
    profilePicture: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    skills: ['React', 'Next.js', 'TailwindCSS', 'Performance Tuning'],
    certifications: ['Meta Front-End Developer', 'Vercel Certified Specialist'],
    managerId: 'emp-4',
    teamLeadId: null,
  },
  {
    id: 'emp-6',
    employeeId: 'CS-006',
    name: 'Chloe Chen',
    email: 'chloe@coresync.com',
    role: 'EMPLOYEE',
    department: 'Engineering',
    designation: 'Senior Frontend Developer',
    joiningDate: '2023-08-01',
    contactNumber: '+1 (555) 015-6789',
    profilePicture: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
    skills: ['React', 'TypeScript', 'State Management', 'Framer Motion'],
    certifications: ['Next.js App Router Certification'],
    managerId: 'emp-4',
    teamLeadId: 'emp-5',
  },
  {
    id: 'emp-7',
    employeeId: 'CS-007',
    name: 'Liam Davis',
    email: 'liam@coresync.com',
    role: 'EMPLOYEE',
    department: 'Engineering',
    designation: 'UI/UX Engineer',
    joiningDate: '2024-01-20',
    contactNumber: '+1 (555) 016-7890',
    profilePicture: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    skills: ['Figma', 'Prototyping', 'Vanilla CSS', 'TailwindCSS'],
    certifications: ['Google UX Design Certificate'],
    managerId: 'emp-4',
    teamLeadId: 'emp-5',
  },
  {
    id: 'emp-8',
    employeeId: 'CS-008',
    name: 'Ryan Thompson',
    email: 'ryan@coresync.com',
    role: 'EMPLOYEE',
    department: 'Engineering',
    designation: 'Junior Developer',
    joiningDate: '2024-03-05',
    contactNumber: '+1 (555) 017-8901',
    profilePicture: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250',
    skills: ['HTML', 'JavaScript', 'TailwindCSS', 'Git'],
    certifications: ['Responsive Web Design Certification'],
    managerId: 'emp-4',
    teamLeadId: 'emp-5',
  }
];

const INITIAL_PROJECTS: ProjectData[] = [
  {
    id: 'proj-1',
    name: 'CoreSync SaaS Platform',
    description: 'Developing the NextGen performance management & attendance ecosystem with rich visual diagnostics.',
    startDate: '2026-04-01',
    endDate: '2026-08-30',
    status: 'In Progress',
    priority: 'Urgent',
    budget: 85000,
    managerId: 'emp-4',
    members: ['emp-5', 'emp-6', 'emp-7', 'emp-8']
  },
  {
    id: 'proj-2',
    name: 'Enterprise Security Audit',
    description: 'Reviewing corporate network protocols, implementing RBAC guards, and logging telemetry patterns.',
    startDate: '2026-05-15',
    endDate: '2026-07-15',
    status: 'In Progress',
    priority: 'High',
    budget: 32000,
    managerId: 'emp-2',
    members: ['emp-4', 'emp-5']
  },
  {
    id: 'proj-3',
    name: 'HR Automation Integration',
    description: 'Syncing employee rewards, leave balances, and payroll reports directly into external accounting portals.',
    startDate: '2026-07-01',
    endDate: '2026-11-30',
    status: 'Not Started',
    priority: 'Medium',
    budget: 18000,
    managerId: 'emp-3',
    members: ['emp-6']
  }
];

const INITIAL_TASKS: TaskData[] = [
  {
    id: 'task-1',
    projectId: 'proj-1',
    name: 'Establish Sage Green Theme tokens',
    description: 'Implement primary HSL variables, glassmorphism card templates, and configure Tailwind utility tokens.',
    deadline: '2026-06-15',
    priority: 'High',
    status: 'Completed',
    progress: 100,
    assigneeId: 'emp-7'
  },
  {
    id: 'task-2',
    projectId: 'proj-1',
    name: 'Develop Interactive Org Hierarchy',
    description: 'Create an SVG tree visualization component detailing reporting lines from CEO to Employees.',
    deadline: '2026-06-20',
    priority: 'High',
    status: 'In Progress',
    progress: 50,
    assigneeId: 'emp-6'
  },
  {
    id: 'task-3',
    projectId: 'proj-1',
    name: 'Configure Check-In/Out logic',
    description: 'Hook up working hour calculations, break tracking counters, and link state logs to local storage.',
    deadline: '2026-06-25',
    priority: 'Urgent',
    status: 'In Progress',
    progress: 25,
    assigneeId: 'emp-6'
  },
  {
    id: 'task-4',
    projectId: 'proj-1',
    name: 'Write AI recommendation heuristic',
    description: 'Structure prompt filters for "Core" chatbot, generating contextual advice on goals and training metrics.',
    deadline: '2026-06-30',
    priority: 'Medium',
    status: 'To Do',
    progress: 0,
    assigneeId: 'emp-8'
  },
  {
    id: 'task-5',
    projectId: 'proj-2',
    name: 'Cybercrime Anomaly Tracking',
    description: 'Implement security guards detecting multiple authentication failures and logging metadata queries.',
    deadline: '2026-06-12',
    priority: 'High',
    status: 'Under Review',
    progress: 75,
    assigneeId: 'emp-5'
  }
];

const INITIAL_REVIEWS: ReviewData[] = [
  {
    id: 'rev-1',
    revieweeId: 'emp-6',
    reviewerId: 'emp-4',
    reviewerName: 'David Miller',
    technicalSkills: 5,
    communication: 4,
    teamwork: 5,
    problemSolving: 5,
    leadership: 4,
    timeManagement: 4,
    adaptability: 5,
    innovation: 5,
    overallScore: 4.6,
    grade: 'EXCELLENT',
    strengths: 'Outstanding Next.js proficiency. Self-starter who writes highly scalable components and maintains excellent documentation.',
    improvement: 'Can delegate more small layout tasks to junior team members to focus on architecture decisions.',
    goals: 'Lead the frontend refactoring of the main navigation controls and write test frameworks.',
    recommendPromotion: true,
    recommendTraining: false,
    comments: 'Chloe is an exemplary senior developer. Her work on the performance framework is state-of-the-art.',
    period: 'Q1-2026',
    date: '2026-04-10'
  },
  {
    id: 'rev-2',
    revieweeId: 'emp-8',
    reviewerId: 'emp-5',
    reviewerName: 'Alex Johnson',
    technicalSkills: 3,
    communication: 4,
    teamwork: 4,
    problemSolving: 3,
    leadership: 2,
    timeManagement: 3,
    adaptability: 4,
    innovation: 3,
    overallScore: 3.25,
    grade: 'GOOD',
    strengths: 'Eager to learn, takes feedback well, and implements layouts accurately.',
    improvement: 'Needs to focus on complex JavaScript logic and understanding React lifecycle hooks.',
    goals: 'Complete the advanced TypeScript webinar and practice modular coding.',
    recommendPromotion: false,
    recommendTraining: true,
    comments: 'Ryan shows solid progress as a junior dev. He has done a good job assisting with the styles configuration.',
    period: 'Q1-2026',
    date: '2026-04-12'
  }
];

const INITIAL_LEAVES: LeaveData[] = [
  {
    id: 'leave-1',
    employeeId: 'emp-6',
    employeeName: 'Chloe Chen',
    leaveType: 'Sick Leave',
    startDate: '2026-06-10',
    endDate: '2026-06-11',
    reason: 'Dental checkup and recovery.',
    status: 'Approved',
    createdAt: '2026-06-05T09:00:00Z'
  },
  {
    id: 'leave-2',
    employeeId: 'emp-8',
    employeeName: 'Ryan Thompson',
    leaveType: 'Casual Leave',
    startDate: '2026-06-20',
    endDate: '2026-06-22',
    reason: 'Family event out of town.',
    status: 'Pending',
    createdAt: '2026-06-07T14:30:00Z'
  }
];

const INITIAL_SECURITY_LOGS: SecurityEvent[] = [
  {
    id: 'sec-001',
    action: 'USER_LOGIN_SUCCESS',
    ipAddress: '192.168.1.45',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/125.0.0.0',
    timestamp: '2026-06-08T08:00:00Z',
    isAnomaly: false
  },
  {
    id: 'sec-002',
    action: 'USER_LOGIN_SUCCESS',
    ipAddress: '192.168.1.12',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15',
    timestamp: '2026-06-08T09:12:00Z',
    isAnomaly: false
  }
];

const INITIAL_SUGGESTIONS = [
  {
    id: 'sug-1',
    title: 'Gantt Chart Interactive Filtering',
    description: 'Add a search bar filter inside the Gantt chart view to filter by team member designation.',
    type: 'SUGGESTION',
    status: 'OPEN',
    reporterName: 'Chloe Chen',
    createdAt: '2026-06-07T10:15:00Z'
  },
  {
    id: 'sug-2',
    title: 'Dark Mode Table Contrast',
    description: 'Improve the font contrast of table headers in Dark Mode on the leave request rows.',
    type: 'UI_ISSUE',
    status: 'RESOLVED',
    reporterName: 'Liam Davis',
    createdAt: '2026-06-06T15:20:00Z'
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [employees, setEmployees] = useState<EmployeeProfile[]>(INITIAL_EMPLOYEES);
  const [projects, setProjects] = useState<ProjectData[]>(INITIAL_PROJECTS);
  const [tasks, setTasks] = useState<TaskData[]>(INITIAL_TASKS);
  const [reviews, setReviews] = useState<ReviewData[]>(INITIAL_REVIEWS);
  const [leaves, setLeaves] = useState<LeaveData[]>(INITIAL_LEAVES);
  const [securityLogs, setSecurityLogs] = useState<SecurityEvent[]>(INITIAL_SECURITY_LOGS);
  const [suggestions, setSuggestions] = useState<any[]>(INITIAL_SUGGESTIONS);

  const [currentUser, setCurrentUser] = useState<EmployeeProfile | null>(INITIAL_EMPLOYEES[0]); // Starts as Sophia Vance (Super Admin)
  const [currentRole, setCurrentRole] = useState<Role>('SUPER_ADMIN');

  useEffect(() => {
    // Automatically match role on user change
    if (currentUser) {
      setCurrentRole(currentUser.role);
    }
  }, [currentUser]);

  // Dev Switch Role Utility
  const switchRole = (role: Role) => {
    setCurrentRole(role);
    const matchedUser = employees.find(e => e.role === role);
    if (matchedUser) {
      setCurrentUser(matchedUser);
    }
  };

  // Login handler
  const loginUser = (email: string): boolean => {
    const user = employees.find(e => e.email.toLowerCase() === email.toLowerCase());
    if (user) {
      setCurrentUser(user);
      // Log login success
      const newLog: SecurityEvent = {
        id: `sec-${Date.now()}`,
        action: 'USER_LOGIN_SUCCESS',
        ipAddress: '192.168.1.100',
        userAgent: navigator.userAgent,
        timestamp: new Date().toISOString(),
        isAnomaly: false
      };
      setSecurityLogs(prev => [newLog, ...prev]);
      return true;
    }
    return false;
  };

  // Anomaly Telemetry Trigger (Cybercrime block Simulation)
  const triggerSecurityAnomaly = (ip: string, email: string) => {
    const newLog: SecurityEvent = {
      id: `sec-${Date.now()}`,
      action: 'SUSPICIOUS_BRUTE_FORCE',
      ipAddress: ip,
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString(),
      isAnomaly: true,
      metadata: `Target account: ${email}`
    };
    
    setSecurityLogs(prev => [newLog, ...prev]);

    // Automatically file a Suggestion/Incident Report
    const incidentReport = {
      id: `sug-${Date.now()}`,
      title: 'ALERT: Suspicious Login Activity',
      description: `Security telemetry flagged a consecutive password failure anomaly from IP ${ip} targeting ${email}. Source system user agent: ${navigator.userAgent}`,
      type: 'CYBERCRIME_ALERT',
      status: 'UNDER_INVESTIGATION',
      reporterName: 'SYSTEM CORE',
      createdAt: new Date().toISOString()
    };
    setSuggestions(prev => [incidentReport, ...prev]);
  };

  // Employee CRUD operations
  const addEmployee = (emp: Omit<EmployeeProfile, 'id'>) => {
    const newEmp: EmployeeProfile = {
      ...emp,
      id: `emp-${Date.now()}`
    };
    setEmployees(prev => [...prev, newEmp]);
  };

  const editEmployee = (id: string, emp: Partial<EmployeeProfile>) => {
    setEmployees(prev => prev.map(e => e.id === id ? { ...e, ...emp } : e));
  };

  const deleteEmployee = (id: string) => {
    setEmployees(prev => prev.filter(e => e.id !== id));
  };

  // Projects & Tasks
  const addProject = (proj: Omit<ProjectData, 'id'>) => {
    const newProj: ProjectData = {
      ...proj,
      id: `proj-${Date.now()}`
    };
    setProjects(prev => [...prev, newProj]);
  };

  const addTask = (task: Omit<TaskData, 'id'>) => {
    const newTask: TaskData = {
      ...task,
      id: `task-${Date.now()}`
    };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTaskStatus = (taskId: string, status: TaskData['status'], progress: number) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status, progress } : t));
  };

  // Reviews
  const addReview = (rev: Omit<ReviewData, 'id' | 'overallScore' | 'grade'>) => {
    const overall = parseFloat(((
      rev.technicalSkills + rev.communication + rev.teamwork + rev.problemSolving +
      rev.leadership + rev.timeManagement + rev.adaptability + rev.innovation
    ) / 8).toFixed(2));

    let grade = 'GOOD';
    if (overall >= 4.5) grade = 'EXCELLENT';
    else if (overall >= 3.5) grade = 'GOOD';
    else if (overall >= 2.5) grade = 'AVERAGE';
    else grade = 'NEEDS IMPROVEMENT';

    const newRev: ReviewData = {
      ...rev,
      id: `rev-${Date.now()}`,
      overallScore: overall,
      grade,
      date: new Date().toISOString().split('T')[0]
    };
    setReviews(prev => [newRev, ...prev]);
  };

  // Leave Management
  const addLeave = (leave: Omit<LeaveData, 'id' | 'status' | 'createdAt'>) => {
    const newLeave: LeaveData = {
      ...leave,
      id: `leave-${Date.now()}`,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    setLeaves(prev => [newLeave, ...prev]);
  };

  const updateLeaveStatus = (leaveId: string, status: LeaveData['status']) => {
    setLeaves(prev => prev.map(l => l.id === leaveId ? { ...l, status } : l));
  };

  // Suggestions & Issues
  const addSuggestion = (title: string, description: string, type: string) => {
    const newSug = {
      id: `sug-${Date.now()}`,
      title,
      description,
      type,
      status: type.includes('ALERT') || type.includes('INCIDENT') ? 'UNDER_INVESTIGATION' : 'OPEN',
      reporterName: currentUser?.name || 'Anonymous',
      createdAt: new Date().toISOString()
    };
    setSuggestions(prev => [newSug, ...prev]);
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      currentRole,
      employees,
      projects,
      tasks,
      reviews,
      leaves,
      securityLogs,
      suggestions,
      switchRole,
      loginUser,
      addEmployee,
      editEmployee,
      deleteEmployee,
      addProject,
      addTask,
      updateTaskStatus,
      addReview,
      addLeave,
      updateLeaveStatus,
      addSuggestion,
      triggerSecurityAnomaly
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
