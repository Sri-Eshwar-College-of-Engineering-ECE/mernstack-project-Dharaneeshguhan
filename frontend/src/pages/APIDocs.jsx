import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { Code, BookOpen, ShieldCheck, Layers } from 'lucide-react';

const APIDocs = () => (
  <div className="min-h-screen bg-slate-950 flex">
    <Sidebar />
    <div className="flex-1 flex flex-col min-w-0">
      <Navbar />
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-white">API Documentation</h2>
          <p className="text-xs text-slate-400">Access integration guides, endpoints, authentication workflows, and event webhook definitions.</p>
        </div>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Code className="w-5 h-5 text-purple-400" />
              <span className="text-xs uppercase tracking-[0.3em]">API Catalog</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">120+</div>
            <p className="text-xs text-slate-500 mt-2">Documented endpoints for passport, warranty, repair, and analytics services.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Security</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">OAuth & JWT</div>
            <p className="text-xs text-slate-500 mt-2">Authentication and API key guidance for secure system integration.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <BookOpen className="w-5 h-5 text-cyan-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Rate Limits</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">1,000/min</div>
            <p className="text-xs text-slate-500 mt-2">Usage quotas for high-volume enterprise integrations.</p>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Developer Resources</h3>
              <p className="text-xs text-slate-400">Find SDK references, sample payloads, and webhook event examples.</p>
            </div>
            <button className="rounded-2xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Download SDK</button>
          </div>
          <div className="mt-6 grid gap-4">
            {[
              { title: 'Passport Creation', description: 'Create serialized product passports with batch metadata.' },
              { title: 'Ownership Transfer', description: 'Submit ownership transfer requests and confirm transactions.' },
              { title: 'Repair Ticketing', description: 'Update repair requests and capture service feedback.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4 hover:border-purple-600 transition-all">
                <div className="text-sm font-semibold text-white">{item.title}</div>
                <p className="text-xs text-slate-400 mt-2">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  </div>
);

export default APIDocs;
