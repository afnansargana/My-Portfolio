import { useEffect, useRef, useState } from 'react';
import { Download, FileText, Trash2, Upload } from 'lucide-react';
import { useOwner } from '../utils/owner';
import Reveal, { SectionHeading } from './ui/Reveal';
import { profile } from '../data/content';
import { MAX_CV_BYTES, deleteCv, getCv, saveCv } from '../data/cvStore';

const fmt = (b) =>
  b > 1048576
    ? `${(b / 1048576).toFixed(1)} MB`
    : `${Math.max(1, Math.round(b / 1024))} KB`;

export default function Cv() {
  const owner = useOwner();
  const [cv, setCv] = useState(null); // CV uploaded in this browser
  const [publicCv, setPublicCv] = useState(false); // CV file shipped in /public
  const [error, setError] = useState('');
  const input = useRef(null);

  useEffect(() => {
    getCv()
      .then((v) => v && setCv(v))
      .catch(() => {});
    fetch(profile.cvFile, { method: 'HEAD' })
      .then((r) =>
        setPublicCv(
          r.ok && !(r.headers.get('content-type') || '').includes('text/html'),
        ),
      )
      .catch(() => {});
  }, []);

  const upload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!/\.(docx?|pdf)$/i.test(file.name))
      return setError('Please choose a Word (.doc, .docx) or PDF file.');
    if (file.size > MAX_CV_BYTES) return setError('File is larger than 10 MB.');
    try {
      await saveCv(file);
      setCv(await getCv());
      setError('');
    } catch {
      setError('Could not save the file in this browser.');
    }
  };
  const remove = async () => {
    if (!window.confirm('Delete the uploaded CV?')) return;
    await deleteCv().catch(() => {});
    setCv(null);
  };
  const download = () => {
    const url = URL.createObjectURL(cv.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = cv.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section id="cv" className="section-pad">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <SectionHeading eyebrow="Resume" title="My CV" />
        </Reveal>
        <Reveal delay={80}>
          <div className="glass-card flex flex-col gap-6 p-6 md:flex-row md:items-center">
            <div className="grid size-16 shrink-0 place-items-center rounded-2xl border border-accent-400/30 bg-accent-500/10 text-accent-300">
              <FileText size={28} />
            </div>
            <div className="flex-1">
              {cv ? (
                <>
                  <p className="font-display text-lg text-white break-all">
                    {cv.name}
                  </p>
                  <p className="text-sm text-slate-400">
                    {fmt(cv.size)} · uploaded{' '}
                    {new Date(cv.date).toLocaleDateString()}
                  </p>
                  {owner && (
                    <p className="mt-2 text-xs text-slate-500">
                      Saved in this browser. To let every visitor download it,
                      also put the file in the public folder as cv.docx.
                    </p>
                  )}
                </>
              ) : publicCv ? (
                <p className="text-slate-300">
                  My latest CV is ready to download.
                </p>
              ) : (
                <p className="text-slate-400">
                  {owner
                    ? 'No CV uploaded yet. Use Upload CV to add your Word file.'
                    : 'My CV will be available here soon.'}
                </p>
              )}
              {error && (
                <p role="alert" className="mt-2 text-sm text-amber-300">
                  {error}
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {cv ? (
                <button className="btn-primary" onClick={download}>
                  <Download size={16} /> Download
                </button>
              ) : (
                publicCv && (
                  <a className="btn-primary" href={profile.cvFile} download>
                    <Download size={16} /> Download
                  </a>
                )
              )}
              {owner && (
                <>
              <button
                className="btn-ghost"
                onClick={() => input.current?.click()}
              >
                <Upload size={16} /> {cv ? 'Replace' : 'Upload CV'}
              </button>
              {cv && (
                <button
                  className="btn-ghost hover:!border-red-400/60 hover:!text-red-300"
                  onClick={remove}
                >
                  <Trash2 size={16} /> Delete
                </button>
              )}
              <input
                ref={input}
                type="file"
                accept=".doc,.docx,.pdf"
                className="hidden"
                onChange={upload}
              />
                </>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
