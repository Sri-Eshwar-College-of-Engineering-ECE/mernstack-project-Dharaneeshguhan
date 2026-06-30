import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { BarChart3, PieChart, Activity, Sparkles } from 'lucide-react';

const Reports = () => (
  <div className="min-h-screen bg-slate-950 flex">
    <Sidebar />
    <div className="flex-1 flex flex-col min-w-0">
      <Navbar />
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-white">Reports</h2>
          <p className="text-xs text-slate-400">Generate executive reports for production, quality, compliance, and customer adoption.</p>
        </div>

        <section className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <BarChart3 className="w-5 h-5 text-purple-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Production Output</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">89,000</div>
            <p className="text-xs text-slate-500 mt-2">Units manufactured this quarter.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <PieChart className="w-5 h-5 text-emerald-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Partner Adoption</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">72%</div>
            <p className="text-xs text-slate-500 mt-2">Partner portal activation rate.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Activity className="w-5 h-5 text-cyan-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Quality Incidents</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">12</div>
            <p className="text-xs text-slate-500 mt-2">Open quality findings this period.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Executive Summary</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">Top 3</div>
            <p className="text-xs text-slate-500 mt-2">Most critical KPI areas to review.</p>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Report Library</h3>
              <p className="text-xs text-slate-400">View saved reports or schedule automated distribution to stakeholders.</p>
            </div>
            <button className="rounded-2xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Schedule Report</button>
          </div>
          <div className="mt-6 grid gap-4">
            {[
              { title: 'Production Performance', schedule: 'Daily', status: 'Active' },
              { title: 'Compliance Audit Summary', schedule: 'Weekly', status: 'Pending' },
              { title: 'Warranty & Repair Trends', schedule: 'Monthly', status: 'Active' },
            ].map((report) => (
              <div key={report.title} className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-white">{report.title}</div>
                  <div className="text-xs text-slate-500">{report.schedule} schedule</div>
                </div>
                <div className="text-xs uppercase tracking-[0.2em] text-slate-400">{report.status}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  </div>
);

export default Reports;
