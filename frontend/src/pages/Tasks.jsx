import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { ClipboardList, CheckSquare, Clock, Layers } from 'lucide-react';

const Tasks = () => (
  <div className="min-h-screen bg-slate-950 flex">
    <Sidebar />
    <div className="flex-1 flex flex-col min-w-0">
      <Navbar />
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-white">Tasks</h2>
          <p className="text-xs text-slate-400">Coordinate operational work items, assign owners, and track due dates across the enterprise.</p>
        </div>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <ClipboardList className="w-5 h-5 text-purple-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Open Tasks</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">26</div>
            <p className="text-xs text-slate-500 mt-2">Pending actions across operations, quality, and compliance.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <CheckSquare className="w-5 h-5 text-emerald-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Completed</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">8</div>
            <p className="text-xs text-slate-500 mt-2">Actions completed in the last 48 hours.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Clock className="w-5 h-5 text-cyan-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Overdue</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">4</div>
            <p className="text-xs text-slate-500 mt-2">Tasks that need immediate escalation.</p>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Task Board</h3>
              <p className="text-xs text-slate-400">Review tasks by status, owner, and priority.</p>
            </div>
            <button className="rounded-2xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Create Task</button>
          </div>
          <div className="mt-6 grid gap-4">
            {[
              { title: 'Inventory reconciliation', owner: 'Rohan', due: 'Jul 02', status: 'In Progress' },
              { title: 'Partner compliance review', owner: 'Meera', due: 'Jul 04', status: 'Pending' },
              { title: 'Customer warranty audit', owner: 'Aditi', due: 'Jul 07', status: 'Pending' },
            ].map((task) => (
              <div key={task.title} className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-white">{task.title}</div>
                  <div className="text-xs text-slate-500 mt-1">Owned by {task.owner} • Due {task.due}</div>
                </div>
                <span className="text-xs uppercase tracking-[0.2em] text-slate-400">{task.status}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  </div>
);

export default Tasks;
