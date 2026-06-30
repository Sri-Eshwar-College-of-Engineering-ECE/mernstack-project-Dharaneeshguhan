import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Bell, Search, ShieldCheck, Settings, Globe, Moon, ChevronDown, Sparkles } from 'lucide-react';

export const Navbar = () => {
  const { user, socket } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    if (socket) {
      socket.on('notification', (notif) => {
        setNotifications((prev) => [notif, ...prev]);
      });
    }
  }, [socket]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-slate-950/95 backdrop-blur-xl px-6 py-4">
      <div className="mx-auto flex max-w-[1600px] items-center gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 rounded-3xl border border-slate-800 bg-slate-900/85 px-4 py-3 shadow-sm shadow-black/10">
            <Search className="w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search passports, nodes, and production lines"
              className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-slate-300 hover:border-slate-700 transition-all">
            <Moon className="w-4 h-4 text-slate-400" />
            Dark
          </button>

          <button className="inline-flex items-center gap-2 rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-slate-300 hover:border-slate-700 transition-all">
            <Globe className="w-4 h-4 text-slate-400" />
            EN
          </button>

          <button className="inline-flex items-center gap-2 rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-slate-300 hover:border-slate-700 transition-all">
            <Sparkles className="w-4 h-4 text-slate-400" />
            Create
          </button>

          <div className="relative">
            <button
              onClick={() => setShowNotifications((prev) => !prev)}
              className="relative inline-flex h-12 w-12 items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/90 text-slate-300 hover:border-slate-700 transition-all"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#2563EB] text-white text-[10px] font-semibold">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 min-w-[320px] rounded-3xl border border-slate-800 bg-slate-900/95 p-4 shadow-2xl shadow-black/40">
                <div className="mb-4 flex items-center justify-between text-sm font-semibold text-slate-200">
                  <span>Notifications</span>
                  <button onClick={markAllRead} className="text-xs text-slate-500 hover:text-slate-300">Mark all read</button>
                </div>
                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {notifications.length === 0 ? (
                    <div className="rounded-3xl border border-slate-800 bg-slate-950/80 px-4 py-6 text-center text-slate-500">No notifications at the moment.</div>
                  ) : (
                    notifications.map((item, idx) => (
                      <div key={idx} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4 text-sm text-slate-300">
                        <div className="font-semibold text-slate-100">{item.title}</div>
                        <p className="mt-2 text-slate-400">{item.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => setShowProfile((prev) => !prev)}
              className="inline-flex items-center gap-3 rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-slate-300 hover:border-slate-700 transition-all"
            >
              <div className="h-10 w-10 rounded-2xl bg-slate-800 grid place-items-center text-sm font-semibold text-indigo-300">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="text-left">
                <div className="text-xs text-slate-400">{user?.company?.name || 'Enterprise Unit'}</div>
                <div className="text-sm font-semibold text-white">{user?.name || 'Operator'}</div>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>

            {showProfile && (
              <div className="absolute right-0 mt-3 w-72 rounded-3xl border border-slate-800 bg-slate-900/95 p-4 shadow-2xl shadow-black/40">
                <div className="mb-4 border-b border-slate-800 pb-4">
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Profile</p>
                  <p className="mt-2 text-sm text-slate-100 font-semibold">{user?.name || 'Operator'}</p>
                  <p className="text-xs text-slate-500">{user?.email || 'user@example.com'}</p>
                </div>
                <button className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 hover:bg-slate-900 transition-all">Settings</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
