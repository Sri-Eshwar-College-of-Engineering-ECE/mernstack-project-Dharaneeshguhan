import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Timeline from '../components/Timeline';
import api from '../services/api';
import { ShieldCheck, Calendar, Building, Info, Cpu, Leaf } from 'lucide-react';

export const PublicVerify = () => {
  const { serialNumber } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

  useEffect(() => {
    const verifyPassport = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/passports/verify/${serialNumber}`);
        if (res.data.success) {
          setData(res.data.data);
        }
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Verification failed. Product authenticity could not be validated.');
      } finally {
        setLoading(false);
      }
    };
    verifyPassport();
  }, [serialNumber]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-purple-500 selection:text-white">
      {/* Header */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-purple-500/20">
            B
          </div>
          <span className="font-bold text-sm tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            BharatLifeLedger
          </span>
        </div>
        <div className="px-3 py-1 border border-slate-800 rounded-xl bg-slate-900/60 text-[10px] text-slate-400">
          Public Ledger
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-6 py-8 space-y-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-8 h-8 rounded-full border-4 border-purple-500 border-t-transparent animate-spin"></div>
            <p className="mt-4 text-slate-500 text-xs font-semibold">Validating authenticity certificates...</p>
          </div>
        ) : errorMsg ? (
          <div className="text-center py-24 border border-rose-500/20 bg-rose-500/5 rounded-2xl p-6">
            <Info className="w-12 h-12 text-rose-500 mx-auto mb-4" />
            <h3 className="text-sm font-semibold text-rose-400">{errorMsg}</h3>
            <p className="text-xs text-slate-500 mt-2">
              If you scanned a QR barcode, the manufacturer details or cryptographic signature keys might be corrupt or unregistered in our MERN ledger.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Authenticity Badge */}
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 shadow-lg">
                <ShieldCheck className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-emerald-400">AUTHENTICITY VERIFIED GENUINE</h3>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Cryptographic ledger record corresponds to a verified manufacturer node.
                </p>
              </div>
            </div>

            {/* Product summary card */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4 shadow-sm">
              <div>
                <span className="text-[9px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-md font-semibold">
                  {data.passport?.product?.category}
                </span>
                <h2 className="text-lg font-bold text-white mt-1.5">{data.passport?.product?.name}</h2>
                <p className="text-xs text-slate-500 mt-0.5 font-mono">Serial: {data.passport?.serialNumber}</p>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                {data.passport?.product?.description}
              </p>

              <div className="border-t border-slate-800/80 pt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Manufacturer</span>
                  <p className="text-xs text-slate-200 font-semibold truncate">{data.passport?.product?.manufacturer?.name}</p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Mfg Date</span>
                  <p className="text-xs text-slate-200 font-semibold truncate">
                    {new Date(data.passport?.manufacturingDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Carbon Footprint</span>
                  <p className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                    <Leaf className="w-3.5 h-3.5" />
                    <span>{data.passport?.product?.carbonFootprint?.co2eKg} kg CO₂</span>
                  </p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">ESG Rating Score</span>
                  <p className="text-xs text-purple-400 font-semibold">{data.passport?.sustainabilityScore}%</p>
                </div>
              </div>
            </div>

            {/* Material composition flex meters */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4 shadow-sm">
              <h4 className="text-xs font-bold text-slate-300">Material Composition Formulas</h4>
              <div className="space-y-3">
                {data.passport?.product?.materials?.map((m, idx) => (
                  <div key={idx} className="space-y-1">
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

            {/* Traceability timeline */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-6 shadow-sm">
              <h4 className="text-xs font-bold text-slate-300">Lifecycle Traceability Record</h4>
              <Timeline events={data.timeline || []} />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} BharatLifeLedger. Dynamic authenticity verification.</p>
      </footer>
    </div>
  );
};

export default PublicVerify;
