"""Power BI (PBIP) HTML katmanını üretir.
Kullanım:  python araclar/uret_pbip.py        (depo kökünden)
- veri/*.csv  ->  gömülü JSON (window.DR/DP/DW/DE/DT)
- araclar/sablon/*  ->  CSS + JS şablonları
- yazar:  *.SemanticModel/definition/tables/_Olcu.tmdl   ('HTML ...' ölçüleri)
          *.Report/definition/pages/*                      (7 sayfa)
Yalnızca kamuya açık veri kullanılır."""
import glob, json, os, re, shutil, sys, uuid
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import veri_html, sayfalar

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHUNK = 20000
NS = uuid.UUID('6f1d7c2a-0b1e-4c53-9d3a-2a0f5e7b9c11')
BOLUM = '9 HTML (sayfa içeriği)'

def dax_lit(metin):
    """Metni <= CHUNK karakterlik DAX string sabitlerine böler (çift tırnak kaçışı parça sınırını bölmez)."""
    parcalar = [metin[i:i + CHUNK] for i in range(0, len(metin), CHUNK)] or ['']
    return ['"' + p.replace('"', '""') + '"' for p in parcalar]

def olcu(ad, parcalar_dax):
    govde = ' &\n'.join('\t\t\t' + p for p in parcalar_dax)
    return ("\tmeasure '%s' =\n%s\n\t\tdisplayFolder: %s\n\t\tlineageTag: %s\n\n" %
            (ad, govde, BOLUM, uuid.uuid5(NS, ad)))

def olcu_listesi(veri):
    L = []
    L.append(('HTML css', dax_lit(sayfalar.sade(sayfalar.oku('lib.css')))))
    L.append(('HTML lib', dax_lit(sayfalar.sade(sayfalar.oku('lib.js')))))
    for k in ('R', 'W', 'Wh', 'E', 'T'):
        L.append(('HTML veri ' + k, dax_lit(veri[k])))
    for kod, ad, js, parcalar in sayfalar.SAYFALAR:
        p = ['"<!doctype html><html lang=""tr""><head><meta charset=""utf-8""><meta name=""color-scheme"" content=""light only""><style>"', '[HTML css]',
             '"</style></head><body><div id=""app""></div><script>"']
        p += ['[HTML veri %s]' % x for x in parcalar] + ['[HTML lib]', '"</script><script>"']
        p += dax_lit(sayfalar.sade(sayfalar.oku(js))) + ['"</script></body></html>"']
        L.append(('HTML ' + kod, p))
    return L

ESKI = re.compile(r"^\tmeasure '?(HTML |Küre HTML|KPI p\d|Zemin p\d)")
def tmdl_yaz(yol, olculer):
    ham = open(yol, 'rb').read().decode('utf-8-sig').replace('\r\n', '\n')
    satirlar = ham.split('\n')
    cikti, atla = [], False
    for s in satirlar:
        if re.match(r'^\t(measure|column|partition)\b', s):
            atla = bool(ESKI.match(s))
        if not atla: cikti.append(s)
    metin = '\n'.join(cikti)
    yeni = ''.join(olcu(a, p) for a, p in olculer)
    i = metin.index('\tcolumn Dummy')
    metin = metin[:i] + yeni + metin[i:]
    metin = re.sub(r'\n{3,}', '\n\n', metin)
    open(yol, 'wb').write(metin.replace('\n', '\r\n').encode('utf-8'))

def lit(v): return {'expr': {'Literal': {'Value': v}}}
def renk(c): return {'solid': {'color': {'expr': {'Literal': {'Value': "'%s'" % c}}}}}
SCHEMA_V = 'https://developer.microsoft.com/json-schemas/fabric/item/report/definition/visualContainer/2.15.0/schema.json'
SCHEMA_P = 'https://developer.microsoft.com/json-schemas/fabric/item/report/definition/page/2.1.0/schema.json'
SCHEMA_PM = 'https://developer.microsoft.com/json-schemas/fabric/item/report/definition/pagesMetadata/1.1.0/schema.json'
KISA = {'p1_harita': ('Harita', 78), 'p2_profil': ('Ülke profili', 100), 'p3_park': ('Araç sayısı', 100),
        'p4_firsat': ('Fırsat skoru', 100), 'p5_sektor': ('Sektör', 76), 'p6_turkiye': ('Türkiye', 76), 'p7_yontem': ('Yöntem', 76)}

