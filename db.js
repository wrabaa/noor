// NOOR data: one IndexedDB database 'noor' with one store 'settings' ({key, value}). Everything the cards keep lives there.
// It is called RisenDB on purpose: the card files (prayer.js, dhikr.js, quran.js, ramadan.js) are the same files as in RISEN,
// so a fix can be copied either way without changing a line.
const RisenDB = (() => {
  const DB_NAME = 'noor', DB_VERSION = 2;   // v2 (`2026-12-11.4`): Music — `songs` (id, name, size, added) + `songdata` ({id, blob}); NOT in the backup (heavy)
  let dbp = null;
  function open() {
    return dbp || (dbp = new Promise((res, rej) => {
      const r = indexedDB.open(DB_NAME, DB_VERSION);
      r.onupgradeneeded = () => { const db = r.result; for (const n of ['settings', 'songs', 'songdata']) if (!db.objectStoreNames.contains(n)) db.createObjectStore(n, { keyPath: n === 'settings' ? 'key' : 'id' }); };
      r.onsuccess = () => { const db = r.result; db.onversionchange = () => { db.close(); dbp = null; }; res(db); };
      r.onerror = () => rej(r.error);
    }));
  }
  const done = t => new Promise((res, rej) => { t.oncomplete = () => res(); t.onerror = t.onabort = () => rej(t.error); });
  const req = r => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  async function getSettings() {
    const db = await open(), rows = await req(db.transaction('settings').objectStore('settings').getAll()), s = {};
    for (const r of rows) s[r.key] = r.value;
    return s;
  }
  async function setSetting(key, value) {
    const db = await open(), t = db.transaction('settings', 'readwrite');
    t.objectStore('settings').put({ key, value }); await done(t);
  }
  async function replaceAll(obj) {                     // Import: the backup file replaces everything
    const db = await open(), t = db.transaction('settings', 'readwrite'), st = t.objectStore('settings');
    st.clear(); for (const [key, value] of Object.entries(obj)) st.put({ key, value }); await done(t);
  }
  // ---- Music (`2026-12-11.4`, same calls as RISEN's db.js so music.js works unchanged): the list is small records; the audio file is read only when a song is played ----
  async function songs() { const db = await open(); return req(db.transaction('songs').objectStore('songs').getAll()); }
  async function addSong(meta, blob) {
    const db = await open(), t = db.transaction(['songs', 'songdata'], 'readwrite');
    t.objectStore('songdata').put({ id: meta.id, blob }); t.objectStore('songs').put(meta); await done(t); return meta;
  }
  async function songBlob(id) { const db = await open(), r = await req(db.transaction('songdata').objectStore('songdata').get(id)); return r ? r.blob : null; }
  async function deleteSong(id) {
    const db = await open(), t = db.transaction(['songs', 'songdata'], 'readwrite');
    t.objectStore('songs').delete(id); t.objectStore('songdata').delete(id); await done(t);
  }
  return { getSettings, setSetting, replaceAll, songs, addSong, songBlob, deleteSong };
})();
