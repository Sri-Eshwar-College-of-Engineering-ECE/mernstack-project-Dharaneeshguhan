import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Timeline from '../components/Timeline';
import api from '../services/api';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Package, Sparkles, Sprout, Wrench, MapPin, Activity, Clock3 } from 'lucide-react';
import { motion } from 'framer-motion';

ChartJS.register(ArcElement, Tooltip, Legend);

const skeletonCards = Array.from({ length: 4 });

export const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get('/analytics/dashboard');
        if (response.data.success) {
          setStats(response.data.data);
        }
      } catch (error) {
        console.error('Failed to load dashboard metrics:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const chartData = {
    labels: stats?.distribution ? Object.keys(stats.distribution) : ['Active', 'Under Repair', 'Delivered'],
    datasets: [
      {
        data: stats?.distribution ? Object.values(stats.distribution) : [4, 2, 1],
        backgroundColor: ['#8b5cf6', '#f59e0b', '#22c55e', '#6366f1'],
        borderColor: ['#7c3aed', '#d97706', '#16a34a', '#4f46e5'],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#cbd5e1',
          font: { size: 12 },
        },
      },
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-8"
        >
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-2xl shadow-black/40">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Operations Center</p>
                <h1 className="mt-3 text-4xl font-bold text-white">Enterprise product passport command dashboard</h1>
                <p className="mt-3 max-w-2xl text-slate-400 leading-relaxed">
                  Live KPIs, inspection trends, warranty health, and supply chain status in one industrial control plane.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-3xl border border-slate-800 bg-slate-950/80 px-5 py-4 text-center">
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Active Alerts</p>
                  <p className="mt-2 text-3xl font-semibold text-purple-300">7</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-950/80 px-5 py-4 text-center">
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Shipment ETA</p>
                  <p className="mt-2 text-3xl font-semibold text-white">1h 24m</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-950/80 px-5 py-4 text-center">
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Compliance</p>
                  <p className="mt-2 text-3xl font-semibold text-emerald-400">97%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.3fr_0.9fr]">
            <div className="grid gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {loading
                  ? skeletonCards.map((_, index) => (
                      <div key={index} className="h-36 animate-pulse rounded-[2rem] bg-slate-900/80 border border-slate-800" />
                    ))
                  : [
                      { title: 'Passports Tracked', value: stats?.kpis?.totalProducts || 0, icon: Package, color: 'from-purple-500 to-indigo-500' },
                      { title: 'Active Warranties', value: stats?.kpis?.activeWarranties || 0, icon: Sparkles, color: 'from-emerald-500 to-teal-500' },
                      { title: 'Under Service', value: stats?.kpis?.productsUnderRepair || 0, icon: Wrench, color: 'from-amber-500 to-orange-500' },
                      { title: 'Carbon Prevented', value: `${stats?.kpis?.totalCarbonReducedKg || 0} kg`, icon: Sprout, color: 'from-indigo-500 to-sky-500' },
                    ].map((card) => (
                      <div key={card.title} className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-black/20">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{card.title}</p>
                            <p className="mt-4 text-4xl font-bold text-white">{card.value}</p>
                          </div>
                          <div className={`grid h-14 w-14 place-items-center rounded-3xl bg-gradient-to-br ${card.color} text-white shadow-xl shadow-black/20`}>
                            <card.icon className="w-6 h-6" />
                          </div>
                        </div>
                      </div>
                    ))}
              </div>

              <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-6 shadow-2xl shadow-black/30">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Supply Chain Map</p>
                      <h2 className="mt-3 text-2xl font-semibold text-white">Live distribution flow</h2>
                    </div>
                    <div className="rounded-3xl bg-slate-950/80 px-4 py-2 text-xs uppercase tracking-[0.25em] text-slate-400 border border-slate-800">
                      18 nodes
                    </div>
                  </div>
                  <div className="mt-6 h-72 rounded-[2rem] border border-slate-800 bg-slate-950/70 flex items-center justify-center text-slate-500">
                    <div className="space-y-3 text-center">
                      <MapPin className="mx-auto h-10 w-10 text-purple-400" />
                      <p>Supply chain map preview</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-6 shadow-2xl shadow-black/30">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Compliance alerts</p>
                      <h2 className="mt-3 text-2xl font-semibold text-white">Incident queue</h2>
                    </div>
                    <div className="rounded-3xl bg-rose-500/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-rose-300 border border-rose-500/20">
                      3 open
                    </div>
                  </div>
                  <div className="mt-6 space-y-4">
                    {['Certificate mismatch detected', 'Warranty claim overdue', 'Inspection window missed'].map((note) => (
                      <div key={note} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-300">
                        {note}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-6 shadow-2xl shadow-black/30">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Manufacturing status</p>
                    <h2 className="mt-3 text-2xl font-semibold text-white">Production KPIs</h2>
                  </div>
                  <div className="rounded-3xl bg-slate-950/80 px-4 py-2 text-xs uppercase tracking-[0.25em] text-slate-400 border border-slate-800">
                    Updated just now
                  </div>
                </div>
                <div className="mt-6 grid gap-4 lg:grid-cols-3">
                  {[
                    { label: 'Yield rate', value: '92.4%' },
                    { label: 'Cycle time', value: '4.3h' },
                    { label: 'Quality pass', value: '98%' },
                  ].map((metric) => (
                    <div key={metric.label} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">{metric.label}</p>
                      <p className="mt-3 text-3xl font-bold text-white">{metric.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-6 shadow-2xl shadow-black/30">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Carbon analytics</p>
                  <Sparkles className="h-5 w-5 text-purple-400" />
                </div>
                <div className="mt-6 h-64">
                  <Doughnut data={chartData} options={chartOptions} />
                </div>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
              <div className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-6 shadow-2xl shadow-black/30">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Recent activity</p>
                    <h2 className="mt-3 text-2xl font-semibold text-white">Traceability timeline</h2>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Activity className="h-4 w-4" /> Live feed
                  </div>
                </div>
                <div className="mt-6">
                  <Timeline events={stats?.recentActivity || []} />
                </div>
              </div>

              <div className="grid gap-6">
                <div className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-6 shadow-2xl shadow-black/30">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Latest shipments</p>
                    <span className="rounded-3xl bg-slate-950/80 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-slate-400">On schedule</span>
                  </div>
                  <div className="mt-6 space-y-4">
                    {['Warehouse A → Distribution B', 'Batch 2026-045 dispatched', 'Return route confirmed'].map((item) => (
                      <div key={item} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-300">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-6 shadow-2xl shadow-black/30">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Warranty statistics</p>
                    <Clock3 className="h-4 w-4 text-slate-400" />
                  </div>
                  <div className="mt-6 grid gap-4">
                    {['Active', 'Expired', 'Pending'].map((status, idx) => (
                      <div key={status} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-300">
                        <div className="flex items-center justify-between">
                          <span>{status}</span>
                          <span>{status === 'Active' ? '6.2K' : status === 'Expired' ? '420' : '180'}</span>
                        </div>
                        <div className="mt-3 h-2 rounded-full bg-slate-800 overflow-hidden">
                          <div className={`h-full rounded-full ${idx === 0 ? 'w-3/4 bg-emerald-400' : idx === 1 ? 'w-1/4 bg-rose-400' : 'w-1/5 bg-amber-400'}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.main>
      </div>
    </div>
  );
};

export default Dashboard;
