import { useEffect, useState } from 'react';

export const Caret = () => (
  <span className="ml-1 inline-block w-[0.5em] h-[1em] align-[-0.12em] bg-accent-400 animate-pulse" />
);

// Reveals text one word at a time, like an AI reply streaming in.
export default function Stream({ lines, active, speed, reduced, render }) {
  const total = lines.reduce((a, l) => a + l.text.split(' ').length, 0);
  const [n, setN] = useState(reduced ? total : 0);
  useEffect(() => {
    if (!active || n >= total) return;
    const t = setTimeout(() => setN(n + 1), speed);
    return () => clearTimeout(t);
  }, [active, n, total, speed]);
  let left = n;
  return lines.map((l, i) => {
    const w = l.text.split(' ');
    const shown = Math.max(0, Math.min(w.length, left));
    left -= w.length;
    if (!shown) return null;
    return render(l, w.slice(0, shown).join(' '), left <= 0, i);
  });
}
