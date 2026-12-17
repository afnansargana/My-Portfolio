import { useState } from 'react';
import { ExternalLink, ImageOff, Pencil, Plus, Trash2, X } from 'lucide-react';
import { useOwner } from '../utils/owner';
import Reveal, { SectionHeading } from './ui/Reveal';
import { fileToDataUrl } from '../data/projects';
import { loadList, saveList, makeId } from '../data/credentials';

const field =
  'w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder:text-slate-500 outline-none focus:border-accent-400';

function CredentialModal({ item, noun, withUrl, onSave, onClose }) {
  const [f, setF] = useState({
    title: item.title || '',
    issuer: item.issuer || '',
    date: item.date || '',
    description: item.description || '',
    url: item.url || '',
    image: item.image || '',
  });
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const pick = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setErr('');
      setF({ ...f, image: await fileToDataUrl(file) });
    } catch (x) {
      setErr(x.message);
    }
  };
  const submit = (e) => {
    e.preventDefault();
    if (f.url && !/^https?:\/\//i.test(f.url))
      return setErr('Link must start with http:// or https://');
    onSave({ ...item, ...f, title: f.title.trim(), id: item.id || makeId() });
  };
  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        onSubmit={submit}
        role="dialog"
        aria-modal="true"
        className="glass-card !bg-night-900/95 w-full max-w-lg p-6 grid gap-4 my-8"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl text-white">
            {item.id ? 'Edit' : 'Add'} {noun}
          </h3>
          <button type="button" onClick={onClose} aria-label="Close">
            <X />
          </button>
        </div>
        <input
          required
          className={field}
          placeholder="Title"
          value={f.title}
          onChange={set('title')}
        />
        <input
          className={field}
          placeholder="Institution / Issuer"
          value={f.issuer}
          onChange={set('issuer')}
        />
        <input
          className={field}
          placeholder="Date or period (e.g. 2026)"
          value={f.date}
          onChange={set('date')}
        />
        <textarea
          rows="3"
          className={field}
          placeholder="Description (optional)"
          value={f.description}
          onChange={set('description')}
        />
        {withUrl && (
          <input
            type="url"
            className={field}
            placeholder="Credential link (optional, https://...)"
            value={f.url}
            onChange={set('url')}
          />
        )}
        <div className="grid gap-2 text-sm text-slate-300">
          Picture (certificate / degree image)
          {f.image && (
            <img
              src={f.image}
              alt="Preview"
              className="rounded-xl max-h-48 w-full object-cover"
            />
          )}
          <input
            type="file"
            accept="image/*"
            onChange={pick}
            className="text-sm"
          />
          {f.image && (
            <button
              type="button"
              className="text-left text-xs text-slate-400 hover:text-white"
              onClick={() => setF({ ...f, image: '' })}
            >
              Remove picture
            </button>
          )}
        </div>
        {err && (
          <p role="alert" className="text-sm text-amber-300">
            {err}
          </p>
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

export default function CredentialSection({
  id,
  eyebrow,
  title,
  storageKey,
  seed,
  noun,
  Icon,
  withUrl,
  emptyText,
}) {
  const owner = useOwner();
  const [items, setItems] = useState(() => loadList(storageKey, seed));
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const persist = (next) => {
    setItems(next);
    setError(
      saveList(storageKey, next)
        ? ''
        : 'Browser storage is full. Delete something or use a smaller picture.',
    );
  };
  const save = (it) => {
    persist(
      items.some((x) => x.id === it.id)
        ? items.map((x) => (x.id === it.id ? it : x))
        : [it, ...items],
    );
    setEditing(null);
  };
  return (
    <section id={id} className="section-pad">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <SectionHeading eyebrow={eyebrow} title={title} />
          </Reveal>
          {owner && (
            <button className="btn-primary mb-14" onClick={() => setEditing({})}>
              <Plus size={18} /> Add {noun}
            </button>
          )}
        </div>
        {error && (
          <p role="alert" className="mb-6 text-amber-300 text-sm">
            {error}
          </p>
        )}
        {items.length === 0 && <p className="text-slate-400">{emptyText}</p>}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <Reveal key={it.id} delay={i * 60}>
              <article className="glass-card overflow-hidden flex flex-col h-full hover:border-accent-400/40 transition-colors">
                <div className="aspect-[4/3] bg-night-800 grid place-items-center">
                  {it.image ? (
                    <img
                      src={it.image}
                      alt={it.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="text-slate-500 grid place-items-center gap-1">
                      <Icon size={36} className="text-accent-400/70" />
                      <ImageOff size={14} />
                    </div>
                  )}
                </div>
                <div className="p-5 flex flex-col gap-2 flex-1">
                  {it.date && (
                    <p className="font-display text-accent-300 text-xs tracking-wider uppercase">
                      {it.date}
                    </p>
                  )}
                  <h3 className="font-display text-lg font-semibold text-white">
                    {it.title}
                  </h3>
                  {it.issuer && (
                    <p className="text-slate-400 text-sm">{it.issuer}</p>
                  )}
                  {it.description && (
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {it.description}
                    </p>
                  )}
                  <div className="mt-auto pt-3 flex flex-wrap gap-2">
                    {it.url && (
                      <a
                        href={it.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost !px-4 !py-2 text-sm"
                      >
                        <ExternalLink size={14} /> View credential
                      </a>
                    )}
                    {owner && (
                      <>
                    <button
                      className="btn-ghost !px-4 !py-2 text-sm"
                      onClick={() => setEditing(it)}
                    >
                      <Pencil size={14} /> Edit
                    </button>
                    <button
                      className="btn-ghost !px-4 !py-2 text-sm hover:!border-red-400/60 hover:!text-red-300"
                      onClick={() =>
                        window.confirm(`Delete "${it.title}"?`) &&
                        persist(items.filter((x) => x.id !== it.id))
                      }
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                      </>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      {editing && (
        <CredentialModal
          item={editing}
          noun={noun}
          withUrl={withUrl}
          onSave={save}
          onClose={() => setEditing(null)}
        />
      )}
    </section>
  );
}
