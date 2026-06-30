import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, QrCode, Sprout, Network, ArrowRight, Package, Sparkles } from 'lucide-react';

export const Landing = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-purple-500 selection:text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.18),_transparent_18%),radial-gradient(circle_at_80%_10%,_rgba(34,197,94,0.08),_transparent_20%),radial-gradient(circle_at_50%_80%,_rgba(15,23,42,0.7),_transparent_35%)]" />
      <header className="relative border-b border-slate-900 bg-slate-950/95 backdrop-blur-xl sticky top-0 z-50 px-6 lg:px-16 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center font-bold text-white shadow-xl shadow-purple-500/20">
            B
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">BharatLedger</p>
            <h1 className="text-lg font-semibold text-white">Enterprise Supply Chain Ledger</h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-medium text-slate-400 hover:text-white transition-all">
            Sign In
          </Link>
          <Link
            to="/register"
            className="text-sm font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-5 py-2.5 rounded-2xl transition-all shadow-lg shadow-purple-600/20"
          >
            Create Account
          </Link>
        </div>
      </header>

      <main className="relative flex-1 w-full px-6 lg:px-16 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
        <div className="relative z-10 space-y-7">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-[11px] uppercase tracking-[0.28em] font-semibold shadow-sm shadow-purple-500/10">
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
            ESG & Traceability for Manufacturing
          </div>
          <h2 className="text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Industrial-grade digital <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">product passports</span> for modern supply chains.
          </h2>
          <p className="text-slate-400 text-base lg:text-lg max-w-2xl leading-relaxed">
            Connect materials, production, warranty and repair workflows with secure ledger-backed product identity. Built for manufacturers, distributors, and enterprise compliance teams.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold px-8 py-4 rounded-2xl shadow-2xl shadow-purple-600/25 transition-all"
            >
              Get started
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center justify-center px-8 py-4 rounded-2xl border border-slate-800 bg-slate-900/70 text-slate-300 font-semibold hover:border-slate-700 hover:bg-slate-900 transition-all"
            >
              Explore dashboard
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-slate-400 text-sm mt-8">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-5">
              <p className="font-semibold text-slate-100">Secure audit trail</p>
              <p className="mt-3 text-slate-400 leading-relaxed">Immutable product provenance and warranty data.</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-5">
              <p className="font-semibold text-slate-100">Workflow automation</p>
              <p className="mt-3 text-slate-400 leading-relaxed">Centralized claims, repairs, and approvals.</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-5">
              <p className="font-semibold text-slate-100">Global compliance</p>
              <p className="mt-3 text-slate-400 leading-relaxed">End-to-end visibility for every supply chain node.</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-4">
          <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-[2rem] space-y-4 shadow-2xl shadow-black/20 hover:-translate-y-1 transition-transform">
            <div className="p-4 bg-slate-950/80 border border-purple-500/15 text-purple-300 rounded-2xl w-fit">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-100">Verified product authenticity</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Embed cryptographic credentials into each passport for secure provenance verification.
            </p>
          </div>
          <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-[2rem] space-y-4 shadow-2xl shadow-black/20 hover:-translate-y-1 transition-transform">
            <div className="p-4 bg-slate-950/80 border border-indigo-500/15 text-indigo-300 rounded-2xl w-fit">
              <QrCode className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-100">Real-time QR status</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Scan devices and components for instant traceability without manual lookup.
            </p>
          </div>
          <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-[2rem] space-y-4 shadow-2xl shadow-black/20 hover:-translate-y-1 transition-transform">
            <div className="p-4 bg-slate-950/80 border border-emerald-500/15 text-emerald-300 rounded-2xl w-fit">
              <Sprout className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-100">ESG scoring</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Deliver sustainability metrics and lifecycle impact reports to customers.
            </p>
          </div>
          <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-[2rem] space-y-4 shadow-2xl shadow-black/20 hover:-translate-y-1 transition-transform">
            <div className="p-4 bg-slate-950/80 border border-amber-500/15 text-amber-300 rounded-2xl w-fit">
              <Network className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-100">Networked nodes</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Role-based access and partner-level visibility for every node in the chain.
            </p>
          </div>
        </div>
      </main>

      <section className="relative z-10 w-full px-6 lg:px-16 py-16 space-y-16">
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            { title: 'Secure traceability', description: 'Immutable product data across every manufacturing stage.', icon: ShieldCheck },
            { title: 'Performance insights', description: 'Real-time operational metrics for manufacturing teams.', icon: Sparkles },
            { title: 'Enterprise compliance', description: 'Audit-ready workflows, warranty tracking, and ESG reporting.', icon: Network },
          ].map((feature) => (
            <div key={feature.title} className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-black/20 transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-3xl bg-slate-950/70 border border-slate-800 grid place-items-center text-purple-300 mb-4">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-10 shadow-2xl shadow-black/20">
            <div className="text-slate-400 uppercase tracking-[0.35em] text-[11px] font-semibold mb-4">Manufacturing Workflow</div>
            <div className="space-y-6">
              {[
                { step: '1', title: 'Design & Import', desc: 'Register product BOM, materials, and compliance attributes at the start of the line.' },
                { step: '2', title: 'Production Tracking', desc: 'Attach digital passports, serial QR codes, and quality gate events.' },
                { step: '3', title: 'Warranty & Repairs', desc: 'Auto-trigger warranty coverage and repair scheduling with audit logs.' },
              ].map((item) => (
                <div key={item.step} className="flex gap-5 items-start">
                  <div className="flex items-center justify-center h-12 w-12 rounded-3xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white font-bold shadow-lg shadow-purple-500/20">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">{item.title}</h4>
                    <p className="text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-10 shadow-2xl shadow-black/20">
            <div className="text-slate-400 uppercase tracking-[0.35em] text-[11px] font-semibold mb-4">Industry Use Cases</div>
            <div className="grid gap-4 sm:grid-cols-2">
              {['Automotive', 'Electronics', 'Heavy Machinery', 'Pharma', 'Energy', 'Logistics'].map((industry) => (
                <div key={industry} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5 text-center font-semibold text-slate-300 hover:border-purple-500/30 transition-all">
                  {industry}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-black/20">
            <div className="text-slate-400 uppercase tracking-[0.35em] text-[11px] font-semibold mb-4">Statistics</div>
            <div className="grid gap-4">
              {[
                { label: 'Digital passports', value: '12.4K' },
                { label: 'Compliance checks', value: '4.8K' },
                { label: 'Repair workflows', value: '1.1K' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-slate-800 bg-slate-950/60 p-5">
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-500">{stat.label}</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-black/20">
            <div className="text-slate-400 uppercase tracking-[0.35em] text-[11px] font-semibold mb-4">Customer Logos</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-slate-400 text-sm">
              {['Bosch', 'Siemens', 'Honeywell', 'Oracle', 'SAP', 'Intel'].map((name) => (
                <div key={name} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5 text-center font-semibold text-slate-300 hover:border-purple-500/30 transition-all">
                  {name}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-10 shadow-2xl shadow-black/20">
            <div className="text-slate-400 uppercase tracking-[0.35em] text-[11px] font-semibold mb-4">Testimonials</div>
            <div className="space-y-4">
              {[
                { quote: 'BharatLifeLedger transformed our factory controls with transparent product history and compliance visibility.', author: 'Operations Director, Siemens' },
                { quote: 'Our warranty and repair workflows are now fully automated and enterprise-ready.', author: 'Head of Logistics, Bosch' },
              ].map((item) => (
                <div key={item.author} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-6">
                  <p className="text-slate-200 text-lg leading-relaxed">“{item.quote}”</p>
                  <p className="mt-4 text-sm text-slate-500">{item.author}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-10 shadow-2xl shadow-black/20">
            <div className="text-slate-400 uppercase tracking-[0.35em] text-[11px] font-semibold mb-4">Technology Stack</div>
            <div className="grid grid-cols-2 gap-4 text-sm text-slate-300">
              {['React', 'Node.js', 'MongoDB', 'Socket.IO', 'TypeScript', 'Tailwind CSS'].map((tech) => (
                <div key={tech} className="rounded-3xl border border-slate-800 bg-slate-950/70 px-4 py-4 text-center">{tech}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="relative border-t border-slate-900 bg-slate-950/95 py-8 px-6 lg:px-16 text-center text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} BharatLifeLedger. Built for industrial-grade supply chain operations.</p>
      </footer>
    </div>
  );
};

export default Landing;
