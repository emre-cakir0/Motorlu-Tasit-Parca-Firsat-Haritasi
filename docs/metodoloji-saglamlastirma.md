# Metodoloji sağlamlaştırma notu

Amaç: Projeyi, ağır vasıta yedek parça işiyle uğraşan bir üreticinin (ör. SAMPA benzeri) pazar önceliklendirmesinde kullanabileceği, veri kalitesi savunulabilir bir karar aracına dönüştürmek.

Bu not, projedeki CSV'ler (`veri/`) ve ön çalışma dosyaları (`calisma_yeni_veri/`) üzerinde yapılan sınamalara dayanır. Tüm sayılar bu dosyalardan yeniden hesaplanmıştır.

---

## 1. Önce iki yanlış anlama düzeltmesi

**`ith_toplam` HS 8704'ün "kalanı" değildir.** `dunya_pazar.csv` içinde `ith_toplam` bir ülkenin *tüm mal ithalatıdır* (Almanya'da 1,55 trilyon $; 8708 payı %3,2 → 49,7 mlr $ / 1,55 trilyon $). `ith_8708` ve `ith_8704` ise bu toplamın birbirinden bağımsız iki alt kalemidir. Yani "8708 + 8704 + kalan" diye bir bölünme yok. Bu önemli çünkü OEM bayrağı (8708 payı > %4) bu toplam üzerinden hesaplanıyor (bkz. 2.1).

**İlk iki sayfa "tüm motorlu taşıt parçası" ölçer, ağır vasıta değil.** Bunu README zaten söylüyor; sorun, skorun yine de "fırsat" diye sunulması.

---

## 2. Üç gerilimin veriyle sınanmış teşhisi

### 2.1 Kapsam uyumsuzluğu (OEM kirliliği): doğru ve ciddi

- Mevcut `oem_olasi` bayrağı yalnızca 7 ülkeyi işaretliyor (ARG, CZE, HUN, MEX, MAR, ROU, SVK).
- Büyük montaj ekonomilerinin hiçbiri işaretli değil: ABD, Almanya, Çin, Fransa, Kanada, İspanya, Polonya, Japonya, Hindistan, Tayland, Brezilya. Neden: bu ülkelerin toplam ithalatı o kadar büyük ki 8708 payı %4'ün altında kalıyor. Pay kuralı büyük ekonomileri sistematik olarak kaçırır.
- Genel bilgiye dayanan 38 büyük üretici ülke listesiyle karşılaştırınca (liste benim derlemem, OICA ile doğrulanmalı) mevcut bayrak 7/38 yakalıyor. Dünya çekicilik skorunun ilk 20'sinin 13'ü üretici ekonomi (BRA, MAR, MEX, DEU, POL, CZE, USA, ROU, FRA, CAN, EGY, PRT, SWE).
- Alternatif sezgisel kural: `ith_8708 / ith_8704 > 1,5` 31/38 üreticiyi yakalıyor ama 19 yanlış alarm veriyor (Singapur, BAE, Hong Kong, Hollanda gibi transit/yeniden ihracat merkezleri). Tek başına yetmez, yalnızca doğrulama için kullanılabilir.
- Avrupa katmanında OEM kuklası var ve işe yarıyor (katsayı 1,88 → yaklaşık 6,5 kat), ama tanımı **binek** üretimine (≥50 bin) dayanıyor. Ağır vasıta parçası için doğru olan **ağır vasıta üretimi**. Hollanda (ağır vasıta montajı olan bir ülke) binek üretimi düşük olduğu için "OEM değil" görünüyor; bu tür ülkeleri üretim verisiyle kontrol etmek gerekir (varsayım, doğrulanmadı).

### 2.2 "10+ yaş" modelde yok: eleştiri kısmen yanlış, kavramsal sorun gerçek

Beklenen ihracat regresyonunu yeniden kurdum (36 ülke, log-log; mevcut modelle korelasyon 0,9998):

| Model | R² | düz. R² |
|---|---|---|
| log(filo) + OEM (mevcut) | 0,849 | 0,840 |
| + 10+ yaş payı | 0,852 | 0,838 |

