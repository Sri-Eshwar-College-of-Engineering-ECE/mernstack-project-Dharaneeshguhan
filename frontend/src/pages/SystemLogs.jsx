import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { Terminal, Zap, ShieldCheck, Database } from 'lucide-react';

const SystemLogs = () => (
  <div className="min-h-screen bg-slate-950 flex">
    <Sidebar />
    <div className="flex-1 flex flex-col min-w-0">
      <Navbar />
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-white">System Logs</h2>
          <p className="text-xs text-slate-400">Inspect application event streams, audit trails, and operational health metrics.</p>
        </div>

        <section className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Terminal className="w-5 h-5 text-purple-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Log Volume</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">16,450</div>
            <p className="text-xs text-slate-500 mt-2">Events recorded in the last 24 hours.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Zap className="w-5 h-5 text-emerald-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Errors</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">18</div>
            <p className="text-xs text-slate-500 mt-2">Critical errors requiring immediate review.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Security Events</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">42</div>
            <p className="text-xs text-slate-500 mt-2">Policy and access events captured.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Database className="w-5 h-5 text-amber-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Retention</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">90 Days</div>
            <p className="text-xs text-slate-500 mt-2">Data retention period for audit logs.</p>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Recent Events</h3>
              <p className="text-xs text-slate-400">Browse security, system, and user activity events with filtering by severity.</p>
            </div>
            <button className="rounded-2xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Download Log Export</button>
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full text-left text-sm text-slate-300">
              <thead className="border-b border-slate-800 text-slate-500 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="px-4 py-3">Timestamp</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Message</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {[
                  { ts: '2026-06-29 14:34', type: 'Auth', source: 'Login service', message: 'User login succeeded for admin account.' },
                  { ts: '2026-06-29 14:12', type: 'API', source: 'Passport API', message: 'Batch passport creation completed.' },
                  { ts: '2026-06-29 13:58', type: 'Security', source: 'Firewall', message: 'Suspicious IP blocked from portal access.' },
                ].map((event) => (
                  <tr key={event.ts} className="hover:bg-slate-800/40 transition-colors">
                    <td className="px-4 py-4 text-slate-400">{event.ts}</td>
                    <td className="px-4 py-4">{event.type}</td>
                    <td className="px-4 py-4 text-slate-400">{event.source}</td>
                    <td className="px-4 py-4 text-slate-200">{event.message}</td>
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

export default SystemLogs;
