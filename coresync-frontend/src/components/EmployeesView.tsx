'use client';

import React, { useState } from 'react';
import { useAuth, EmployeeProfile, Role } from '../context/AuthContext';
import { Users, Search, Plus, Edit2, Trash2, GitFork, UserPlus, Info, Check, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const EmployeesView: React.FC = () => {
  const { employees, currentRole, currentUser, addEmployee, editEmployee, deleteEmployee } = useAuth();
  
  // Search & Tab States
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSubTab, setActiveSubTab] = useState<'directory' | 'hierarchy'>('directory');
  
  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedEmp, setSelectedEmp] = useState<EmployeeProfile | null>(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formEmpId, setFormEmpId] = useState('');
  const [formRole, setFormRole] = useState<Role>('EMPLOYEE');
  const [formDept, setFormDept] = useState('Engineering');
  const [formDesig, setFormDesig] = useState('Frontend Developer');
  const [formPhone, setFormPhone] = useState('');
  const [formManager, setFormManager] = useState('emp-4');
  const [formLead, setFormLead] = useState('emp-5');
  const [formSkills, setFormSkills] = useState('');
  const [formCerts, setFormCerts] = useState('');

  // Access check
  const canModify = currentRole === 'SUPER_ADMIN' || currentRole === 'ADMIN' || currentRole === 'HR';

  // Filters based on Role
  let visibleEmployees = employees;
  if (currentRole === 'MANAGER') {
    // Managers see only engineering department
    visibleEmployees = employees.filter(e => e.department === 'Engineering');
  } else if (currentRole === 'EMPLOYEE' && currentUser) {
    // Employees see only themselves and their team lead/manager
    visibleEmployees = employees.filter(e => e.id === currentUser.id || e.id === currentUser.managerId || e.id === currentUser.teamLeadId);
  }

  const filteredEmployees = visibleEmployees.filter(e =>
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenAdd = () => {
    setSelectedEmp(null);
    setFormName('');
    setFormEmail('');
    setFormEmpId(`CS-0${employees.length + 1}`);
    setFormRole('EMPLOYEE');
    setFormDept('Engineering');
    setFormDesig('Software Engineer');
    setFormPhone('');
    setFormManager('emp-4');
    setFormLead('emp-5');
    setFormSkills('React, JavaScript');
    setFormCerts('AWS Cloud Practitioner');
    setShowAddModal(true);
  };

  const handleOpenEdit = (emp: EmployeeProfile) => {
    setSelectedEmp(emp);
    setFormName(emp.name);
    setFormEmail(emp.email);
    setFormEmpId(emp.employeeId);
    setFormRole(emp.role);
    setFormDept(emp.department);
    setFormDesig(emp.designation);
    setFormPhone(emp.contactNumber || '');
    setFormManager(emp.managerId || '');
    setFormLead(emp.teamLeadId || '');
    setFormSkills(emp.skills.join(', '));
    setFormCerts(emp.certifications.join(', '));
    setShowAddModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const skillsArray = formSkills.split(',').map(s => s.trim()).filter(s => s.length > 0);
    const certsArray = formCerts.split(',').map(c => c.trim()).filter(c => c.length > 0);

    const data = {
      name: formName,
      email: formEmail,
      employeeId: formEmpId,
      role: formRole,
      department: formDept,
      designation: formDesig,
      joiningDate: selectedEmp ? selectedEmp.joiningDate : new Date().toISOString().split('T')[0],
      contactNumber: formPhone,
      profilePicture: selectedEmp ? selectedEmp.profilePicture : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
      skills: skillsArray,
      certifications: certsArray,
      managerId: formManager || null,
      teamLeadId: formLead || null,
    };

    if (selectedEmp) {
      editEmployee(selectedEmp.id, data);
    } else {
      addEmployee(data);
    }

    setShowAddModal(false);
  };

  // Render Org Hierarchy Nodes recursively or sequentially
  const renderHierarchyTree = () => {
    // Find Sophia (CEO)
    const ceo = employees.find(e => e.designation === 'CEO');
    if (!ceo) return null;

    // Direct reports under Sophia
    const ceoReports = employees.filter(e => e.managerId === ceo.id);

    return (
      <div className="flex flex-col items-center py-6 space-y-8 overflow-x-auto select-none">
        {/* Level 1: CEO */}
        <div className="flex flex-col items-center">
          <div className="bg-sage text-white px-5 py-3.5 rounded-3xl text-center shadow-lg border border-sage-dark relative w-48">
            <span className="text-[8px] bg-white/20 px-2.5 py-0.5 rounded font-bold uppercase block tracking-wider mb-1">Executive Head</span>
            <p className="text-xs font-bold leading-tight">{ceo.name}</p>
            <p className="text-[10px] text-mint-light mt-0.5">{ceo.designation}</p>
          </div>
          <div className="w-0.5 h-8 bg-sage-light"></div>
        </div>

        {/* Level 2: VP / Directors / Admins */}
        <div className="flex flex-col md:flex-row items-start justify-center gap-10">
          {ceoReports.map((report) => {
            // Level 3 reports (under VP Operations e.g. Engineering Manager, or HR reports)
            const reportsUnderVP = employees.filter(e => e.managerId === report.id);

            return (
              <div key={report.id} className="flex flex-col items-center">
                <div className="bg-white/80 border border-sage-light px-5 py-3 rounded-2xl text-center shadow-md w-44">
                  <span className="text-[8px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-bold uppercase block tracking-wider mb-1">Operations</span>
                  <p className="text-xs font-extrabold text-slate-800 leading-tight">{report.name}</p>
                  <p className="text-[9px] text-sage-dark font-semibold mt-0.5">{report.designation}</p>
                </div>
                
                {reportsUnderVP.length > 0 && (
                  <>
                    <div className="w-0.5 h-6 bg-sage-light/60"></div>
                    <div className="flex gap-6 items-start">
                      {reportsUnderVP.map((manager) => {
                        // Level 4: Team Leads & Employees under engineering manager
                        const reportsUnderManager = employees.filter(e => e.managerId === manager.id);
                        
                        return (
                          <div key={manager.id} className="flex flex-col items-center">
                            <div className="bg-mint-light border border-sage-light/50 px-4 py-2.5 rounded-xl text-center shadow-sm w-36">
                              <p className="text-xs font-extrabold text-slate-700 leading-tight">{manager.name}</p>
                              <p className="text-[8px] text-slate-400 font-semibold mt-0.5">{manager.designation}</p>
                            </div>

                            {reportsUnderManager.length > 0 && (
                              <>
                                <div className="w-0.5 h-6 bg-sage-light/40"></div>
                                <div className="flex gap-4 items-start">
                                  {reportsUnderManager.map((lead) => {
                                    // Lowest levels (Employees under team lead)
                                    const directDevs = employees.filter(e => e.teamLeadId === lead.id);

                                    return (
                                      <div key={lead.id} className="flex flex-col items-center">
                                        <div className="bg-ivory border border-slate-100 px-3.5 py-2 rounded-xl text-center shadow-inner w-32">
                                          <p className="text-[11px] font-bold text-slate-700 leading-tight">{lead.name}</p>
                                          <p className="text-[8px] text-slate-400 mt-0.5 truncate">{lead.designation}</p>
                                        </div>

                                        {directDevs.length > 0 && (
                                          <>
                                            <div className="w-0.5 h-4 bg-slate-200"></div>
                                            <div className="space-y-2">
                                              {directDevs.map(dev => (
                                                <div key={dev.id} className="bg-white border border-slate-100 px-3 py-1.5 rounded-lg text-center w-28 shadow-sm">
                                                  <p className="text-[10px] font-semibold text-slate-600 leading-none">{dev.name}</p>
                                                  <span className="text-[7px] text-slate-400 block mt-0.5">{dev.designation}</span>
                                                </div>
                                              ))}
                                            </div>
                                          </>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 page-transition">
      {/* Tab Selectors */}
      <div className="flex items-center justify-between border-b border-sage-light/20 pb-3">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveSubTab('directory')}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'directory' ? 'bg-sage text-white shadow-md' : 'bg-white text-slate-500 hover:bg-slate-50'
            }`}
          >
            Employee Directory
          </button>
          <button
            onClick={() => setActiveSubTab('hierarchy')}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeSubTab === 'hierarchy' ? 'bg-sage text-white shadow-md' : 'bg-white text-slate-500 hover:bg-slate-50'
            }`}
          >
            <GitFork className="w-4 h-4" /> Organization Tree
          </button>
        </div>

        {activeSubTab === 'directory' && (
          <div className="flex gap-3 items-center">
            <div className="relative">
              <input
                type="text"
                placeholder="Search index, name, department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="text-xs border border-slate-200 rounded-xl pl-9 pr-3 py-2 w-64 focus:outline-none focus:ring-1 focus:ring-sage bg-white"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            {canModify && (
              <button
                onClick={handleOpenAdd}
                className="bg-sage hover:bg-sage-dark text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Provision
              </button>
            )}
          </div>
        )}
      </div>

      {/* Main rendering */}
      {activeSubTab === 'directory' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEmployees.map((emp) => (
            <div key={emp.id} className="glass-card p-5 rounded-3xl border border-sage-light/20 flex flex-col justify-between h-[280px]">
              <div>
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={emp.profilePicture}
                      alt={emp.name}
                      className="w-12 h-12 rounded-full border border-sage-light object-cover shadow-sm"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 leading-none">{emp.name}</h4>
                      <span className="text-[9px] text-sage-dark font-bold mt-1 block uppercase tracking-wider">{emp.designation}</span>
                    </div>
                  </div>
                  <span className="text-[9px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                    {emp.employeeId}
                  </span>
                </div>

                {/* Info List */}
                <div className="space-y-1.5 mt-4 text-[10px] font-semibold text-slate-500">
                  <div className="flex justify-between">
                    <span>Department</span>
                    <span className="text-slate-700">{emp.department}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Email Address</span>
                    <span className="text-slate-700 truncate max-w-[150px]">{emp.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date of Joining</span>
                    <span className="text-slate-700">{emp.joiningDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Contact Line</span>
                    <span className="text-slate-700">{emp.contactNumber || 'N/A'}</span>
                  </div>
                </div>

                {/* Skills array */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {emp.skills.slice(0, 3).map((skill, i) => (
                    <span key={i} className="bg-sage/10 text-sage-dark text-[8px] font-bold px-2 py-0.5 rounded-md">
                      {skill}
                    </span>
                  ))}
                  {emp.skills.length > 3 && (
                    <span className="text-[8px] text-slate-400 font-bold self-center">+{emp.skills.length - 3} more</span>
                  )}
                </div>
              </div>

              {/* Actions footer */}
              {canModify && (
                <div className="flex gap-2 justify-end border-t border-slate-50 pt-3 mt-3">
                  <button
                    onClick={() => handleOpenEdit(emp)}
                    className="w-8 h-8 rounded-lg bg-slate-50 hover:bg-sage-light/25 flex items-center justify-center text-slate-500 hover:text-sage transition-colors cursor-pointer"
                    title="Edit profile"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteEmployee(emp.id)}
                    className="w-8 h-8 rounded-lg bg-slate-50 hover:bg-accent-coral/25 flex items-center justify-center text-slate-500 hover:text-accent-coral transition-colors cursor-pointer"
                    title="Archive profile"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ))}
          {filteredEmployees.length === 0 && (
            <div className="col-span-full py-12 text-center text-xs text-slate-400">
              No matching employees found in registry.
            </div>
          )}
        </div>
      ) : (
        <div className="glass-card p-6 rounded-3xl border border-sage-light/20 min-h-[450px]">
          <div className="flex items-center gap-2 border-b border-sage-light/20 pb-3 mb-4">
            <GitFork className="w-5 h-5 text-sage animate-pulse" />
            <h3 className="text-sm font-bold text-slate-800 heading-outfit">Corporate Hierarchy Mapping</h3>
          </div>
          {renderHierarchyTree()}
        </div>
      )}

      {/* Add / Edit Profile Dialog Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 mx-4 max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 heading-outfit">
              {selectedEmp ? 'Modify Employee Profile' : 'Provision Employee Profile'}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4 text-slate-700">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Full Name</label>
                  <input
                    required
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Corporate Email</label>
                  <input
                    required
                    type="email"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Employee ID</label>
                  <input
                    required
                    type="text"
                    value={formEmpId}
                    onChange={(e) => setFormEmpId(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Department</label>
                  <select
                    value={formDept}
                    onChange={(e) => setFormDept(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-2 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage bg-slate-50"
                  >
                    <option value="Executive">Executive</option>
                    <option value="Operations">Operations</option>
                    <option value="Human Resources">Human Resources</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Design">Design</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">System Role</label>
                  <select
                    value={formRole}
                    onChange={(e) => setFormRole(e.target.value as Role)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-2 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage bg-slate-50"
                  >
                    <option value="SUPER_ADMIN">Super Admin</option>
                    <option value="ADMIN">Admin</option>
                    <option value="HR">HR</option>
                    <option value="MANAGER">Manager</option>
                    <option value="TEAM_LEAD">Team Lead</option>
                    <option value="EMPLOYEE">Employee</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Designation</label>
                  <input
                    required
                    type="text"
                    value={formDesig}
                    onChange={(e) => setFormDesig(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Contact Number</label>
                  <input
                    type="text"
                    placeholder="+1 (555) 012-3456"
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Reporting Manager</label>
                  <select
                    value={formManager}
                    onChange={(e) => setFormManager(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-2 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage bg-slate-50"
                  >
                    <option value="">No Manager (Sophia Vance)</option>
                    {employees.filter(e => e.role === 'MANAGER' || e.role === 'ADMIN' || e.role === 'SUPER_ADMIN').map(e => (
                      <option key={e.id} value={e.id}>{e.name} ({e.designation})</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Reporting Team Lead (Optional)</label>
                  <select
                    value={formLead}
                    onChange={(e) => setFormLead(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-2 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage bg-slate-50"
                  >
                    <option value="">No Team Lead</option>
                    {employees.filter(e => e.role === 'TEAM_LEAD').map(e => (
                      <option key={e.id} value={e.id}>{e.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Skills (Comma-separated)</label>
                <input
                  type="text"
                  placeholder="React, Next.js, Node.js"
                  value={formSkills}
                  onChange={(e) => setFormSkills(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Certifications (Comma-separated)</label>
                <input
                  type="text"
                  placeholder="AWS Solutions Architect, PMP"
                  value={formCerts}
                  onChange={(e) => setFormCerts(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-sage"
                />
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-sage hover:bg-sage-dark text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md cursor-pointer"
                >
                  {selectedEmp ? 'Update' : 'Confirm'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};
