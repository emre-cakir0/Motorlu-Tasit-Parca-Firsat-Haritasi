# araclar: HTML sayfa üretimi

Power BI raporundaki yedi sayfanın HTML içeriğini ve rapor yapısını üretir.

```
python araclar\uret_pbip.py      (depo kökünden)
```

| Dosya | Görev |
|---|---|
| `veri_html.py` | `veri/` CSV dosyalarını okur, kompakt JSON dizilerine çevirir (bölgeler, ortak adlar, dünya ithalat satırları, Avrupa filo satırları, Türkiye ihracatı ve ağır araç sayısı). Türkiye dahildir. |
| `sayfalar.py` | Sayfa listesi, hangi sayfanın hangi veri bloklarını kullandığı, HTML birleştirme. |
| `uret_pbip.py` | Ana betik: DAX ölçülerini (`HTML css`, `HTML lib`, `HTML veri ...`, `HTML p1_harita` … `HTML p7_yontem`) `_Olcu.tmdl` içine yazar ve `.Report/definition/pages` altındaki sayfaları, tam sayfa HTML görselini ve gezinme düğmelerini yeniden oluşturur. |
| `sablon/lib.css`, `sablon/lib.js` | Ortak stil ve yardımcılar (grafikler, harita projeksiyonu, fırsat skoru hesabı). |
| `sablon/p1_harita.js` … `p7_yontem.js` | Sayfa başına arayüz kodu. |

Notlar:

- TMDL dosyası BOM'suz UTF-8 yazılır (Power BI BOM'u reddeder).
- DAX metin sabitleri 20.000 karakterlik parçalara bölünür ve `&` ile birleştirilir.
- Önceki `HTML ...` ölçüleri her çalıştırmada silinip yeniden yazılır; diğer ölçülere dokunulmaz.
- Betiği çalıştırmadan önce Power BI Desktop'ı kapat; sonra projeyi yeniden aç.
