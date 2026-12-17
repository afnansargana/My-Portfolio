import { useState } from 'react';
import {
  Plus,
  ExternalLink,
  Github,
  Pencil,
  Trash2,
  ImageIcon,
  AlertTriangle,
} from 'lucide-react';
import { useOwner } from '../utils/owner';
import Reveal, { SectionHeading } from './ui/Reveal';
import ProjectModal from './ProjectModal';
import { loadProjects, saveProjects, makeProjectId } from '../data/projects';
export default function Projects() {
  const owner = useOwner();
  const [projects, setProjects] = useState(() => loadProjects());
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [saveError, setSaveError] = useState('');
  const commit = (next) => {
    setProjects(next);
    try {
      saveProjects(next);
      setSaveError('');
    } catch (err) {
      setSaveError(
        err instanceof Error ? err.message : 'Could not save projects.',
      );
    }
  };
  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };
  const openEdit = (project) => {
    setEditing(project);
    setModalOpen(true);
  };
  const handleSave = (draft) => {
    if (editing) {
      commit(
        projects.map((p) => (p.id === editing.id ? { ...p, ...draft } : p)),
      );
    } else {
      commit([
        ...projects,
        { ...draft, id: makeProjectId(), createdAt: Date.now() },
      ]);
    }
    setModalOpen(false);
    setEditing(null);
  };
  const handleDelete = (id) => {
    commit(projects.filter((p) => p.id !== id));
    setConfirmDelete(null);
  };
  return (
    <section id="projects" className="section-pad">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <SectionHeading eyebrow="Portfolio" title="Featured Projects" />
        </Reveal>

        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
            <p className="text-slate-400">
              {projects.length} project{projects.length !== 1 ? 's' : ''} ·
              {owner ? 'saved in your browser' : 'built by Muhammad Afnan'}
            </p>
            {owner && (
              <button onClick={openAdd} className="btn-primary">
                <Plus size={18} /> Add New Project
              </button>
            )}
          </div>
        </Reveal>

        {saveError && (
          <div className="mb-8 flex items-center gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
            <AlertTriangle size={16} /> {saveError}
          </div>
        )}

        {projects.length === 0 ? (
          <Reveal>
            <div className="glass-card p-14 text-center">
              <ImageIcon
                size={40}
                className="text-accent-400/60 mx-auto mb-4"
              />
              <p className="text-slate-300 font-display text-lg">
                No projects yet
              </p>
              <p className="text-slate-500 text-sm mt-2">
                {owner ? 'Click "Add New Project" to showcase your first build.' : 'Projects will appear here soon.'}
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <Reveal key={project.id} delay={(i % 3) * 80}>
                <article className="glass-card overflow-hidden group hover:-translate-y-2 hover:border-accent-400/40 hover:shadow-[0_20px_60px_rgb(var(--accent-400)/0.12)] transition-all duration-300 flex flex-col h-full">
                  {/* Screenshot prominently on top */}
                  <div className="relative aspect-[16/10] bg-night-800 overflow-hidden">
                    {project.screenshot ? (
                      <img
                        src={project.screenshot}
                        alt={`${project.title} screenshot`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-600 gap-2">
                        <ImageIcon size={32} />
                        <span className="text-xs">No screenshot yet</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-night-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-xl font-semibold text-white group-hover:text-accent-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm mt-2 leading-relaxed line-clamp-3">
                      {project.description ||
                        'No description yet — edit this project to add one.'}
                    </p>

                    {project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-medium bg-accent-500/10 text-accent-300 border border-accent-400/20 rounded-full px-2.5 py-0.5"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2 mt-5">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-accent-500/15 border border-accent-400/30 px-3 py-2 text-xs font-semibold text-accent-300 hover:bg-accent-500 hover:text-night-950 transition-all"
                        >
                          <ExternalLink size={13} /> View Live
                        </a>
                      ) : (
                        <span className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/10 px-3 py-2 text-xs text-slate-600 cursor-not-allowed">
                          <ExternalLink size={13} /> No live link
                        </span>
                      )}
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/5 border border-white/15 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-accent-400/50 hover:text-accent-300 transition-all"
                        >
                          <Github size={13} /> GitHub
                        </a>
                      ) : (
                        <span className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/10 px-3 py-2 text-xs text-slate-600 cursor-not-allowed">
                          <Github size={13} /> No repo yet
                        </span>
                      )}
                    </div>

                    {owner && (
                    <div className="flex items-center justify-end gap-2 mt-4 pt-4 border-t border-white/5">
                      <button
                        onClick={() => openEdit(project)}
                        className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-accent-300 px-2.5 py-1.5 rounded-lg hover:bg-white/5 transition"
                      >
                        <Pencil size={13} /> Edit
                      </button>
                      <button
                        onClick={() => setConfirmDelete(project)}
                        className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-red-400 px-2.5 py-1.5 rounded-lg hover:bg-white/5 transition"
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <ProjectModal
        open={modalOpen}
        initial={editing}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSave={handleSave}
      />

      {confirmDelete && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-night-950/80 backdrop-blur-sm"
            onClick={() => setConfirmDelete(null)}
          />
          <div className="relative glass-card max-w-sm w-full p-7 bg-night-900/95 text-center">
            <div className="w-12 h-12 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle size={22} className="text-red-400" />
            </div>
            <h3 className="font-display text-lg font-semibold text-white">
              Delete "{confirmDelete.title}"?
            </h3>
            <p className="text-slate-400 text-sm mt-2">This can't be undone.</p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setConfirmDelete(null)}
                className="btn-ghost flex-1 justify-center !py-2.5 text-sm"
              >
                Keep It
              </button>
              <button
                onClick={() => handleDelete(confirmDelete.id)}
                className="flex-1 rounded-full bg-red-500/90 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
