import { useNavigate } from 'react-router-dom';
import { tickets, getStats, activityLog } from '../services/mockData';
import { StatusBadge, PriorityBadge } from '../components/Badges';
import { Ticket, TrendingUp, Clock, CheckCircle, ArrowRight, Eye } from 'lucide-react';

function StatsCard({ icon: Icon, label, value, color, bg, trend }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-11 h-11 ${bg} rounded-xl flex items-center justify-center`}>
          <Icon size={20} className={color} />
        </div>
        {trend && (
          <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400 px-2 py-0.5 rounded-full flex items-center gap-1">
            <TrendingUp size={10} /> {trend}
          </span>
        )}
      </div>
      <p className="text-3xl font-bold text-slate-900 dark:text-white">{value}</p>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{label}</p>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const stats = getStats();
  const recentTickets = tickets.slice(0, 6);

  const statCards = [
    { icon: Ticket, label: 'Total Tickets', value: stats.total, bg: 'bg-indigo-100 dark:bg-indigo-900/40', color: 'text-indigo-600 dark:text-indigo-400', trend: '+12%' },
    { icon: Clock, label: 'Open Tickets', value: stats.open, bg: 'bg-blue-100 dark:bg-blue-900/40', color: 'text-blue-600 dark:text-blue-400', trend: '+3%' },
    { icon: TrendingUp, label: 'In Progress', value: stats.inProgress, bg: 'bg-amber-100 dark:bg-amber-900/40', color: 'text-amber-600 dark:text-amber-400' },
    { icon: CheckCircle, label: 'Closed Tickets', value: stats.closed, bg: 'bg-emerald-100 dark:bg-emerald-900/40', color: 'text-emerald-600 dark:text-emerald-400', trend: '+8%' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Welcome back! Here's what's happening today.</p>
        </div>
        <button
          onClick={() => navigate('/tickets/create')}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/25"
        >
          <span>+ New Ticket</span>
        </button>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => <StatsCard key={i} {...card} />)}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent tickets table */}
        <div className="xl:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Recent Tickets</h2>
            <button onClick={() => navigate('/tickets')} className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-1 hover:underline">
              View all <ArrowRight size={12} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50">
                  <th className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 px-5 py-3">Ticket</th>
                  <th className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 px-3 py-3 hidden md:table-cell">Created By</th>
                  <th className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 px-3 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 px-3 py-3">Priority</th>
                  <th className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 px-3 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentTickets.map(ticket => (
                  <tr key={ticket.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-5 py-3">
                      <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400">{ticket.id}</p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white max-w-[180px] truncate">{ticket.title}</p>
                    </td>
                    <td className="px-3 py-3 hidden md:table-cell">
                      <p className="text-xs text-slate-600 dark:text-slate-400">{ticket.createdBy}</p>
                    </td>
                    <td className="px-3 py-3"><StatusBadge status={ticket.status} /></td>
                    <td className="px-3 py-3"><PriorityBadge priority={ticket.priority} /></td>
                    <td className="px-3 py-3">
                      <button onClick={() => navigate(`/tickets/${ticket.id}`)} className="p-1.5 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg text-slate-400 hover:text-indigo-600 transition-all">
                        <Eye size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Activity Feed</h2>
          </div>
          <div className="p-4 space-y-3">
            {activityLog.map(item => (
              <div key={item.id} className="flex items-start gap-3">
                <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-sm shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <span className="font-semibold">{item.user}</span> {item.action}{' '}
                    <span className="font-mono text-indigo-600 dark:text-indigo-400">{item.target}</span>
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick stats */}
          <div className="mx-4 mb-4 p-4 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl border border-indigo-100 dark:border-indigo-900/30">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Today's Overview</p>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">5</p>
                <p className="text-xs text-slate-500">New tickets</p>
              </div>
              <div>
                <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">2</p>
                <p className="text-xs text-slate-500">Resolved</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
