# Motorlu Taşıt Parça Fırsat Haritası

**Kamuya açık verilerle, Avrupa'da ağır vasıta (kamyon ve çekici) filosunun büyük ve yaşlı olduğu pazarları, dünya motorlu taşıt parça ithalatı ve Türkiye'nin parça ihracatıyla yan yana okuyan bir Power BI portföy projesi.**

> Parça ticareti nerede güçlü, araç filosu nerede büyük ve yaşlı; Türkiye bu pazarlarda nerede duruyor?

Hiçbir şirkete özel veri, ad veya logo kullanılmaz; çalışma bir sektör pazar analizidir.

> **Kapsam uyarısı.** Filo sinyali yalnızca Avrupa'nın ağır vasıta (kamyon + çekici) verisinden gelir. Ticaret rakamları ise tüm motorlu taşıtların parçasını (HS 8708, binek dahil) kapsar; ağır araç parçası satışını doğrudan ölçmez. Ayrıntı `docs/veri-kaynaklari.md` içinde.

## Sayfalar

Rapor yedi sayfadan oluşur.

**1. Harita.** Dönen 3B küre veya düz harita; toplam ithalat, parça ithalatı, fırsat skoru ve Türkiye'nin payı katmanları, bölge filtresi, seçili ülke kartı.

![Harita](docs/ekran/harita.png)

![Harita, ülke ipucu](docs/ekran/harita-ipucu.png)

**2. Ülke profili.** Seçilen ülkenin parça ithalatı, tedarikçileri, ağır araç sayısı, yaş yapısı ve fırsat skoru; Türkiye'nin o ülkedeki payı.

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

## Hangi veri neyi ölçer?

| Veri | Kapsam | Araç sınıfı |
|---|---|---|
| Araç sayısı ve yaşı (Eurostat, ACEA) | Yalnızca Avrupa (40 ülke) | **Ağır vasıta**: kamyon (>3,5 t) + çekici |
| Dünya ithalatı (Comtrade, HS 8708) | 169 ülke | **Tüm motorlu taşıtlar**, OEM (araç üretim) akışları dahil |
| Türkiye parça ihracatı (TÜİK) | Ülke bazlı | HS 8708 |

Değerler 2025'tir; bir ülkenin 2025 verisi yoksa en son yıl değeri kullanılır ve sayfada yıl işaretlenir. Türkiye'nin ihracatı TÜİK'ten, Türkiye'nin pazar payı Comtrade'de ithalatçıların bildirdiği değerlerden gelir; iki kaynak birebir tutmaz ve sayfalarda ayrı etiketlenir.

## Fırsat skoru

Avrupa için araç sayısı (log), 10+ yaş payı ve araç sayısı büyümesinin yüzdelik sıra karışımıdır. Varsayılan ağırlıklar 40 / 40 / 20'dir ve Fırsat skoru sayfasındaki kaydırıcılarla değişir. Skor **sezgisel bir ön eleme göstergesidir**: pazarları birbirine göre sıralar, satış veya talep tahmini vermez.

Dayanıklılık kontrolünde (ağırlıkların 10'ar puanlık adımlarla 33 kombinasyonda denenmesi, ayrıntı `docs/metodoloji-saglamlastirma.md`) ilk 10 listesi ağırlıklara duyarlı çıktı: Romanya, Finlandiya, Makedonya ve Moldova kombinasyonların en az %85'inde ilk 10'da kalıyor, ortancada ilk 10 varsayılanla 7 ülke ortak. Liste "kesin ilk 10" olarak değil, "öncelikle incelenecek pazarlar" olarak okunmalıdır.

## Çalıştırma

Gerekenler: Power BI Desktop (Windows) ve internet bağlantısı.

1. Önizleme özelliklerini aç: Dosya → Seçenekler → Önizleme özellikleri → *Power BI Project (.pbip) kayıt seçeneği*, *Anlamsal modeli TMDL biçiminde depola*, *Raporları gelişmiş meta veri (PBIR) biçiminde depola*. Power BI Desktop'ı yeniden başlat.
2. `MotorluTasit_Parca_Ticareti_Firsat_Haritasi.pbip` dosyasını aç.
3. Üstte "Refresh now" veya "tablolar eksik" uyarısı çıkabilir; sayfalar bu tablolara bağlı olmadığı için görüntüyü etkilemez.
4. Sayfalar arasında üstteki düğmeleri (düzenleme modunda Ctrl + tık) veya alttaki sekmeleri kullan.

Sayfalar Power BI'ın **HTML Content** özel görseliyle çizilir; ilk açılışta AppSource'tan kurulması istenebilir.

### Bilinen sınırlar

- **İnternet gerekir.** Harita sınırları açılışta CDN'den yüklenir; çevrimdışı çalışmaz.
- **Sayfalar arası seçim yok.** Bu görsel çapraz filtreleme yapmaz. Ülke seçimi Harita sayfasında yan kartta, Ülke profili sayfasında kendi açılır listesindedir.
- **Veri anlık kopyadır.** Rakamlar `veri/` içindeki CSV dosyalarından üretilip DAX ölçülerinin içine gömülür. CSV değişirse sayfalar yeniden üretilmelidir (aşağıda).
- Türkiye için yaş yapısı ve fırsat skoru verisi yoktur; Türkiye'nin ağır araç sayısı (TÜİK, kamyon + çekici) Avrupa verisiyle birebir karşılaştırılamaz.
- Power BI Service'te HTML Content görseli kurum politikasıyla engellenebilir.

## Sayfaları yeniden üretme

Sayfalar `araclar/` altındaki betiklerle üretilir (Python 3, ek paket gerekmez). Depo kökünden:

```
python araclar\uret_pbip.py
```

Betik `veri/` içindeki CSV dosyalarını okur, `araclar/sablon/` içindeki şablonlardan sayfaları üretir ve `_Olcu.tmdl` ile rapor sayfalarını yeniden oluşturur. Çalıştırmadan önce Power BI Desktop'ı kapat. Ayrıntı: `araclar/README.md`.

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

BM Comtrade (HS 8708), Eurostat (ağır araç sayısı ve yaşı), ACEA (yaş payı, bazı ülkeler), TÜİK (Türkiye ihracatı ve ağır araç sayısı), dünya haritası sınırları: amCharts geodata (Natural Earth). Ayrıntı ve yıllar: `docs/veri-kaynaklari.md`.

## Lisans

Kod ve belgeler MIT lisanslıdır (`LICENSE`). Veriler kendi kaynaklarının kullanım koşullarına tabidir.
