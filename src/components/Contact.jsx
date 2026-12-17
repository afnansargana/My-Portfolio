import { useState } from 'react';
import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
  MapPin,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import Reveal, { SectionHeading } from './ui/Reveal';
import { profile } from '../data/content';
import TikTokIcon from './ui/TikTokIcon';
import { sendMessage } from '../utils/messages';
const iconFor = {
  github: Github,
  instagram: Instagram,
  linkedin: Linkedin,
  mail: Mail,
  tiktok: TikTokIcon,
};
export default function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [busy, setBusy] = useState(false);
  const [trap, setTrap] = useState(''); // honeypot for bots
  // Messages go straight to the owner's inbox. Nothing is stored in the
  // visitor's browser and nobody but the owner can read them.
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (trap) return;
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email and message.');
      return;
    }
    setBusy(true);
    try {
      await sendMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
      });
      setSent(true);
      setForm({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSent(false), 6000);
    } catch {
      setError('Could not send your message. Please try again in a moment.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <section id="contact" className="section-pad bg-night-900/50">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something together"
          />
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12">
          <Reveal>
            <div>
              <p className="text-slate-300 text-lg leading-relaxed max-w-md">
                Have a project in mind, a role to fill, or just want to talk
                shop? My inbox is always open — drop a message and I'll get back
                to you.
              </p>
              <div className="mt-8 space-y-4">
                <p className="flex items-center gap-3 text-slate-300">
                  <MapPin size={18} className="text-accent-400" />
                  Bahawalpur, Punjab, Pakistan
                </p>
              </div>
              <div className="flex gap-4 mt-8">
                {profile.socials.map((s) => {
                  const Icon = iconFor[s.icon] ?? Mail;
                  return (
                    <a
                      key={s.label}
                      href={s.url}
                      target={s.url.startsWith('mailto') ? undefined : '_blank'}
                      rel="noreferrer"
                      aria-label={s.label}
                      className="w-11 h-11 rounded-xl glass-card flex items-center justify-center text-slate-300 hover:text-accent-300 hover:border-accent-400/50 hover:-translate-y-1 transition-all"
                    >
                      <Icon size={19} />
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={handleSubmit}
              className="glass-card p-6 md:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-night-800/60 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent-400/60 focus:ring-2 focus:ring-accent-400/20 transition"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-night-800/60 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent-400/60 focus:ring-2 focus:ring-accent-400/20 transition"
                />
              </div>
              <input
                type="tel"
                placeholder="Contact number (optional)"
                value={form.phone}
                maxLength={30}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-night-800/60 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent-400/60 focus:ring-2 focus:ring-accent-400/20 transition"
              />
              <textarea
                placeholder="Tell me about your project..."
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-night-800/60 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent-400/60 focus:ring-2 focus:ring-accent-400/20 transition resize-none"
              />
              {error && (
                <p className="flex items-center gap-2 text-sm text-red-400">
                  <AlertCircle size={15} /> {error}
                </p>
              )}
              {sent && (
                <p className="flex items-center gap-2 text-sm text-emerald-400">
                  <CheckCircle2 size={15} /> Message sent — thank you! I'll
                  reply soon.
                </p>
              )}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={trap}
                onChange={(e) => setTrap(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />
              <button
                type="submit"
                disabled={busy}
                className="btn-primary w-full sm:w-auto disabled:opacity-60"
              >
                <Send size={16} /> {busy ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
