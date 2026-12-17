import { useEffect, useState } from 'react';
import { Lock, LockOpen, Inbox, X, Eye, EyeOff } from 'lucide-react';
import { lockOwner, unlockOwner, useOwner } from '../utils/owner';

import OwnerInbox from './OwnerInbox';

// Owner login and panel: click the footer copyright, or press Ctrl+Shift+O.
const pill =
  'inline-flex items-center gap-2 rounded-full border border-accent-400/40 bg-night-900/90 px-4 py-2 text-xs font-semibold text-accent-300 shadow-lg backdrop-blur hover:border-accent-400';
export default function OwnerLock() {
  const owner = useOwner();
  const [open, setOpen] = useState(false);
  const [pass, setPass] = useState('');
  const [show, setShow] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'o') {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onLogin = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('afnan-owner-login', onLogin);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('afnan-owner-login', onLogin);
    };
  }, []);

  useEffect(() => {
    if (!open) setShow(false);
  }, [open]);

  const submit = async (e) => {
    e.preventDefault();
    if (await unlockOwner(pass)) {
      setPass('');
      setErr('');
    } else setErr('Wrong password.');
  };

  return (
    <>
      {owner && (
        <div className="fixed bottom-4 left-4 z-50 flex gap-2">
          <button onClick={() => setOpen(true)} className={pill}>
            <Inbox size={14} /> Messages
          </button>
          <button onClick={lockOwner} className={pill}>
            <LockOpen size={14} /> Lock
          </button>
        </div>
      )}
      {open && owner && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4" onClick={() => setOpen(false)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-night-900 p-6"
          >
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <p className="flex items-center gap-2 font-display text-lg text-white">
                <Inbox size={18} className="text-accent-400" /> Messages
              </p>
              <button onClick={() => setOpen(false)} aria-label="Close" className="p-1 text-slate-300">
                <X size={20} />
              </button>
            </div>
            <OwnerInbox />
          </div>
        </div>
      )}
      {open && !owner && (
        <div
          className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4"
          onClick={() => setOpen(false)}
        >
          <form
            onSubmit={submit}
            onClick={(e) => e.stopPropagation()}
            className="glass-card w-full max-w-sm space-y-4 p-6"
          >
            <p className="flex items-center gap-2 font-display text-lg text-white">
              <Lock size={18} className="text-accent-400" /> Owner login
            </p>
            <div className="relative">
              <input
                type={show ? 'text' : 'password'}
                autoFocus
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                placeholder="Password"
                className="w-full rounded-xl border border-white/10 bg-night-800/60 px-4 py-3 pr-12 text-slate-100 focus:border-accent-400/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                aria-label={show ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-0 px-4 text-slate-400 hover:text-accent-300"
              >
                {show ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </div>
            {err && <p className="text-sm text-red-400">{err}</p>}
            <button type="submit" className="btn-primary w-full">
              Unlock
            </button>
          </form>
        </div>
      )}
    </>
  );
}
