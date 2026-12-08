# Ağır Ticari Araç Yedek Parça Fırsat Haritası (Power BI)

**Kamuya açık verilerle, Avrupa'da ağır vasıta (kamyon ve çekici) filosunun büyük ve yaşlı olduğu pazarları, dünya motorlu taşıt parça ithalatıyla yan yana okuyan Power BI portföy projesi.**

> Avrupa'da ağır vasıta filosu nerede büyük ve yaşlı; motorlu taşıt parça ticareti nerede güçlü ve Türkiye bu pazarlarda nerede duruyor?

Hiçbir şirkete özel veri, ad veya logo kullanılmaz; çalışma sektör pazar analizidir.

> **Kapsam uyarısı.** Rapor ağır ticari araç yedek parça satışını doğrudan ölçmez. Talep sinyali ağır vasıta filosundan (yalnızca Avrupa) gelir; ticaret rakamları ise tüm motorlu taşıtların parçasından (HS 8708, binek dahil) gelir. Ayrıntı `docs/veri-kaynaklari.md` içinde.

## Sayfalar

Rapor yedi sayfadan oluşur; her sayfa 1280×720'ye kaydırmasız sığar. Görüntüler Power BI Desktop'tan alınmıştır.

**1. Harita.** Dönen 3B küre veya düz harita; toplam ithalat, parça ithalatı, fırsat skoru ve Türkiye'nin payı katmanları, bölge filtresi, seçili ülke kartı.

![Harita](docs/ekran/harita.png)

![Harita, ülke ipucu](docs/ekran/harita-ipucu.png)

**2. Ülke profili.** Seçilen ülkenin parça ithalatı, tedarikçileri, ağır araç sayısı çizgisi, yaş yapısı ve fırsat skoru; Türkiye'nin o ülkedeki payı.

![Ülke profili](docs/ekran/ulke-profili.png)

**3. Araç sayısı ve yaş.** Avrupa'da ağır araç sayısı, yaş yapısı ve zaman içindeki değişim.

![Araç sayısı ve yaş](docs/ekran/arac-sayisi-ve-yas.png)

**4. Fırsat skoru.** Ağırlıkları kaydırıcılarla değiştirilebilen sıralama ve büyüklük × eskime dörtlüsü.

![Fırsat skoru](docs/ekran/firsat-skoru.png)

**5. Sektör analizi.** Dünya parça ithalatı, en büyük pazarlar, bölgeler, tedarikçiler, parça payı ve büyüme.

![Sektör analizi](docs/ekran/sektor-analizi.png)

**6. Türkiye.** Parça ihracatı (TÜİK), ihracat pazarları ve bölgeleri, parça grupları, Türkiye'nin tedarikçileri, Türkiye payının yüksek olduğu ve büyük pazara rağmen düşük kaldığı ülkeler.

![Türkiye](docs/ekran/turkiye.png)

**7. Yöntem.** Hangi veri neyi ölçer, veri yılları, skor kapsamı, kaynaklar ve sınırlar.

![Yöntem](docs/ekran/yontem.png)

## Bu sürüm (v2) ne farklı?

Rapor sayfaları Power BI'ın yerel görsellerinden değil, **HTML Content** özel görseliyle çizilen HTML sayfalarından oluşur. Her sayfa tek bir tam sayfa HTML görseli ve üstte yedi gezinme düğmesidir. Tasarım: sade lacivert palet, atmosfer ışıltılı dönen küre. Sunumda akıcılık için her sayfa 1280×720'ye kaydırmasız sığar; yoğun sayfalar sekmelerle bölünmüştür.

| # | Sayfa | İçerik |
|---|---|---|
| 1 | Harita | Dönen büyük 3B küre (ızgara, ışıltı, en büyük üç pazar için nabız işaretleri) ve düz harita; toplam ithalat, parça ithalatı, fırsat skoru ve Türkiye'nin payı katmanları; Türkiye varsayılan seçili; bölge filtresi; seçili ülke kartı |
| 2 | Ülke profili | Açılır listeden ülke seçimi, tedarikçi listesi, filo çizgisi, yaş yapısı, fırsat skoru; her ülke için Türkiye'nin payı, Türkiye için ihracat pazarları |
| 3 | Araç sayısı ve yaş | Büyüklük, yaş yapısı ve zaman sekmeleri; yükselenler ve düşenler |
| 4 | Fırsat skoru | Sekmeler: Sıralama ve dağılım (ağırlık kaydırıcıları 40/40/20, ilk 15, büyüklük × eskime dörtlüsü), Nasıl okunur, Tüm sıralama |
| 5 | Sektör analizi | Dünya parça ithalatı, en büyük pazarlar, bölgeler, tedarikçiler, parça payı ve büyüme |
| 6 | Türkiye | Parça ihracatı (TÜİK, HS 8708, 2025), ihracat pazarları ve bölgeler, parça grupları, Türkiye'nin ithalat tedarikçileri, Türkiye payının yüksek olduğu pazarlar, büyük ama Türkiye payı düşük pazarlar, ağır araç sayısı (kamyon + çekici, TÜİK) |
| 7 | Yöntem | Hangi veri neyi ölçer, veri yılları, skor kapsamı, kaynaklar, sınırlar |

