import { useEffect, useRef, useState } from 'react';
import { canSpeak, speakAsync, stopSpeaking } from './voice';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Shows `lines` one at a time and reads each one aloud before the next.
// Runs only while `active` (the section is on screen); restarts when it
// becomes active again, and stops speaking the moment it is not.
export function useSpokenLines(lines, active, voiceOn, reduced) {
  const [shown, setShown] = useState(reduced ? lines.length : 0);
  const [done, setDone] = useState(!!reduced);
  const [needTap, setNeedTap] = useState(false);
  const [retry, setRetry] = useState(0);
  const idx = useRef(0);

  useEffect(() => {
    if (!active || reduced) return;
    idx.current = 0;
    setShown(0);
    setDone(false);
    setNeedTap(false);
  }, [active, reduced]);

  useEffect(() => {
    if (!active || reduced) return;
    let dead = false;
    let off = () => {};
    (async () => {
      while (!dead && idx.current < lines.length) {
        const i = idx.current;
        const text = lines[i].text;
        setShown(i + 1);
        let r = 'skipped';
        if (voiceOn && canSpeak) {
          // Give the browser a moment after stopping the previous section.
          await sleep(120);
          if (dead) return;
          r = await speakAsync(text);
        }
        if (dead) return;
        if (r === 'canceled') {
          // Cut off by something else while still on screen: read it again.
          await sleep(300);
          continue;
        }
        if (r === 'not-allowed') {
          // Browser wants a tap before it will speak: wait, then retry.
          setNeedTap(true);
          const go = () => setRetry((n) => n + 1);
          window.addEventListener('pointerdown', go, { once: true });
          window.addEventListener('keydown', go, { once: true });
          off = () => {
            window.removeEventListener('pointerdown', go);
            window.removeEventListener('keydown', go);
          };
          return;
        }
        setNeedTap(false);
        if (r !== 'end') await sleep(Math.max(1500, text.split(' ').length * 330));
        if (dead) return;
        await sleep(450);
        if (dead) return;
        idx.current = i + 1;
      }
      if (!dead) setDone(true);
    })();
    return () => {
      dead = true;
      off();
      stopSpeaking();
    };
  }, [active, voiceOn, retry, reduced, lines]);

  const restart = () => {
    idx.current = 0;
    setShown(reduced ? lines.length : 0);
    setDone(!!reduced);
    setRetry((n) => n + 1);
  };

  return { shown, done, needTap, restart };
}
