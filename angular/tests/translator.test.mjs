import test from 'node:test';
import assert from 'node:assert/strict';
import { source, ts } from './helpers.mjs';

const load = async (file, strip) =>
  (await source(file)).replace(strip, '').replaceAll('export ', '');
const code =
  (await load('features/egyptian/glossary.data.ts', /^import .*$/gm)) +
  (await load('features/translator/data/egyptian.ts', /^import .*$/gm)) +
  (await load('features/translator/translate.ts', /^import .*$/gm));
const { translate, EGYPTIAN_WORDS } = new Function(
  ts.transpileModule(code, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText +
    ';return { translate, EGYPTIAN_WORDS };',
)();
const signs = (text) => translate(text).map((piece) => piece.signs);
const hieroglyphs = /^[\u{13000}-\u{1342F}]+$/u;

test('every dictionary entry is written with hieroglyphs only', () => {
  for (const word of EGYPTIAN_WORDS) assert.match(word.signs, hieroglyphs, word.forms);
});
test('adjectives and possessives follow the noun', () => {
  assert.deepEqual(signs('великий бог'), [...signs('бог'), ...signs('великий')]);
  assert.deepEqual(signs('мій дім'), [signs('дім')[0] + '𓀀']);
  assert.deepEqual(signs('мати моя'), [signs('мати')[0] + '𓀀']);
});
test('unknown words are marked as written by sound, not translated', () => {
  const [name] = translate('Олена');
  assert.equal(name.kind, 'sound');
  assert.match(name.signs, hieroglyphs);
  assert.equal(translate('тебе')[0].kind, 'skip');
  assert.equal(translate("здоров'я")[0].kind, 'word');
  assert.equal(translate('здоров’я')[0].kind, 'word');
});
test('a capital letter prefers the god, numbers use Egyptian numerals', () => {
  assert.equal(translate('Птах')[0].translit, 'Ptḥ');
  assert.equal(translate('птах')[0].translit, 'ꜣpd');
  assert.equal(signs('123')[0], '𓍢𓎆𓎆𓏺𓏺𓏺');
});
test('netjer is one flag and netjeru three, not spelled out by sound', () => {
  assert.deepEqual(signs('нетер'), ['𓊹']);
  assert.deepEqual(signs('Нетеру'), ['𓊹𓊹𓊹']);
  assert.deepEqual(signs('боги'), ['𓊹𓊹𓊹']);
  assert.deepEqual(signs('Мене звуть Нетеру'), [signs('я')[0], '𓊹𓊹𓊹']);
});
test('plurals and pairs have their own spelling, going is not coming', () => {
  assert.notDeepEqual(signs('люди'), signs('людина'));
  assert.deepEqual(signs('очі'), ['𓁹𓁹']);
  assert.notDeepEqual(signs('йду'), signs('прийду'));
  for (const word of ['сини', 'брати', 'діти', 'міста', 'кішка'])
    assert.equal(translate(word)[0].kind, 'word', word);
});
