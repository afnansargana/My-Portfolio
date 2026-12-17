import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, RotateCcw } from 'lucide-react';
import { heroLines, profile } from '../data/content';
import CodeBackground from './CodeBackground';
import VoiceButton from './ui/VoiceButton';
import { useVoiceOn } from '../utils/voice';
import { useSpokenLines } from '../utils/useSpokenLines';

const reducedMotion = () =>
  typeof matchMedia !== 'undefined' &&
  matchMedia('(prefers-reduced-motion: reduce)').matches;

// The video plays first. A moment after he starts walking in, the intro
// fades in on top of the same scene and is read one line at a time.
export default function Hero() {
  const reduced = reducedMotion();
  const voiceOn = useVoiceOn();
  const secRef = useRef(null);
  const videoRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [started, setStarted] = useState(reduced);
  const { shown, needTap, restart } = useSpokenLines(
    heroLines,
    inView && started,
    voiceOn,
    reduced,
  );

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      rootMargin: '-50% 0px -50% 0px',
    });
    io.observe(secRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduced) return;
    if (inView && !v.ended) v.play().catch(() => {});
    if (!inView) {
      // Rewind so the video and intro start fresh on the next visit.
      v.pause();
      v.currentTime = 0;
      setStarted(false);
    }
  }, [inView, reduced]);

  const replay = () => {
    const v = videoRef.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
    setStarted(reduced);
    restart();
  };

  const visible = heroLines.slice(0, shown);
  const lastIdx = visible.length - 1;

  return (
    <section
      id="top"
      ref={secRef}
      className="relative min-h-[100svh] overflow-hidden bg-night-950"
    >
      <CodeBackground />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_55%,rgba(255,226,170,0.07),transparent_60%),radial-gradient(ellipse_at_85%_30%,rgb(var(--accent-400)/0.08),transparent_55%)]" />

      {/* The scene video: he walks in, stops and folds his arms */}
      <div className="absolute bottom-0 right-0 h-[62%] w-full md:inset-y-0 md:h-auto md:w-[min(66vw,880px)]">
        <div className="hero-fade absolute inset-0">
          <video
            ref={videoRef}
            src="/intro-hero.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            controls={reduced}
            onTimeUpdate={(e) =>
              !started && e.currentTarget.currentTime > 2.6 && setStarted(true)
            }
            onError={() => setStarted(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl items-center px-6 pb-[52vh] pt-24 md:px-12 md:pb-0">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="max-w-xl"
        >
          <p className="font-display text-xs uppercase tracking-[0.25em] text-accent-300">
            Portfolio intro
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold leading-[1.1] text-white md:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-1 font-display text-lg font-semibold text-accent-400 md:text-2xl">
            {profile.role}
          </p>

          <div className="mt-5 min-h-[9.5rem] space-y-2 md:min-h-[12rem]">
            {visible.map((l, i) => {
              const age = lastIdx - i;
              if (age > 2) return null;
              return (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: age === 0 ? 1 : age === 1 ? 0.5 : 0.25, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className={
                    age === 0
                      ? 'text-base leading-relaxed text-slate-100 md:text-xl'
                      : 'text-sm leading-relaxed text-slate-300 md:text-base'
                  }
                >
                  {l.text}
                </motion.p>
              );
            })}
          </div>

          <div className="mt-3 h-0.5 w-full max-w-xs overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-accent-400 transition-all duration-500"
              style={{ width: `${(shown / heroLines.length) * 100}%` }}
            />
          </div>
          {needTap && (
            <p className="mt-2 text-xs text-accent-300/80">
              Tap anywhere to start the voice.
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn-ghost">
              Get In Touch
            </a>
            <VoiceButton />
            <button onClick={replay} className="btn-ghost !px-4 !py-2 text-sm">
              <RotateCcw size={16} /> Intro again
            </button>
          </div>
        </motion.div>
      </div>
      <a
        href="#journey"
        aria-label="Scroll down"
        className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 animate-bounce text-accent-400/70 hover:text-accent-300"
      >
        <ArrowDown size={22} />
      </a>
    </section>
  );
}
