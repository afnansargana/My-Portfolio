import { Volume2 } from 'lucide-react';
import { canSpeak } from '../utils/voice';
import { profile } from '../data/content';

// Browsers block sound until the visitor clicks, so the site opens with one button.
export default function StartGate({ onStart }) {
  const start = () => {
    // Speaking inside the click unlocks voice on phones too.
    if (canSpeak) window.speechSynthesis.speak(new SpeechSynthesisUtterance(' '));
    onStart();
  };
  return (
    <div className="grid min-h-[100svh] place-items-center bg-night-950 px-6 text-center">
      <div>
        <h1 className="font-display text-3xl font-bold text-white md:text-5xl">{profile.name}</h1>
        <p className="mt-2 text-accent-400">{profile.role}</p>
        <button onClick={start} autoFocus className="btn-primary mt-8">
          <Volume2 size={18} /> Enter portfolio
        </button>
      </div>
    </div>
  );
}
