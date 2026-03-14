import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { tickets, comments as allComments, employees } from '../services/mockData';
import { StatusBadge, PriorityBadge } from '../components/Badges';
import { ArrowLeft, Send, Paperclip, Clock, Tag, User, CalendarDays, RefreshCcw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function TicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [ticketData, setTicketData] = useState(tickets);
  const ticket = ticketData.find(t => t.id === id);

  const [comments, setComments] = useState(allComments[id] || []);
  const [newComment, setNewComment] = useState('');
  const [newStatus, setNewStatus] = useState(ticket?.status || 'open');
  const [newAssignee, setNewAssignee] = useState(ticket?.assignedTo || '');

  if (!ticket) return (
    <div className="flex flex-col items-center justify-center min-h-96 space-y-3">
      <p className="text-5xl">🔍</p>
      <h2 className="text-lg font-bold text-slate-900 dark:text-white">Ticket not found</h2>
      <button onClick={() => navigate('/tickets')} className="text-sm text-indigo-600 hover:underline">← Back to Tickets</button>
    </div>
  );

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    setComments(prev => [...prev, {
      id: Date.now(),
      author: user?.name || 'Unknown',
      avatar: user?.avatar || '??',
      text: newComment,
      timestamp: new Date().toLocaleString(),
    }]);
    setNewComment('');
  };

  const handleUpdateStatus = () => {
    setTicketData(prev => prev.map(t => t.id === id ? { ...t, status: newStatus, assignedTo: newAssignee } : t));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/tickets')} className="p-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-all">
          <ArrowLeft size={18} />
        </button>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">{ticket.id}</span>
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">{ticket.title}</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-5">
          {/* Description */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Description</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{ticket.description}</p>
            {ticket.tags && (
              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <Tag size={13} className="text-slate-400" />
                {ticket.tags.map(tag => (
                  <span key={tag} className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2.5 py-1 rounded-lg font-medium">{tag}</span>
                ))}
              </div>
            )}
          </div>

          {/* Conversation */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Conversation ({comments.length})</h3>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {comments.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-8">No comments yet. Be the first to add one!</p>
              ) : comments.map(c => (
                <div key={c.id} className="p-5 flex gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {c.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{c.author}</p>
                      <span className="text-xs text-slate-400">{c.timestamp}</span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Add comment */}
            <div className="p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {user?.avatar}
                </div>
                <div className="flex-1 space-y-2">
                  <textarea
                    rows={3}
                    value={newComment}
                    onChange={e => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleAddComment}
                      className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
                    >
                      <Send size={13} /> Post Comment
                    </button>
                    <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                      <Paperclip size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar info */}
        <div className="space-y-4">
          {/* Ticket info card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Ticket Information</h3>
            <div className="space-y-3">
              {[
                { icon: User, label: 'Created By', value: ticket.createdBy },
                { icon: User, label: 'Assigned To', value: ticket.assignedTo },
                { icon: CalendarDays, label: 'Created', value: ticket.createdAt },
                { icon: Clock, label: 'SLA Deadline', value: ticket.sla },
                { icon: Tag, label: 'Department', value: ticket.department },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-7 h-7 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                    <Icon size={13} className="text-slate-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">{label}</p>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions card */}
          {user?.role === 'admin' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Actions</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Change Status</label>
                  <select
                    value={newStatus}
                    onChange={e => setNewStatus(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="open">Open</option>
                    <option value="in-progress">In Progress</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Reassign To</label>
                  <select
                    value={newAssignee}
                    onChange={e => setNewAssignee(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {employees.map(e => <option key={e.id} value={e.name}>{e.name}</option>)}
                  </select>
                </div>
                <button
                  onClick={handleUpdateStatus}
                  className="flex items-center justify-center gap-2 w-full py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
                >
                  <RefreshCcw size={13} /> Update Ticket
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
