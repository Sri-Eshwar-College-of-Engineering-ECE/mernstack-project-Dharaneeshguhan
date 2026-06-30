import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { Compass, TrendingUp, Rocket, Clock } from 'lucide-react';

const Roadmap = () => (
  <div className="min-h-screen bg-slate-950 flex">
    <Sidebar />
    <div className="flex-1 flex flex-col min-w-0">
      <Navbar />
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-white">Roadmap</h2>
          <p className="text-xs text-slate-400">Track upcoming releases, strategic initiatives, and operational milestones for the enterprise platform.</p>
        </div>

        <section className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Compass className="w-5 h-5 text-purple-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Strategic Themes</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">4</div>
            <p className="text-xs text-slate-500 mt-2">Active strategic initiatives across manufacturing and compliance.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Priority Wins</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">3</div>
            <p className="text-xs text-slate-500 mt-2">Key features scheduled for the next quarter.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Rocket className="w-5 h-5 text-cyan-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Launch Milestones</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">2</div>
            <p className="text-xs text-slate-500 mt-2">High-impact capabilities slated for delivery.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Clock className="w-5 h-5 text-amber-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Current Sprint</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">June Release</div>
            <p className="text-xs text-slate-500 mt-2">Release window for improved passport analytics and support flows.</p>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Roadmap Phases</h3>
              <p className="text-xs text-slate-400">View planned capabilities organized by delivery phase.</p>
            </div>
            <button className="rounded-2xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Export Plan</button>
          </div>
          <div className="mt-6 space-y-4">
            {[
              { phase: 'Discovery', title: 'Partner onboarding enhancements', status: 'In Progress' },
              { phase: 'Delivery', title: 'Advanced warranty analytics', status: 'Next' },
              { phase: 'Optimization', title: 'System performance tuning', status: 'Planned' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-slate-400">{item.phase}</div>
                  <div className="text-sm font-semibold text-white mt-2">{item.title}</div>
                </div>
                <span className="text-xs uppercase tracking-[0.2em] text-slate-400">{item.status}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  </div>
);

export default Roadmap;
