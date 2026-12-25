"""Read sentences from a local AED-TEI checkout (https://github.com/simondschweitzer/aed-tei)."""

import re
from functools import lru_cache
from pathlib import Path
from xml.etree import ElementTree as ET

NS = '{http://www.tei-c.org/ns/1.0}'
XML_ID = '{http://www.w3.org/XML/1998/namespace}id'


def _is_hieroglyphs(text):
    return all(0x13000 <= ord(c) <= 0x1342F for c in text)


@lru_cache(maxsize=None)
def sentences(corpus_dir, file_id):
    """Sentences of one text: corpus id, hieroglyphs, transliteration, German, source line."""
    files = Path(corpus_dir) / 'files'
    main = files / f'{file_id}.xml'
    text = ET.parse(main)
    signs = {w.get('corresp', '')[4:]: w for w in ET.parse(files / f'{file_id}_hiero.xml').iter(NS + 'w')}
    german = {
        s.get('corresp', '')[4:]: ' '.join((s.text or '').split())
        for s in ET.parse(files / f'{file_id}_st.xml').iter(NS + 's')
    }
    line_numbers = {
        match.group(1): number
        for number, row in enumerate(main.read_text(encoding='utf-8').splitlines(), 1)
        for match in [re.search(r'<s xml:id="([^"]+)"', row)]
        if match
    }
    result = []
    for s in text.iter(NS + 's'):
        hiero, translit, good = [], [], 0
        for word in s.findall(NS + 'w'):
            translit.append(''.join(word.itertext()).strip().replace(',', '.'))
            entry = signs.get(word.get(XML_ID))
            value = (entry.text or '').strip() if entry is not None and not len(entry) else ''
            if value and _is_hieroglyphs(value):
                hiero.append(value)
                good += 1
            else:
                hiero.append('…')
        joined = re.sub(r'…( …)+', '…', ' '.join(hiero)) if good else ''
        key = s.get(XML_ID)
        result.append({
            'id': key,
            'tokens': {word.get(XML_ID) for word in s.findall(NS + 'w')},
            'hieroglyphs': joined,
            'complete': bool(translit) and good == len(translit),
            'transliteration': ' '.join(translit).replace('..', '.').replace('__', '…').replace('≡', '='),
            'german': german.get(key, ''),
            'xmlLine': line_numbers.get(key),
        })
    return result
