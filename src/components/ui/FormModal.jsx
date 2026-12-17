import { useState } from 'react';
import { X } from 'lucide-react';

const field =
  'w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder:text-slate-500 outline-none focus:border-accent-400';

// fields: [{ key, label, type: 'text' | 'textarea', required }]
export default function FormModal({ title, fields, initial, onSave, onClose }) {
  const [v, setV] = useState(() =>
    Object.fromEntries(fields.map((f) => [f.key, initial[f.key] || ''])),
  );
  const submit = (e) => {
    e.preventDefault();
    onSave(v);
  };
  return (
    <div
      className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        onSubmit={submit}
        role="dialog"
        aria-modal="true"
        className="glass-card !bg-night-900/95 my-8 grid w-full max-w-md gap-4 p-6"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl text-white">{title}</h3>
          <button type="button" onClick={onClose} aria-label="Close">
            <X />
          </button>
        </div>
        {fields.map((f) =>
          f.type === 'textarea' ? (
            <textarea
              key={f.key}
              rows="3"
              className={field}
              placeholder={f.label}
              required={f.required}
              value={v[f.key]}
              onChange={(e) => setV({ ...v, [f.key]: e.target.value })}
            />
          ) : (
            <input
              key={f.key}
              className={field}
              placeholder={f.label}
              required={f.required}
              value={v[f.key]}
              onChange={(e) => setV({ ...v, [f.key]: e.target.value })}
            />
          ),
        )}
        <div className="flex justify-end gap-3">
          <button type="button" className="btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary">Save</button>
        </div>
      </form>
    </div>
  );
}
