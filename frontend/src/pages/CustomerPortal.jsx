import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { ShieldCheck, UserPlus, Globe, Users } from 'lucide-react';

const CustomerPortal = () => (
  <div className="min-h-screen bg-slate-950 flex">
    <Sidebar />
    <div className="flex-1 flex flex-col min-w-0">
      <Navbar />
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-white">Customer Portal</h2>
          <p className="text-xs text-slate-400">Review customer activation, portal adoption, and support touchpoints for your product clients.</p>
        </div>

        <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Users className="w-5 h-5 text-purple-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Portal Adoption</span>
            </div>
            <div className="mt-6 text-white text-3xl font-semibold">68%</div>
            <p className="text-xs text-slate-500 mt-2">Active customer usage across installed product passports.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Verified Customers</span>
            </div>
            <div className="mt-6 text-white text-3xl font-semibold">4,520</div>
            <p className="text-xs text-slate-500 mt-2">Customers with verified products and active portal access.</p>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-lg font-semibold text-white">Customer Self-Service</h3>
          <p className="text-xs text-slate-400">Support customers with knowledge base access, warranty registration, and product health dashboards.</p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-300">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
              <div className="text-slate-400 uppercase tracking-[0.2em] text-[10px]">Live Sessions</div>
              <div className="text-white text-2xl font-semibold mt-3">1,230</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
              <div className="text-slate-400 uppercase tracking-[0.2em] text-[10px]">Open Help Tickets</div>
              <div className="text-white text-2xl font-semibold mt-3">68</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
              <div className="text-slate-400 uppercase tracking-[0.2em] text-[10px]">Self-Service Score</div>
              <div className="text-white text-2xl font-semibold mt-3">82%</div>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Customer Touchpoints</h3>
              <p className="text-xs text-slate-400">Track onboarding, warranty registrations, and product updates delivered through the portal.</p>
            </div>
            <button className="rounded-2xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Review Journey</button>
          </div>
          <div className="mt-6 grid gap-4">
            {[
              { title: 'Warranty Activation', metric: '92% complete' },
              { title: 'Product Registration', metric: '76% adopt rate' },
              { title: 'Customer Feedback', metric: '4.7/5 rating' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4 flex justify-between items-center gap-3">
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="text-xs text-slate-500 mt-1">Designed for self-service and product insights.</p>
                </div>
                <span className="text-sm text-purple-300">{item.metric}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  </div>
);

export default CustomerPortal;
