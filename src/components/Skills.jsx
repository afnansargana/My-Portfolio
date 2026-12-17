import { useState } from 'react';
import { BadgeCheck, Pencil, Plus, Sprout, Trash2, X } from 'lucide-react';
import { useOwner } from '../utils/owner';
import Reveal, { SectionHeading } from './ui/Reveal';
import { loadSkills, saveSkills, makeSkillId } from '../data/skillsData';

const levelColor = {
  Advanced: 'bg-accent-500/15 text-accent-300 border-accent-400/30',
  Intermediate: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
  Beginner: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
  Learning: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
};
const field =
  'w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder:text-slate-500 outline-none focus:border-accent-400';

function SkillModal({ item, onSave, onClose }) {
  const [f, setF] = useState({
    name: item.name || '',
    note: item.note || '',
    level: item.learning ? 'Learning' : item.level || 'Intermediate',
  });
  const submit = (e) => {
    e.preventDefault();
    onSave({
      ...item,
      id: item.id || makeSkillId(),
      name: f.name.trim(),
      note: f.note.trim(),
      level: f.level,
      learning: f.level === 'Learning',
    });
  };
  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-black/70 backdrop-blur-sm p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        onSubmit={submit}
        role="dialog"
        aria-modal="true"
        className="glass-card !bg-night-900/95 w-full max-w-md p-6 grid gap-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl text-white">
            {item.id ? 'Edit skill' : 'Add skill'}
          </h3>
          <button type="button" onClick={onClose} aria-label="Close">
            <X />
          </button>
        </div>
        <input
          required
          className={field}
          placeholder="Skill name (e.g. Next.js)"
          value={f.name}
          onChange={(e) => setF({ ...f, name: e.target.value })}
        />
        <input
          className={field}
          placeholder="Short note (optional)"
          value={f.note}
          onChange={(e) => setF({ ...f, note: e.target.value })}
        />
        <label className="grid gap-1 text-sm text-slate-300">
          Level
          <select
            className={field}
            value={f.level}
            onChange={(e) => setF({ ...f, level: e.target.value })}
          >
            {['Beginner', 'Intermediate', 'Advanced', 'Learning'].map((l) => (
              <option key={l} value={l} className="bg-night-900">
                {l === 'Learning' ? 'Learning (growth goal)' : l}
              </option>
            ))}
          </select>
        </label>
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

function Card({ skill, i, onEdit, onDelete }) {
  const owner = useOwner();
  return (
    <Reveal delay={i * 60}>
      <div
        className={`glass-card p-6 group hover:-translate-y-1.5 hover:border-accent-400/40 hover:shadow-[0_12px_40px_rgb(var(--accent-400)/0.12)] transition-all duration-300 h-full ${skill.learning ? '!border-dashed' : ''}`}
      >
        <div className="flex items-center justify-between mb-4 gap-2">
          <h3 className="font-display text-lg font-semibold text-white group-hover:text-accent-300 transition-colors">
            {skill.name}
          </h3>
          <span
            className={`text-xs font-medium px-2.5 py-1 rounded-full border shrink-0 ${levelColor[skill.level] ?? levelColor.Intermediate}`}
          >
            {skill.level}
          </span>
        </div>
        <p className="text-slate-400 text-sm flex items-start gap-2 min-h-[2.5rem]">
          {skill.learning ? (
            <Sprout size={15} className="text-emerald-300 mt-0.5 shrink-0" />
          ) : (
            <BadgeCheck size={15} className="text-accent-400 mt-0.5 shrink-0" />
          )}
          {skill.note}
        </p>
        {owner && (
        <div className="mt-4 flex gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
          <button
            onClick={onEdit}
            className="btn-ghost !px-3 !py-1.5 text-xs"
            aria-label={`Edit ${skill.name}`}
          >
            <Pencil size={12} /> Edit
          </button>
          <button
            onClick={onDelete}
            className="btn-ghost !px-3 !py-1.5 text-xs hover:!border-red-400/60 hover:!text-red-300"
            aria-label={`Delete ${skill.name}`}
          >
            <Trash2 size={12} /> Delete
          </button>
        </div>
        )}
      </div>
    </Reveal>
  );
}

export default function Skills() {
  const owner = useOwner();
  const [skills, setSkills] = useState(loadSkills);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const persist = (next) => {
    setSkills(next);
    setError(
      saveSkills(next) ? '' : 'Could not save in this browser (storage full).',
    );
  };
  const save = (it) => {
    persist(
      skills.some((x) => x.id === it.id)
        ? skills.map((x) => (x.id === it.id ? it : x))
        : [...skills, it],
    );
    setEditing(null);
  };
  const del = (s) =>
    window.confirm(`Delete "${s.name}"?`) &&
    persist(skills.filter((x) => x.id !== s.id));
  const have = skills.filter((s) => !s.learning),
    growing = skills.filter((s) => s.learning);
  return (
    <section id="skills" className="section-pad bg-night-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <SectionHeading eyebrow="Skills" title="Tools I build with" />
          </Reveal>
          {owner && (
            <button className="btn-primary mb-14" onClick={() => setEditing({})}>
              <Plus size={18} /> Add Skill
            </button>
          )}
        </div>
        {error && (
          <p role="alert" className="mb-6 text-amber-300 text-sm">
            {error}
          </p>
        )}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {have.map((s, i) => (
            <Card
              key={s.id}
              skill={s}
              i={i}
              onEdit={() => setEditing(s)}
              onDelete={() => del(s)}
            />
          ))}
        </div>
        {growing.length > 0 && (
          <>
            <Reveal>
              <h3 className="font-display text-2xl text-white mt-16 mb-2 flex items-center gap-2">
                <Sprout className="text-emerald-300" size={22} /> Growing into
              </h3>
              <p className="text-slate-400 mb-6">
                What I am learning next to keep growing as a developer.
              </p>
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {growing.map((s, i) => (
                <Card
                  key={s.id}
                  skill={s}
                  i={i}
                  onEdit={() => setEditing(s)}
                  onDelete={() => del(s)}
                />
              ))}
            </div>
          </>
        )}
      </div>
      {editing && (
        <SkillModal
          item={editing}
          onSave={save}
          onClose={() => setEditing(null)}
        />
      )}
    </section>
  );
}
