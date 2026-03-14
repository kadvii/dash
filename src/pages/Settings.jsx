import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Sun, Moon, Lock, User, Save, Check } from 'lucide-react';

export default function Settings() {
  const { user, darkMode, toggleDarkMode } = useAuth();
  const [profile, setProfile] = useState({ name: user?.name || '', email: user?.email || '', department: user?.department || '' });
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' });
  const [savedProfile, setSavedProfile] = useState(false);
  const [savedPassword, setSavedPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  const handleProfileSave = (e) => {
    e.preventDefault();
    setSavedProfile(true);
    setTimeout(() => setSavedProfile(false), 2000);
  };

  const handlePasswordSave = (e) => {
    e.preventDefault();
    setPasswordError('');
    if (passwords.newPass !== passwords.confirm) {
      setPasswordError('Passwords do not match.');
      return;
    }
    if (passwords.newPass.length < 6) {
      setPasswordError('Password must be at least 6 characters.');
      return;
    }
    setSavedPassword(true);
    setPasswords({ current: '', newPass: '', confirm: '' });
    setTimeout(() => setSavedPassword(false), 2000);
  };

  const inputClass = "w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent";

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Manage your account preferences</p>
      </div>

      {/* Profile */}
      <form onSubmit={handleProfileSave} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 bg-indigo-100 dark:bg-indigo-900/40 rounded-xl flex items-center justify-center">
            <User size={18} className="text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Profile Information</h2>
            <p className="text-xs text-slate-500">Update your name and email</p>
          </div>
        </div>

        {/* Avatar display */}
        <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-lg font-bold shadow-lg shadow-indigo-500/30">
            {user?.avatar}
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">{user?.name}</p>
            <p className="text-xs text-slate-500 capitalize">{user?.role} · {user?.department}</p>
            <button type="button" className="text-xs text-indigo-600 dark:text-indigo-400 font-medium hover:underline mt-1">Change photo</button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Full Name</label>
            <input type="text" value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Email Address</label>
            <input type="email" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Department</label>
            <input type="text" value={profile.department} onChange={e => setProfile(p => ({ ...p, department: e.target.value }))} className={inputClass} />
          </div>
        </div>

        <button type="submit" className={`flex items-center gap-2 px-5 py-2.5 font-semibold text-sm rounded-xl transition-all ${savedProfile ? 'bg-emerald-500 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/25'}`}>
          {savedProfile ? <><Check size={15} /> Saved!</> : <><Save size={15} /> Save Profile</>}
        </button>
      </form>

      {/* Password */}
      <form onSubmit={handlePasswordSave} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 bg-amber-100 dark:bg-amber-900/40 rounded-xl flex items-center justify-center">
            <Lock size={18} className="text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Change Password</h2>
            <p className="text-xs text-slate-500">Keep your account secure</p>
          </div>
        </div>

        {passwordError && (
          <div className="text-xs text-red-600 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/40 rounded-xl px-3 py-2.5">{passwordError}</div>
        )}

        {[
          { label: 'Current Password', key: 'current', placeholder: 'Enter current password' },
          { label: 'New Password', key: 'newPass', placeholder: 'Enter new password' },
          { label: 'Confirm New Password', key: 'confirm', placeholder: 'Confirm new password' },
        ].map(({ label, key, placeholder }) => (
          <div key={key}>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">{label}</label>
            <input type="password" value={passwords[key]} onChange={e => setPasswords(p => ({ ...p, [key]: e.target.value }))} placeholder={placeholder} className={inputClass} />
          </div>
        ))}

        <button type="submit" className={`flex items-center gap-2 px-5 py-2.5 font-semibold text-sm rounded-xl transition-all ${savedPassword ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white hover:bg-amber-600 shadow-lg shadow-amber-500/25'}`}>
          {savedPassword ? <><Check size={15} /> Password Updated!</> : <><Lock size={15} /> Update Password</>}
        </button>
      </form>

      {/* Appearance */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 bg-purple-100 dark:bg-purple-900/40 rounded-xl flex items-center justify-center">
            {darkMode ? <Moon size={18} className="text-purple-600 dark:text-purple-400" /> : <Sun size={18} className="text-purple-600 dark:text-purple-400" />}
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Appearance</h2>
            <p className="text-xs text-slate-500">Choose your preferred theme</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => darkMode && toggleDarkMode()}
            className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${!darkMode ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'}`}
          >
            <Sun size={20} className={!darkMode ? 'text-indigo-600' : 'text-slate-400'} />
            <div className="text-left">
              <p className={`text-sm font-semibold ${!darkMode ? 'text-indigo-700 dark:text-indigo-300' : 'text-slate-600 dark:text-slate-400'}`}>Light</p>
              <p className="text-xs text-slate-400">Clean & bright</p>
            </div>
          </button>
          <button
            onClick={() => !darkMode && toggleDarkMode()}
            className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${darkMode ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'}`}
          >
            <Moon size={20} className={darkMode ? 'text-indigo-400' : 'text-slate-400'} />
            <div className="text-left">
              <p className={`text-sm font-semibold ${darkMode ? 'text-indigo-300' : 'text-slate-600 dark:text-slate-400'}`}>Dark</p>
              <p className="text-xs text-slate-400">Easy on the eyes</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
