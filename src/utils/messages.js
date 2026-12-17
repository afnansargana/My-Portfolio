import { MESSAGE_ENDPOINT, WEB3FORMS_KEY, SUPABASE_URL, SUPABASE_KEY } from '../data/owner';
import { ownerPassword } from './owner';

export const inboxReady = !!(SUPABASE_URL && SUPABASE_KEY);

const db = async (path, body) => {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error('database error');
  return res;
};

const email = async (data) => {
  const payload = { ...data, subject: `Portfolio message from ${data.name}` };
  payload._subject = payload.subject;
  const res = await fetch(WEB3FORMS_KEY ? 'https://api.web3forms.com/submit' : MESSAGE_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(WEB3FORMS_KEY ? { ...payload, access_key: WEB3FORMS_KEY } : payload),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || String(json.success) === 'false') throw new Error('email error');
};

// Succeeds if the message reached the email or the owner inbox.
export async function sendMessage(data) {
  const jobs = [email(data)];
  if (inboxReady) jobs.push(db('messages', data));
  const results = await Promise.allSettled(jobs);
  if (results.every((r) => r.status === 'rejected')) throw new Error('not sent');
}

export const fetchMessages = async () =>
  (await db('rpc/owner_messages', { pass: ownerPassword() })).json();
