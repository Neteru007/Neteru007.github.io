import test from 'node:test';
import assert from 'node:assert/strict';
import { pureModule, source, ts } from './helpers.mjs';

const { legacyTarget } = await pureModule('core/routing/legacy-url.ts');
test('hash addresses from before the prerendered site open the same pages', () => {
  assert.equal(legacyTarget('#/'), '/');
  assert.equal(legacyTarget('#/natal-chart'), '/natal-chart/');
  assert.equal(legacyTarget('#/kemet/isis?line=4'), '/kemet/isis/?line=4');
  assert.equal(legacyTarget('#/#library'), '/#library');
  assert.equal(legacyTarget('#/forum?auth=confirmed'), '/forum/?auth=confirmed');
});
test('ordinary anchors stay, and a hash cannot lead to another site', () => {
  assert.equal(legacyTarget(''), null);
  assert.equal(legacyTarget('#library'), null);
  assert.equal(legacyTarget('#//evil.example/x'), '/evil.example/x/');
  assert.equal(legacyTarget('#/\\evil.example'), '/evil.example/');
});

const redirectCode = ts.transpileModule(
  (await source('core/routing/entry-redirect.ts'))
    .replace(/import \{ legacyTarget \} from '.\/legacy-url';/, '')
    .replace("await import('../auth/supabase-client')", 'await getClient()')
    .replace('export async function', 'async function'),
  { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } },
).outputText;
async function callback(hash, result, search = '') {
  let sessions = 0;
  const getClient = async () => ({
    supabase: { auth: { getSession: async () => (sessions++, result) } },
  });
  const target = await new Function(
    'location',
    'legacyTarget',
    'getClient',
    redirectCode + ';return entryRedirect(location);',
  )({ hash, search }, legacyTarget, getClient);
  return { target, sessions };
}
const session = { data: { session: {} }, error: null };
test('email tokens are read by Supabase before the visitor is sent to the forum', async () => {
  const recovery = await callback('#access_token=test&refresh_token=test&type=recovery', session);
  assert.deepEqual(recovery, { target: '/forum/?auth=recovery', sessions: 1 });
  const signup = await callback('#access_token=test&type=signup', session);
  assert.equal(signup.target, '/forum/?auth=confirmed');
});
test('an invalid email link does not claim success', async () => {
  const expired = await callback('#access_token=expired&type=signup', {
    data: { session: null },
    error: { message: 'Expired' },
  });
  assert.equal(expired.target, '/forum/?authError=Expired');
  const reported = await callback('#error_description=Link%20expired', null);
  assert.deepEqual(reported, { target: '/forum/?authError=Link%20expired', sessions: 0 });
});
test('an ordinary visit starts without Supabase and without a redirect', async () => {
  assert.deepEqual(await callback('', null), { target: null, sessions: 0 });
});
