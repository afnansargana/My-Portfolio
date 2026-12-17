const STORAGE_KEY = 'afnan-portfolio-projects-v1';
export const MAX_IMAGE_BYTES = 1_500_000; // ~1.5 MB per screenshot before compression
export const seedProjects = [
  {
    id: 'seed-novara',
    title: 'NOVARA E-commerce Website',
    description:
      'A modern e-commerce storefront concept built with React and Tailwind CSS — product listings, cart interactions and a fully responsive, animated shopping experience.',
    screenshot: null,
    technologies: ['React.js', 'Tailwind CSS', 'JavaScript'],
    liveUrl: '',
    githubUrl: '',
    createdAt: Date.now() - 3000,
  },
  {
    id: 'seed-iub',
    title: 'IUB Portal Clone',
    description:
      'A recreation of my university student portal interface, focusing on component structure, routing and pixel-accurate responsive layouts.',
    screenshot: null,
    technologies: ['React.js', 'CSS', 'HTML'],
    liveUrl: '',
    githubUrl: '',
    createdAt: Date.now() - 2000,
  },
  {
    id: 'seed-js',
    title: 'JavaScript Projects',
    description:
      'A growing collection of small JavaScript builds — calculators, games and DOM experiments that sharpened my core language skills.',
    screenshot: null,
    technologies: ['JavaScript', 'HTML', 'CSS'],
    liveUrl: '',
    githubUrl: '',
    createdAt: Date.now() - 1000,
  },
];
function isBrowser() {
  return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
}
export function loadProjects() {
  if (!isBrowser()) return seedProjects;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedProjects;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return seedProjects;
    return parsed.filter(
      (p) =>
        !!p &&
        typeof p === 'object' &&
        typeof p.id === 'string' &&
        typeof p.title === 'string',
    );
  } catch {
    return seedProjects;
  }
}
export function saveProjects(projects) {
  if (!isBrowser()) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch (err) {
    console.error('Failed to save projects (storage may be full):', err);
    throw new Error(
      'Browser storage is full. Try smaller screenshot files or delete some projects.',
    );
  }
}
/**
 * Reads an image file and converts it to a compressed JPEG data URL so it
 * survives page refreshes in localStorage (object URLs would break).
 */
export function fileToDataUrl(file) {
  if (file.size > MAX_IMAGE_BYTES * 6) {
    return Promise.reject(
      new Error('Image is too large. Please use an image under about 9 MB.'),
    );
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read that file.'));
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(file);
  }).then((dataUrl) => compressImage(String(dataUrl)));
}
function compressImage(dataUrl) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onerror = () => resolve(dataUrl);
    img.onload = () => {
      const maxW = 1280;
      const scale = Math.min(1, maxW / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve(dataUrl);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', 0.82));
    };
    img.src = dataUrl;
  });
}
export function makeProjectId() {
  return `p-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
