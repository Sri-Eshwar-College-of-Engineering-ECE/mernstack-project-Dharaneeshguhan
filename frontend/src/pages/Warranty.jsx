import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Calendar, Clock, AlertCircle, Wrench, ShieldAlert } from 'lucide-react';

export const Warranty = () => {
  const { user } = useAuth();
  const [warranties, setWarranties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [companies, setCompanies] = useState([]);
  
  // Claim state
  const [showClaimModal, setShowClaimModal] = useState(false);
  const [selectedPassportId, setSelectedPassportId] = useState('');
  const [selectedCompanyId, setSelectedCompanyId] = useState('');
  const [issueDesc, setIssueDesc] = useState('');
  const [claimMsg, setClaimMsg] = useState('');
  const [claimSuccess, setClaimSuccess] = useState(false);

  const fetchWarranties = async () => {
    try {
      setLoading(true);
      const res = await api.get('/passports'); // Fetches users passports
      if (res.data.success) {
        setWarranties(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load passports warranties:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchServiceCenters = async () => {
    try {
      // For local simplicity, we can fetch users or companies or just list mock centers.
      // Let's call register user company selection or mock active service centers.
      // We'll set a standard list if company fetches are empty.
      setCompanies([
        { _id: '6659f817357492c101234567', name: 'Pune Central Repair Node' },
        { _id: '6659f817357492c101234568', name: 'Mumbai North Service Hub' },
        { _id: '6659f817357492c101234569', name: 'Bangalore Electronic City Center' }
      ]);
    } catch (err) {
      console.error('Failed to load service centers:', err);
    }
  };

  useEffect(() => {
    fetchWarranties();
    fetchServiceCenters();
  }, []);

  const handleClaimSubmit = async (e) => {
    e.preventDefault();
    setClaimMsg('');
    setClaimSuccess(false);

    try {
      const res = await api.post('/repairs', {
        passportId: selectedPassportId,
        repairCenterId: selectedCompanyId,
        description: issueDesc,
      });

      if (res.data.success) {
        setClaimSuccess(true);
        setClaimMsg('Warranty claim ticket registered. Technician will contact you shortly.');
        setIssueDesc('');
        setSelectedCompanyId('');
        fetchWarranties();
        setTimeout(() => setShowClaimModal(false), 3000);
      }
    } catch (err) {
      setClaimMsg(err.response?.data?.message || 'Failed to file warranty claim.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-white">Warranty Registry</h2>
            <p className="text-xs text-slate-400">Track coverage timelines, claim history, and active protections.</p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-24">
              <div className="w-8 h-8 rounded-full border-4 border-purple-500 border-t-transparent animate-spin"></div>
            </div>
          ) : warranties.length === 0 ? (
            <div className="text-center py-24 border border-slate-900 bg-slate-900/20 rounded-2xl">
              <ShieldCheck className="w-12 h-12 text-slate-700 mx-auto mb-4" />
              <h3 className="text-sm font-semibold text-slate-300">No Warranties Found</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                No active products correspond to your customer account profile. Ensure ownership is transferred to activate protection policies.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {warranties.map((w) => {
                const isExpired = w.warranty?.endDate && new Date(w.warranty.endDate) < new Date();
                const daysRemaining = w.warranty?.endDate
                  ? Math.max(0, Math.ceil((new Date(w.warranty.endDate) - new Date()) / (1000 * 60 * 60 * 24)))
                  : 0;

                return (
                  <div key={w._id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] text-purple-400 font-mono font-bold truncate max-w-[120px]">
                          {w.serialNumber}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-semibold text-[9px] border ${
                            w.warranty?.status === 'Active' && !isExpired
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                              : 'bg-rose-500/10 text-rose-400 border-rose-500/25'
                          }`}
                        >
                          {w.warranty?.status === 'Active' && !isExpired ? 'Active Protection' : 'Expired / Inactive'}
                        </span>
                      </div>
                      <h3 className="font-bold text-white text-base truncate">{w.product?.name}</h3>
                      <p className="text-[10px] text-slate-500">Model: {w.product?.modelNumber}</p>
                    </div>

                    <div className="border-t border-slate-800/80 pt-4 mt-2 space-y-2 text-xs text-slate-400">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-slate-500" />
                        <span>Ends: {w.warranty?.endDate ? new Date(w.warranty.endDate).toLocaleDateString() : 'N/A'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-slate-500" />
                        <span>Remaining: {daysRemaining} Days</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-800/80 mt-2">
                      <button
                        onClick={() => {
                          setSelectedPassportId(w._id);
                          setShowClaimModal(true);
                        }}
                        disabled={w.warranty?.status !== 'Active' || isExpired}
                        className="w-full flex justify-center items-center gap-1.5 bg-slate-850 hover:bg-slate-800 disabled:opacity-40 border border-slate-805 hover:border-slate-700 text-xs text-slate-300 hover:text-slate-100 font-semibold py-2 rounded-xl transition-all cursor-pointer"
                      >
                        <Wrench className="w-3.5 h-3.5 text-purple-400" />
                        <span>File Service Request</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Claim Modal */}
          {showClaimModal && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
                <div className="px-6 py-4 border-b border-slate-850 bg-slate-950/20 flex justify-between items-center">
                  <h3 className="font-bold text-slate-100">Request Repair Ticket</h3>
                  <button
                    onClick={() => setShowClaimModal(false)}
                    className="text-slate-500 hover:text-slate-300 font-semibold text-sm cursor-pointer"
                  >
                    Close
                  </button>
                </div>

                <form onSubmit={handleClaimSubmit} className="p-6 space-y-4">
                  {claimMsg && (
                    <div
                      className={`p-3 text-xs rounded-xl border ${
                        claimSuccess
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                          : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                      }`}
                    >
                      {claimMsg}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-400">Select Authorized Node</label>
                    <select
                      value={selectedCompanyId}
                      onChange={(e) => setSelectedCompanyId(e.target.value)}
                      required
                      className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                    >
                      <option value="">Select Location...</option>
                      {companies.map((c) => (
                        <option key={c._id} value={c._id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400">Fault Description</label>
                    <textarea
                      rows={4}
                      value={issueDesc}
                      onChange={(e) => setIssueDesc(e.target.value)}
                      required
                      placeholder="Specify product issue, blinking codes, or hardware faults..."
                      className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                    />
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex justify-end">
                    <button
                      type="submit"
                      className="bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer"
                    >
                      Publish Repair request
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

export default Warranty;
