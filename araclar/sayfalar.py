"""Sayfa tanımları: hangi veri parçaları ve hangi betik."""
import os
SAB = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sablon')
SAYFALAR = [
    # (kod, sayfa adı, görünen ad, betik dosyası, veri parçaları)
    ('p1_harita', 'Harita',            'p1_harita.js', ['R', 'W', 'E', 'T']),
    ('p2_profil', 'Ülke profili',      'p2_profil.js', ['R', 'W', 'E', 'T']),
    ('p3_park',   'Araç sayısı ve yaş', 'p3_park.js',   ['R', 'E']),
    ('p4_firsat', 'Fırsat skoru',      'p4_firsat.js', ['R', 'E']),
    ('p5_sektor', 'Sektör analizi',    'p5_sektor.js', ['R', 'W']),
    ('p6_turkiye', 'Türkiye',          'p6_turkiye.js', ['R', 'W', 'T']),
    ('p7_yontem', 'Yöntem',            'p7_yontem.js', ['R', 'Wh', 'E']),
]
def oku(ad):
    with open(os.path.join(SAB, ad), encoding='utf-8') as f:
        return f.read()
def sade(s):
    """DAX metnine gömmek için satır sonlarını boşluğa çevirir."""
    return ' '.join(l.strip() for l in s.replace('\r', '').split('\n') if l.strip())
def html_uret(kod, veri):
    for k, ad, js, parcalar in SAYFALAR:
        if k == kod: break
    veri_js = ''.join(veri[p] for p in parcalar)
    return ('<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="color-scheme" content="light only"><style>' + sade(oku('lib.css')) +
            '</style></head><body><div id="app"></div><script>' + veri_js + sade(oku('lib.js')) +
            '</script><script>' + sade(oku(js)) + '</script></body></html>')