Türkiye bu sürümde hem ülke (ithalat, tedarikçiler) hem ihracatçı olarak sayfalarda yer alır. İhracat TÜİK ülke bazlı verisinden (`veri/tr_ihracat.csv`), Türkiye'nin pazar payı Comtrade'de ithalatçıların bildirdiği değerlerden gelir; iki kaynak birebir tutmaz ve sayfalarda ayrı etiketlenir. Türkiye için yaş yapısı ve fırsat skoru verisi yoktur; ağır araç sayısı (`veri/tr_filo.csv`, kamyon + çekici) TÜİK Taşıt-Kilometre İstatistikleri 2025'ten alınmıştır ve Avrupa verisiyle birebir karşılaştırılamaz. HS 87 (tüm taşıtlar) içeriği sayfalarda yoktur.

## Hangi veri neyi ölçer?

| Veri | Kapsam | Araç sınıfı |
|---|---|---|
| Araç sayısı ve yaşı (Eurostat, ACEA) | Yalnızca Avrupa (40 ülke) | **Ağır vasıta**: kamyon (>3,5 t) + çekici |
| Dünya ithalatı (Comtrade, HS 8708) | 169 ülke | **Tüm motorlu taşıtlar**, OEM (araç üretim) akışları dahil |

Değerler 2025'tir; ülkenin 2025 verisi yoksa en son yıl değeri kullanılır ve sayfada yıl işaretlenir (Yöntem sayfasında yıl listeleri vardır).

## Fırsat skoru

Avrupa için araç sayısı (log), 10+ yaş payı ve araç sayısı büyümesinin yüzdelik sıra karışımıdır. Varsayılan ağırlıklar 40 / 40 / 20'dir; Fırsat skoru sayfasındaki kaydırıcılarla değişir. Skor **sezgisel bir ön eleme göstergesidir**: pazarları birbirine göre sıralar, satış veya talep tahmini vermez. Ağırlıklar ve eşikler bu çalışmada belirlenmiş varsayımlardır.

Dayanıklılık kontrolü (ağırlıkların 10'ar puanlık adımlarla 33 kombinasyonda denenmesi, ayrıntı `docs/metodoloji-saglamlastirma.md`): ilk 10 listesindeki ülkelerden dördü (Romanya, Finlandiya, Makedonya, Moldova) kombinasyonların en az %85'inde ilk 10'da kalır; ortancada ilk 10 varsayılanla 7 ülke ortaktır. Yani liste ağırlıklara duyarlıdır ve "kesin ilk 10" değil, "öncelikle incelenecek pazarlar" diye okunmalıdır.

## Çalıştırma

Gerekenler: Power BI Desktop (Windows) ve internet bağlantısı.

1. Önizleme özelliklerini aç: Dosya → Seçenekler → Önizleme özellikleri → *Power BI Project (.pbip) kayıt seçeneği*, *Anlamsal modeli TMDL biçiminde depola*, *Raporları gelişmiş meta veri (PBIR) biçiminde depola*. Power BI Desktop'ı yeniden başlat.
2. `MotorluTasit_Parca_Ticareti_Firsat_Haritasi.pbip` dosyasını aç.
3. Üstte "Refresh now" veya "tablolar eksik" uyarısı çıkabilir; HTML sayfaları bu tablolara bağlı olmadığı için görüntüyü etkilemez.
4. Sayfalar arasında üstteki düğmeleri (düzenleme modunda Ctrl + tık) veya alttaki sekmeleri kullan.

HTML Content görseli AppSource'tan gelen bir özel görseldir; ilk açılışta kurulması istenebilir.

### Bilinen sınırlar

- **İnternet gerekir.** Harita sınırları açılışta CDN'den (unpkg, yedek olarak jsdelivr) yüklenir; çevrimdışı çalışmaz.
- **Sayfalar arası seçim yok.** HTML Content görseli çapraz filtreleme yapmaz. Ülke seçimi Harita sayfasında yan kartta, Ülke profili sayfasında kendi açılır listesindedir.
- **Veri anlık kopyadır.** Sayfalardaki rakamlar `veri/` klasöründeki CSV dosyalarından üretilip DAX ölçülerinin içine gömülür. CSV değişirse sayfalar yeniden üretilmelidir (aşağıda).
- **Koyu tema.** Power BI'ın koyu temasında tarayıcının otomatik renk dönüşümünü önlemek için sayfalara "yalnızca açık" renk şeması eklenmiştir.
- Power BI Service'te HTML Content görseli kurum politikasıyla engellenebilir.

## Sayfaları yeniden üretme

HTML sayfaları `araclar/` altındaki betiklerle üretilir (Python 3, ek paket gerekmez). Depo kökünden:

```
python araclar\uret_pbip.py
```

Betik `veri/` içindeki CSV dosyalarını okur, `araclar/sablon/` içindeki şablonlardan HTML üretir, bunları `_Olcu.tmdl` içine `HTML ...` ölçüleri olarak yazar ve rapor sayfalarını yeniden oluşturur. Çalıştırmadan önce Power BI Desktop'ı kapat. Ayrıntı: `araclar/README.md`.

## Depo yapısı

```
MotorluTasit_Parca_Ticareti_Firsat_Haritasi.pbip             proje girişi
MotorluTasit_Parca_Ticareti_Firsat_Haritasi.SemanticModel/   veri modeli (TMDL)
MotorluTasit_Parca_Ticareti_Firsat_Haritasi.Report/          rapor (PBIR, 7 sayfa)
araclar/    sayfa üretim betikleri ve HTML/JS şablonları
veri/       işlenmiş CSV dosyaları
docs/       veri kaynakları, metodoloji notları ve ekran görüntüleri
```

## Veri kaynakları

BM Comtrade (HS 8708), Eurostat (ağır araç sayısı ve yaşı), ACEA (yaş payı, bazı ülkeler), dünya haritası sınırları: amCharts geodata (Natural Earth). Ayrıntı ve yıllar: `docs/veri-kaynaklari.md`.

