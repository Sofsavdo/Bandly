# Bo'lingan tarjimalarni birlashtiradi: {L('Kamida')} {n}  {L('so‘z')}  →  {L('Kamida {0} so‘z', [n])}
# Yangi kalit tarjimasi mavjud bo'laklar tarjimasidan yig'iladi (so'z tartibi keyin qo'lda tekshiriladi).
# Ishlatish: python3 scripts/i18n/join-fragments.py [--dry]
import json, re, sys, glob
DRY = '--dry' in sys.argv
LS = r"\{L\('((?:[^'\\]|\\.)*)'\)\}"
EX = r"\{(?!L\()([^{}]+)\}"
PART = rf"(?:{LS}|{EX})"
CHAIN = re.compile(rf"{LS}(?:[ \t]*(?:{EX})(?:[ \t]*{LS})?)+")
norm = lambda s: re.sub(r'\s+', ' ', s).strip()
locs = {l: json.load(open(f'src/i18n/locales/{l}.json')) for l in ['en', 'ru', 'kk', 'ky', 'tg']}
added = {}
files = [f for f in glob.glob('src/**/*.tsx', recursive=True) if '.test.' not in f]
for f in files:
    s = open(f).read(); out = []; pos = 0; changed = 0
    for m in CHAIN.finditer(s):
        seg = m.group(0)
        after = s[m.end():m.end() + 1]; before = s[max(0, m.start() - 1):m.start()]
        if after not in ('<', '\n', '', '}') and not after.isspace(): continue  # zanjirdan keyin oddiy matn: to'liq gap emas
        if before not in ('>', '\n', '') and not before.isspace(): continue
        toks = re.findall(rf"({LS})|({EX})|([ \t]+)", seg)
        parts = []  # ('L', text) | ('E', expr) | ('S', ws)
        for t in re.finditer(rf"{LS}|{EX}|[ \t]+", seg):
            g = t.group(0)
            if g.startswith("{L('"): parts.append(('L', re.match(LS, g).group(1)))
            elif g.startswith('{'): parts.append(('E', g[1:-1].strip()))
            else: parts.append(('S', ' '))
        exprs = [p[1] for p in parts if p[0] == 'E']
        if not exprs or sum(1 for p in parts if p[0] == 'L') < 1: continue
        if any('{' in e or '<' in e or '?' in e and ':' in e and len(e) > 60 for e in exprs): continue
        key = ''; i = 0; tr = {l: '' for l in locs}; ok = True
        for k, v in parts:
            if k == 'S': key += ' '; [tr.__setitem__(l, tr[l] + ' ') for l in locs]
            elif k == 'E': key += '{%d}' % i; [tr.__setitem__(l, tr[l] + '{%d}' % i) for l in locs]; i += 1
            else:
                raw = v.replace("\\'", "'"); key += raw
                for l in locs:
                    t = locs[l].get(norm(raw))
                    if t is None and re.fullmatch(r"[A-Za-z0-9 :·+×().,%-]*", raw): t = norm(raw)  # inglizcha/brend bo'lak (XP, Part)
                    if t is None: ok = False
                    else:
                        lead = re.match(r'^\s*', raw).group(0); trail = re.search(r'\s*$', raw).group(0)
                        tr[l] += lead + t + trail
        if not ok: print('SKIP (tarjima yo‘q):', f, seg[:80]); continue
        k2 = norm(key)
        new = "{L('" + k2.replace("'", "\\'") + "', [" + ', '.join(exprs) + "])}"
        out.append(s[pos:m.start()]); out.append(new); pos = m.end(); changed += 1
        added[k2] = {l: norm(tr[l]) for l in locs}
        print(f'{f}: {k2}')
    if changed:
        out.append(s[pos:])
        if not DRY: open(f, 'w').write(''.join(out))
if not DRY:
    for l, d in locs.items():
        for k, v in added.items(): d.setdefault(k, v[l])
        body = ',\n'.join(f' {json.dumps(k, ensure_ascii=False)}: {json.dumps(v, ensure_ascii=False)}' for k, v in sorted(d.items()))
        open(f'src/i18n/locales/{l}.json', 'w').write('{\n' + body + '\n}\n')
print(len(added), 'ta kalit')
