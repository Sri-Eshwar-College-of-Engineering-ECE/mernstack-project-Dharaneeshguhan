import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { ShieldCheck, Building2, Key, LayoutGrid, Moon, Globe, Bell } from 'lucide-react';

const tabConfig = [
  { key: 'general', label: 'General', icon: LayoutGrid },
  { key: 'company', label: 'Company', icon: Building2 },
  { key: 'security', label: 'Security', icon: ShieldCheck },
  { key: 'password', label: 'Password', icon: Key },
  { key: 'apikeys', label: 'API Keys', icon: Key },
  { key: 'appearance', label: 'Appearance', icon: Moon },
  { key: 'language', label: 'Language', icon: Globe },
  { key: 'notifications', label: 'Notifications', icon: Bell },
];

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({
    companyName: 'BharatLifeLedger Enterprise',
    timezone: 'Asia/Kolkata',
    locale: 'English (India)',
    currency: 'INR',
    darkMode: true,
    notificationsEnabled: true,
    emailAlerts: true,
    smsAlerts: false,
    accessKeys: [
      { id: 'key-01', name: 'Integration Key', created: '2026-06-01', status: 'Active' },
      { id: 'key-02', name: 'Audit Export Key', created: '2026-06-10', status: 'Revoked' },
    ],
  });

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-bold text-white">Settings</h2>
            <p className="text-xs text-slate-400">Configure application behavior, secure access, and appearance for your enterprise instance.</p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[260px_1fr] gap-6">
            <aside className="rounded-3xl border border-slate-800 bg-slate-900 p-4 overflow-hidden">
              <div className="space-y-3">
                {tabConfig.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`flex items-center gap-3 w-full rounded-2xl px-4 py-3 text-left transition-all ${
                        activeTab === tab.key ? 'bg-purple-600/10 border border-purple-500 text-white' : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </aside>

            <section className="space-y-6">
              {activeTab === 'general' && (
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-5">
                  <div>
                    <h3 className="text-lg font-semibold text-white">General Settings</h3>
                    <p className="text-xs text-slate-400">Core account and locale configuration for your organisation.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400">Account Display Name</label>
                      <input
                        type="text"
                        value={settings.companyName}
                        onChange={(e) => setSettings((prev) => ({ ...prev, companyName: e.target.value }))}
                        className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400">Timezone</label>
                      <select
                        value={settings.timezone}
                        onChange={(e) => setSettings((prev) => ({ ...prev, timezone: e.target.value }))}
                        className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 text-sm"
                      >
                        <option>Asia/Kolkata</option>
                        <option>Europe/London</option>
                        <option>America/New_York</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400">Locale</label>
                      <input
                        type="text"
                        value={settings.locale}
                        onChange={(e) => setSettings((prev) => ({ ...prev, locale: e.target.value }))}
                        className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400">Default Currency</label>
                      <input
                        type="text"
                        value={settings.currency}
                        onChange={(e) => setSettings((prev) => ({ ...prev, currency: e.target.value }))}
                        className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 text-sm"
                      />
                    </div>
                  </div>
                  <button className="rounded-2xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Save General Settings</button>
                </div>
              )}

              {activeTab === 'company' && (
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-5">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Company Settings</h3>
                    <p className="text-xs text-slate-400">Configure company metadata, branches, and compliance permissions.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400">Company Registration Number</label>
                      <input
                        type="text"
                        placeholder="IN123456789"
                        className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400">Primary Support Email</label>
                      <input
                        type="email"
                        placeholder="support@bharatledger.com"
                        className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4 text-sm">
                      <div className="text-slate-400 text-xs uppercase tracking-widest">Branches</div>
                      <div className="text-white font-semibold text-3xl mt-3">12</div>
                    </div>
                    <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4 text-sm">
                      <div className="text-slate-400 text-xs uppercase tracking-widest">Active Factories</div>
                      <div className="text-white font-semibold text-3xl mt-3">4</div>
                    </div>
                    <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4 text-sm">
                      <div className="text-slate-400 text-xs uppercase tracking-widest">Supplier Partners</div>
                      <div className="text-white font-semibold text-3xl mt-3">18</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'security' && (
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-5">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Security</h3>
                    <p className="text-xs text-slate-400">Manage access controls, API keys, and multi-factor authentication preferences.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-5">
                      <div className="text-slate-400 text-xs uppercase tracking-widest">MFA</div>
                      <div className="text-white font-semibold text-2xl mt-3">Enabled</div>
                      <p className="text-slate-500 text-xs mt-3">Enforce multi-factor authentication for all administrator logins.</p>
                    </div>
                    <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-5">
                      <div className="text-slate-400 text-xs uppercase tracking-widest">Password Policy</div>
                      <div className="text-white font-semibold text-2xl mt-3">Strong</div>
                      <p className="text-slate-500 text-xs mt-3">Password expiry 90 days, complexity enforced, lockout on failed attempts.</p>
                    </div>
                  </div>
                  <button className="rounded-2xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Update Security Settings</button>
                </div>
              )}

              {activeTab === 'password' && (
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-5">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Change Password</h3>
                    <p className="text-xs text-slate-400">Update access credentials for your administrator account.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400">Current Password</label>
                      <input type="password" className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400">New Password</label>
                      <input type="password" className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 text-sm" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs font-semibold text-slate-400">Confirm Password</label>
                      <input type="password" className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 text-sm" />
                    </div>
                  </div>
                  <button className="rounded-2xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Save Password</button>
                </div>
              )}

              {activeTab === 'apikeys' && (
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-5">
                  <div>
                    <h3 className="text-lg font-semibold text-white">API Keys</h3>
                    <p className="text-xs text-slate-400">Generate and revoke API keys for integrations and automation workflows.</p>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {settings.accessKeys.map((key) => (
                      <div key={key.id} className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                        <div>
                          <p className="text-sm text-slate-100 font-semibold">{key.name}</p>
                          <p className="text-xs text-slate-500">Created {key.created}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400">{key.status}</span>
                          <button className="rounded-2xl border border-slate-800 px-4 py-2 text-xs text-slate-100 hover:bg-slate-800">Revoke</button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="rounded-2xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Create New API Key</button>
                </div>
              )}

              {activeTab === 'appearance' && (
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-5">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Appearance</h3>
                    <p className="text-xs text-slate-400">Control theme settings and brand experience for the enterprise portal.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
                      <div className="text-slate-400 text-xs uppercase tracking-widest">Theme Mode</div>
                      <button
                        onClick={() => setSettings((prev) => ({ ...prev, darkMode: true }))}
                        className={`mt-4 w-full rounded-2xl px-4 py-3 text-sm font-semibold ${settings.darkMode ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-200'}`}
                      >
                        Dark Mode
                      </button>
                    </div>
                    <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
                      <div className="text-slate-400 text-xs uppercase tracking-widest">Application Accent</div>
                      <p className="text-slate-200 text-sm mt-3">Customize colors and visual styling in the enterprise portal.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'language' && (
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-5">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Language</h3>
                    <p className="text-xs text-slate-400">Set the primary language and localization preferences for the portal.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400">Primary Language</label>
                      <select
                        value={settings.locale}
                        onChange={(e) => setSettings((prev) => ({ ...prev, locale: e.target.value }))}
                        className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 text-sm"
                      >
                        <option>English (India)</option>
                        <option>English (US)</option>
                        <option>हिन्दी</option>
                        <option>Español</option>
                      </select>
                    </div>
                  </div>
                  <button className="rounded-2xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Update Language</button>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-5">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Notification Preferences</h3>
                    <p className="text-xs text-slate-400">Control alerts and notification channels for system updates and operational events.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <label className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/30 px-4 py-4">
                      <input
                        type="checkbox"
                        checked={settings.notificationsEnabled}
                        onChange={(e) => setSettings((prev) => ({ ...prev, notificationsEnabled: e.target.checked }))}
                        className="h-4 w-4 accent-purple-500"
                      />
                      <div>
                        <div className="text-sm text-white font-semibold">Enable System Notifications</div>
                        <div className="text-xs text-slate-500">Receive portal status alerts and compliance reminders.</div>
                      </div>
                    </label>
                    <label className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/30 px-4 py-4">
                      <input
                        type="checkbox"
                        checked={settings.emailAlerts}
                        onChange={(e) => setSettings((prev) => ({ ...prev, emailAlerts: e.target.checked }))}
                        className="h-4 w-4 accent-purple-500"
                      />
                      <div>
                        <div className="text-sm text-white font-semibold">Email Alerts</div>
                        <div className="text-xs text-slate-500">Send notifications to administrator inbox.</div>
                      </div>
                    </label>
                    <label className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/30 px-4 py-4">
                      <input
                        type="checkbox"
                        checked={settings.smsAlerts}
                        onChange={(e) => setSettings((prev) => ({ ...prev, smsAlerts: e.target.checked }))}
                        className="h-4 w-4 accent-purple-500"
                      />
                      <div>
                        <div className="text-sm text-white font-semibold">SMS Alerts</div>
                        <div className="text-xs text-slate-500">Push urgent alerts to mobile devices.</div>
                      </div>
                    </label>
                  </div>
                  <button className="rounded-2xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-500 transition-all">Save Notification Preferences</button>
                </div>
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Settings;
