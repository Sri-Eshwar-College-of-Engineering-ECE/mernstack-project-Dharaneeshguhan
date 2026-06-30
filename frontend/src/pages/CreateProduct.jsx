import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { useForm } from 'react-hook-form';
import { Plus, Trash2, ArrowLeft } from 'lucide-react';

export const CreateProduct = () => {
  const navigate = useNavigate();
  const [specs, setSpecs] = useState([{ key: '', value: '' }]);
  const [materials, setMaterials] = useState([{ materialName: '', percentage: 0, isRecycled: false }]);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit } = useForm();

  const handleAddSpec = () => setSpecs([...specs, { key: '', value: '' }]);
  const handleRemoveSpec = (idx) => setSpecs(specs.filter((_, i) => i !== idx));
  const handleSpecChange = (idx, field, value) => {
    const updated = [...specs];
    updated[idx][field] = value;
    setSpecs(updated);
  };

  const handleAddMaterial = () => setMaterials([...materials, { materialName: '', percentage: 0, isRecycled: false }]);
  const handleRemoveMaterial = (idx) => setMaterials(materials.filter((_, i) => i !== idx));
  const handleMaterialChange = (idx, field, value) => {
    const updated = [...materials];
    updated[idx][field] = value;
    setMaterials(updated);
  };

  const onSubmit = async (data) => {
    setErrorMsg('');
    setSubmitting(true);

    const payload = {
      name: data.name,
      modelNumber: data.modelNumber,
      category: data.category,
      description: data.description,
      specifications: specs.filter((s) => s.key && s.value),
      materials: materials.filter((m) => m.materialName && m.percentage > 0),
      carbonFootprint: {
        co2eKg: parseFloat(data.co2eKg) || 0,
        waterLiters: parseFloat(data.waterLiters) || 0,
        energyKwh: parseFloat(data.energyKwh) || 0,
      },
    };

    try {
      const res = await api.post('/products', payload);
      if (res.data.success) {
        navigate('/products');
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Failed to create product model.');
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
          {/* Header */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/products')}
              className="p-2 border border-slate-800 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-slate-100 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h2 className="text-xl font-bold text-white">Create Model Blueprint</h2>
              <p className="text-xs text-slate-400">Define raw materials, dimensions, certifications and environmental impact base parameters.</p>
            </div>
          </div>

          {errorMsg && (
            <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/10 text-rose-400 text-xs">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-4xl bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            {/* Basic Info */}
            <div className="grid grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-semibold text-slate-400">Product Model Name</label>
                <input
                  type="text"
                  required
                  {...register('name')}
                  placeholder="EcoCharge Hybrid Inverter"
                  className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400">Model Unique Identifier</label>
                <input
                  type="text"
                  required
                  {...register('modelNumber')}
                  placeholder="EC-HY-10K"
                  className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400">Platform Category</label>
                <input
                  type="text"
                  required
                  {...register('category')}
                  placeholder="Energy Systems"
                  className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400">Model Description</label>
              <textarea
                rows={3}
                {...register('description')}
                placeholder="Brief technical summary..."
                className="mt-1 block w-full px-3 py-2 border border-slate-800 bg-slate-950 rounded-xl text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
              />
            </div>

            {/* Environmental ESG Scoring inputs */}
            <div className="p-4 rounded-xl border border-slate-800/80 bg-slate-950/20 space-y-4">
              <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider">Environmental ESG Metrics</h4>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400">Carbon Footprint (kg CO₂e)</label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('co2eKg')}
                    placeholder="124.50"
                    className="mt-1 block w-full px-3 py-2 border border-slate-850 bg-slate-950 rounded-lg text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400">Water Consumption (Liters)</label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('waterLiters')}
                    placeholder="450.00"
                    className="mt-1 block w-full px-3 py-2 border border-slate-850 bg-slate-950 rounded-lg text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400">Energy Consumption (KWh)</label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('energyKwh')}
                    placeholder="85.40"
                    className="mt-1 block w-full px-3 py-2 border border-slate-850 bg-slate-950 rounded-lg text-slate-200 focus:outline-none focus:border-purple-500 text-xs transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Material composition inputs */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold text-slate-300">Material Composition</h4>
                <button
                  type="button"
                  onClick={handleAddMaterial}
                  className="text-purple-400 hover:text-purple-300 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Material</span>
                </button>
              </div>
              {materials.map((m, idx) => (
                <div key={idx} className="flex gap-4 items-center">
                  <input
                    type="text"
                    value={m.materialName}
                    onChange={(e) => handleMaterialChange(idx, 'materialName', e.target.value)}
                    placeholder="Recycled Copper"
                    className="flex-1 px-3 py-2 border border-slate-850 bg-slate-950 rounded-lg text-slate-200 focus:outline-none text-xs"
                  />
                  <input
                    type="number"
                    value={m.percentage}
                    onChange={(e) => handleMaterialChange(idx, 'percentage', parseFloat(e.target.value) || 0)}
                    placeholder="Percentage %"
                    className="w-32 px-3 py-2 border border-slate-850 bg-slate-950 rounded-lg text-slate-200 focus:outline-none text-xs"
                  />
                  <label className="flex items-center gap-2 text-xs text-slate-400 shrink-0">
                    <input
                      type="checkbox"
                      checked={m.isRecycled}
                      onChange={(e) => handleMaterialChange(idx, 'isRecycled', e.target.checked)}
                      className="rounded border-slate-800 accent-purple-500"
                    />
                    <span>Is Recycled</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => handleRemoveMaterial(idx)}
                    className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Specifications Key Value inputs */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold text-slate-300">Technical Specifications</h4>
                <button
                  type="button"
                  onClick={handleAddSpec}
                  className="text-purple-400 hover:text-purple-300 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Spec</span>
                </button>
              </div>
              {specs.map((s, idx) => (
                <div key={idx} className="flex gap-4 items-center">
                  <input
                    type="text"
                    value={s.key}
                    onChange={(e) => handleSpecChange(idx, 'key', e.target.value)}
                    placeholder="Key (e.g. Dimensions)"
                    className="flex-1 px-3 py-2 border border-slate-850 bg-slate-950 rounded-lg text-slate-200 focus:outline-none text-xs"
                  />
                  <input
                    type="text"
                    value={s.value}
                    onChange={(e) => handleSpecChange(idx, 'value', e.target.value)}
                    placeholder="Value (e.g. 300x120x45mm)"
                    className="flex-1 px-3 py-2 border border-slate-850 bg-slate-950 rounded-lg text-slate-200 focus:outline-none text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveSpec(idx)}
                    className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs px-6 py-3 rounded-xl transition-all shadow-lg shadow-purple-600/15 cursor-pointer disabled:opacity-50"
              >
                {submitting ? 'Registering model configuration...' : 'Publish Model Specification'}
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default CreateProduct;
