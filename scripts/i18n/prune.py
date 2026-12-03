# Tarjima fayllaridan katalogda yo'q (eskirgan) kalitlarni olib tashlaydi: python3 scripts/i18n/prune.py  (avval extract.ts)
import json
cat = set(json.load(open('src/i18n/catalog.json')))
for l in ['en', 'ru', 'kk', 'ky', 'tg']:
    p = f'src/i18n/locales/{l}.json'; d = json.load(open(p))
    d = {k: v for k, v in d.items() if k in cat}
    open(p, 'w').write('{\n' + ',\n'.join(f' {json.dumps(k, ensure_ascii=False)}: {json.dumps(v, ensure_ascii=False)}' for k, v in sorted(d.items())) + '\n}\n')
