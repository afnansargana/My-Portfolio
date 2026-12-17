import { GraduationCap, Code2, FolderGit2, Rocket } from 'lucide-react';
import Reveal, { SectionHeading, SlowReveal } from './ui/Reveal';
import { profile } from '../data/content';
const stats = [
  { icon: Code2, value: '6+', label: 'Technologies' },
  { icon: FolderGit2, value: '10+', label: 'Projects Built' },
  { icon: GraduationCap, value: 'Sem 4', label: 'BS Computer Science' },
  { icon: Rocket, value: '∞', label: 'Lines of Code Ahead' },
];
export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="The developer behind the code"
          />
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <SlowReveal>
            <div className="relative">
              <div className="absolute -inset-3 bg-gradient-to-br from-accent-500/25 to-transparent rounded-3xl blur-2xl" />
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="relative rounded-3xl w-full object-cover aspect-[4/5] border border-white/10"
                />
              ) : (
                <div className="relative glass-card aspect-[4/5] flex flex-col items-center justify-center text-center p-8">
                  <GraduationCap size={56} className="text-accent-400 mb-6" />
                  <p className="font-display text-2xl font-semibold text-white">
                    {profile.name}
                  </p>
                  <p className="text-accent-300 mt-2">{profile.role}</p>
                  <p className="text-slate-400 text-sm mt-4 max-w-xs leading-relaxed">
                    Your photo will appear here — set it in the content file
                    (profile.photo) to make it yours.
                  </p>
                </div>
              )}
            </div>
          </SlowReveal>

          <div>
            <Reveal delay={100}>
              <p className="text-slate-300 text-lg leading-relaxed">
                {profile.bio}
              </p>
            </Reveal>
            <div className="grid grid-cols-2 gap-4 mt-10">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 80}>
                  <div className="glass-card p-5 hover:border-accent-400/40 transition-colors">
                    <s.icon size={22} className="text-accent-400 mb-3" />
                    <p className="font-display text-2xl font-bold text-white">
                      {s.value}
                    </p>
                    <p className="text-slate-400 text-sm mt-1">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
