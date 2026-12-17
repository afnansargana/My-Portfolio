import { useEffect, useState } from 'react';
import { Menu, X, Code2, Palette } from 'lucide-react';
import { useTheme } from '../utils/theme';
const links = [
  { label: 'Home', href: '#top' },
  { label: 'Intro', href: '#journey' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Degree', href: '#degree' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'CV', href: '#cv' },
  { label: 'Contact', href: '#contact' },
];
export default function Navbar() {
  const { theme, next } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#top');

  // Scroll-spy: highlight the link of the section currently on screen.
  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const onScroll = () => {
      const mark = window.innerHeight * 0.35;
      let cur = ids[0];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= mark) cur = id;
      });
      setActive('#' + cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-night-950/70 backdrop-blur-xl border-b border-white/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-xl bg-accent-500/15 border border-accent-400/30 flex items-center justify-center text-accent-300 group-hover:bg-accent-500/25 transition-colors">
            <Code2 size={18} />
          </span>
          <span className="font-display font-semibold text-white tracking-tight">
            My Personal <span className="text-accent-400">Portfolio</span>
          </span>
        </a>

        <ul className="hidden xl:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? 'true' : undefined}
                className={`group relative rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-300 hover:bg-accent-400/10 hover:text-accent-300 ${
                  active === l.href
                    ? 'bg-accent-400/10 text-accent-300'
                    : 'text-slate-300'
                }`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-0.5 left-3 right-3 h-0.5 origin-left rounded-full bg-accent-400 shadow-[0_0_10px_rgb(var(--accent-400)/0.8)] transition-transform duration-300 ${
                    active === l.href
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="btn-primary !py-2.5 !px-5 text-sm">
              Hire Me
            </a>
          </li>
        </ul>

        <button
          type="button"
          onClick={next}
          aria-label={`Change colour theme (now ${theme})`}
          title="Change theme"
          className="ml-auto mr-1 rounded-full border border-white/15 p-2 text-slate-200 hover:text-accent-300 xl:order-last xl:ml-2 xl:mr-0"
        >
          <Palette size={18} className="text-accent-400" />
        </button>

        <button
          className="xl:hidden text-slate-200 p-2"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="xl:hidden bg-night-900/95 backdrop-blur-xl border-t border-white/5 px-6 py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`block py-3 border-b border-white/5 last:border-0 font-medium transition-colors hover:text-accent-300 ${active === l.href ? 'text-accent-300 pl-3 border-l-2 border-l-accent-400' : 'text-slate-200'}`}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
