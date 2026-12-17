import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const names = {
  top: 'Home',
  journey: 'My Journey',
  about: 'About Me',
  skills: 'Skills',
  projects: 'Projects',
  education: 'Education',
  degree: 'Degree',
  certificates: 'Certificates',
  cv: 'My CV',
  contact: 'Contact',
};
const ids = Object.keys(names);
const reduced = () =>
  typeof matchMedia !== 'undefined' &&
  matchMedia('(prefers-reduced-motion: reduce)').matches;

// Scroll progress bar + a "new section" chip and light sweep whenever you enter one.
export default function SectionFx() {
  const [progress, setProgress] = useState(0);
  const [chip, setChip] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? Math.min(1, scrollY / max) : 0);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let current = 'top';
    let timer;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting || e.target.id === current) return;
          current = e.target.id;
          setChip({ id: current, n: ids.indexOf(current) + 1 });
          clearTimeout(timer);
          timer = setTimeout(() => setChip(null), 1800);
        }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <div
        className="fixed left-0 top-0 z-[70] h-[3px] w-full bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-accent-500 via-accent-400 to-accent-200 shadow-[0_0_12px_rgb(var(--accent-400)/0.8)]"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <AnimatePresence>
        {chip && !reduced() && (
          <>
            <motion.div
              key={`sweep-${chip.id}`}
              aria-hidden="true"
              className="pointer-events-none fixed left-0 top-1/2 z-[65] h-px w-full bg-gradient-to-r from-transparent via-accent-300 to-transparent shadow-[0_0_24px_rgb(var(--accent-400)/0.9)]"
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: '100%', opacity: [0, 1, 1, 0] }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
            />
            <motion.div
              key={`chip-${chip.id}`}
              role="status"
              className="pointer-events-none fixed left-4 top-24 z-[65] flex items-center gap-3 rounded-full border border-accent-400/30 bg-night-900/80 px-4 py-2 font-display text-sm text-white backdrop-blur-xl shadow-[0_0_24px_rgb(var(--accent-400)/0.25)] md:left-8"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
            >
              <span className="text-accent-400">
                {String(chip.n).padStart(2, '0')}
              </span>
              <span className="h-4 w-px bg-white/20" />
              {names[chip.id]}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
