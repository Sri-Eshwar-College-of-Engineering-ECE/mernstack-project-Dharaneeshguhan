import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { PlusCircle, UserPlus, ShieldCheck } from 'lucide-react';

const initialEmployees = [
  { id: 'emp-1', name: 'Priya Rao', email: 'priya@bharatledger.com', role: 'Company Admin', status: 'Active' },
  { id: 'emp-2', name: 'Anuj Mehta', email: 'anuj@bharatledger.com', role: 'Product Manager', status: 'Active' },
];

const internalRoles = ['Company Admin', 'Product Manager', 'Warranty Manager', 'Repair Coordinator'];

const EmployeeManagement = () => {
  const { user } = useAuth();
  const [employees, setEmployees] = useState(initialEmployees);
  const [inviteState, setInviteState] = useState({ name: '', email: '', role: 'Product Manager' });
  const [message, setMessage] = useState('');

  const canInvite = user?.role === 'Manufacturer';

  const handleInvite = (e) => {
    e.preventDefault();
    if (!inviteState.name || !inviteState.email) {
      setMessage('Please provide a name and email for the invite.');
      return;
    }
    setEmployees((prev) => [
      ...prev,
      {
        id: `emp-${prev.length + 1}`,
        name: inviteState.name,
        email: inviteState.email,
        role: inviteState.role,
        status: 'Pending',
      },
    ]);
    setInviteState({ name: '', email: '', role: 'Product Manager' });
    setMessage('Invitation sent. The employee can accept from their inbox.');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Employee Management</h1>
            <p className="text-sm text-slate-400 mt-1">
              Invite employees to your company and assign internal roles. Only Company Admins can manage internal access.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 border border-slate-800 px-4 py-3 shadow-sm">
            <PlusCircle className="w-5 h-5 text-purple-400" />
            <span className="text-sm text-slate-300">Company Admin only</span>
          </div>
        </div>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-black/10">
              <h2 className="text-lg font-semibold text-white">Team Members</h2>
              <div className="mt-4 overflow-x-auto">
                <table className="min-w-full text-left text-sm text-slate-300">
                  <thead className="border-b border-slate-800 text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Name</th>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3">Role</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {employees.map((emp) => (
                      <tr key={emp.id} className="hover:bg-slate-950/50 transition-colors">
                        <td className="px-4 py-4 text-slate-100">{emp.name}</td>
                        <td className="px-4 py-4 text-slate-400">{emp.email}</td>
                        <td className="px-4 py-4 text-slate-200">{emp.role}</td>
                        <td className="px-4 py-4 text-slate-400">{emp.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-black/10">
              <div className="flex items-center gap-3 text-slate-300">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <p className="text-sm">Internal roles such as Company Admin, Warranty Manager, Repair Coordinator, and Product Manager are controlled inside the company portal only.</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-black/10">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-white">Invite Employee</h3>
                <p className="text-sm text-slate-400">Invite an employee and assign an internal role.</p>
              </div>
              <UserPlus className="w-6 h-6 text-purple-400" />
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleInvite}>
              <div>
                <label className="block text-xs font-semibold text-slate-400">Employee Name</label>
                <input
                  value={inviteState.name}
                  onChange={(e) => setInviteState((prev) => ({ ...prev, name: e.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100 focus:outline-none focus:border-purple-500"
                  placeholder="Anjali Kumar"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400">Employee Email</label>
                <input
                  type="email"
                  value={inviteState.email}
                  onChange={(e) => setInviteState((prev) => ({ ...prev, email: e.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100 focus:outline-none focus:border-purple-500"
                  placeholder="anjali@bharatledger.com"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400">Role</label>
                <select
                  value={inviteState.role}
                  onChange={(e) => setInviteState((prev) => ({ ...prev, role: e.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100 focus:outline-none focus:border-purple-500"
                >
                  {internalRoles.map((role) => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>
              {message && <p className="text-sm text-emerald-300">{message}</p>}
              <button
                disabled={!canInvite}
                type="submit"
                className="mt-4 w-full rounded-2xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Send Invite
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};

export default EmployeeManagement;
