import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  QrCode,
  ShieldCheck,
  Wrench,
  LogOut,
  Building,
  Users,
  Briefcase,
  BarChart3,
  BookOpen,
  Terminal,
  CalendarDays,
  ClipboardList,
  Compass,
  Megaphone,
  Bell,
  ChevronLeft,
  ChevronRight,
  Layers,
} from 'lucide-react';

export const Sidebar = () => {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [workspace, setWorkspace] = useState('Global Factory Network');

  const links = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Companies', path: '/companies', icon: Building },
    { name: 'Inventory', path: '/inventory', icon: Briefcase },
    { name: 'Passports', path: '/passports', icon: QrCode },
    { name: 'Warranties', path: '/warranty', icon: ShieldCheck },
    { name: 'Repairs', path: '/repairs', icon: Wrench },
    { name: 'Reports', path: '/reports', icon: BarChart3 },
    { name: 'Tasks', path: '/tasks', icon: ClipboardList },
    { name: 'Roadmap', path: '/roadmap', icon: Compass },
    { name: 'Announcements', path: '/announcements', icon: Megaphone },
    { name: 'API Docs', path: '/api-docs', icon: BookOpen },
    { name: 'System Logs', path: '/system-logs', icon: Terminal },
    { name: 'Calendar', path: '/calendar', icon: CalendarDays },
    { name: 'Customer Portal', path: '/customer-portal', icon: Users },
  ];

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 88 : 288 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="bg-slate-950 border-r border-slate-800 flex flex-col justify-between shrink-0 text-slate-100"
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between gap-3 px-4 py-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-3xl bg-slate-900 border border-slate-800 grid place-items-center text-lg font-black text-white">
              B
            </div>
            {!collapsed && (
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-slate-500">BharatLedger</p>
                <p className="text-sm font-semibold text-white">Industrial Control</p>
              </div>
            )}
          </div>
          <button
            onClick={() => setCollapsed((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-slate-400 hover:text-white transition-all"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>

        <div className="border-b border-slate-800 px-4 py-4">
          <button className="group relative w-full overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 px-3 py-3 text-left transition-all hover:border-slate-700">
            <div className="flex items-center gap-3">
              <Layers className="w-5 h-5 text-[#2563EB]" />
              {!collapsed && (
                <div className="flex-1">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Workspace</p>
                  <p className="mt-1 text-sm font-semibold text-white truncate">{workspace}</p>
                </div>
              )}
            </div>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => {
                  const activeStyle = isActive
                    ? 'bg-slate-900/90 border-l-4 border-[#2563EB] text-white shadow-sm shadow-slate-950/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/70';
                  return `group flex items-center gap-3 rounded-3xl px-3 py-3 text-sm font-semibold transition-all ${activeStyle}`;
                }}
              >
                {({ isActive }) => (
                  <>
                    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
                      isActive ? 'bg-[#1E40AF]/10 text-[#2563EB]' : 'bg-slate-900 text-slate-500 group-hover:bg-slate-800 group-hover:text-slate-200'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </span>
                    {!collapsed && <span>{link.name}</span>}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="px-4 py-4 border-t border-slate-800 space-y-4">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/85 p-4 text-slate-300">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-slate-500">Notifications</p>
              {!collapsed && <p className="mt-2 text-sm font-semibold text-white">4 critical alerts</p>}
            </div>
            <span className="inline-flex h-8 min-w-[32px] items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold">
              4
            </span>
          </div>
          {!collapsed && <p className="mt-3 text-xs text-slate-500">Review security and process exceptions across manufacturing nodes.</p>}
        </div>

        <button
          onClick={logout}
          className="w-full inline-flex items-center justify-center gap-2 rounded-3xl border border-slate-800 bg-primary px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 hover:bg-[#1d4ed8] transition-all"
        >
          <LogOut className="w-4 h-4" />
          {!collapsed && 'Sign Out'}
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
