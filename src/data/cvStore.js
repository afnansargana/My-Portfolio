// The uploaded CV (Word / PDF) is kept in this browser's IndexedDB.
const DB = 'afnan-portfolio-cv';
const ST = 'files';
const open = () =>
  new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(ST);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
const run = async (mode, fn) => {
  const d = await open();
  return new Promise((res, rej) => {
    const t = d.transaction(ST, mode);
    const rq = fn(t.objectStore(ST));
    t.oncomplete = () => res(rq.result);
    t.onerror = () => rej(t.error);
  });
};
export const MAX_CV_BYTES = 10 * 1024 * 1024;
export const saveCv = (file) =>
  run('readwrite', (s) =>
    s.put(
      { blob: file, name: file.name, size: file.size, date: Date.now() },
      'cv',
    ),
  );
export const getCv = () => run('readonly', (s) => s.get('cv'));
export const deleteCv = () => run('readwrite', (s) => s.delete('cv'));
