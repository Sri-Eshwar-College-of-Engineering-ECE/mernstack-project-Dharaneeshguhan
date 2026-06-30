import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AlertCircle, ArrowRight, Building, ShieldCheck, CheckCircle2, ClipboardList, User } from 'lucide-react';

const stepLabels = ['Identity', 'Organization', 'Review'];

export const Register = () => {
  const { register: signup } = useAuth();
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState(1);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm({
    defaultValues: {
      role: 'Manufacturer',
      partnerType: 'Supplier',
      companyType: 'Manufacturer',
    },
  });

  const watchRole = watch('role', 'Manufacturer');

  const handleNext = async () => {
    const stepFields = step === 1 ? ['name', 'email', 'password'] : step === 2 ? ['role'] : [];
    const valid = await trigger(stepFields);
    if (valid) setStep((prev) => Math.min(prev + 1, 3));
  };

  const handleBack = () => setStep((prev) => Math.max(prev - 1, 1));

  const onSubmit = async (data) => {
    setErrorMsg('');
    setSubmitting(true);

    const payload = {
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role,
    };

    if (data.role !== 'Customer') {
      payload.companyDetails = {
        name: data.companyName,
        taxId: data.taxId,
        type: data.role === 'Manufacturer' ? 'Manufacturer' : 'Business Partner',
        partnerType: data.role === 'Business Partner' ? data.partnerType : 'Manufacturer',
      };
      if (data.role === 'Manufacturer') {
        payload.companyDetails.companyType = data.companyType;
      }
    }

    const result = await signup(payload);
    setSubmitting(false);

    if (result && result.success) {
      navigate('/dashboard');
    } else {
      setErrorMsg(result?.message || 'Registration failed.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.14),_transparent_20%),radial-gradient(circle_at_80%_15%,_rgba(14,165,233,0.08),_transparent_18%)] pointer-events-none" />
      <div className="relative flex min-h-screen w-full flex-col lg:flex-row items-stretch">
        <section className="relative flex-1 overflow-hidden bg-slate-950/95 p-10 lg:p-16">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-950/70 to-slate-950/95" />
          <div className="relative z-10 max-w-2xl space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-slate-800 bg-slate-900/75 px-4 py-3 text-xs uppercase tracking-[0.35em] text-slate-400 shadow-lg shadow-black/20">
              <ShieldCheck className="w-4 h-4 text-slate-300" />
              Enterprise registration
            </div>
            <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl">Secure your production identity with a premium onboarding journey.</h1>
            <p className="max-w-xl text-lg leading-8 text-slate-400">
              A guided, three-step registration experience for manufacturers, partners, and customers. Set up your account, connect your factory network, and launch traceable product passports with confidence.
            </p>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-xl shadow-black/20">
                <div className="rounded-3xl bg-slate-950/90 p-4 inline-flex"><User className="w-5 h-5 text-purple-300" /></div>
                <p className="mt-4 text-sm uppercase tracking-[0.3em] text-slate-500">Step 1</p>
                <h2 className="mt-3 text-xl font-semibold text-white">Identity</h2>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-xl shadow-black/20">
                <div className="rounded-3xl bg-slate-950/90 p-4 inline-flex"><Building className="w-5 h-5 text-indigo-300" /></div>
                <p className="mt-4 text-sm uppercase tracking-[0.3em] text-slate-500">Step 2</p>
                <h2 className="mt-3 text-xl font-semibold text-white">Organization</h2>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-xl shadow-black/20">
                <div className="rounded-3xl bg-slate-950/90 p-4 inline-flex"><ClipboardList className="w-5 h-5 text-emerald-300" /></div>
                <p className="mt-4 text-sm uppercase tracking-[0.3em] text-slate-500">Step 3</p>
                <h2 className="mt-3 text-xl font-semibold text-white">Review</h2>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-8 shadow-2xl shadow-black/30">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Why this matters</p>
                  <h2 className="mt-3 text-3xl font-semibold text-white">Enterprise-grade onboarding for your supply chain ecosystem.</h2>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-sm text-slate-200">Secure identity, verified partners, and audit-ready records.</div>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { title: 'Governance', detail: 'Role-based access and approval workflows.' },
                  { title: 'Traceability', detail: 'Verified supplier and product lineage.' },
                  { title: 'Compliance', detail: 'Audit logs for warranty and repair actions.' },
                ].map((item) => (
                  <div key={item.title} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
                    <p className="text-sm uppercase tracking-[0.25em] text-slate-500">{item.title}</p>
                    <p className="mt-3 text-slate-300 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative flex-1 min-w-[360px] items-center justify-center bg-slate-900/85 p-8 lg:flex lg:p-12">
          <div className="relative w-full max-w-2xl rounded-[2rem] border border-slate-800 bg-slate-950/95 p-8 shadow-2xl shadow-black/40">
            <div className="absolute -top-10 right-10 h-24 w-24 rounded-full bg-gradient-to-br from-purple-600/20 to-transparent blur-3xl" />
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-xl shadow-purple-500/20">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-white">Register your enterprise node</h2>
              <p className="mt-2 text-sm text-slate-400">Complete these three steps to activate product passport and warranty services.</p>
            </div>

            <div className="mb-6 rounded-3xl bg-slate-950/80 p-4 border border-slate-800">
              <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-[0.35em] text-slate-500">
                <span>Progress</span>
                <span>{step}/3</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-900">
                <div className={`h-full rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-300 ${step === 1 ? 'w-1/3' : step === 2 ? 'w-2/3' : 'w-full'}`} />
              </div>
            </div>

            {errorMsg && (
              <div className="mb-5 rounded-3xl border border-rose-500/20 bg-rose-500/10 p-4 text-sm text-rose-300 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {step === 1 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-300">Full Name</label>
                    <input
                      type="text"
                      {...register('name', { required: 'Name is required' })}
                      placeholder="Rahul Sharma"
                      className="block w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-4 text-slate-200 placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                    />
                    {errors.name && <p className="text-sm text-rose-400">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-300">Corporate Email</label>
                    <input
                      type="email"
                      {...register('email', { required: 'Email is required' })}
                      placeholder="rahul@company.com"
                      className="block w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-4 text-slate-200 placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                    />
                    {errors.email && <p className="text-sm text-rose-400">{errors.email.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-300">Password</label>
                    <input
                      type="password"
                      {...register('password', {
                        required: 'Password is required',
                        minLength: { value: 6, message: 'Password must be at least 6 characters' },
                      })}
                      placeholder="••••••••••••"
                      className="block w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-4 text-slate-200 placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                    />
                    {errors.password && <p className="text-sm text-rose-400">{errors.password.message}</p>}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-300">Account type</label>
                    <select
                      {...register('role')}
                      className="block w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-4 text-slate-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                    >
                      <option value="Manufacturer">Manufacturer / Company</option>
                      <option value="Business Partner">Business Partner</option>
                      <option value="Customer">Customer</option>
                    </select>
                  </div>

                  {watchRole !== 'Customer' && (
                    <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-6 space-y-5">
                      <div className="text-xs uppercase tracking-[0.32em] font-semibold text-purple-300">
                        {watchRole === 'Manufacturer' ? 'Company registration' : 'Partner profile'}
                      </div>
                      <div className="grid gap-4 lg:grid-cols-2">
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-slate-300">{watchRole === 'Manufacturer' ? 'Company legal name' : 'Partner business name'}</label>
                          <input
                            type="text"
                            {...register('companyName', { required: 'Business name is required' })}
                            placeholder={watchRole === 'Manufacturer' ? 'Bharat Motors Ltd' : 'Partner Node Ltd'}
                            className="block w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-4 text-slate-200 placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                          />
                          {errors.companyName && <p className="text-sm text-rose-400">{errors.companyName.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-slate-300">{watchRole === 'Manufacturer' ? 'Tax ID (GSTIN/EIN)' : 'Partner type'}</label>
                          {watchRole === 'Manufacturer' ? (
                            <input
                              type="text"
                              {...register('taxId', { required: 'Tax ID is required' })}
                              placeholder="27AAACB1234F1Z1"
                              className="block w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-4 text-slate-200 placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                            />
                          ) : (
                            <select
                              {...register('partnerType')}
                              className="block w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-4 text-slate-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                            >
                              <option value="Supplier">Supplier</option>
                              <option value="Distributor">Distributor</option>
                              <option value="Retailer">Retailer</option>
                              <option value="Repair Center">Repair Center</option>
                            </select>
                          )}
                          {errors.taxId && <p className="text-sm text-rose-400">{errors.taxId.message}</p>}
                        </div>
                      </div>

                      {watchRole === 'Manufacturer' && (
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-slate-300">Business focus</label>
                          <select
                            {...register('companyType')}
                            className="block w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-4 text-slate-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                          >
                            <option value="Manufacturer">Manufacturer</option>
                            <option value="Logistics">Logistics / Distribution Hub</option>
                            <option value="Retailer">Retail / POS Merchant</option>
                            <option value="Service Center">Authorized Repair & Service Center</option>
                          </select>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-6">
                    <div className="flex items-center gap-3 text-slate-300">
                      <div className="rounded-3xl bg-slate-900/80 p-3 text-purple-300">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Ready to launch</p>
                        <h3 className="mt-2 text-lg font-semibold text-white">Review your onboarding details</h3>
                      </div>
                    </div>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {[
                        { label: 'Account', value: watchRole },
                        { label: 'Email', value: 'Hidden until submission' },
                        { label: 'Business name', value: watchRole === 'Customer' ? 'N/A' : watch('companyName') || 'Pending' },
                        { label: 'Partner type', value: watchRole === 'Business Partner' ? watch('partnerType') : watchRole === 'Manufacturer' ? watch('companyType') : 'N/A' },
                      ].map((item) => (
                        <div key={item.label} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-4">
                          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{item.label}</p>
                          <p className="mt-2 text-sm text-slate-200">{item.value || 'Pending'}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-5 text-sm text-slate-400">
                    By creating this account, you agree to BharatLedger’s privacy policy, usage terms, and enterprise security guidelines.
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={step === 1}
                  className="inline-flex items-center justify-center gap-2 rounded-3xl border border-slate-800 bg-slate-950 px-5 py-4 text-sm font-semibold text-slate-300 hover:border-slate-700 disabled:cursor-not-allowed disabled:opacity-50 transition-all"
                >
                  Back
                </button>

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-2 rounded-3xl bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-4 text-sm font-semibold text-white shadow-xl shadow-purple-600/20 hover:from-purple-500 hover:to-indigo-500 transition-all"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-3xl bg-gradient-to-r from-emerald-500 to-sky-500 px-5 py-4 text-sm font-semibold text-white shadow-xl shadow-emerald-500/20 hover:from-emerald-400 hover:to-sky-400 transition-all disabled:opacity-60"
                  >
                    {submitting ? 'Creating account...' : 'Launch account'}
                  </button>
                )}
              </div>
            </form>

            <div className="mt-6 text-center text-sm text-slate-400">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-purple-300 hover:text-white">
                Sign in
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Register;
