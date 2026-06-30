import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { CalendarDays, Clock, Sparkles, CheckCircle2 } from 'lucide-react';

const Calendar = () => (
  <div className="min-h-screen bg-slate-950 flex">
    <Sidebar />
    <div className="flex-1 flex flex-col min-w-0">
      <Navbar />
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-white">Calendar</h2>
          <p className="text-xs text-slate-400">Coordinate production milestones, audits, support windows, and promotional campaigns.</p>
        </div>

        <section className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <CalendarDays className="w-5 h-5 text-purple-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Today</span>
            </div>
            <div className="mt-6 space-y-4">
              {[
                { time: '09:00', title: 'Manufacturing Standup', detail: 'Daily coordination with operations and quality.' },
                { time: '11:30', title: 'Partner Onboarding Review', detail: 'Inspect integration status and verification.' },
                { time: '15:00', title: 'Audit Preparation', detail: 'Review documentation for compliance audit.' },
              ].map((item) => (
                <div key={item.time} className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="text-xs text-slate-500 mt-1">{item.detail}</p>
                    </div>
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-400">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-5">
            <div className="flex items-center gap-3 text-slate-300">
              <Clock className="w-5 h-5 text-emerald-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Milestones</span>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
                <p className="text-sm font-semibold text-white">June Production Release</p>
                <p className="text-xs text-slate-500 mt-2">Expected completion of serial issuance workflows.</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
                <p className="text-sm font-semibold text-white">Warranty Portal Launch</p>
                <p className="text-xs text-slate-500 mt-2">Customer-facing warranty registration goes live.</p>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
              <div className="flex items-center gap-2 text-slate-300 text-xs uppercase tracking-[0.2em]">Focus Area</div>
              <div className="text-white mt-2 font-semibold">Cross-team collaboration for batch traceability.</div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Upcoming Events</span>
            </div>
            <div className="mt-6 space-y-4 text-sm text-slate-300">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">Senior leadership review • Jul 02</div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">Vendor compliance check-in • Jul 05</div>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-purple-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Action Items</span>
            </div>
            <div className="mt-6 space-y-4 text-sm text-slate-300">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">Confirm passport shipment schedule</div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">Approve API access for partner portal</div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">Review security access request</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
);

export default Calendar;
