import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FolderLock, Plus, Leaf, Cpu } from 'lucide-react';

export const Products = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/products?search=${encodeURIComponent(search)}`);
      if (res.data.success) {
        setProducts(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load products list:', err);
    } finally {
      setLoading(false);
    }
  };

  const totalMaterials = products.reduce((sum, product) => sum + (product.materials?.length || 0), 0);

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-2xl shadow-black/30">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Product Catalog</p>
                <h2 className="mt-3 text-3xl font-bold text-white">Enterprise product model portfolio</h2>
                <p className="mt-2 text-sm text-slate-400 max-w-2xl leading-relaxed">
                  Maintain specification templates, ESG properties, and serialized part templates for manufacturing and warranty lifecycle management.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                {user?.role === 'Manufacturer' && (
                  <Link
                    to="/products/create"
                    className="inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-purple-600/25 hover:from-purple-500 hover:to-indigo-500 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    Create Model Spec
                  </Link>
                )}
                <div className="rounded-3xl border border-slate-800 bg-slate-950/75 px-4 py-3 text-sm text-slate-300">
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Catalog size</p>
                  <p className="mt-2 text-xl font-semibold text-white">{products.length}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Total models</p>
                <p className="mt-3 text-3xl font-semibold text-white">{products.length}</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Material types</p>
                <p className="mt-3 text-3xl font-semibold text-white">{totalMaterials}</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Average components</p>
                <p className="mt-3 text-3xl font-semibold text-white">{products.length ? Math.ceil(totalMaterials / products.length) : 0}</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <section className="space-y-6">
              <div className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-6 shadow-2xl shadow-black/30">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Search and filter models</h3>
                    <p className="text-sm text-slate-400">Find product specifications by model, category, or materials.</p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="relative w-full sm:w-[340px]">
                      <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name, model number, or category"
                        className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                      />
                    </div>
                    <span className="inline-flex items-center rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-300">{products.length} matching records</span>
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-12 text-center">
                  <div className="mx-auto mb-4 h-10 w-10 rounded-full border-4 border-purple-500 border-t-transparent animate-spin"></div>
                  <p className="text-sm text-slate-400">Loading product catalog...</p>
                </div>
              ) : products.length === 0 ? (
                <div className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-12 text-center">
                  <FolderLock className="mx-auto mb-4 h-12 w-12 text-slate-600" />
                  <h3 className="text-lg font-semibold text-white">No product models found</h3>
                  <p className="mt-2 text-sm text-slate-400">Create a new model template to publish passports and billing-ready product specifications.</p>
                </div>
              ) : (
                <div className="overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/90 shadow-sm">
                  <table className="min-w-full text-left text-sm">
                    <thead className="bg-slate-950/90 text-slate-400 uppercase tracking-[0.25em] text-[11px]">
                      <tr>
                        <th className="px-5 py-4">Product</th>
                        <th className="px-5 py-4">Model</th>
                        <th className="px-5 py-4">Category</th>
                        <th className="px-5 py-4">Materials</th>
                        <th className="px-5 py-4">CO₂</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-300">
                      {products.map((p) => (
                        <tr key={p._id} className="transition-all hover:bg-slate-950/70">
                          <td className="px-5 py-4 font-semibold text-white">{p.name}</td>
                          <td className="px-5 py-4 text-slate-400">{p.modelNumber}</td>
                          <td className="px-5 py-4 text-slate-400">{p.category}</td>
                          <td className="px-5 py-4 text-slate-300">{p.materials?.length || 0}</td>
                          <td className="px-5 py-4 text-slate-300">{p.carbonFootprint?.co2eKg || 0} kg</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <aside className="space-y-6">
              <div className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-6 shadow-2xl shadow-black/30">
                <h3 className="text-base font-semibold text-white">Insights</h3>
                <div className="mt-5 space-y-4">
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Featured product</p>
                    <p className="mt-3 text-sm text-slate-200">{products[0]?.name || 'No product selected'}</p>
                  </div>
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">High-value resources</p>
                    <p className="mt-3 text-sm text-slate-200">Batch creation, material composition, and warranty bindings.</p>
                  </div>
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Next milestone</p>
                    <p className="mt-3 text-sm text-slate-200">Review certification status and compliance tags for all active models.</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Products;
