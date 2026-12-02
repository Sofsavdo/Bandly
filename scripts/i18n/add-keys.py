# Yangi kalitlarni 5 tilga qo'shadi: python3 scripts/i18n/add-keys.py file.json  (file: {"uz kalit": {"en":..,"ru":..,"kk":..,"ky":..,"tg":..}})
import json, sys
new = json.load(open(sys.argv[1]))
for l in ['en', 'ru', 'kk', 'ky', 'tg']:
    p = f'src/i18n/locales/{l}.json'; d = json.load(open(p))
    for k, v in new.items(): d[k] = v[l]
    body = ',\n'.join(f' {json.dumps(k, ensure_ascii=False)}: {json.dumps(v, ensure_ascii=False)}' for k, v in sorted(d.items()))
    open(p, 'w').write('{\n' + body + '\n}\n')
print(len(new), 'kalit qo‘shildi')
