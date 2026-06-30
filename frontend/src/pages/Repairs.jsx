import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Wrench, CheckCircle, Info, Star, Plus } from 'lucide-react';

export const Repairs = () => {
  const { user } = useAuth();
  const [repairs, setRepairs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Update modal state
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState('');
  const [status, setStatus] = useState('In Progress');
  const [report, setReport] = useState('');
  const [cost, setCost] = useState('');
  const [parts, setParts] = useState('');
  const [updateMsg, setUpdateMsg] = useState('');
  
  // Feedback state
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [rating, setRating] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState('');

  const fetchRepairs = async () => {
    try {
      setLoading(true);
      const res = await api.get('/repairs');
      if (res.data.success) {
        setRepairs(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load repairs list:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepairs();
  }, []);

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    setUpdateMsg('');

    const partsList = parts
      .split(',')
      .map((p) => p.trim())
      .filter((p) => p.length > 0)
      .map((p) => ({ partName: p, partCode: `PT-${Math.floor(Math.random() * 900) + 100}`, cost: 0 }));

    try {
      const res = await api.put(`/repairs/${selectedTicketId}/status`, {
        status,
        technicianReport: report,
        cost: parseFloat(cost) || 0,
        partsReplaced: partsList,
      });

      if (res.data.success) {
        setShowUpdateModal(false);
        setReport('');
        setCost('');
        setParts('');
        fetchRepairs();
      }
    } catch (err) {
      setUpdateMsg(err.response?.data?.message || 'Failed to update repair ticket.');
    }
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.put(`/repairs/${selectedTicketId}/feedback`, {
        rating,
        comment: feedbackComment,
      });

      if (res.data.success) {
        setShowFeedbackModal(false);
        setFeedbackComment('');
        fetchRepairs();
      }
    } catch (err) {
      console.error('Failed to submit feedback:', err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-white">Service Center</h2>
            <p className="text-xs text-slate-400">Track and manage active hardware maintenance events and customer feedback.</p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-24">
              <div className="w-8 h-8 rounded-full border-4 border-purple-500 border-t-transparent animate-spin"></div>
            </div>
          ) : repairs.length === 0 ? (
            <div className="text-center py-24 border border-slate-900 bg-slate-900/20 rounded-2xl">
              <Wrench className="w-12 h-12 text-slate-700 mx-auto mb-4" />
              <h3 className="text-sm font-semibold text-slate-300">No Service Tickets Logged</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                No active repairs or tickets were found on your corporate nodes.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {repairs.map((r) => (
                <div key={r._id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm flex flex-col justify-between hover:border-slate-750 transition-all">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] text-purple-400 font-mono font-bold">{r.passport?.serialNumber}</span>
                        <h4 className="font-bold text-white text-sm mt-0.5 truncate">{r.passport?.product?.name}</h4>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-semibold text-[9px] border ${
                          r.status === 'Completed'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        }`}
                      >
                        {r.status}
                      </span>
                    </div>

                    <div className="p-3 bg-slate-950/40 border border-slate-850 rounded-xl space-y-1 text-xs">
                      <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Fault Description</span>
                      <p className="text-slate-300 leading-relaxed">{r.description}</p>
                    </div>

                    {r.technicianReport && (
                      <div className="p-3 bg-slate-950/20 border border-slate-850 rounded-xl space-y-1 text-xs">
                        <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Technician Report</span>
                        <p className="text-slate-400 italic">"{r.technicianReport}"</p>
                        {r.partsReplaced?.length > 0 && (
                          <div className="mt-2 text-[10px] text-slate-500 font-medium">
                            Replaced: {r.partsReplaced.map((p) => p.partName).join(', ')}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="border-t border-slate-800/80 pt-4 mt-2 flex justify-between items-center text-xs">
                    <span className="text-slate-500">Service Fee: ₹{r.cost || 0}</span>
                    
                    {/* Action buttons based on Role */}
                    {user?.role === 'Repair Center' && r.status !== 'Completed' && (
                      <button
                        onClick={() => {
                          setSelectedTicketId(r._id);
                          setShowUpdateModal(true);
                        }}
                        className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                      >
                        Update Status
                      </button>
                    )}

                    {user?.role === 'Customer' && r.status === 'Completed' && !r.feedback?.rating && (
                      <button
                        onClick={() => {
                          setSelectedTicketId(r._id);
                          setShowFeedbackModal(true);
                        }}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                      >
                        File Feedback
                      </button>
                    )}

                    {r.feedback?.rating && (
                      <div className="flex items-center gap-1 text-amber-400 font-semibold text-xs">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span>{r.feedback.rating} / 5</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Update Status Modal */}
          {showUpdateModal && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
                <div className="px-6 py-4 border-b border-slate-850 bg-slate-950/20 flex justify-between items-center">
                  <h3 className="font-bold text-slate-100">Update Ticket Resolution</h3>
                  <button
                    onClick={() => setShowUpdateModal(false)}
                    className="text-slate-500 hover:text-slate-300 font-semibold text-sm cursor-pointer"
                  >
                    Close
                  </button>
                </div>

                <form onSubmit={handleUpdateSubmit} className="p-6 space-y-4">
                  {updateMsg && (
                    <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl">
                      {updateMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400">Repair Status</label>
                      <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                      >
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed & Resolved</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400">Service Fee (INR)</label>
                      <input
                        type="number"
                        value={cost}
                        onChange={(e) => setCost(e.target.value)}
                        placeholder="1850"
                        className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400">Technician Diagnostic Summary</label>
                    <textarea
                      rows={3}
                      value={report}
                      onChange={(e) => setReport(e.target.value)}
                      required
                      placeholder="Specify findings, diagnostic issues, and repairs performed..."
                      className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400">Parts Replaced (comma separated)</label>
                    <input
                      type="text"
                      value={parts}
                      onChange={(e) => setParts(e.target.value)}
                      placeholder="Capacitor 40uF, Fuse 5A"
                      className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                    />
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex justify-end">
                    <button
                      type="submit"
                      className="bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer"
                    >
                      Update Diagnostic Records
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Feedback Modal */}
          {showFeedbackModal && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
                <div className="px-6 py-4 border-b border-slate-850 bg-slate-950/20 flex justify-between items-center">
                  <h3 className="font-bold text-slate-100">Submit Repair Feedback</h3>
                  <button
                    onClick={() => setShowFeedbackModal(false)}
                    className="text-slate-500 hover:text-slate-300 font-semibold text-sm cursor-pointer"
                  >
                    Close
                  </button>
                </div>

                <form onSubmit={handleFeedbackSubmit} className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400">Rating (1 to 5 Stars)</label>
                    <select
                      value={rating}
                      onChange={(e) => setRating(parseInt(e.target.value) || 5)}
                      className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                    >
                      <option value={5}>⭐⭐⭐⭐⭐ (Excellent)</option>
                      <option value={4}>⭐⭐⭐⭐ (Very Good)</option>
                      <option value={3}>⭐⭐⭐ (Satisfactory)</option>
                      <option value={2}>⭐⭐ (Poor)</option>
                      <option value={1}>⭐ (Unacceptable)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400">Review Comments</label>
                    <textarea
                      rows={3}
                      value={feedbackComment}
                      onChange={(e) => setFeedbackComment(e.target.value)}
                      required
                      placeholder="Comment on the speed, parts verification, and service quality..."
                      className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                    />
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex justify-end">
                    <button
                      type="submit"
                      className="bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer"
                    >
                      Publish Feedback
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

export default Repairs;