Yaş payının katsayısı **anlamsız ve işareti ters** (t = −0,8). OEM olmayan 21 ülkede de aynı (t = −0,5). `log(filo × yaş payı)` kullanmak daha da kötü (R² 0,757, 28 ülke alt örneğinde). Kamyon tkm (Eurostat) eklemek de kazandırmıyor (D modeli düz. R² 0,808 vs mevcut 0,805).

Yorum: Türkiye'nin *mevcut* ihracatı, araç yaşından çok ticaret rejimi, mesafe ve yerleşik tedarik ilişkilerinden belirleniyor. Yaşı regresyona zorlamak istatistiksel kazanç getirmiyor.

Gerçek sorun şu: iki katman farklı soruyu cevaplıyor ama aynı "hedef köşesi" matrisinde birleşiyor.
- **Skor** = "pazar ne kadar çekici (talep)?"
- **Boşluk** = "Türkiye ölçeğine göre ne kadar az satıyor (erişim)?"

Bunlar bilinçli olarak iki eksen olarak okunmalı; regresyona yaş koymak bu ayrımı bulanıklaştırır. Regresyonu iyileştirmenin işe yarayan yolu coğrafya/rejim değişkenleri:

| Model (n = 37) | R² | düz. R² | LOO-RMSE (log) |
|---|---|---|---|
| filo + OEM (mevcut) | 0,844 | 0,835 | 1,039 |
| + AB üyeliği + Balkan/Doğu Avrupa yakınlığı | 0,888 | 0,874 | 0,943 |

(AB ve Balkan/Doğu kuklalarını bu analiz için ben tanımladım; liste doğrulanmalı. n küçük olduğu için kesin kanıt değil.)

**Daha önemli bulgu, belirsizlik:** log(gerçek/beklenen) standart sapması 0,97, yani tek standart sapma bandı yaklaşık **2,6 kat**. En büyük altı boşluğun (İtalya 0,47, Polonya 0,48, İspanya 0,67, Portekiz 0,41, Macaristan 0,70, Avusturya 0,44 oranları) hiçbiri bu bandın dışında değil. Yani boşluk sıralaması, gürültüden istatistiksel olarak ayrılamıyor. Bunu "fırsat kanıtı" değil "inceleme sırası" olarak sunmak gerekir. (README zaten "kaba vekil" diyor; bandı görünür kılmak bir adım ileri götürür.)

### 2.3 Dünya ve Avrupa arasındaki kopukluk: gerçek, çözümü hikâye + veri

Yeni çalışma verisi (`calisma_yeni_veri/`) bu boşluğu kapatmak için doğru yönde ama şu an eksik:

| Dosya | Durum |
|---|---|
| `comtrade_agir_vasita_170.csv` | Adına rağmen **70/170 ülke**; alfabetik olarak ARG…SLV'de kesilmiş (çekim yarıda kalmış). Yalnızca 2024. Avrupa'nın 40 ülkesinden 19'u var (ESP, POL, ROU, NLD, SWE… yok). |
| `comtrade_401120_avrupa.csv` | **Boş** (3 bayt). |
| `eurostat_tkm.csv` | 31 ülke; 2024 için 30 (MDA, BIH, ALB, XKX, MLT, GBR, ISL, LIE, GEO, SRB yok). |

Ağır vasıta ithalatı (HS 8704.22 + 8704.23 + 8704.32) filo büyüklüğüyle log-log korelasyonu 0,81 (n = 18), yani anlamlı bir küresel vekil. Ama dikkat: HS 8708 aynı örnekte 0,85, OEM olmayan 11 ülkede ise 8708 (0,83) ağır vasıta ithalatından (0,62) **daha iyi**. Çıkarım: ağır vasıta ithalatı "yeni araç akışı" (filo büyümesi/yenileme) sinyali, yaş sinyali değil; 8708'in yerine geçmez, onu tamamlar. Ve OEM olmayan pazarlarda 8708 zaten aftermarket'a daha yakın bir göstergedir. Bu, "pazarı önce OEM / yenileme diye ayır" ilkesini destekler.

---

## 3. Önerilen mimari: dört kapılı karar hunisi

Tek bir skor yerine sıralı kapılar. Her sayfa bir kapıya karşılık gelir; hikâye "170 ülkeden kısa listeye" diye akar ve kopukluk ortadan kalkar.

