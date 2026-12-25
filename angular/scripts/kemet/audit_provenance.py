"""Compare every published line with the corpus and report where its signs come from.

Usage: python3 scripts/kemet/audit_provenance.py <path to aed-tei checkout>
Exits with an error if a line claims attested signs that the corpus does not have.
"""

import collections
import json
import sys
from pathlib import Path

from corpus import sentences

LIBRARY = Path(__file__).resolve().parents[2] / 'public' / 'kemet'


def main(corpus_dir):
    totals, problems = collections.Counter(), []
    for entry in json.loads((LIBRARY / 'index.json').read_text(encoding='utf-8'))['texts']:
        text = json.loads((LIBRARY / f"{entry['slug']}.json").read_text(encoding='utf-8'))
        file_id = text['url'].rsplit('/', 1)[-1].removesuffix('.xml')
        corpus = {s['id']: s for s in sentences(corpus_dir, file_id)}
        for line in text['lines']:
            status = line['glyphStatus']
            totals[status] += 1
            source = corpus.get('tla' + line.get('tlaSentenceId', ''))
            if source is None:
                problems.append(f"{line['id']}: sentence not found in the corpus")
            elif line['transliteration'] != source['transliteration']:
                problems.append(f"{line['id']}: transliteration differs from the corpus")
            elif status in ('original', 'partial') and line['hieroglyphs'] != source['hieroglyphs']:
                # Signs supplied from the TLA website are documented by their own sentence URL.
                if 'thesaurus-linguae-aegyptiae.de' not in line['sourceUrl']:
                    problems.append(f"{line['id']}: signs differ from the corpus")
    print(dict(totals))
    print('\n'.join(problems) or 'No provenance problems.')
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1]))
