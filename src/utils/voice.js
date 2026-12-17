import { useEffect, useState } from 'react';

// Browser text-to-speech. Browsers only allow speech after the visitor has
// interacted with the page, so the hero retries on the first click or tap.
const synth =
  typeof window !== 'undefined' ? window.speechSynthesis : undefined;
export const canSpeak = !!synth;
// Voice is on every time the site opens; Mute lasts for the current visit.
let on = true;
const subs = new Set();
export const isVoiceOn = () => on;
export function stopSpeaking() {
  if (canSpeak) synth.cancel();
}
export function setVoiceOn(v) {
  on = v;
  if (!v) stopSpeaking();
  subs.forEach((f) => f(v));
}
export function useVoiceOn() {
  const [v, setV] = useState(on);
  useEffect(() => {
    subs.add(setV);
    return () => subs.delete(setV);
  }, []);
  return v;
}
const pickVoice = () => {
  const voices = synth.getVoices();
  return (
    voices.find(
      (x) =>
        /^en/i.test(x.lang) &&
        /(david|mark|guy|daniel|male|alex)/i.test(x.name),
    ) ||
    voices.find((x) => /^en/i.test(x.lang)) ||
    null
  );
};

// Speaks one line and resolves when it ends:
// 'end' | 'canceled' | 'not-allowed' (needs a tap first) | 'timeout' | 'error'
export function speakAsync(text) {
  return new Promise((resolve) => {
    if (!canSpeak || !on) return resolve('skipped');
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.93;
    u.voice = pickVoice();
    let done = false;
    const finish = (r) => {
      if (done) return;
      done = true;
      clearTimeout(guard);
      resolve(r);
    };
    const guard = setTimeout(
      () => {
        synth.cancel();
        finish('timeout');
      },
      6000 + text.split(' ').length * 700,
    );
    u.onend = () => finish('end');
    u.onerror = (e) =>
      finish(
        e.error === 'canceled' || e.error === 'interrupted'
          ? 'canceled'
          : e.error === 'not-allowed'
            ? 'not-allowed'
            : 'error',
      );
    synth.speak(u);
  });
}

export function speak(text, onStart) {
  if (!canSpeak || !on) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = 0.93;
  const voices = synth.getVoices();
  u.voice =
    voices.find(
      (x) =>
        /^en/i.test(x.lang) &&
        /(david|mark|guy|daniel|male|alex)/i.test(x.name),
    ) ||
    voices.find((x) => /^en/i.test(x.lang)) ||
    null;
  u.onstart = () => onStart && onStart();
  synth.speak(u);
}
