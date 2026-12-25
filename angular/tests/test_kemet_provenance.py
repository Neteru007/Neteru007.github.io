"""Regression tests of the provenance audit, on temporary copies of the real data."""

import json
import sys
import tempfile
import unittest
from pathlib import Path
from xml.etree import ElementTree as ET
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts' / 'kemet'))

import audit_provenance as audit  # noqa: E402
from corpus import sentences, transliterations  # noqa: E402

TEI = '<TEI xmlns="http://www.tei-c.org/ns/1.0">\n{}\n</TEI>'


class ProvenanceAudit(unittest.TestCase):
    """The first Sekhmet-Bastet line has a TLA URL and signs that AED-TEI does not have."""

    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.addCleanup(sentences.cache_clear)
        self.root = Path(directory.name)
        self.text = audit.read_json(audit.LIBRARY / 'sekhmet.json')
        self.text['lines'] = self.text['lines'][:1]
        self.line = self.text['lines'][0]
        # The temporary corpus is plain text; the marks have a test of their own.
        self.line.pop('transliterationCritical')
        self.record = audit.read_json(audit.EXCEPTIONS)['exceptions'][0]
        self.write_corpus()

    def write_corpus(self):
        files = self.root / 'files'
        files.mkdir()
        file_id = self.text['url'].rsplit('/', 1)[-1].removesuffix('.xml')
        token = self.line['sourceUrl'].rsplit('/', 1)[-1]
        words = '\n'.join(
            f'<w xml:id="tla{token if i == 0 else i}">{escape(word)}</w>'
            for i, word in enumerate(self.line['transliteration'].split(' '))
        )
        sentence = f'<s xml:id="tla{self.line["tlaSentenceId"]}">\n{words}\n</s>'
        (files / f'{file_id}.xml').write_text(TEI.format(sentence), encoding='utf-8')
        for part in ('hiero', 'st'):
            (files / f'{file_id}_{part}.xml').write_text(TEI.format(''), encoding='utf-8')

    def run_audit(self, exceptions=None, **options):
        index = {'texts': [{'slug': 'sekhmet'}]}
        records = {'exceptions': [self.record] if exceptions is None else exceptions}
        for name, value in (('index', index), ('sekhmet', self.text), ('exceptions', records)):
            (self.root / f'{name}.json').write_text(json.dumps(value), encoding='utf-8')
        return audit.audit(self.root, self.root, self.root / 'exceptions.json', **options)

    def change_one_sign(self):
        signs = self.line['hieroglyphs']
        self.line['hieroglyphs'] = signs[:-1] + chr(ord(signs[-1]) + 1)

    def test_both_transliterations_follow_the_markup(self):
        sentence = ET.fromstring(
            '<s xmlns="http://www.tei-c.org/ns/1.0"><gap reason="lost"/>'
            '<w>nt<surplus>j</surplus><supplied reason="defective">ṯ</supplied></w>'
            '<w><supplied reason="omitted"><unclear>jr,t</unclear></supplied>-Rꜥ,w</w>'
            '<w>=<supplied reason="lost">k</supplied></w>'
            '<w>=<surplus>f</surplus></w><w><damage>di</damage></w></s>'
        )
        self.assertEqual(
            transliterations(sentence),
            ('ntṯ jr.t-Rꜥ.w =k di', '[…] nt{j}(ṯ) ⟨⸮jr.t?⟩-Rꜥ.w =[k] ={f} ⸢di⸣'),
        )

    def test_wrong_critical_transliteration_is_found(self):
        self.line['transliterationCritical'] = self.line['transliteration'] + '?'
        _, problems, _ = self.run_audit()
        self.assertEqual(problems, ['sekhmet-3: critical transliteration differs from the corpus'])

    def test_confirmed_line_passes(self):
        totals, problems, _ = self.run_audit()
        self.assertEqual(problems, [])
        self.assertEqual(totals['original'], 1)

    def test_one_changed_sign_is_found_despite_the_tla_url(self):
        self.change_one_sign()
        self.assertIn('thesaurus-linguae-aegyptiae.de', self.line['sourceUrl'])
        _, problems, _ = self.run_audit()
        self.assertEqual(len(problems), 1)
        self.assertIn('hieroglyphs', problems[0])

    def test_tla_url_alone_confirms_nothing(self):
        _, problems, _ = self.run_audit(exceptions=[])
        self.assertEqual(problems, ['sekhmet-3: signs differ from the corpus and are not confirmed'])

    def test_unconfirmed_line_is_set_to_unverified(self):
        self.change_one_sign()
        _, _, marked = self.run_audit(mark_unverified=True)
        self.assertEqual(marked, ['sekhmet-3'])
        saved = audit.read_json(self.root / 'sekhmet.json')['lines'][0]
        self.assertEqual(saved, {**self.line, 'glyphStatus': 'unverified'})

    def test_sentence_id_and_url_must_match_exactly(self):
        for field, value in (
            ('tlaSentenceId', 'IBUBdwq8JLw1y0ljj0aJvPztyU8'),
            ('url', 'https://thesaurus-linguae-aegyptiae.de/sentence/token/OTHER'),
        ):
            with self.subTest(field):
                _, problems, _ = self.run_audit(exceptions=[{**self.record, field: value}])
                self.assertIn(field, problems[0])

    def test_incomplete_exception_is_rejected(self):
        for field in audit.EXCEPTION_FIELDS:
            with self.subTest(field), self.assertRaises(ValueError):
                self.run_audit(exceptions=[{**self.record, field: ''}])

    def test_unused_exception_is_reported(self):
        _, problems, _ = self.run_audit(exceptions=[self.record, {**self.record, 'lineId': 'gone'}])
        self.assertEqual(problems, ['gone: exception does not belong to an attested line'])


if __name__ == '__main__':
    unittest.main()
