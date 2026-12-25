"""Rewrite both transliterations of the library from the corpus. Nothing else is changed.

Usage: python3 scripts/kemet/sync_transliteration.py <aed-tei checkout>
"""

import json
import sys

from audit_provenance import LIBRARY, read_json
from corpus import sentences


def with_transliterations(line, source):
    """The line with the critical form placed after the normalised one, if the two differ."""
    result = {}
    for key, value in line.items():
        if key == 'transliterationCritical':
            continue
        result[key] = source['transliteration'] if key == 'transliteration' else value
        if key == 'transliteration' and source['transliterationCritical'] != result[key]:
            result['transliterationCritical'] = source['transliterationCritical']
    return result


def main(corpus_dir):
    changed = []
    for entry in read_json(LIBRARY / 'index.json')['texts']:
        path = LIBRARY / f"{entry['slug']}.json"
        text = read_json(path)
        corpus = {s['id']: s for s in sentences(corpus_dir, text['url'].rsplit('/', 1)[-1][:-4])}
        lines = [with_transliterations(x, corpus['tla' + x['tlaSentenceId']]) for x in text['lines']]
        changed += [
            new['id']
            for old, new in zip(text['lines'], lines)
            if old['transliteration'] != new['transliteration']
        ]
        text['lines'] = lines
        path.write_text(json.dumps(text, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(len(changed), 'normalised transliterations changed:', ', '.join(changed))


if __name__ == '__main__':
    main(sys.argv[1])
