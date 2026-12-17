export const DEGREE_KEY = 'afnan-portfolio-degrees-v1';
export const CERT_KEY = 'afnan-portfolio-certificates-v1';
export const makeId = () =>
  `c-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
export function loadList(key, seed) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const v = JSON.parse(raw);
      if (Array.isArray(v)) return v;
    }
  } catch {
    /* ignore */
  }
  return seed;
}
export function saveList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}
// Starter degree (editable and deletable). Certificates start empty: add yours.
export const degreeSeed = [
  {
    id: 'degree-bscs',
    title: 'BS Computer Science',
    issuer: 'The Islamia University of Bahawalpur',
    date: 'In progress · Semester 4',
    description: 'Studying Computer Science while building front-end projects.',
    url: '',
    image: '',
  },
];
export const certificateSeed = [];
