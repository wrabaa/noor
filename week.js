// WEEK card (QIYAM .22, upgrade #6): the last 7 days (today on the end) in four rows — Prayers (n/5), Azkar (morning ☀ / evening ☾ done),
// Quran (pages read), Fast (✓) — and the week's totals. Prayers come from prayLog, fasts from fastLog + ramadanLog.
// Azkar and Quran had no history before this release, so the card keeps a small daily snapshot itself: setting weekLog {'YYYY-MM-DD': {q, am, pm}}
// (taken whenever the Home draws; kept 60 days). Those two rows fill from 4 Dec 2026 on.
const Week = (() => {
  const T = t => typeof L === 'function' ? L(t) : t;
  const dkey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const back = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() - n, 12);
  const FIVE = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  let saving = null;
  function snapshot(now) {                                     // today's azkar + Quran, saved only when they change
    const k = dkey(now), s = S.settings, z = s.azkarLog;
    const done = a => Array.isArray(a) && a.length > 0 && a.every(n => !n);
    const am = !!(z && z.date === k && done(z.m)), pm = !!(z && z.date === k && done(z.e));
    const qd = s.quranDay, q = qd && qd.date === k ? Math.max(0, (Number(s.quranPage) || 1) - qd.from) : 0;
    const log = s.weekLog || {}, old = log[k] || {};
    if (old.q === q && !!old.am === am && !!old.pm === pm) return;
    const nl = { ...log, [k]: { q, am, pm } }; const keys = Object.keys(nl).sort(); while (keys.length > 60) delete nl[keys.shift()];
    s.weekLog = nl; clearTimeout(saving); saving = setTimeout(() => RisenDB.setSetting('weekLog', nl).catch(() => {}), 500);
  }
  function tileHtml() {
    const now = new Date(); snapshot(now);
    const s = S.settings, pl = s.prayLog || {}, fl = s.fastLog || {}, rl = s.ramadanLog || {}, wl = s.weekLog || {};
    const days = []; for (let i = 6; i >= 0; i--) days.push(back(now, i));
    let pr = 0, pg = 0, fs = 0, az = 0;
    const cols = days.map((d, i) => {
      const k = dkey(d), p = (pl[k] || []).filter(n => FIVE.includes(n)).length, w = wl[k] || {}, f = !!(fl[k] || (rl[k] && rl[k].f));
      pr += p; pg += w.q || 0; fs += f ? 1 : 0; az += (w.am ? 1 : 0) + (w.pm ? 1 : 0);
      const wd = d.toLocaleDateString('en-GB', { weekday: 'short' });
      return `<div class="wkcol${i === 6 ? ' now' : ''}"><span class="wkd">${T(wd)}</span>
        <span class="wkp${p >= 5 ? ' full' : p ? ' part' : ''}">${p}</span>
        <span class="wka"><i class="${w.am ? 'on' : ''}">☀</i><i class="${w.pm ? 'on' : ''}">☾</i></span>
        <span class="wkq${w.q ? ' on' : ''}">${w.q || '·'}</span>
        <span class="wkf${f ? ' on' : ''}">${f ? '✓' : '·'}</span></div>`;
    }).join('');
    return `<div class="wkwrap"><div class="wk"><div class="wkhead"><span>${T('Prayers')}</span><span>${T('Azkar')}</span><span>${T('Quran')}</span><span>${T('Fast')}</span></div>
        <div class="wkgrid">${cols}</div></div>
      <div class="wktot"><span><b>${pr}</b>/35 ${T('prayers')}</span><span><b>${az}</b>/14 ${T('azkar')}</span><span><b>${pg}</b> ${T('pages')}</span><span><b>${fs}</b> ${T('fasts')}</span></div></div>`;
  }
  function peek() {
    const now = new Date(), pl = S.settings.prayLog || {}; let pr = 0;
    for (let i = 0; i < 7; i++) pr += (pl[dkey(back(now, i))] || []).filter(n => FIVE.includes(n)).length;
    return pr + '/35 ' + T('prayers');
  }
  return { tileHtml, peek };
})();
