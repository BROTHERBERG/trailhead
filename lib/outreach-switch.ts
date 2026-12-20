/**
 * The Crush outreach switch (pause.crushhh.co): one pause for everything promotional.
 * 'on' = send. 'paused' or 'unknown' (couldn't read it) = hold.
 */
export async function outreach(): Promise<'on' | 'paused' | 'unknown'> {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch('https://pause.crushhh.co/api/state', { cache: 'no-store', signal: AbortSignal.timeout(5000) });
      const s = r.ok ? await r.json() : null;
      if (s?.paused === false) return 'on';
      if (s?.paused === true) return 'paused';
    } catch {}
  }
  return 'unknown';
}
