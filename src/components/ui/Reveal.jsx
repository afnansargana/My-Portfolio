import { useEffect, useRef, useState } from 'react';
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
export function SectionHeading({ eyebrow, title }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          o.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return (
    <div ref={ref} className="mb-14 relative">
      {/* light sweep that announces a new section */}
      <span
        className={`absolute -top-8 left-0 h-px bg-gradient-to-r from-transparent via-accent-300 to-transparent shadow-[0_0_18px_rgb(var(--accent-400)/0.9)] transition-all duration-[1400ms] ease-out ${on ? 'w-full opacity-0' : 'w-0 opacity-100'}`}
      />
      <p
        className={`font-display text-accent-400 text-sm tracking-[0.3em] uppercase mb-3 transition-all duration-700 ${on ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-display text-3xl md:text-5xl font-bold text-white transition-all duration-[900ms] ease-out ${on ? 'opacity-100 blur-0 tracking-normal' : 'opacity-0 blur-md tracking-[0.2em]'}`}
      >
        {title}
      </h2>
      <div
        className={`mt-5 h-px bg-gradient-to-r from-accent-400 to-transparent shadow-[0_0_12px_rgb(var(--accent-400)/0.6)] transition-all duration-1000 delay-300 ${on ? 'w-24' : 'w-0'}`}
      />
    </div>
  );
}

// Photo reveal: the picture uncovers slowly from top to bottom.
export function SlowReveal({ children, className = '' }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(
      ([e]) => setOn((was) => (e.intersectionRatio >= 0.3 ? true : e.isIntersecting && was)),
      { threshold: [0, 0.3] },
    );
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return (
    <div ref={ref} className={className}>
      <div className={`slow-reveal ${on ? 'is-on' : ''}`}>{children}</div>
    </div>
  );
}