def html_gorsel(kod):
    return {'$schema': SCHEMA_V, 'name': 'html_' + kod,
            'position': {'x': 0, 'y': 0, 'z': 1, 'height': 720, 'width': 1280, 'tabOrder': 1},
            'visual': {'visualType': 'htmlContent443BE3AD55E043BF878BED274D3A6855',
                       'query': {'queryState': {'content': {'projections': [{'field': {'Measure': {'Expression': {'SourceRef': {'Entity': '_Olcu'}}, 'Property': 'HTML ' + kod}},
                                                                          'queryRef': '_Olcu.HTML ' + kod, 'nativeQueryRef': 'HTML ' + kod}]}}},
                       'objects': {'compatibility': [{'properties': {'legacyRendering': lit('false')}}]},
                       'visualContainerObjects': {'background': [{'properties': {'show': lit('false')}}],
                                                  'border': [{'properties': {'show': lit('false')}}],
                                                  'visualHeader': [{'properties': {'show': lit('false')}}]}}}

def nav_dugme(sayfa, hedef, x, w, aktif, z):
    ad, _ = KISA[hedef]
    fill = '#1F3A5F' if aktif else '#FFFFFF'
    font = '#FFFFFF' if aktif else '#5F5F5A'
    return {'$schema': SCHEMA_V, 'name': 'nav_%s_%s' % (sayfa, hedef),
            'position': {'x': x, 'y': 16, 'z': z, 'height': 30, 'width': w, 'tabOrder': z},
            'visual': {'visualType': 'actionButton',
                       'objects': {'icon': [{'properties': {'show': lit('false')}}],
                                   'text': [{'properties': {'show': lit('true')}},
                                            {'properties': {'text': lit("'%s'" % ad), 'fontColor': renk(font), 'fontSize': lit('10D'),
                                                            'bold': lit('true' if aktif else 'false'), 'horizontalAlignment': lit("'center'")},
                                             'selector': {'id': 'default'}}],
                                   'fill': [{'properties': {'show': lit('true')}},
                                            {'properties': {'fillColor': renk(fill), 'transparency': lit('0D')}, 'selector': {'id': 'default'}}],
                                   'outline': [{'properties': {'show': lit('true'), 'lineColor': renk('#CFD6DC'), 'weight': lit('1D')}}]},
                       'visualContainerObjects': {'visualLink': [{'properties': {'show': lit('true'), 'type': lit("'PageNavigation'"),
                                                                                  'navigationSection': lit("'%s'" % hedef)}}]}}}

def rapor_yaz(rapor_dir):
    pages = os.path.join(rapor_dir, 'definition', 'pages')
    if os.path.isdir(pages): shutil.rmtree(pages)
    os.makedirs(pages)
    kodlar = [s[0] for s in sayfalar.SAYFALAR]
    json.dump({'$schema': SCHEMA_PM, 'pageOrder': kodlar, 'activePageName': kodlar[0]},
              open(os.path.join(pages, 'pages.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    toplam = sum(KISA[k][1] for k in kodlar) + 6 * (len(kodlar) - 1)
    for kod, ad, js, parc in sayfalar.SAYFALAR:
        d = os.path.join(pages, kod); os.makedirs(os.path.join(d, 'visuals', 'html_' + kod))
        sayfa = {'$schema': SCHEMA_P, 'name': kod, 'displayName': ad, 'displayOption': 'FitToPage', 'height': 720, 'width': 1280,
                 'objects': {'background': [{'properties': {'color': renk('#E9EDF0'), 'transparency': lit('0D')}}]}}
        json.dump(sayfa, open(os.path.join(d, 'page.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
        json.dump(html_gorsel(kod), open(os.path.join(d, 'visuals', 'html_' + kod, 'visual.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
        x, z = 1280 - 24 - toplam, 5000
        for hedef in kodlar:
            w = KISA[hedef][1]
            v = nav_dugme(kod, hedef, x, w, hedef == kod, z)
            os.makedirs(os.path.join(d, 'visuals', v['name']))
            json.dump(v, open(os.path.join(d, 'visuals', v['name'], 'visual.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
            x += w + 6; z += 100

if __name__ == '__main__':
    veri = veri_html.veri_js(os.path.join(KOK, 'veri'))
    olculer = olcu_listesi(veri)
    sm = glob.glob(os.path.join(KOK, '*.SemanticModel'))[0]
    rp = glob.glob(os.path.join(KOK, '*.Report'))[0]
    tmdl_yaz(os.path.join(sm, 'definition', 'tables', '_Olcu.tmdl'), olculer)
    rapor_yaz(rp)
    print('tamam:', len(olculer), 'ölçü,', len(sayfalar.SAYFALAR), 'sayfa')
