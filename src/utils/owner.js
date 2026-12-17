import { useEffect, useState } from 'react';
import { OWNER_HASH } from '../data/owner';

// Owner mode hides every Add / Edit / Delete / Upload control from visitors.
const KEY = 'afnan-owner';
const read = () => {
  try {
    return localStorage.getItem(KEY) === OWNER_HASH;
  } catch {
    return false;
  }
};
let owner = read();
const subs = new Set();
const set = (v) => {
  owner = v;
  try {
    if (v) localStorage.setItem(KEY, OWNER_HASH);
    else localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  subs.forEach((f) => f(v));
};

export const sha256 = async (text) => {
  const buf = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(text),
  );
  return [...new Uint8Array(buf)]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
};
export async function unlockOwner(pass) {
  try {
    if ((await sha256(pass)) === OWNER_HASH) {
      try {
        sessionStorage.setItem('afnan-pass', pass);
      } catch {
        /* ignore */
      }
      set(true);
      return true;
    }
  } catch {
    /* no crypto available */
  }
  return false;
}
export const ownerPassword = () => {
  try {
    return sessionStorage.getItem('afnan-pass') ?? '';
  } catch {
    return '';
  }
};
export const lockOwner = () => {
  try {
    sessionStorage.removeItem('afnan-pass');
  } catch {
    /* ignore */
  }
  set(false);
};
export const openOwnerLogin = () =>
  window.dispatchEvent(new Event('afnan-owner-login'));
export function useOwner() {
  const [v, setV] = useState(owner);
  useEffect(() => {
    subs.add(setV);
    return () => subs.delete(setV);
  }, []);
  return v;
}
