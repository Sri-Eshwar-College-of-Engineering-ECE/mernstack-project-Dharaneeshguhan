import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { QrCode, Plus, CheckCircle, Ship, Building2, Eye } from 'lucide-react';

export const Passports = () => {
  const { user } = useAuth();
  const [passports, setPassports] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [batchNum, setBatchNum] = useState('');
  const [serialsInput, setSerialsInput] = useState('');
  const [facility, setFacility] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [search, setSearch] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchPassports = async () => {
    try {
      setLoading(true);
      const res = await api.get('/passports');
      if (res.data.success) {
        setPassports(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load passports:', err);
    } finally {
      setLoading(false);
    }
  };

  const activeCount = passports.filter((pass) => pass.status === 'Active').length;
  const repairCount = passports.filter((pass) => pass.status === 'Under Repair').length;
  const deliveredCount = passports.filter((pass) => pass.status === 'Delivered').length;
  const filteredPassports = passports.filter((pass) => {
    const query = search.toLowerCase();
    return (
      pass.serialNumber?.toLowerCase().includes(query) ||
      pass.batchNumber?.toLowerCase().includes(query) ||
      pass.product?.name?.toLowerCase().includes(query) ||
      pass.currentCompanyOwner?.name?.toLowerCase().includes(query)
    );
  });

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      if (res.data.success) {
        setProducts(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load catalog products:', err);
    }
  };

  useEffect(() => {
    fetchPassports();
    if (user?.role === 'Manufacturer') {
      fetchProducts();
    }
  }, [user]);

  const handleManufactureSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    const serials = serialsInput
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const payload = {
      productId: selectedProduct,
      batchNumber: batchNum,
      serialNumbers: serials,
      manufacturingFacility: facility,
    };

    try {
      const res = await api.post('/passports', payload);
      if (res.data.success) {
        setShowModal(false);
        setBatchNum('');
        setSerialsInput('');
        setFacility('');
        setSelectedProduct('');
        fetchPassports();
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Failed to generate passports batch.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold text-white">Digital Product Passports (DPP)</h2>
              <p className="text-xs text-slate-400">Trace immutable serial records, owners, and logistics history.</p>
            </div>
            {user?.role === 'Manufacturer' && (
              <button
                onClick={() => setShowModal(true)}
                className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all shadow-lg shadow-purple-600/10 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Manufacture Batch</span>
              </button>
            )}
          </div>

          {loading ? (
            <div className="flex-1 flex items-center justify-center py-24">
              <div className="w-8 h-8 rounded-full border-4 border-purple-500 border-t-transparent animate-spin"></div>
            </div>
          ) : passports.length === 0 ? (
            <div className="text-center py-24 border border-slate-900 bg-slate-900/20 rounded-2xl">
              <QrCode className="w-12 h-12 text-slate-700 mx-auto mb-4" />
              <h3 className="text-sm font-semibold text-slate-300">No Product Passports Issued</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                No serialized physical units are currently registered. Use the Manufacture Batch tool to print new passports.
              </p>
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-950/40 border-b border-slate-805 text-slate-400 font-semibold uppercase tracking-wider">
                    <th className="p-4">Serial Number</th>
                    <th className="p-4">Product Model</th>
                    <th className="p-4">Batch ID</th>
                    <th className="p-4">Physical Location</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {passports.map((pass) => (
                    <tr key={pass._id} className="hover:bg-slate-800/20 transition-all">
                      <td className="p-4 font-mono font-semibold text-purple-400">{pass.serialNumber}</td>
                      <td className="p-4 font-semibold text-slate-200">{pass.product?.name}</td>
                      <td className="p-4">{pass.batchNumber}</td>
                      <td className="p-4">
                        {pass.status === 'Active' ? 'Registered Customer Node' : pass.currentCompanyOwner?.name || 'In Production'}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-semibold text-[10px] ${
                            pass.status === 'Active'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : pass.status === 'Under Repair'
                              ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                              : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                          }`}
                        >
                          {pass.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <Link
                          to={`/passports/${pass._id}`}
                          className="inline-flex items-center gap-1 bg-slate-850 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-[10px] text-slate-400 hover:text-slate-100 font-semibold px-3 py-1.5 rounded-lg transition-all"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Passport</span>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Manufacture Batch Modal */}
          {showModal && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
                <div className="px-6 py-4 border-b border-slate-805 bg-slate-950/20 flex justify-between items-center">
                  <h3 className="font-bold text-slate-100">Manufacture Serialized Batch</h3>
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-slate-500 hover:text-slate-300 font-semibold text-sm cursor-pointer"
                  >
                    Close
                  </button>
                </div>

                <form onSubmit={handleManufactureSubmit} className="p-6 space-y-4">
                  {errorMsg && (
                    <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl">
                      {errorMsg}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-400">Select Catalog Model</label>
                    <select
                      value={selectedProduct}
                      onChange={(e) => setSelectedProduct(e.target.value)}
                      required
                      className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                    >
                      <option value="">Choose Specification blueprint...</option>
                      {products.map((p) => (
                        <option key={p._id} value={p._id}>
                          {p.name} ({p.modelNumber})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400">Batch Number ID</label>
                      <input
                        type="text"
                        value={batchNum}
                        onChange={(e) => setBatchNum(e.target.value)}
                        required
                        placeholder="B2026-X1"
                        className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400">Manufacturing Facility</label>
                      <input
                        type="text"
                        value={facility}
                        onChange={(e) => setFacility(e.target.value)}
                        required
                        placeholder="Plant-4, Pune IN"
                        className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400">
                      Serial Numbers List (comma separated)
                    </label>
                    <textarea
                      rows={3}
                      value={serialsInput}
                      onChange={(e) => setSerialsInput(e.target.value)}
                      required
                      placeholder="SN-001, SN-002, SN-003"
                      className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all font-mono"
                    />
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex justify-end">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all disabled:opacity-50 cursor-pointer"
                    >
                      {submitting ? 'Generating Passports...' : 'Register Batch Output'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Passports;
