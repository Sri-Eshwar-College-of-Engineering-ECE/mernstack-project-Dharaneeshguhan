import React from 'react';
import {
  Package,
  FileCheck,
  Truck,
  Building,
  UserCheck,
  Wrench,
  Recycle,
  HelpCircle,
} from 'lucide-react';

export const Timeline = ({ events }) => {
  const getEventMeta = (type) => {
    switch (type) {
      case 'Manufactured':
        return { icon: Package, color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' };
      case 'Inspected':
        return { icon: FileCheck, color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' };
      case 'Shipped':
        return { icon: Truck, color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' };
      case 'Received':
        return { icon: Building, color: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30' };
      case 'Ownership Transferred':
        return { icon: UserCheck, color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' };
      case 'Repaired':
        return { icon: Wrench, color: 'bg-pink-500/20 text-pink-400 border-pink-500/30' };
      case 'Recycled':
        return { icon: Recycle, color: 'bg-teal-500/20 text-teal-400 border-teal-500/30' };
      default:
        return { icon: HelpCircle, color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' };
    }
  };

  if (!events || events.length === 0) {
    return (
      <div className="p-8 text-center text-slate-500 text-sm">
        No lifecycle events recorded for this passport yet.
      </div>
    );
  }

  return (
    <div className="relative border-l-2 border-slate-800 ml-4 pl-8 space-y-8">
      {events.map((event, idx) => {
        const { icon: Icon, color } = getEventMeta(event.eventType);
        return (
          <div key={event._id || idx} className="relative">
            {/* Timeline Node Point */}
            <span className={`absolute -left-12 top-0.5 rounded-full p-2 border flex items-center justify-center ${color} shadow-lg shadow-black/40`}>
              <Icon className="w-4 h-4" />
            </span>

            {/* Event Box */}
            <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-4 shadow-sm hover:border-slate-700/80 transition-all">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h4 className="text-sm font-semibold text-slate-200">
                    {event.eventType}
                  </h4>
                  <span className="text-[10px] text-slate-500 font-medium">
                    Managed by {event.company?.name || 'Authorized Nodes'}
                  </span>
                </div>
                <span className="text-[10px] text-slate-500">
                  {new Date(event.timestamp || event.createdAt).toLocaleString()}
                </span>
              </div>
              
              <p className="text-xs text-slate-400 mt-2">
                {event.description}
              </p>

              {event.location && (
                <div className="mt-2.5 flex items-center gap-1.5 text-[10px] text-slate-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                  <span>{event.location}</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Timeline;
