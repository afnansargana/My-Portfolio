import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { fetchMessages, inboxReady } from '../utils/messages';
import { OWNER_EMAIL } from '../data/owner';
import { ownerPassword } from '../utils/owner';

export default function OwnerInbox() {
  const [list, setList] = useState([]);
  const [status, setStatus] = useState('');

  const load = useCallback(async () => {
    if (!inboxReady) return setStatus(`The inbox database is not connected yet (see SETUP.md). Messages go to ${OWNER_EMAIL}.`);
    if (!ownerPassword()) return setStatus('Press Lock, then log in again to see your messages.');
    setStatus('Loading messages…');
    try {
      const rows = await fetchMessages();
      setList(rows);
      setStatus(rows.length ? '' : 'No messages yet. New ones will appear here.');
    } catch {
      setStatus('Could not load messages. Check the Supabase setup and try again.');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="space-y-3">
      <button onClick={load} className="btn-ghost !px-4 !py-2 text-sm">
        <RefreshCw size={14} /> Refresh
      </button>
      {status && <p className="text-sm text-slate-400">{status}</p>}
      {list.map((m) => (
        <article key={m.id} className="rounded-xl border border-white/10 p-4 text-sm">
          <p className="font-semibold text-white">{m.name}</p>
          <p className="break-all">
            <a className="text-accent-300" href={`mailto:${m.email}`}>{m.email}</a>
          </p>
          {m.phone && (
            <p>
              <a className="text-accent-300" href={`tel:${m.phone}`}>{m.phone}</a>
            </p>
          )}
          <p className="mt-2 whitespace-pre-wrap break-words text-slate-300">{m.message}</p>
          <p className="mt-2 text-xs text-slate-500">{new Date(m.created_at).toLocaleString()}</p>
        </article>
      ))}
    </div>
  );
}
