import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { Building2, Globe, ShieldCheck, MapPin } from 'lucide-react';

const Companies = () => (
  <div className="min-h-screen bg-slate-950 flex">
    <Sidebar />
    <div className="flex-1 flex flex-col min-w-0">
      <Navbar />
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-white">Companies</h2>
          <p className="text-xs text-slate-400">Manage company profiles, global branches, compliance certifications, and supplier networks.</p>
        </div>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Building2 className="w-5 h-5 text-purple-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Corporate Profile</span>
            </div>
            <div className="mt-6 space-y-3">
              <div className="text-white text-2xl font-semibold">BharatLifeLedger Pvt Ltd</div>
              <p className="text-sm text-slate-400">A connected enterprise for manufacturing, traceability, and partner collaboration across India.</p>
              <div className="grid grid-cols-2 gap-4 pt-4 text-sm text-slate-300">
                <div>
                  <div className="text-slate-500">Industry</div>
                  <div className="font-semibold text-white">Manufacturing</div>
                </div>
                <div>
                  <div className="text-slate-500">Employees</div>
                  <div className="font-semibold text-white">180</div>
                </div>
                <div>
                  <div className="text-slate-500">HQ</div>
                  <div className="font-semibold text-white">Bengaluru</div>
                </div>
                <div>
                  <div className="text-slate-500">Compliance</div>
                  <div className="font-semibold text-emerald-400">ISO 9001</div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <MapPin className="w-5 h-5 text-emerald-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Branch Network</span>
            </div>
            <div className="mt-6 space-y-4 text-sm text-slate-300">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">North Manufacturing Hub • Uttar Pradesh</div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">South Assembly Plant • Karnataka</div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">West Export Center • Maharashtra</div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Certifications</span>
            </div>
            <div className="mt-6 space-y-4 text-sm text-slate-300">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">ISO 9001 Quality Management</div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">ISO 14001 Environmental Management</div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">CE Compliance for Export</div>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Supplier & Partner Ecosystem</h3>
              <p className="text-xs text-slate-400">Track active suppliers, integration status, and partner performance.</p>
            </div>
            <button className="rounded-2xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500 transition-all">View Supplier Scorecard</button>
          </div>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 text-sm text-slate-300">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
              <div className="text-slate-400 uppercase tracking-[0.2em] text-[10px]">Active Partners</div>
              <div className="text-white text-2xl font-semibold mt-3">14</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
              <div className="text-slate-400 uppercase tracking-[0.2em] text-[10px]">Local Vendors</div>
              <div className="text-white text-2xl font-semibold mt-3">27</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
              <div className="text-slate-400 uppercase tracking-[0.2em] text-[10px]">Integration Health</div>
              <div className="text-white text-2xl font-semibold mt-3">92%</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
              <div className="text-slate-400 uppercase tracking-[0.2em] text-[10px]">Risk Level</div>
              <div className="text-white text-2xl font-semibold mt-3">Low</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
);

export default Companies;
