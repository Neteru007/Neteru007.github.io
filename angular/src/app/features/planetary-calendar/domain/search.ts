import { BodyId, longitude, wrap } from './astro';

export type Period = { start: Date; end: Date | null; ongoing: boolean };
const signed = (x: number) => wrap(x + 180) - 180;
const stepFor = (body: BodyId) =>
  body === 'Moon' ? 2 : body === 'Mercury' || body === 'Venus' ? 6 : body === 'Sun' ? 12 : 24;

/** Walk the period in steps, handing control back to the browser every few milliseconds. */
async function walk(
  body: BodyId,
  from: Date,
  years: number,
  visit: (previous: Date, current: Date) => void,
  signal?: AbortSignal,
) {
  const end = from.getTime() + years * 365.2425 * 86400000;
  const step = stepFor(body) * 3600000;
  let previous = from;
  let paused = performance.now();
  while (previous.getTime() < end) {
    const current = new Date(Math.min(previous.getTime() + step, end));
    visit(previous, current);
    previous = current;
    if (performance.now() - paused > 30) {
      await new Promise((resolve) => setTimeout(resolve, 0));
      signal?.throwIfAborted();
      paused = performance.now();
    }
  }
}
/** First instant after `low` at which `reached` turns true. */
function bisect(low: number, high: number, reached: (date: Date) => boolean): Date {
  while (high - low > 500) {
    const mid = (low + high) / 2;
    if (reached(new Date(mid))) high = mid;
    else low = mid;
  }
  return new Date(high);
}

export async function signPeriods(
  body: BodyId,
  sign: number,
  from: Date,
  years: number,
  signal?: AbortSignal,
): Promise<Period[]> {
  const signAt = (date: Date) => Math.floor(longitude(body, date) / 30);
  const periods: Period[] = [];
  let previousSign = signAt(from);
  let open = previousSign === sign ? from : null;
  await walk(
    body,
    from,
    years,
    (previous, current) => {
      const currentSign = signAt(current);
      if (currentSign === previousSign) return;
      const old = previousSign;
      const boundary = bisect(previous.getTime(), current.getTime(), (d) => signAt(d) !== old);
      if (old === sign && open) {
        periods.push({ start: open, end: boundary, ongoing: open === from });
        open = null;
      }
      if (currentSign === sign) open = boundary;
      previousSign = currentSign;
    },
    signal,
  );
  if (open) periods.push({ start: open, end: null, ongoing: open === from });
  return periods;
}

/** Every passage over an exact ecliptic longitude, retrograde passes included. */
export async function degreeCrossings(
  body: BodyId,
  target: number,
  from: Date,
  years: number,
  signal?: AbortSignal,
): Promise<Date[]> {
  const found: Date[] = [];
  await walk(
    body,
    from,
    years,
    (previous, current) => {
      const before = signed(longitude(body, previous) - target);
      const after = signed(longitude(body, current) - target);
      // The jump from +180 to -180 on the far side is not a crossing.
      if (before < 0 === after < 0 || Math.abs(after - before) > 180) return;
      found.push(
        bisect(
          previous.getTime(),
          current.getTime(),
          (d) => signed(longitude(body, d) - target) < 0 !== before < 0,
        ),
      );
    },
    signal,
  );
  return found;
}
