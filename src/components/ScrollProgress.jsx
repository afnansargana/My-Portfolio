import { useEffect, useState } from 'react';
export default function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setP(h > 0 ? Math.min(1, scrollY / h) : 0);
    };
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[70] h-0.5 bg-gradient-to-r from-accent-500 via-accent-400 to-accent-200 shadow-[0_0_10px_rgb(var(--accent-400)/0.8)]"
      style={{ width: `${p * 100}%` }}
    />
  );
}
