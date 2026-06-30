import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { PackageCheck, TrendingUp, AlertTriangle, Archive } from 'lucide-react';

const Inventory = () => (
  <div className="min-h-screen bg-slate-950 flex">
    <Sidebar />
    <div className="flex-1 flex flex-col min-w-0">
      <Navbar />
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-white">Inventory</h2>
          <p className="text-xs text-slate-400">Monitor manufacturing stock, serial allocation, supply chain alerts, and inventory turnover across production lines.</p>
        </div>

        <section className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <PackageCheck className="w-5 h-5 text-emerald-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Stock Available</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">12,400</div>
            <p className="text-xs text-slate-500 mt-2">Total serialized units ready for shipment.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Turnover Rate</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">18%</div>
            <p className="text-xs text-slate-500 mt-2">Average monthly inventory turn across product lines.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Critical Alerts</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">4</div>
            <p className="text-xs text-slate-500 mt-2">Low stock or allocation issues requiring escalation.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center gap-3 text-slate-300">
              <Archive className="w-5 h-5 text-cyan-400" />
              <span className="text-xs uppercase tracking-[0.3em]">Reserved Units</span>
            </div>
            <div className="mt-4 text-white text-3xl font-semibold">3,250</div>
            <p className="text-xs text-slate-500 mt-2">Units reserved for pending partner orders and warranty swaps.</p>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Inventory Ledger</h3>
              <p className="text-xs text-slate-400">Filter by product, warehouse, or stock status to manage allocations.</p>
            </div>
            <button className="rounded-2xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Export Inventory</button>
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full text-left text-sm text-slate-300">
              <thead className="border-b border-slate-800 text-slate-500 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Warehouse</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Available</th>
                  <th className="px-4 py-3">Reserved</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                <tr className="hover:bg-slate-800/40 transition-colors">
                  <td className="px-4 py-4 font-semibold text-slate-100">Solar Passport X1</td>
                  <td className="px-4 py-4 text-slate-400">Bengaluru Hub</td>
                  <td className="px-4 py-4 text-emerald-300">In Stock</td>
                  <td className="px-4 py-4">4,860</td>
                  <td className="px-4 py-4">1,110</td>
                </tr>
                <tr className="hover:bg-slate-800/40 transition-colors">
                  <td className="px-4 py-4 font-semibold text-slate-100">CarbonTrace B2</td>
                  <td className="px-4 py-4 text-slate-400">Hyderabad Depot</td>
                  <td className="px-4 py-4 text-amber-300">Low Stock</td>
                  <td className="px-4 py-4">230</td>
                  <td className="px-4 py-4">90</td>
                </tr>
                <tr className="hover:bg-slate-800/40 transition-colors">
                  <td className="px-4 py-4 font-semibold text-slate-100">Passport Prime</td>
                  <td className="px-4 py-4 text-slate-400">Delhi Distribution</td>
                  <td className="px-4 py-4 text-cyan-300">Allocated</td>
                  <td className="px-4 py-4">2,420</td>
                  <td className="px-4 py-4">1,320</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  </div>
);

export default Inventory;
