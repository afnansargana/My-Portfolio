import { useState } from 'react';

// Colour themes. All are dark, so the videos always match the page.
const themes = ['cyan', 'gold', 'violet', 'emerald'];

const saved = () => {
  try {
    const t = localStorage.getItem('afnan-color');
    return themes.includes(t) ? t : 'cyan';
  } catch {
    return 'cyan';
  }
};
document.documentElement.dataset.theme = saved();

export function useTheme() {
  const [theme, setTheme] = useState(saved);
  const next = () => {
    const t = themes[(themes.indexOf(theme) + 1) % themes.length];
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem('afnan-color', t);
    } catch {
      /* ignore */
    }
    setTheme(t);
  };
  return { theme, next };
}
