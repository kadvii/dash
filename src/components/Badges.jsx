export function StatusBadge({ status }) {
  const map = {
    'open': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
    'in-progress': 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
    'closed': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
  };
  const labels = { 'open': 'Open', 'in-progress': 'In Progress', 'closed': 'Closed' };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${map[status] || 'bg-slate-100 text-slate-600'}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-70" />
      {labels[status] || status}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  const map = {
    'high': 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
    'medium': 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400',
    'low': 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${map[priority] || 'bg-slate-100 text-slate-600'}`}>
      {priority}
    </span>
  );
}

export function RoleBadge({ role }) {
  const map = {
    'admin': 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400',
    'employee': 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${map[role] || 'bg-slate-100'}`}>
      {role}
    </span>
  );
}

export function AccountStatusBadge({ status }) {
  return status === 'active'
    ? <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400">
        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />Active
      </span>
    : <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-500">
        <span className="w-1.5 h-1.5 bg-slate-400 rounded-full" />Inactive
      </span>;
}
