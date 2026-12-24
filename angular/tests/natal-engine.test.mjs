import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { SwissEphemeris } from '@swisseph/browser';
import { source, ts } from './helpers.mjs';

const code = ts
  .transpileModule(await source('features/natal-chart/natal-engine.ts'), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  })
  .outputText.replace("'@swisseph/browser'", `'${import.meta.resolve('@swisseph/browser')}'`);
const { calculate, isTimeZone } = await import(
  'data:text/javascript;base64,' + Buffer.from(code).toString('base64')
);

test('both spellings of the Kyiv time zone are accepted', () => {
  for (const zone of ['Europe/Kyiv', 'Europe/Kiev', 'UTC']) assert.ok(isTimeZone(zone), zone);
  for (const zone of ['', 'Europe/Nowhere']) assert.equal(isTimeZone(zone), false, zone);
});

test('retrograde planets are reported as retrograde', async (t) => {
  const nativeFetch = globalThis.fetch;
  t.mock.method(globalThis, 'fetch', async (input, init) =>
    String(input).endsWith('.wasm')
      ? new Response(
          await readFile(
            new URL('../node_modules/@swisseph/browser/dist/swisseph.wasm', import.meta.url),
          ),
          { headers: { 'content-type': 'application/wasm' } },
        )
      : nativeFetch(input, init),
  );
  // No ephemeris download: Swiss Ephemeris falls back to the built-in Moshier model.
  t.mock.method(SwissEphemeris.prototype, 'loadStandardEphemeris', async () => {});
  const chart = await calculate({
    date: '2024-04-10',
    time: '12:00',
    timezone: 'Europe/Kyiv',
    latitude: 50.45,
    longitude: 30.52,
  });
  const retrograde = Object.fromEntries(chart.bodies.map((b) => [b.name, b.retrograde]));
  // Mercury was retrograde from 1 to 25 April 2024; the Sun never is.
  assert.equal(retrograde['Меркурій'], true);
  assert.equal(retrograde['Сонце'], false);
});
