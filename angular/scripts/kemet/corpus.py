"""Read sentences from a local AED-TEI checkout (https://github.com/simondschweitzer/aed-tei)."""

import re
from functools import lru_cache
from pathlib import Path
from xml.etree import ElementTree as ET

NS = '{http://www.tei-c.org/ns/1.0}'
XML_ID = '{http://www.w3.org/XML/1998/namespace}id'


def _is_hieroglyphs(text):
    return all(0x13000 <= ord(c) <= 0x1342F for c in text)


# Editorial marks of the critical transliteration. The legend for readers is in kemet-view.ts.
SUPPLIED = {'lost': '[{}]', 'defective': '({})', 'omitted': '⟨{}⟩', 'haplography': '⟨{}⟩'}
MARKS = {
    'surplus': '{{{}}}',
    'unclear': '⸮{}?',
    'damage': '⸢{}⸣',
    'del': '⟦{}⟧',
    'add': '`{}´',
}
# Text that the editor or the scribe rejected; the normalised transliteration leaves it out.
REJECTED = ('surplus', 'del')
LACUNA = '[…]'


def _word(node, critical):
    """Text of a word. An unknown element is an error, so that no mark is lost silently."""
    text = node.text or ''
    for child in node:
        tag = child.tag.removeprefix(NS)
        inner = _word(child, critical)
        if tag == 'supplied':
            text += SUPPLIED[child.get('reason')].format(inner) if critical else inner
        elif tag in MARKS:
            text += MARKS[tag].format(inner) if critical else '' if tag in REJECTED else inner
        elif tag != 'fs':
            raise ValueError(f'unknown element {tag}')
        text += child.tail or ''
    return text.strip()


def _tidy(words):
    line = ' '.join(word.replace(',', '.') for word in words if word not in ('', '='))
    return line.replace('..', '.').replace('__', '…').replace('≡', '=')


def transliterations(sentence):
    """(normalised, critical) transliteration; only the critical one shows marks and lacunae."""
    words = sentence.findall(NS + 'w')
    critical = [
        LACUNA if node.tag == NS + 'gap' else _word(node, True)
        for node in sentence
        if node.tag in (NS + 'w', NS + 'gap')
    ]
    return _tidy(_word(word, False) for word in words), _tidy(critical)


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
        normalized, critical = transliterations(s)
        words = s.findall(NS + 'w')
        hiero, good = [], 0
        for word in words:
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
            'tokens': {word.get(XML_ID) for word in words},
            'hieroglyphs': joined,
            'complete': bool(words) and good == len(words),
            'transliteration': normalized,
            'transliterationCritical': critical,
            'german': german.get(key, ''),
            'xmlLine': line_numbers.get(key),
        })
    return result
