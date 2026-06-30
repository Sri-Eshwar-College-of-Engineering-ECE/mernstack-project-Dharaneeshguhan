import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { LifeBuoy, Search, MessageSquare, BookOpen } from 'lucide-react';

const HelpCenter = () => (
  <div className="min-h-screen bg-slate-950 flex">
    <Sidebar />
    <div className="flex-1 flex flex-col min-w-0">
      <Navbar />
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-white">Help Center</h2>
          <p className="text-xs text-slate-400">Provide quick access to support guides, policy documents, FAQs, and escalation resources.</p>
        </div>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3 text-slate-300">
              <LifeBuoy className="w-5 h-5 text-emerald-400" />
              <div>
                <div className="text-xs uppercase tracking-[0.3em]">Support Hub</div>
                <div className="text-white text-lg font-semibold">Knowledge-driven self-service for your teams.</div>
              </div>
            </div>
            <button className="rounded-2xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Create Support Guide</button>
          </div>
          <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-950/50 p-4 flex items-center gap-3">
            <Search className="w-5 h-5 text-slate-400" />
            <input type="text" placeholder="Search policies, user guides, training material..." className="w-full bg-transparent outline-none text-sm text-slate-100 placeholder:text-slate-500" />
          </div>
          <div className="mt-6 grid gap-4">
            {[
              { title: 'Getting Started with Passport Management', subtitle: 'Step-by-step onboarding for partners.' },
              { title: 'Warranty and Repair Policies', subtitle: 'Internal escalation flow for warranty claims.' },
              { title: 'Audit Compliance Checklist', subtitle: 'Regulatory checklist for each production batch.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4 hover:border-purple-600 transition-all">
                <div className="text-sm font-semibold text-white">{item.title}</div>
                <p className="text-xs text-slate-400 mt-2">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <MessageSquare className="w-5 h-5 text-purple-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Live Support</span>
            </div>
            <div className="mt-4 text-white text-2xl font-semibold">24/7</div>
            <p className="text-xs text-slate-500 mt-2">Available for critical enterprise support escalations.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <BookOpen className="w-5 h-5 text-emerald-400" />
              <span className="text-xs uppercase tracking-[0.3em]">FAQ Articles</span>
            </div>
            <div className="mt-4 text-white text-2xl font-semibold">120+</div>
            <p className="text-xs text-slate-500 mt-2">Published how-to articles for every portal use case.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Globe className="w-5 h-5 text-cyan-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Documentation</span>
            </div>
            <div className="mt-4 text-white text-2xl font-semibold">Global</div>
            <p className="text-xs text-slate-500 mt-2">Policy documents for product operations, customer service, and compliance.</p>
          </div>
        </section>
      </main>
    </div>
  </div>
);

export default HelpCenter;
