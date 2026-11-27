/** Small formatting helpers shared across screens. All times are UTC ("Zulu"). */

export function fmtZulu(unixSec?: number): string {
  if (!unixSec || !Number.isFinite(unixSec)) return '—';
  const d = new Date(unixSec * 1000);
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  return `${hh}:${mm}Z`;
}

export function fmtDuration(totalSec?: number): string {
  if (totalSec == null || !Number.isFinite(totalSec) || totalSec < 0) return '—';
  const h = Math.floor(totalSec / 3600);
  const m = Math.round((totalSec % 3600) / 60);
  if (m === 60) return `${h + 1}:00`;
  return `${h}:${String(m).padStart(2, '0')}`;
}

export function fmtInt(n?: number): string {
  if (n == null || !Number.isFinite(n)) return '—';
  return Math.round(n).toLocaleString('en-US');
}

export function fmtWeight(n: number | undefined, units: 'kgs' | 'lbs'): string {
  if (n == null || !Number.isFinite(n)) return '—';
  return `${fmtInt(n)} ${units === 'kgs' ? 'kg' : 'lb'}`;
}

export function fmtAltitude(ft?: number): string {
  if (ft == null || !Number.isFinite(ft)) return '—';
  if (ft >= 18000) return `FL${Math.round(ft / 100)}`;
  return `${fmtInt(ft)} ft`;
}

export function fmtClock(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function timeAgo(msEpoch: number): string {
  const diff = Date.now() - msEpoch;
  if (diff < 60_000) return 'just now';
  const mins = Math.floor(diff / 60_000);
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  return `${Math.floor(hrs / 24)} d ago`;
}
