"""Liste les caractères des HTML générés qui sortent des glyphes chargés depuis Google Fonts.
Usage : python3 src/check-glyphs.py dist/html/*.html"""
import re, sys
LATIN = [(0x0000, 0x00FF), (0x0131, 0x0131), (0x0152, 0x0153), (0x02BB, 0x02BC), (0x02C6, 0x02C6), (0x02DA, 0x02DA),
         (0x02DC, 0x02DC), (0x0304, 0x0304), (0x0308, 0x0308), (0x0329, 0x0329), (0x2000, 0x206F), (0x20AC, 0x20AC),
         (0x2122, 0x2122), (0x2191, 0x2191), (0x2193, 0x2193), (0x2212, 0x2212), (0x2215, 0x2215), (0xFEFF, 0xFEFF), (0xFFFD, 0xFFFD)]
SYMBOLS = {0x2192, 0x2194, 0x2248, 0x2610, 0x2611, 0x2264, 0x2265}
ok = lambda c: c in SYMBOLS or any(a <= c <= b for a, b in LATIN)
bad = {}
for f in sys.argv[1:]:
    t = open(f, encoding='utf-8').read()
    t = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>|<link[^>]*>', '', t)
    for ch in set(t):
        if not ok(ord(ch)):
            bad.setdefault(ch, set()).add(f.split('/')[-1])
for ch, fs in sorted(bad.items()):
    print(repr(ch), hex(ord(ch)), sorted(fs)[:6])
print('OK' if not bad else f'{len(bad)} caractère(s) hors police')
sys.exit(1 if bad else 0)
