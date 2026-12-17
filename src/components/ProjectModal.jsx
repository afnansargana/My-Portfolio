import { useRef, useState } from 'react';
import { X, ImagePlus, Loader2, Trash2 } from 'lucide-react';
import { fileToDataUrl, MAX_IMAGE_BYTES } from '../data/projects';
const emptyDraft = {
  title: '',
  description: '',
  screenshot: null,
  technologies: [],
  liveUrl: '',
  githubUrl: '',
};
export default function ProjectModal({ open, initial, onClose, onSave }) {
  const [draft, setDraft] = useState(emptyDraft);
  const [techInput, setTechInput] = useState('');
  const [error, setError] = useState('');
  const [compressing, setCompressing] = useState(false);
  const fileRef = useRef(null);
  // Re-seed the form each time the modal opens
  const [wasOpen, setWasOpen] = useState(false);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setDraft(
        initial
          ? {
              title: initial.title,
              description: initial.description,
              screenshot: initial.screenshot,
              technologies: [...initial.technologies],
              liveUrl: initial.liveUrl,
              githubUrl: initial.githubUrl,
            }
          : { ...emptyDraft },
      );
      setTechInput('');
      setError('');
    }
  }
  if (!open) return null;
  const handleFile = async (file) => {
    if (!file) return;
    setError('');
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file (PNG, JPG, WebP).');
      return;
    }
    setCompressing(true);
    try {
      const dataUrl = await fileToDataUrl(file);
      setDraft((d) => ({ ...d, screenshot: dataUrl }));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not read that image.',
      );
    } finally {
      setCompressing(false);
    }
  };
  const addTech = () => {
    const tech = techInput.trim();
    if (tech && !draft.technologies.includes(tech)) {
      setDraft((d) => ({ ...d, technologies: [...d.technologies, tech] }));
    }
    setTechInput('');
  };
  const handleSave = () => {
    if (!draft.title.trim()) {
      setError('Please give your project a title.');
      return;
    }
    onSave({
      ...draft,
      title: draft.title.trim(),
      description: draft.description.trim(),
      technologies: draft.technologies.length ? draft.technologies : ['Other'],
      liveUrl: draft.liveUrl.trim(),
      githubUrl: draft.githubUrl.trim(),
    });
  };
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-night-950/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative glass-card w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 bg-night-900/95 !border-accent-400/20 shadow-[0_0_60px_rgb(var(--accent-400)/0.15)]">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display text-2xl font-bold text-white">
            {initial ? 'Edit Project' : 'Add New Project'}
          </h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-slate-300 mb-1.5 block">
              Project Title *
            </span>
            <input
              type="text"
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              placeholder="e.g. NOVARA E-commerce Website"
              className="w-full bg-night-800/70 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent-400/60 focus:ring-2 focus:ring-accent-400/20"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-300 mb-1.5 block">
              Project Description
            </span>
            <textarea
              value={draft.description}
              onChange={(e) =>
                setDraft({ ...draft, description: e.target.value })
              }
              rows={3}
              placeholder="What does it do? What did you build it with?"
              className="w-full bg-night-800/70 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent-400/60 focus:ring-2 focus:ring-accent-400/20 resize-none"
            />
          </label>

          <div>
            <span className="text-sm font-medium text-slate-300 mb-1.5 block">
              Project Screenshot
            </span>
            <div className="flex items-start gap-4">
              {draft.screenshot && (
                <div className="relative shrink-0">
                  <img
                    src={draft.screenshot}
                    alt="Preview"
                    className="w-24 h-16 object-cover rounded-lg border border-white/10"
                  />
                  <button
                    onClick={() => setDraft({ ...draft, screenshot: null })}
                    aria-label="Remove screenshot"
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500/90 text-white flex items-center justify-center hover:bg-red-500"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              )}
              <button
                onClick={() => fileRef.current?.click()}
                className="flex-1 border border-dashed border-white/15 rounded-xl py-6 flex flex-col items-center gap-2 text-slate-400 hover:border-accent-400/50 hover:text-accent-300 transition-colors"
              >
                {compressing ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <ImagePlus size={20} />
                )}
                <span className="text-sm">
                  {compressing
                    ? 'Processing image…'
                    : 'Upload screenshot from your computer'}
                </span>
                <span className="text-xs text-slate-600">
                  Stored in your browser · compressed automatically
                </span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
            </div>
          </div>

          <label className="block">
            <span className="text-sm font-medium text-slate-300 mb-1.5 block">
              Technologies Used
            </span>
            <div className="flex gap-2">
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addTech();
                  }
                }}
                placeholder="e.g. React.js — press Enter to add"
                className="flex-1 bg-night-800/70 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent-400/60 focus:ring-2 focus:ring-accent-400/20"
              />
              <button
                type="button"
                onClick={addTech}
                className="btn-ghost !px-5 !py-2.5 text-sm"
              >
                Add
              </button>
            </div>
            {draft.technologies.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {draft.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 text-xs font-medium bg-accent-500/15 text-accent-300 border border-accent-400/30 rounded-full px-3 py-1"
                  >
                    {tech}
                    <button
                      onClick={() =>
                        setDraft((d) => ({
                          ...d,
                          technologies: d.technologies.filter(
                            (t) => t !== tech,
                          ),
                        }))
                      }
                      aria-label={`Remove ${tech}`}
                      className="hover:text-white"
                    >
                      <X size={11} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </label>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-300 mb-1.5 block">
                Live Website URL
              </span>
              <input
                type="url"
                value={draft.liveUrl}
                onChange={(e) =>
                  setDraft({ ...draft, liveUrl: e.target.value })
                }
                placeholder="https://your-project.com"
                className="w-full bg-night-800/70 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent-400/60 focus:ring-2 focus:ring-accent-400/20"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-300 mb-1.5 block">
                GitHub Repository URL
              </span>
              <input
                type="url"
                value={draft.githubUrl}
                onChange={(e) =>
                  setDraft({ ...draft, githubUrl: e.target.value })
                }
                placeholder="https://github.com/you/repo"
                className="w-full bg-night-800/70 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent-400/60 focus:ring-2 focus:ring-accent-400/20"
              />
            </label>
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
            <button onClick={onClose} className="btn-ghost justify-center">
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={compressing}
              className="btn-primary disabled:opacity-50"
            >
              Save Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export { MAX_IMAGE_BYTES };
