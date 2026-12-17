import { Volume2, VolumeX } from 'lucide-react';
import { canSpeak, setVoiceOn, useVoiceOn } from '../../utils/voice';

export default function VoiceButton() {
  const on = useVoiceOn();
  if (!canSpeak) return null;
  return (
    <button
      onClick={() => setVoiceOn(!on)}
      className="btn-ghost !px-4 !py-2 text-sm"
      aria-pressed={on}
    >
      {on ? <Volume2 size={16} /> : <VolumeX size={16} />}{' '}
      {on ? 'Mute' : 'Unmute'}
    </button>
  );
}
