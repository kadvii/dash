import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { employees, departments } from '../services/mockData';
import { Paperclip, X } from 'lucide-react';

export default function CreateTicket() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', description: '', priority: 'medium', department: '', assignedTo: '', file: null,
  });
  const [submitted, setSubmitted] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => navigate('/tickets'), 1500);
  };

  if (submitted) return (
    <div className="flex flex-col items-center justify-center min-h-96 space-y-4">
      <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/40 rounded-full flex items-center justify-center">
        <span className="text-3xl">✅</span>
      </div>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">Ticket Submitted!</h2>
      <p className="text-sm text-slate-500">Redirecting to tickets list...</p>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create Ticket</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Submit a new support request</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-5">
        {/* Title */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Ticket Title <span className="text-red-500">*</span></label>
          <input
            type="text"
            required
            value={form.title}
            onChange={e => set('title', e.target.value)}
            placeholder="Brief description of the issue"
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Description <span className="text-red-500">*</span></label>
          <textarea
            required
            rows={5}
            value={form.description}
            onChange={e => set('description', e.target.value)}
            placeholder="Describe the issue in detail, including steps to reproduce, error messages, etc."
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Priority */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Priority</label>
            <div className="flex gap-2">
              {['low', 'medium', 'high'].map(p => {
                const colors = { low: 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400', medium: 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400', high: 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400' };
                const active = form.priority === p;
                return (
                  <button key={p} type="button" onClick={() => set('priority', p)}
                    className={`flex-1 py-2 rounded-xl text-xs font-semibold capitalize border-2 transition-all ${active ? colors[p] : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:border-slate-300'}`}
                  >{p}</button>
                );
              })}
            </div>
          </div>

          {/* Department */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Department</label>
            <select
              value={form.department}
              onChange={e => set('department', e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select department</option>
              {departments.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>

        {/* Assign to */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Assign To</label>
          <select
            value={form.assignedTo}
            onChange={e => set('assignedTo', e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Select employee (optional)</option>
            {employees.filter(e => e.department === 'IT' || e.role === 'admin').map(e => (
              <option key={e.id} value={e.name}>{e.name} — {e.department}</option>
            ))}
          </select>
        </div>

        {/* File attachment */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Attachment <span className="text-slate-400 font-normal">(optional)</span></label>
          {form.file ? (
            <div className="flex items-center gap-3 px-4 py-3 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-xl">
              <Paperclip size={16} className="text-indigo-500" />
              <p className="text-sm text-indigo-700 dark:text-indigo-300 flex-1 truncate">{form.file.name}</p>
              <button type="button" onClick={() => set('file', null)} className="text-slate-400 hover:text-red-500"><X size={16} /></button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center gap-2 px-4 py-6 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl cursor-pointer hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/10 transition-all">
              <Paperclip size={20} className="text-slate-400" />
              <p className="text-sm text-slate-500">Click to attach a file</p>
              <p className="text-xs text-slate-400">PNG, JPG, PDF, DOC up to 10MB</p>
              <input type="file" className="hidden" onChange={e => set('file', e.target.files[0])} />
            </label>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button type="submit" className="flex-1 sm:flex-none px-6 py-2.5 bg-indigo-600 text-white font-semibold text-sm rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-500/25 transition-colors">
            Submit Ticket
          </button>
          <button type="button" onClick={() => navigate('/tickets')} className="flex-1 sm:flex-none px-6 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-sm rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
