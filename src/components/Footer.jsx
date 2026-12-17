import { Code2 } from 'lucide-react';
import { openOwnerLogin } from '../utils/owner';
import { profile } from '../data/content';
import TikTokIcon from './ui/TikTokIcon';
const tiktok = profile.socials.find((s) => s.icon === 'tiktok');
export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2 font-display font-semibold text-white"
        >
          <span className="w-8 h-8 rounded-lg bg-accent-500/15 border border-accent-400/30 flex items-center justify-center text-accent-300">
            <Code2 size={15} />
          </span>
          My Personal <span className="text-accent-400">Portfolio</span>
        </a>
        <p className="text-slate-500 text-sm flex items-center gap-1.5">
          Designed &amp; built by Muhammad Afnan
        </p>
        <div className="flex items-center gap-4">
         
          <button type="button" onClick={openOwnerLogin} className="text-slate-500 text-sm hover:text-accent-300">
            M-Afnan Developer {new Date().getFullYear()}
          </button>
        </div>
      </div>
    </footer>
  );
}
