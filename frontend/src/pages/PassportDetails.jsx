import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Timeline from '../components/Timeline';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  QrCode,
  ArrowLeft,
  Calendar,
  Building,
  User,
  Heart,
  TrendingDown,
  Globe,
  Tag,
  ArrowRightLeft,
  PlusCircle,
} from 'lucide-react';

export const PassportDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showTransfer, setShowTransfer] = useState(false);
  const [receiverEmail, setReceiverEmail] = useState('');
  const [transferMsg, setTransferMsg] = useState('');
  const [transferSuccess, setTransferSuccess] = useState(false);

  const [showEventForm, setShowEventForm] = useState(false);
  const [eventType, setEventType] = useState('Shipped');
  const [eventLocation, setEventLocation] = useState('');
  const [eventDesc, setEventDesc] = useState('');
  const [eventMsg, setEventMsg] = useState('');

  const fetchPassportDetails = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/passports/${id}`);
      if (res.data.success) {
        setData(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load passport details:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPassportDetails();
  }, [id]);

  const handleTransferSubmit = async (e) => {
    e.preventDefault();
    setTransferMsg('');
    setTransferSuccess(false);

    try {
      const res = await api.post('/passports/transfer-ownership', {
        passportId: id,
        receiverEmail,
      });

      if (res.data.success) {
        setTransferSuccess(true);
        setTransferMsg(res.data.message);
        setReceiverEmail('');
        setTimeout(() => setShowTransfer(false), 3000);
      }
    } catch (err) {
      setTransferMsg(err.response?.data?.message || 'Transfer initiation failed.');
    }
  };

  const handleEventSubmit = async (e) => {
    e.preventDefault();
    setEventMsg('');

    try {
      const res = await api.post(`/passports/${id}/timeline`, {
        eventType,
        location: eventLocation,
        description: eventDesc,
      });

      if (res.data.success) {
        setEventLocation('');
        setEventDesc('');
        setShowEventForm(false);
        fetchPassportDetails();
      }
    } catch (err) {
      setEventMsg(err.response?.data?.message || 'Failed to record event node.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <div className="flex-1 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border-4 border-purple-500 border-t-transparent animate-spin"></div>
          </div>
        </div>
      </div>
    );
  }

  const { passport, timeline, repairs, certificates } = data || {};
  const isOwner = passport?.currentOwner?._id === user?.id || (passport?.currentCompanyOwner?._id && passport.currentCompanyOwner._id === user?.company?._id);

  // Can verify supply chain changes
  const canUpdateTimeline = user && ['Supplier', 'Quality Inspector', 'Warehouse Manager', 'Distributor', 'Retailer'].includes(user.role);

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Back Header */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/passports')}
                className="p-2 border border-slate-800 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-slate-100 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <span className="text-[10px] font-mono text-purple-400 font-semibold">{passport?.serialNumber}</span>
                <h2 className="text-xl font-bold text-white">{passport?.product?.name}</h2>
              </div>
            </div>

            <div className="flex gap-3">
              {isOwner && (
                <button
                  onClick={() => setShowTransfer(true)}
                  className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-purple-600/10"
                >
                  <ArrowRightLeft className="w-4 h-4" />
                  <span>Transfer Ownership</span>
                </button>
              )}
              {canUpdateTimeline && (
                <button
                  onClick={() => setShowEventForm(true)}
                  className="border border-slate-800 hover:border-slate-700 bg-slate-900/60 text-slate-200 text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4 text-purple-400" />
                  <span>Add Ledger Log</span>
                </button>
              )}
            </div>
          </div>

          {/* Grid Layout info */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Main Details card */}
            <div className="lg:col-span-2 space-y-6">
              {/* Product Info Panel */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-6">
                <div>
                  <h3 className="font-bold text-white text-base">Platform Specifications</h3>
                  <p className="text-[10px] text-slate-500">Declared catalog model variables</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-3 bg-slate-950/40 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Manufacturer</span>
                    <p className="text-xs text-slate-200 font-semibold truncate">{passport?.product?.manufacturer?.name}</p>
                  </div>
                  <div className="p-3 bg-slate-950/40 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Facility location</span>
                    <p className="text-xs text-slate-200 font-semibold truncate">{passport?.manufacturingFacility}</p>
                  </div>
                  <div className="p-3 bg-slate-950/40 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Batch ID</span>
                    <p className="text-xs text-slate-200 font-semibold truncate">{passport?.batchNumber}</p>
                  </div>
                  <div className="p-3 bg-slate-950/40 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Mfg Date</span>
                    <p className="text-xs text-slate-200 font-semibold truncate">{new Date(passport?.manufacturingDate).toLocaleDateString()}</p>
                  </div>
                </div>

                {/* Specs List */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400">Technical Details</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {passport?.product?.specifications?.map((s, idx) => (
                      <div key={idx} className="flex justify-between border-b border-slate-850 pb-2 text-xs">
                        <span className="text-slate-500 font-medium">{s.key}</span>
                        <span className="text-slate-300 font-semibold">{s.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Material Composition flex meters */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-400">Declared Materials Composition</h4>
                  <div className="space-y-3">
                    {passport?.product?.materials?.map((m, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-300 flex items-center gap-1.5">
                            {m.materialName}
                            {m.isRecycled && (
                              <span className="text-[9px] uppercase tracking-wide bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.2 rounded">
                                Recycled
                              </span>
                            )}
                          </span>
                          <span className="text-slate-400">{m.percentage}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${m.isRecycled ? 'bg-emerald-500' : 'bg-purple-500'}`}
                            style={{ width: `${m.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Timeline feed panel */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-6">
                <div>
                  <h3 className="font-bold text-white text-base">Traceability Ledger Timeline</h3>
                  <p className="text-[10px] text-slate-500">Immutable logistics and transaction verification nodes</p>
                </div>
                <Timeline events={timeline || []} />
              </div>
            </div>

            {/* Right widgets sidebar */}
            <div className="space-y-6">
              {/* Authenticity QR Seal */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col items-center text-center space-y-4">
                <div className="w-48 h-48 bg-slate-950 border border-slate-850 p-3 rounded-2xl flex items-center justify-center">
                  {passport?.qrCodeUrl ? (
                    <img src={passport.qrCodeUrl} alt="Passport QR Verification" className="w-full h-full rounded-xl" />
                  ) : (
                    <QrCode className="w-24 h-24 text-slate-700 animate-pulse" />
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Verify Passports Node</h4>
                  <p className="text-[10px] text-slate-500 mt-1 max-w-[200px]">
                    Scan this QR code to access the public verification route from outside the firewall.
                  </p>
                </div>
              </div>

              {/* ESG Sustainability score widget */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
                <div>
                  <h4 className="font-bold text-white text-sm">Environmental & ESG Grade</h4>
                  <p className="text-[10px] text-slate-500">Lifecycle score calculation based on recycled components</p>
                </div>

                <div className="flex gap-4 items-center">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-extrabold text-2xl flex items-center justify-center">
                    {passport?.sustainabilityScore}%
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Rating Score</span>
                    <p className="text-xs font-bold text-emerald-400">Class-A Sustainability</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ownership Transfer dialog */}
          {showTransfer && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
                <div className="px-6 py-4 border-b border-slate-805 bg-slate-950/20 flex justify-between items-center">
                  <h3 className="font-bold text-slate-100">Initiate Ownership Transfer</h3>
                  <button
                    onClick={() => setShowTransfer(false)}
                    className="text-slate-500 hover:text-slate-300 font-semibold text-sm cursor-pointer"
                  >
                    Close
                  </button>
                </div>

                <form onSubmit={handleTransferSubmit} className="p-6 space-y-4">
                  {transferMsg && (
                    <div
                      className={`p-3 text-xs rounded-xl border ${
                        transferSuccess
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                          : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                      }`}
                    >
                      {transferMsg}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-400">
                      Recipient's Registered Business Email
                    </label>
                    <input
                      type="email"
                      value={receiverEmail}
                      onChange={(e) => setReceiverEmail(e.target.value)}
                      required
                      placeholder="buyer@client.com"
                      className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                    />
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex justify-end">
                    <button
                      type="submit"
                      className="bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer"
                    >
                      Request Secure Handshake
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Add timeline event dialog */}
          {showEventForm && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
                <div className="px-6 py-4 border-b border-slate-805 bg-slate-950/20 flex justify-between items-center">
                  <h3 className="font-bold text-slate-100">Log Logistics Event</h3>
                  <button
                    onClick={() => setShowEventForm(false)}
                    className="text-slate-500 hover:text-slate-300 font-semibold text-sm cursor-pointer"
                  >
                    Close
                  </button>
                </div>

                <form onSubmit={handleEventSubmit} className="p-6 space-y-4">
                  {eventMsg && (
                    <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl">
                      {eventMsg}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-400">Event Action Node</label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                    >
                      <option value="Shipped">Dispatch & Shipped</option>
                      <option value="Received">Inventory Received</option>
                      <option value="Inspected">Quality Inspected</option>
                      <option value="Recycled">Recycling Dispatch</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400">Physical Location</label>
                    <input
                      type="text"
                      value={eventLocation}
                      onChange={(e) => setEventLocation(e.target.value)}
                      required
                      placeholder="Warehouse #A2, Mumbai IN"
                      className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400">Event Description Details</label>
                    <textarea
                      rows={3}
                      value={eventDesc}
                      onChange={(e) => setEventDesc(e.target.value)}
                      required
                      placeholder="Details regarding shipping container, inspection seal, or cargo verification status..."
                      className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                    />
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex justify-end">
                    <button
                      type="submit"
                      className="bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer"
                    >
                      Record Node Action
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

export default PassportDetails;
