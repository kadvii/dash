import { tickets, employees } from '../services/mockData';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
  LineChart, Line
} from 'recharts';

const COLORS = { open: '#3b82f6', 'in-progress': '#f59e0b', closed: '#10b981' };
const PRIORITY_COLORS = { high: '#ef4444', medium: '#f97316', low: '#22c55e' };

const statusData = [
  { name: 'Open', value: tickets.filter(t => t.status === 'open').length, key: 'open' },
  { name: 'In Progress', value: tickets.filter(t => t.status === 'in-progress').length, key: 'in-progress' },
  { name: 'Closed', value: tickets.filter(t => t.status === 'closed').length, key: 'closed' },
];

const priorityData = [
  { name: 'High', value: tickets.filter(t => t.priority === 'high').length },
  { name: 'Medium', value: tickets.filter(t => t.priority === 'medium').length },
  { name: 'Low', value: tickets.filter(t => t.priority === 'low').length },
];

const lineData = [
  { month: 'Oct', tickets: 8 }, { month: 'Nov', tickets: 14 }, { month: 'Dec', tickets: 11 },
  { month: 'Jan', tickets: 19 }, { month: 'Feb', tickets: 16 }, { month: 'Mar', tickets: 12 },
];

const perEmployee = employees.map(e => ({
  name: e.name.split(' ')[0],
  tickets: tickets.filter(t => t.assignedTo === e.name).length,
})).filter(e => e.tickets > 0);

function ChartCard({ title, subtitle, children }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
      <div className="mb-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg p-3">
        {label && <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">{label}</p>}
        {payload.map(p => (
          <p key={p.name} className="text-xs" style={{ color: p.fill || p.stroke }}>
            {p.name}: <span className="font-bold">{p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Reports() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Reports & Analytics</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">System-wide ticket insights and trends</p>
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total This Month', value: '12', change: '+20%', up: true },
          { label: 'Avg Resolution Time', value: '2.4 days', change: '-15%', up: false },
          { label: 'SLA Compliance', value: '87%', change: '+5%', up: true },
          { label: 'Unassigned', value: '0', change: '0%', up: true },
        ].map(({ label, value, change, up }) => (
          <div key={label} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
            <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
            <p className={`text-xs font-semibold mt-1 ${up ? 'text-emerald-600' : 'text-red-500'}`}>{change} vs last month</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Tickets by Status — Pie */}
        <ChartCard title="Tickets by Status" subtitle="Current distribution across all statuses">
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                  {statusData.map((entry) => <Cell key={entry.key} fill={COLORS[entry.key]} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 shrink-0">
              {statusData.map(d => (
                <div key={d.key} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[d.key] }} />
                  <span className="text-xs text-slate-600 dark:text-slate-400">{d.name}</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>

        {/* Tickets by Priority — Bar */}
        <ChartCard title="Tickets by Priority" subtitle="Breakdown of ticket urgency levels">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={priorityData} barSize={40}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-slate-200 dark:text-slate-700" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'currentColor' }} className="text-slate-500" />
              <YAxis tick={{ fontSize: 12, fill: 'currentColor' }} className="text-slate-500" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" name="Tickets" radius={[6, 6, 0, 0]}>
                {priorityData.map((_, i) => <Cell key={i} fill={Object.values(PRIORITY_COLORS)[i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Tickets over time — Line */}
        <ChartCard title="Ticket Volume Over Time" subtitle="Monthly ticket trend for the past 6 months">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-slate-200 dark:text-slate-700" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'currentColor' }} className="text-slate-500" />
              <YAxis tick={{ fontSize: 12, fill: 'currentColor' }} className="text-slate-500" />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="tickets" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1', r: 4 }} activeDot={{ r: 6 }} name="Tickets" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Per employee — Bar */}
        <ChartCard title="Tickets per Employee" subtitle="Workload distribution across team members">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={perEmployee} layout="vertical" barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-slate-200 dark:text-slate-700" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12, fill: 'currentColor' }} className="text-slate-500" />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: 'currentColor' }} className="text-slate-500" width={60} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="tickets" fill="#6366f1" name="Tickets" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
