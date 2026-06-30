import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { Megaphone, Sparkles, CheckCircle, CalendarDays } from 'lucide-react';

const announcements = [
  { title: 'Passport Traceability Update', date: '2026-06-27', description: 'New batch status tracking and serial validation dashboards are now available.' },
  { title: 'Warranty Workflow Automation', date: '2026-06-24', description: 'Automated claim assignment has been introduced for faster repair routing.' },
  { title: 'Security Advisory', date: '2026-06-20', description: 'Access policies now support role-based MFA prompts for manufacturer admins.' },
];

const Announcements = () => (
  <div className="min-h-screen bg-slate-950 flex">
    <Sidebar />
    <div className="flex-1 flex flex-col min-w-0">
      <Navbar />
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-white">Announcements</h2>
          <p className="text-xs text-slate-400">Share enterprise updates, product releases, and system advisories with your organization.</p>
        </div>

        <section className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Megaphone className="w-5 h-5 text-purple-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Latest Alert</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">Passport Release</div>
            <p className="text-xs text-slate-500 mt-2">A key release note for the traceability platform.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Engagement</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">78%</div>
            <p className="text-xs text-slate-500 mt-2">Internal adoption rate for recent platform updates.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <CheckCircle className="w-5 h-5 text-cyan-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Published</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">3</div>
            <p className="text-xs text-slate-500 mt-2">Announcements published in the last two weeks.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <CalendarDays className="w-5 h-5 text-amber-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Upcoming</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">2</div>
            <p className="text-xs text-slate-500 mt-2">Draft communications awaiting approval.</p>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Announcements Feed</h3>
              <p className="text-xs text-slate-400">Review recent messages and system notices distributed to your team.</p>
            </div>
            <button className="rounded-2xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Create Announcement</button>
          </div>
          <div className="mt-6 space-y-4">
            {announcements.map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-white">{item.title}</div>
                    <p className="text-xs text-slate-500 mt-1">{item.date}</p>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">Published</span>
                </div>
                <p className="text-xs text-slate-400 mt-3">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  </div>
);

export default Announcements;
