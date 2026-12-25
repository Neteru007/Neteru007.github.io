"""Compare every published line with the corpus and report where its signs come from.

Usage: python3 scripts/kemet/audit_provenance.py <aed-tei checkout> [--mark-unverified]

Signs may differ from the corpus only when `confirmed_exceptions.json` records exactly the same
signs for the same sentence and URL. Any other difference is an error: the line has to be
`unverified`, and `--mark-unverified` writes that status into the text file.
"""

import argparse
import collections
import json
import sys
from pathlib import Path

from corpus import sentences

LIBRARY = Path(__file__).resolve().parents[2] / 'public' / 'kemet'
EXCEPTIONS = Path(__file__).with_name('confirmed_exceptions.json')
EXCEPTION_FIELDS = (
    'lineId',
    'tlaSentenceId',
    'url',
    'hieroglyphs',
    'origin',
    'verification',
    'confirmedBy',
    'editorialNote',
)
ATTESTED = ('original', 'partial')


def read_json(path):
    return json.loads(path.read_text(encoding='utf-8'))


def load_exceptions(path):
    """Exceptions by line id. An incomplete or repeated record is rejected, not skipped."""
    result = {}
    for number, item in enumerate(read_json(path)['exceptions'], 1):
        empty = [f for f in EXCEPTION_FIELDS if not str(item.get(f) or '').strip()]
        if empty:
            raise ValueError(f"exception {number}: missing {', '.join(empty)}")
        if item['lineId'] in result:
            raise ValueError(f"exception {number}: {item['lineId']} is repeated")
        result[item['lineId']] = item
    return result


def exception_mismatches(line, source, exception):
    """Fields in which a line departs from its confirmed exception."""
    wrong = [
        name
        for name, actual in (
            ('tlaSentenceId', line.get('tlaSentenceId')),
            ('url', line['sourceUrl']),
            ('hieroglyphs', line['hieroglyphs']),
        )
        if exception[name] != actual
    ]
    # TLA addresses a sentence by its own id or by the id of one of its words.
    if 'tla' + exception['url'].rsplit('/', 1)[-1] not in {source['id'], *source['tokens']}:
        wrong.append('url is not about this sentence')
    return wrong


def audit_line(line, source, exception=None):
    """Return (problems, confirmed): confirmed is False when attested signs lack any evidence."""
    if source is None:
        return ['sentence not found in the corpus'], line['glyphStatus'] not in ATTESTED
    problems, confirmed = [], True
    status, signs = line['glyphStatus'], line['hieroglyphs']
    if line['transliteration'] != source['transliteration']:
        problems.append('transliteration differs from the corpus')
    # The critical form is stored only where it says more than the normalised one.
    critical = line.get('transliterationCritical', line['transliteration'])
    if critical != source['transliterationCritical']:
        problems.append('critical transliteration differs from the corpus')
    if status in ATTESTED:
        if exception:
            wrong = exception_mismatches(line, source, exception)
            if wrong:
                problems.append(f"differs from its confirmed exception ({', '.join(wrong)})")
                confirmed = False
        elif not signs or signs != source['hieroglyphs']:
            problems.append('signs differ from the corpus and are not confirmed')
            confirmed = False
        if confirmed and (status == 'original') == ('…' in signs):
            problems.append(f'status {status} does not match the gaps in the signs')
    elif status in ('missing', 'reconstructed') and source['hieroglyphs']:
        problems.append(f'status {status}, but the corpus has signs')
    return problems, confirmed


def audit(corpus_dir, library=LIBRARY, exceptions_file=EXCEPTIONS, mark_unverified=False):
    """Return (status totals, problems, ids of lines set to unverified)."""
    exceptions = load_exceptions(exceptions_file)
    unused = set(exceptions)
    totals, problems, marked = collections.Counter(), [], []
    for entry in read_json(library / 'index.json')['texts']:
        path = library / f"{entry['slug']}.json"
        text = read_json(path)
        file_id = text['url'].rsplit('/', 1)[-1].removesuffix('.xml')
        corpus = {s['id']: s for s in sentences(corpus_dir, file_id)}
        changed = False
        for line in text['lines']:
            source = corpus.get('tla' + line.get('tlaSentenceId', ''))
            if line['glyphStatus'] in ATTESTED:
                unused.discard(line['id'])
            found, confirmed = audit_line(line, source, exceptions.get(line['id']))
            problems += [f"{line['id']}: {problem}" for problem in found]
            if not confirmed and mark_unverified:
                line['glyphStatus'] = 'unverified'
                marked.append(line['id'])
                changed = True
            totals[line['glyphStatus']] += 1
        if changed:
            path.write_text(json.dumps(text, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    problems += [f'{line_id}: exception does not belong to an attested line' for line_id in sorted(unused)]
    return totals, problems, marked


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('corpus', help='path to an aed-tei checkout')
    parser.add_argument('--mark-unverified', action='store_true')
    options = parser.parse_args(argv)
    totals, problems, marked = audit(options.corpus, mark_unverified=options.mark_unverified)
    print(dict(totals), 'total', totals.total())
    print('\n'.join(problems) or 'No provenance problems.')
    if marked:
        print('Set to unverified:', ', '.join(marked))
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main())
