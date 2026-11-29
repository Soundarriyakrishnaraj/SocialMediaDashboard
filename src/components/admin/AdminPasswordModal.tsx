import React, { useState } from 'react';
import { Lock, KeyRound, ShieldAlert, ArrowRight, X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onSuccess: () => void;
  onClose: () => void;
}

export const AdminPasswordModal: React.FC<Props> = ({ isOpen, onSuccess, onClose }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'Pgi@1111') {
      setError(false);
      setPassword('');
      onSuccess();
    } else {
      setError(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md rounded-2xl border border-[var(--platinum-frosting)]/50 bg-[#0E0D13] p-6 shadow-[0_0_50px_rgba(228,190,105,0.25)] relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-xl bg-[var(--platinum-frosting)]/15 border border-[var(--platinum-frosting)]/40 flex items-center justify-center text-[var(--platinum-frosting)]">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-zinc-100 gold-gradient-text uppercase tracking-wider">
              Admin Access Protected
            </h3>
            <p className="text-xs text-zinc-400">
              Enter authorized administrator credentials to proceed
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase font-bold tracking-wider text-zinc-400 mb-1.5">
              Admin Passcode
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 absolute left-3 top-3 text-zinc-500" />
              <input
                type="password"
                required
                autoFocus
                placeholder="Enter password..."
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(false);
                }}
                className={`w-full pl-9 pr-4 py-2.5 rounded-xl bg-black/60 border text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none transition-all ${
                  error
                    ? 'border-rose-500 focus:border-rose-500 text-rose-300'
                    : 'border-zinc-700 focus:border-[var(--platinum-frosting)]'
                }`}
              />
            </div>
            {error && (
              <p className="mt-2 text-xs text-rose-400 font-medium flex items-center gap-1.5 animate-in fade-in">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Incorrect password. Please try again.</span>
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--platinum-frosting)] text-black font-extrabold text-xs uppercase tracking-wider hover:bg-[var(--platinum-frosting)]/90 transition-all shadow-lg shadow-[var(--platinum-frosting)]/20"
            >
              <span>Unlock Admin Panel</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
