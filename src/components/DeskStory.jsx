import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import Reveal, { SectionHeading } from './ui/Reveal';
import CodeBackground from './CodeBackground';
import VoiceButton from './ui/VoiceButton';
import { storyLines } from '../data/content';
import { useVoiceOn } from '../utils/voice';
import { useSpokenLines } from '../utils/useSpokenLines';

const reducedMotion = () =>
  typeof matchMedia !== 'undefined' &&
  matchMedia('(prefers-reduced-motion: reduce)').matches;

// Second intro: he is at the computer; his front-end journey streams in.
export default function DeskStory() {
  const reduced = reducedMotion();
  const ref = useRef(null);
  const videoRef = useRef(null);
  const voiceOn = useVoiceOn();
  const [seen, setSeen] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      ([e]) => {
        const v = videoRef.current;
        setInView(e.isIntersecting);
        if (e.isIntersecting) {
          setSeen(true);
          if (!reduced) v?.play().catch(() => {});
        } else {
          if (v) {
            v.pause();
            v.currentTime = 0;
          }
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  // Lines appear and are read one at a time, only while this section is open.
  const { shown, needTap, restart } = useSpokenLines(
    storyLines,
    inView,
    voiceOn,
    reduced,
  );
  const visible = storyLines.slice(0, shown);

  const replay = () => {
    const v = videoRef.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
    restart();
  };

  return (
    <section
      id="journey"
      ref={ref}
      className="relative overflow-hidden bg-night-950 px-6 py-24 md:px-12 md:py-32"
    >
      <CodeBackground />
      <div className="absolute inset-0 bg-gradient-to-b from-night-950 via-transparent to-night-950" />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute -inset-6 rounded-full bg-accent-400/15 blur-3xl" />
            <div className="edge-fade relative aspect-[368/480]">
              <video
                ref={videoRef}
                src="/intro-desk.mp4"
                muted
                loop
                playsInline
                preload="auto"
                className="desk-grade h-full w-full object-cover"
              />
              <div className="absolute inset-0 desk-shade bg-night-950/35 mix-blend-multiply" />
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="My front-end journey"
              title="Where the code comes to life"
            />
          </Reveal>
          {seen && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card max-w-xl p-6 font-mono text-sm text-slate-200 md:text-base"
            >
              <div className="mb-3 flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-red-400/70" />
                <span className="size-2.5 rounded-full bg-amber-300/70" />
                <span className="size-2.5 rounded-full bg-emerald-400/70" />
              </div>
              {visible.map((l, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-2 last:mb-0"
                >
                  <span className="text-accent-400">$ </span>
                  {l.text}
                  {i === visible.length - 1 && shown < storyLines.length && (
                    <span className="ml-1 inline-block h-[1em] w-[0.5em] animate-pulse bg-accent-400 align-[-0.12em]" />
                  )}
                </motion.p>
              ))}
              {needTap && (
                <p className="mt-3 font-sans text-xs text-accent-300/80">
                  Tap anywhere to start the voice.
                </p>
              )}
            </motion.div>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <VoiceButton />
            <button onClick={replay} className="btn-ghost !px-4 !py-2 text-sm">
              <RotateCcw size={16} /> Intro again
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
