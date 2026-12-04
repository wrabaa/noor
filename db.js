// NOOR data: one IndexedDB database 'noor' with one store 'settings' ({key, value}). Everything the cards keep lives there.
// It is called RisenDB on purpose: the card files (prayer.js, dhikr.js, quran.js, ramadan.js) are the same files as in RISEN,
// so a fix can be copied either way without changing a line.
const RisenDB = (() => {
  const DB_NAME = 'noor', DB_VERSION = 1;
  let dbp = null;
  function open() {
    return dbp || (dbp = new Promise((res, rej) => {
      const r = indexedDB.open(DB_NAME, DB_VERSION);
      r.onupgradeneeded = () => { const db = r.result; if (!db.objectStoreNames.contains('settings')) db.createObjectStore('settings', { keyPath: 'key' }); };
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
  return { getSettings, setSetting, replaceAll };
})();
