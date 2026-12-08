"""CSV'lerden HTML katmanının gömülü verisini üretir (kamuya açık veri).
Çıktı: window.DR (bölgeler), DP (ortak adları), DW (ithalat), DE (Avrupa filo) JavaScript metinleri."""
import csv, json, math, os

def _f(x):
    if x is None: return None
    x = str(x).strip()
    if x == '' or x.lower() in ('nan', 'none'): return None
    try: return float(x)
    except ValueError: return x

def _b(x): return str(x).strip().lower() in ('true', '1')

def oku(yol):
    with open(yol, encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))

def _i(x):
    v = _f(x)
    return int(round(v)) if isinstance(v, float) else None

def r(x, n):
    return None if x is None else round(x, n)

def uret(veri_dir, haric=()):
    ulke = {a['iso3']: a for a in oku(os.path.join(veri_dir, 'ulke.csv'))}
    dp = oku(os.path.join(veri_dir, 'dunya_pazar.csv'))
    ted = oku(os.path.join(veri_dir, 'tedarikci.csv'))
    avr = oku(os.path.join(veri_dir, 'avrupa.csv'))
    filo = oku(os.path.join(veri_dir, 'filo.csv'))
    bolgeler = []
    def reg(ad):
        if ad not in bolgeler: bolgeler.append(ad)
        return bolgeler.index(ad)
    pn, sup = {}, {}
    for t in sorted(ted, key=lambda t: (t['iso3'], int(float(t['sira'])))):
        pn[t['ortak_iso3']] = t['ortak_ad']
        sup.setdefault(t['iso3'], []).append([t['ortak_iso3'], int(float(t['deger_usd'])), r(_f(t['pay']), 4)])
    W = []
    for a in dp:
        i3 = a['iso3']
        if i3 in haric or i3 not in ulke: continue
        u = ulke[i3]
        W.append([i3, u['iso2'], u['ulke_tr'], reg(u['bolge_dunya']), int(float(a['son_yil'])),
                  int(round(_f(a['ith_8708']))), int(round(_f(a['ith_toplam']))), r(_f(a['cagr_8708']), 4),
                  r(_f(a['pay_8708_toplam']), 5), int(_b(a['kucuk_pazar'])), int(_b(a['oem_olasi'])), sup.get(i3, [])[:5],
                  _i(a.get('tr_ayna_8708')), r(_f(a.get('tr_pay_ayna')), 4), _i(a.get('tr_ihr_8708_tuik'))])
    tl = {}
    for a in filo:
        v = _f(a['toplam'])
        if _b(a['veri_var']) and v:
            tl.setdefault(a['iso3'], []).append([int(float(a['yil'])), int(round(v))])
    E = []
    for a in avr:
        i3 = a['iso3']
        if i3 not in ulke: continue
        u = ulke[i3]
        age = [_f(a[k]) for k in ('sh_y0_2', 'sh_y2_5', 'sh_y5_10', 'sh_y10_20', 'sh_y20_ustu')]
        age = [round(x, 4) for x in age] if all(isinstance(x, float) for x in age) else None
        E.append([i3, u['iso2'], u['ulke_tr'], reg(u['bolge_dunya']), int(round(_f(a['filo_skor']) or 0)),
                  r(_f(a['y10_ustu_pay']), 4), r(_f(a['filo_cagr']), 4), r(_f(a['kamyon_1000kisi']), 2),
                  'A' if a['yas_kaynagi'].strip().upper() == 'ACEA' else 'E', age, sorted(tl.get(i3, [])),
                  int(_b(a['kucuk_pazar'])), int(_b(a['oem_uretim_ulkesi'])), int(_b(a['kisi_basi_uyari']))])
    T = turkiye(veri_dir, ulke, reg)
    return bolgeler, pn, W, E, T

YILLAR = (2022, 2023, 2024, 2025)

def turkiye(veri_dir, ulke, reg):
    """Türkiye'nin ihracatı (TÜİK, ülke bazlı) ve ağır araç sayısı (TÜİK taşıt-kilometre)."""
    yol = os.path.join(veri_dir, 'tr_ihracat.csv')
    if not os.path.exists(yol): return None
    rows = oku(yol)
    ad = {}
    for a in rows: ad[a['hs4']] = a['hs4_ad']
    def top(hs, kat, y):
        return sum(_f(a['ihracat_usd']) or 0 for a in rows if a['hs4'] == hs and a['kategori'] == kat and int(a['yil']) == y)
    g = [[hs, ad[hs], [int(round(top(hs, 'Ülke', y))) for y in YILLAR], [int(round(top(hs, 'Serbest bölge', y))) for y in YILLAR]]
         for hs in ('8708', '8409', '4011', '8507', '7007') if hs in ad]
    d = {}
    for a in rows:
        if a['hs4'] != '8708' or a['kategori'] != 'Ülke' or not a['iso3'] or int(a['yil']) not in YILLAR: continue
        d.setdefault(a['iso3'], [a['ulke_tuik'], [0, 0, 0, 0]])[1][YILLAR.index(int(a['yil']))] = int(round(_f(a['ihracat_usd']) or 0))
    D = []
    for i3, (nm, v) in d.items():
        D.append([i3, ulke[i3]['ulke_tr'] if i3 in ulke else nm, v, reg(ulke[i3]['bolge_dunya']) if i3 in ulke else -1])
    D.sort(key=lambda x: -x[2][3])
    sb = {}
    for a in rows:
        if a['hs4'] == '8708' and a['kategori'] == 'Serbest bölge' and int(a['yil']) == 2025:
            sb[a['ulke_tuik']] = sb.get(a['ulke_tuik'], 0) + int(round(_f(a['ihracat_usd']) or 0))
    SB = sorted(([k, v] for k, v in sb.items()), key=lambda x: -x[1])
    F = []
    fy = os.path.join(veri_dir, 'tr_filo.csv')
    if os.path.exists(fy):
        for a in oku(fy): F.append([int(a['yil']), a['tur'], int(a['adet'])])
    return {'y': list(YILLAR), 'g': g, 'd': D, 'sb': SB, 'f': F}

def js(o):
    return json.dumps(o, ensure_ascii=False, separators=(',', ':'), allow_nan=False)

def veri_js(veri_dir):
    bolgeler, pn, W, E, T = uret(veri_dir)
    used = {s[0] for w in W for s in w[11]}
    pn = {k: v for k, v in pn.items() if k in used}
    Wh = [w[:11] + [[]] for w in W]  # yöntem sayfası: tedarikçi ve Türkiye alanları gerekmez
    return {
        'R': 'window.DR=%s;window.DP=%s;' % (js(bolgeler), js(pn)),
        'W': 'window.DW=%s;' % js(W),
        'Wh': 'window.DW=%s;' % js(Wh),
        'E': 'window.DE=%s;' % js(E),
        'T': 'window.DT=%s;' % js(T),
    }

if __name__ == '__main__':
    import sys
    v = veri_js(sys.argv[1])
    for k, s in v.items(): print(k, len(s))
