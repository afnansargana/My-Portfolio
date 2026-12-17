import { useState } from 'react';
import { GraduationCap, Pencil, Plus, Trash2 } from 'lucide-react';
import { useOwner } from '../utils/owner';
import Reveal, { SectionHeading } from './ui/Reveal';
import FormModal from './ui/FormModal';
import { experience } from '../data/content';
import { loadList, saveList, makeId } from '../data/credentials';

const KEY = 'afnan-portfolio-journey-v1';
const seed = experience.map((e, i) => ({ id: `exp-${i}`, ...e }));
const fields = [
  { key: 'title', label: 'Title', required: true },
  { key: 'org', label: 'Institution / place' },
  { key: 'period', label: 'Period (e.g. 2024 — Present)' },
  { key: 'detail', label: 'What I am learning or doing', type: 'textarea' },
];

export default function Education() {
  const owner = useOwner();
  const [items, setItems] = useState(() => loadList(KEY, seed));
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const persist = (next) => {
    setItems(next);
    setError(
      saveList(KEY, next)
        ? ''
        : 'Could not save in this browser (storage full).',
    );
  };
  const save = (vals) => {
    const it = { ...editing, ...vals, id: editing.id || makeId() };
    persist(
      items.some((x) => x.id === it.id)
        ? items.map((x) => (x.id === it.id ? it : x))
        : [...items, it],
    );
    setEditing(null);
  };
  return (
    <section id="education" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <SectionHeading
              eyebrow="Education & Journey"
              title="Where I'm headed"
            />
          </Reveal>
          {owner && (
            <button className="btn-primary mb-14" onClick={() => setEditing({})}>
              <Plus size={18} /> Add Milestone
            </button>
          )}
        </div>
        {error && (
          <p role="alert" className="mb-6 text-sm text-amber-300">
            {error}
          </p>
        )}
        <div className="relative pl-8 md:pl-12">
          <div className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-accent-400/70 via-accent-500/30 to-transparent md:left-4" />
          <div className="space-y-12">
            {items.map((item, i) => (
              <Reveal key={item.id} delay={i * 100}>
                <div className="relative">
                  <div className="absolute -left-8 top-1 h-4 w-4 rounded-full bg-accent-500 ring-4 ring-night-950 shadow-[0_0_16px_rgb(var(--accent-400)/0.7)] md:-left-12" />
                  <p className="font-display text-sm uppercase tracking-wider text-accent-300">
                    {item.period}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white md:text-2xl">
                    {item.title}
                  </h3>
                  {item.org && (
                    <p className="mt-1 flex items-center gap-2 text-slate-400">
                      <GraduationCap size={15} className="text-accent-400" />
                      {item.org}
                    </p>
                  )}
                  {item.detail && (
                    <p className="mt-3 max-w-2xl leading-relaxed text-slate-300">
                      {item.detail}
                    </p>
                  )}
                  {owner && (
                  <div className="mt-3 flex gap-2">
                    <button
                      className="btn-ghost !px-3 !py-1.5 text-xs"
                      onClick={() => setEditing(item)}
                    >
                      <Pencil size={12} /> Edit
                    </button>
                    <button
                      className="btn-ghost !px-3 !py-1.5 text-xs hover:!border-red-400/60 hover:!text-red-300"
                      onClick={() =>
                        window.confirm(`Delete "${item.title}"?`) &&
                        persist(items.filter((x) => x.id !== item.id))
                      }
                    >
                      <Trash2 size={12} /> Delete
                    </button>
                  </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
      {editing && (
        <FormModal
          title={editing.id ? 'Edit milestone' : 'Add milestone'}
          fields={fields}
          initial={editing}
          onSave={save}
          onClose={() => setEditing(null)}
        />
      )}
    </section>
  );
}
