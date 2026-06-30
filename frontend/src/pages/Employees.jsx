import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { Plus, UserPlus, ShieldCheck, Users, Briefcase, Layers } from 'lucide-react';

const roleOptions = ['Company Admin', 'Product Manager', 'Warranty Manager', 'Repair Coordinator', 'Logistics Manager'];
const departmentOptions = ['Operations', 'Quality', 'Logistics', 'Engineering', 'Support'];

const initialEmployees = [
  { id: 'EMP001', name: 'Aarav Singh', email: 'aarav@bharatledger.com', role: 'Company Admin', department: 'Operations', status: 'Active', lastSeen: '2026-06-28' },
  { id: 'EMP002', name: 'Nitya Sharma', email: 'nitya@bharatledger.com', role: 'Product Manager', department: 'Engineering', status: 'Active', lastSeen: '2026-06-29' },
];

const Employees = () => {
  const [employees, setEmployees] = useState(initialEmployees);
  const [invite, setInvite] = useState({ name: '', email: '', role: 'Product Manager', department: 'Engineering' });
  const [filter, setFilter] = useState('All');
  const [message, setMessage] = useState('');

  const filteredEmployees = filter === 'All' ? employees : employees.filter((employee) => employee.department === filter);

  const handleInvite = (e) => {
    e.preventDefault();
    if (!invite.name || !invite.email) {
      setMessage('Please fill employee name and email.');
      return;
    }

    setEmployees((prev) => [
      ...prev,
      {
        id: `EMP00${prev.length + 1}`,
        name: invite.name,
        email: invite.email,
        role: invite.role,
        department: invite.department,
        status: 'Pending',
        lastSeen: 'Pending',
      },
    ]);
    setInvite({ name: '', email: '', role: 'Product Manager', department: 'Engineering' });
    setMessage('Invitation request sent. Pending acceptance from employee.');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">Employees</h2>
              <p className="text-xs text-slate-400">Manage invitations, roles, departments, and access permissions across your organization.</p>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-purple-400" />
              <span className="text-xs text-slate-400">{employees.length} Total employees</span>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-6">
            <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">Invite Employees</h3>
                  <p className="text-xs text-slate-400">Issue invitation emails and assign internal roles.</p>
                </div>
                <button className="inline-flex items-center gap-2 rounded-2xl bg-purple-600 px-4 py-2 text-xs font-semibold text-white hover:bg-purple-500 transition-all">
                  <Plus className="w-4 h-4" />
                  Invite New Employee
                </button>
              </div>
              <form onSubmit={handleInvite} className="grid grid-cols-1 gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={invite.name}
                    onChange={(e) => setInvite((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Employee Name"
                    className="rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100"
                  />
                  <input
                    type="email"
                    value={invite.email}
                    onChange={(e) => setInvite((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="Employee Email"
                    className="rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <select
                    value={invite.role}
                    onChange={(e) => setInvite((prev) => ({ ...prev, role: e.target.value }))}
                    className="rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100"
                  >
                    {roleOptions.map((role) => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                  <select
                    value={invite.department}
                    onChange={(e) => setInvite((prev) => ({ ...prev, department: e.target.value }))}
                    className="rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100"
                  >
                    {departmentOptions.map((dept) => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
                <button className="w-full rounded-2xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Send Invite</button>
                {message && <p className="text-xs text-emerald-300">{message}</p>}
              </form>
            </section>

            <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <div>
                  <h3 className="text-lg font-semibold text-white">Permissions Overview</h3>
                  <p className="text-xs text-slate-400">Review role-based access and department assignments for operational control.</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4 text-sm">
                  <div className="text-slate-400 text-[10px] uppercase tracking-widest">Company Admins</div>
                  <div className="text-white text-2xl font-semibold mt-2">2</div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4 text-sm">
                  <div className="text-slate-400 text-[10px] uppercase tracking-widest">Active Departments</div>
                  <div className="text-white text-2xl font-semibold mt-2">5</div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4 text-sm">
                  <div className="text-slate-400 text-[10px] uppercase tracking-widest">Pending Invites</div>
                  <div className="text-white text-2xl font-semibold mt-2">1</div>
                </div>
              </div>
            </section>
          </div>

          <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-white">Employee Directory</h3>
                <p className="text-xs text-slate-400">Search, filter, and review employee roles and department allocations.</p>
              </div>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100"
              >
                <option value="All">All Departments</option>
                {departmentOptions.map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-slate-300">
                <thead className="border-b border-slate-800 text-slate-500 uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="px-4 py-3">Employee</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Department</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Last Seen</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredEmployees.map((employee) => (
                    <tr key={employee.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="px-4 py-4">
                        <div className="font-semibold text-slate-100">{employee.name}</div>
                        <div className="text-[11px] text-slate-500">{employee.email}</div>
                      </td>
                      <td className="px-4 py-4 text-slate-200">{employee.role}</td>
                      <td className="px-4 py-4 text-slate-400">{employee.department}</td>
                      <td className="px-4 py-4 text-slate-200">{employee.status}</td>
                      <td className="px-4 py-4 text-slate-400">{employee.lastSeen}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Employees;