**Kapı 0: Pazar tipi (tüm 170 ülke).** Ülkeyi "montaj/OEM ağırlıklı" veya "yenileme pazarı" diye ayır. OEM pazarlar skor dışı, ayrı bir listede. Girdi: OICA binek + ticari araç üretimi (ağır vasıta üretimi ayrı), doğrulama için 8708/8704 oranı. Mevcut %4 pay kuralı kaldırılır.

**Kapı 1: Talep (ağır vasıta özelinde).**
- Avrupa (40): eskimiş filo sayısı (filo × 10+ pay), kullanım yoğunluğu (tkm / araç), filo büyümesi.
- Dünya (170): HS 8704.22/.23/.32 + 8701.20 (çekici) ithalatı ve 4011.20 (kamyon/otobüs lastiği) ithalatı. 4011.20 ağır vasıtaya özgü, aşınmaya bağlı bir göstergedir ve OEM kirliliği düşüktür.
- Her pazara veri güven sınıfı: A (Eurostat yaş + tkm), B (ACEA), C (yaş/kullanım yok).

**Kapı 2: Erişim (Türkiye'nin konumu).** Beklenen ihracat modeli ölçek + OEM + ticaret rejimi/coğrafya ile; çıktı nokta tahmini değil **bantlı oran**. Boşluk yalnızca bandın dışındaysa "belirgin" etiketlenir; aksi halde "gözlem listesi".

**Kapı 3: Ürün uyumu (şirkete özgü).** HS 8708 alt kodları (HS6) ile şirketin ürün hattı eşleştirilir; ağır vasıta ağırlıklı alt kodlar (fren, debriyaj, aks, süspansiyon vb.) ayrı izlenir. Bu kapı kamuya açık veriyle tamamlanır, kesin eşleştirme için şirketin kendi satış verisi şart.

**Çıktı:** pazar başına Öncelik A/B/C + güven etiketi + "neden" (hangi kapıdan geçti). Karar kaybolan değil, izlenebilir olur.

---

## 4. Yapılacaklar (öncelik sırasıyla)

1. **Çekimi tamamla (düşük efor, yüksek getiri).** `comtrade_agir_vasita_170.csv`'yi S→Z ülkeleri için bitir, 2023–2025 ekle; `401120` için Avrupa + dünya çek. Önce satır/ülke sayısını doğrula (170 beklenir).
2. **OEM bayrağını değiştir.** OICA üretim verisini ekle (binek + ticari ayrı); `oem_olasi` ve Avrupa `oem_uretim_ulkesi` tanımını buna bağla. Avrupa için eşiği ağır vasıta üretimine uyarla.
3. **Skor ve boşluğu ayrı eksenler olarak sun**, boşluğa bant ekle (log-oran ± 1σ ≈ ×/÷ 2,6). "Hedef köşesi"ni yalnızca bandın dışındaki pazarlarla sınırla.
4. **Regresyona rejim/coğrafya ekle** (AB üyeliği, mesafe veya Balkan/Doğu yakınlığı) ve LOO hatasını raporla. Yaş/tkm eklemeyi gerekçesiyle belgele ("denendi, katkı yok").
5. **Sayfa 1–2'ye kapsam rozeti ekle:** "Tüm motorlu taşıtlar, OEM dahil (HS 8708)" ve Sayfa 3–5'e "Yalnızca Avrupa ağır vasıta". Geçişi "Küresel tarama → Avrupa derin analiz" olarak adlandır.
6. **HS6 kırılımı:** TÜİK ve Comtrade'den 8708 alt kodlarını çek; Kapı 3 için ürün uyumu tablosu.
7. **Veri kalitesi sayfası:** ülke başına kaynak (Eurostat/ACEA/yok), kapsam, güven sınıfı.

## 5. Dürüst sınırlar

- Üretici ülke listesi (2.1) genel bilgiye dayanıyor; OICA ile doğrulanmadan sonuç olarak kullanılmamalı.
- Regresyon örneği küçük (n = 28–37); sonuçlar yönü gösterir, kesin parametre değildir.
- Kamuya açık veri, bir şirketin gerçek satış, fiyat ve kanal bilgisini yerine koyamaz; araç **ön eleme** içindir. Karar öncesi şirket içi veriyle doğrulama şart.
- HS 8708 içindeki ağır vasıta payı hâlâ bilinmiyor; HS6 kırılımı bunu kısmen çözer, tam çözmez.
