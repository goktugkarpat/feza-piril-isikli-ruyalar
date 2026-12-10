# Babaannemin Mutfağı — Bölüm 16 uygulama sözleşmesi (uzun sürüm, 10 Aralık 2026)

Bu belge Bölüm 16'yı uzatan bütün ajanların TEK kaynağıdır. Kazanan tasarım "Minicik Feza'nın Kahvaltı Yolu"dur (hakem kararı), öteki iki tasarımdan seçilen fikirler eklenmiştir. Belirsiz bir nokta kalırsa bu belge geçerlidir; değiştirmek yalnız KOORD'un işidir (değişikliği §17'deki günlüğe yazar).
B15 (Yün Ülkesi) cilası ayrı bir sözleşmeyle aynı anda yapılır. Ortak dosya kuralları §11'dedir.

---

## 0. Ebeveynin isteği (aynen)
"feza-piril-isikli-ruyalar'da babannenin mutfağı çok kısa, orayı ciddi şekilde uzatalım ve sadece de bir şey yemek yapma vs olmasın... yine biraz platform da olsun oraya gelmeden ya da işte sen nasıl yaratıcı düşünürsen... buna ek olarak yünlü babanne oyununu da elden geçirelim, daha güzel görünsün, animasyonlar daha iyi olsun ve yün, pamuk ve yumak hissi çok güzel verilsin... ayrıca mini oyunlara da eğlence kat..."

Bu sözleşmenin karşılığı:
- Bölüm bugün 88 sütun, yaklaşık 12 sn yürüyüş ve 1–1,5 dk oynanış. Yeni hâli **634 sütun**, tipik oynanış **yaklaşık 8 dk**.
- Mutfağa gelmeden önce platformlu bir yolculuk var: bahçe, kümes, balkon, kiler, salon. Mutfağın içine de kısa bir platform bölümü ("canlanan mutfak") eklenir.
- Yemek yapma bütünün yalnız yaklaşık %25'i olur. Mevcut üç tezgâh korunur ve eğlencesi artırılır.
- B15'in görsel ve animasyon cilası bu belgenin konusu değildir. Burada yalnız B15 karakterlerini B16'da nasıl kullandığımız tanımlanır.

## 1. Hikâye (kısa)
Sabah rüyası. Babaanne kahvaltı hazırlayacak ve Feza'ya resimli bir tarif kartı gösteriyor: maydanoz, domates, yumurta, un. Yazı yok, yalnız resim. Pırıl pırıltısını serpiyor ve dördü birden (Feza, Babaanne, Bilbo, Pırıl) minicik oluyor. Ekranda karakterlerin boyu DEĞİŞMEZ, çevreleri büyür.
- Bahçe bir ormana döner: saksılar basamak, maydanoz sapları ağaç, domates sırığı kule, kabaklar davul olur. Üçü birlikte dev bir havucu çeker.
- Kümeste Pıtpıt tavuğun yumurtalarından biri çatlar ve içinden başında kabuktan şapkayla bir civciv çıkar. Asıl yumurta oluktan Babaanne'nin sepetine yuvarlanır.
- Balkonda çamaşır ipi teleferik olur: Babaanne yastık kılıfında, Feza çizgili çorapta, Bilbo küçük bir çorapta kayar. Feza yolda örgü patikleri kapar.
- Kiler kavanozlardan bir kule gibidir. Terazi bir mancınık olur ve un kesesi Babaanne'nin kucağında "pof" diye patlar. Kavanoz kapakları nota çalar.
- Salonda Bilbo bir yumağı kapıp kaçar. Babaanne ona hızlıca bir bere örer. Babaanne Feza'ya yeşil önlüğünü verir.
- Mutfak kapısında Pırıl "büyüyelim" der. Mutfakta eşyalar uyanır, tencere kapakları zıplatır. Toplanan malzemeler köfteye, pişiye ve sofraya girer.
- En sonda terastaki yastıklı köşede hep birlikte kahvaltı edilir.

---

## 2. Altın kurallar (her ajan, her satırda)
1. **Akış kesilmez.** Perde, panel, `miniKapi` ve ışınlanma YOK. Feza'yı yalnız şu kısa anlar devralır (`P.ucus`), hepsi dokunuşa tepki verir ve kendiliğinden ilerler: havuç (≤ 9 sn), teleferik (≈ 12 sn), kaşık kaydırağı (1,8 sn), final (≈ 18 sn). Önlük, büyüme ve malzeme uçuşları Feza yürürken olur.
2. **Kaybetme yok, çukur yok.** Her sütunun altı en geç satır 18'de (y720) katıdır. `P.y > ROWS*T+60` hiçbir zaman olmaz. `BOLUM.gollar` boştur. `omDusus`, su sesi ve mavi damla hiç tetiklenmez. En büyük düşüş 280 birimdir (s11 → s18) ve inişte yumuşak bir "pof" çıkar.
3. **Platform adaleti** (§3 ölçüleriyle). Ana yolda yalnız +1 satırlık katı basamak vardır ve boşluk yoktur. 2 satır ve üstü yükseklik isteğe bağlı üst yoldadır. Malzemeler ve ödüller üst yolda durur. Her malzemenin ekranda görünen bir yedeği vardır.
4. **Karakter sırası** (B15 kuralı, B16'da da bağlayıcı). Soldan sağa **Babaanne → Feza → Bilbo** hiç değişmez ve kimse kimsenin içinden geçmez. Feza–Babaanne ≥ 85 birim, Feza–Bilbo ≥ 75 birim. Feza geri yürürse Babaanne gerçek bir dönüşle (`don`/`yonEski`) dönüp önünden çekilir. Bilbo hep sağda kalır. Pırıl kimsenin yüzünün ya da yemeğin üstünde durmaz. Kimse zıplama düğmesinin altında kalmaz. Nesneler (domates, yumak, bere, önlük) karakterlerin ÜSTÜNDEN yay çizerek uçabilir.
5. **8 sn kuralı.** Ana yol boyunca dokunulabilir ya da kendiliğinden tepki veren bir şey en çok 40 sütunda bir (≈ 6,5 sn) bulunur. Her bölüm kendi tepki noktalarını §5'teki listede tutar.
6. **Babaanne konuşmaz.** Yüzü, elleri ve sepetiyle anlatır. Talimatları Pırıl verir. Övgü ara sıra ve çeşitlidir (`MUTFAK16.ovgu()`); "her işte Aferin" yok.
7. **Korkutucu hiçbir şey yok.** Böcek (arı, kelebek, uğur böceği, solucan) yok, kedi ve fare yok. Ateş ve bıçak görünmez, buhar pamuk gibidir. Hayvan sesleri kısık ve sevimlidir (tavuk = yumuşak tahta tıkırtısı). Yüzü olan eşyalar iri gözlü ve pembe yanaklıdır. Hiçbir yerde yazı yok: tarif kartı, kavanozlar ve tabaklar yalnız resimlidir.
8. **Yürüme parmağını yutma.** Bir dokunuşu yalnız sürüklenen ya da tutulan küçük bir nesne (tezgâh kâsesi, oklava, tepsi, kalıp, katık) yutabilir (`true`). Süsler, karakterler, malzemeler ve zıplatıcılar tepki verir ve `false` döndürür; Feza yürümeye devam eder.
9. **iPad'de 60 fps.** Karede gradyan, `shadowBlur` ve `new` yok. Çizimler önbellek tuvallerinden yapılır. Kamera ±400 dışındaki şey çizilmez. Durak başına karede en çok ≈ 1,2 ms iş. Bir olayda en çok 12 parçacık. Zamanlama oyun saatiyle yapılır, `setTimeout` kullanılmaz (§12.3).
10. **Okunur kod.** Klasik script, `'use strict'`, IIFE, ES module yok, file:// ile çalışır. Dosya başında Türkçe açıklama ve `SES16` listesi bulunur. Sabitler dosya başında adlandırılır, sihirli sayı yazılmaz. Yorumlar Türkçedir. Hiçbir dosya ~1000 satırı geçmez.
11. **Yalnız B16'da çalışır.** Her yeni dosyanın ilk satırı `if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 16 || !window.MUTFAK16) return;` (IIFE içinde) olur. `mutfak-sahne16.js` her bölümde yüklendiği için B16'ya özgü işleri tembel ve korumalıdır. Ortak dosyalardaki her ekleme `BOLUM_NO === 16` koşuluyla sarılır. Diğer bölümler bozulmaz (B1 ve B15 duman testi §15.6).
12. **Kayıt ve raf değişmez.** Rafta adı "Babaannemin Mutfağı" kalır. `?bolum=16` aynı yere açılır. `fezaIsikTamam` ve `fezaIsikSon` aynı biçimde yazılır. `MutfakResim16.kavanoz/ikon/canli/sabah/hediye` imzaları değişmez.

---

## 3. Ölçüler ve fizik (motor değerleri)
- `T=40`, zemin satır 18 (y720). Feza kutusu `PW=11` (yarım en), `PH=60`; `P.y` ayaktır.
- Satır → y: s18=720 · s17=680 · s16=640 · s15=600 · s14=560 · s13=520 · s12=480 · s11=440 · s10=400.
- Sütun → dünya x: sol kenar `c*40`, orta `nx(c) = c*40+20`.
- Hücre değerleri: `1` katıdır (yandan, alttan ve üstten tutar). `2` tek yönlü raftır: yalnız üstten basılır, alttan ve yandan geçilir. Feza'nın kenarda denge animasyonu, Pırıl'ın taşıması ve güvenli yer hesabı `2`'yi de zemin sayar.
- Fizik: KOORD `oyun.js`'teki affedici dala B16'yı ekler (COYOTE .23, KENAR 17, HAVA_IVME 2300, hava yardımı 80/190).

**Zıplama menzilleri** (simülasyon: `scratchpad/motor/zipla2.js`, `ziplat16.js`):
| hareket | tepe yüksekliği | aynı seviyeye yatay menzil | +40 | +80 | +120 |
|---|---|---|---|---|---|
| tek, tam basılı | 120 (3,0 satır) | 171 | 158 | 140 | ulaşılamaz |
| tek, kısa dokunuş | 102 (2,56 satır) | 133 | 119 | 98 | ulaşılamaz |
| çift (tepede) | 215 | 279 | — | — | 246 (+160: 229, +200: 204) |
| zıplatıcı 760 / 900 / 1060 | 130 / 182 / 253 | | | | |
| saman sekmesi 420 | 40 | | | | |

Yavaş yürüyüşte (parmak yakın, axis .32 ≈ 80 birim/sn) tek zıplama yalnız 55–85 birim ilerler. Bu yüzden üst üste raflar YATAY isabet istemez.

**Adalet kuralları** (bütün haritada):
- R1 Ana yol: zemin s18 ve +1 satırlık katı basamaklar. Basamak düzlüğü ≥ 4 sütun. İniş serbest. Ana yolda boşluk yok.
- R2 İsteğe bağlı raflar (`2`): üstteki raf en çok +2 satır (80) yüksekte olur ve kenarı alttakiyle en az 2 sütun bindirir. Çocuk dümdüz yukarı zıplayınca bir üst rafa çıkar. Yerden bir rafa: raf en çok +2 satırdadır ve rafın altından dümdüz zıplanır.
- R3 +3 satır ve üstü yalnız zıplatıcıyla (`MUTFAK16.zipla`) ya da çift zıplamayla (tek yer: kiler soğan filesi) çıkılır. Zıplatıcının hedef rafı zıplatıcının **tam üstündedir** (en az yarısını örter). Yay dümdüz yukarı olsa da Feza rafa iner; ileri hız gerekmez. Tepe noktası hedef rafın en az 30 birim üstüne çıkmalıdır.
- R4 Hareketli platformun üst yüzü, geçiş yaptığı rafın üst yüzüyle aynı hizadadır ya da **0–4 birim yukarısındadır** (y ≤ raf y). Sebep: tek yönlü rafa iniş `prev ≤ top+0.5` ister; platform rafın 1 birim bile altında kalırsa Feza raftan düşer. Raf ile platform arasındaki yatay boşluk ≤ 10 birimdir. Hız ≤ 80 birim/sn. Her kare `o.cisim.dx/dy` (bu karedeki fark) yazılır.
- R5 Yürüyerek çıkılan cisim basamağı h ≤ 16 olmalıdır (`OM_BASAMAK`). Daha yüksek 'ustten' cisme zıplayarak çıkılır; böyle bir cismin yanından yürüyerek geçilir.
- R6 `tip:'kati'` ve `tip:'ziplat'` yol üstünde KULLANILMAZ (yandan duvar olurlar). Zıplatıcı her zaman `'ustten'` + `MUTFAK16.zipla` ile yapılır (§10.1).
- R7 Hareketli cisim güvenli yer sayılmaz; doğru davranış budur.
- R8 Bütün hareketli ve cisimli nesneler `oyun.js`'ten ÖNCE `MUTFAK16.nesne` ile eklenir, çünkü `nesneleriKur` yalnız bir kez çalışır. Sonradan "doğan" şeyler (köpük balonları) sabit bir havuzdur ve `cisim.aktif` ile yeniden kullanılır.

---

## 4. Harita
- `ROWS 30`, **`COLS 634`**, dünya 25 360 birim.
- Başlangıç `nx(10) = 420`. Babaanne x320'de, Bilbo x500'de başlar.
- **Mutfak başlangıcı `M16X0 = 20640` (c516).** Canlanan mutfak, eski birinci mutfak panelinden sonra **`CANLI_W = 1200`** birimlik bir aralık olarak araya girer.
- Eski mutfak x'lerinin yeni x'e çevrimi: `MUTFAK16.mx(eski) = eski < 1152 ? 20640 + eski : 21840 + eski`.

### 4.1 Bölgeler (`BOLUM.bolgeler`; müzik, ışık ve test bunları kullanır)
| # | ad | sütun | dünya x | sahibi | dosya |
|---|---|---|---|---|---|
| Z0 | `kapi` | 0–40 | 0–1600 | BAHCE | bahce16.js |
| Z1 | `bahce` | 40–150 | 1600–6000 | BAHCE | bahce16.js |
| Z2 | `kumes` | 150–222 | 6000–8880 | KUMES | kumes16.js |
| Z3 | `balkon` | 222–320 | 8880–12800 | KUMES | camasir16.js |
| Z4 | `kiler` | 320–445 | 12800–17800 | KILER | kiler16.js |
| Z5 | `salon` | 445–508 | 17800–20320 | SALON | salon16.js |
| Z6 | `kapi2` (büyüme) | 508–516 | 20320–20640 | SALON | salon16.js |
| Z7a | `mutfak` (köfte) | 516–544,8 | 20640–21792 | MUTFAK | mutfak-oyun16/aile16 |
| Z7b | `canli` | 544,8–574,8 | 21792–22992 | SALON | canli16.js |
| Z7c | `pisi` | 574,8–603,6 | 22992–24144 | MUTFAK | mutfak-oyun16/aile16 |
| Z7d | `teras` (sofra + final) | 603,6–634 | 24144–25360 | MUTFAK | mutfak-oyun16/aile16 |

### 4.2 Mutfak sabitleri (`MUTFAK16.X`; tek kaynak, başka yerde sayı yazılmaz)
| ad | değer | eski |
|---|---|---|
| `kasik` | [21014, 21070, 21126], `kasikSapY` 470 | 374/430/486 |
| `kofte` | 21480 | 840 |
| `canli0` / `canli1` | 21792 / 22992 | — |
| `pisi` | 23660 | 1820 |
| `teras0` | 24144 | 2304 |
| `sofra` | 24590 | 2750 |
| `aileEsik` | 24840 | 3000 |
| `yolIpucu` | 24910 | 3070 |
| `final` | 25040 | 3200 |
| `son` | 25360 | 3520 |
| panel x | kitchenOne 20640, canlı arka paneli 21792 (en 1200), kitchenTwo 22992, teras 24144 | 0 / 1152 / 2304 |

### 4.3 Kamera bölgeleri (`BOLUM.kamera`; zoom × `B16_YAKIN()`: ekran yüksekliği < 520 px ise 1,15, değilse 1)
| sütun | zoom | yOfs |
|---|---|---|
| 0–40 | .92 | −40 |
| 40–150 | .84 | −70 |
| 150–222 | .85 | −65 |
| 222–320 | .84 | −70 |
| 320–445 | .83 | −80 |
| 445–508 | .84 | −75 |
| 508–516 | .90 | −40 |
| 516–544,8 | .93 | −30 |
| 544,8–574,8 | .84 | −75 |
| 574,8–634 | .93 | −30 |
- Ek olarak (KOORD, `oyun.js`): zemin kilidi (Feza üst raftayken yerdeki Babaanne ve Bilbo kadrajda kalır) ve tezgâh yakınlaştırması iki ekran yönünde de çalışır (§13).
- İleri bakışta B16, B12/B14 dalına alınır: Feza ekranın ortasına yakın durur ve solundaki Babaanne düğmenin sağında kalır.
- Durak sahipleri yüksek rafı ilk görüşte `OYUN.omDikkat(ad, sure, fn, guc, zMin)` + `OYUN.omDkEkle(x0,y0,x1,y1)` ile Feza'yla birlikte gösterebilir (en çok 2,5 sn, bölge başına bir kez).

### 4.4 Gün ışığı `MUTFAK16.dn16Gun(x)` → 0..1 (doğrusal ara değer, tek ve sürekli)
x: 0 → 0 (şafak pembesi) · 1600 → .12 · 6000 → .30 (altın sabah) · 8880 → .42 (parlak mavi gök) · 12800 → .55 (kiler: serin gölge, sıcak ışık huzmesi) · 17800 → .68 (kehribar salon) · 20640 → .80 (aydınlık mutfak) · 24144 → .90 · 25360 → 1 (güneşli teras).
Eski 2400'deki sert renk değişimi kalkar.

### 4.5 Grid tablosu (bütün katı basamaklar ve raflar; aralıklar DAHİLDİR, `zemin(c0,c1,satir)`)
Geometriyi her bölge sahibi kendi dosyasında, yükleme anında, YALNIZ kendi sütun aralığına yazar (`MUTFAK16.zemin/raf`). Dosya yüklenmezse o bölge düz yürünür.
| bölge | çağrı | ne | stil |
|---|---|---|---|
| Z0 | `zemin(20,23,17)` | hortum tümseği (ZORUNLU, ilk zıplama) | `hortum` |
| Z1 | `zemin(42,46,17)`, `zemin(47,51,16)`, `zemin(52,55,17)` | saksı merdiveni (ZORUNLU) | `saksi` |
| Z1 | `raf(56,61,16)`, `raf(59,65,14)`, `raf(63,69,12)` | maydanoz ormanı | `yaprak` |
| Z1 | `raf(86,90,16)`, `raf(89,94,14)` | domates sırığı | `sirik` |
| Z1 | `raf(114,120,11)` | ayçiçeği başı (yalnız filizle) | `aycicek` |
| Z1 | `zemin(124,127,17)` | kök tümseği (ZORUNLU) | `kok` |
| Z2 | `zemin(164,169,17)`, `zemin(170,175,16)`, `zemin(176,180,17)` | saman balyaları (ZORUNLU) | `balya` |
| Z2 | `raf(173,179,14)` | tünek (Pıtpıt) | `tunek` |
| Z3 | `zemin(226,229,17)`, `zemin(230,254,16)`, `zemin(255,257,17)` | taş basamak, balkon, geri dönüş basamağı | `tas`, `balkon`, `tas` |
| Z3 | `raf(311,317,11)` | pencere pervazı | `pervaz` |
| Z4 | `raf(331,339,14)` | K1 kiler rafı | `raf` |
| Z4 | `raf(369,375,16)`, `raf(373,380,14)`, `raf(384,390,11)`, `raf(398,404,11)` | raf kulesi (A = 384–390, B = 398–404) | `raf` |
| Z4 | `zemin(418,421,17)`, `zemin(422,426,16)`, `zemin(427,430,17)` | erzak kutuları (ZORUNLU) | `kutu` |
| Z4 | `raf(436,441,13)` | kuru meyve ipi | `ip` |
| Z5 | `raf(455,462,12)` | koltuk sırtı | `kendi` |
| Z5 | `raf(463,476,12)` | ip cambazı (yün ipi) | `kendi` |
| Z5 | `raf(477,484,12)`, `raf(483,487,14)`, `raf(485,489,16)` | kitaplık | `kitap` |
| Z7b | `raf(552,566,16)` | tezgâh üstü | `kendi` |
| Z7b | `raf(569,574,11)` | kalıp rafı | `kendi` |

Denetim (R1/R2): zorunlu basamaklar hep +1 ve en dar olanı 4 sütundur. Raf bindirmeleri: 59–61, 63–65, 89–90, 173–175 (balya s16 ile), 373–375, 483–484, 485–487; hepsi ≥ 2 sütun.
`stil` değeri DEV16'nın varsayılan yüzey çizimini seçer. `kendi` ise yüzeyi sahibi kendi `cizArka`'sında çizer.

---

## 5. Bölge bölge içerik
Her bölge için: geometri (§4.5) · cisimler · etkinlikler · Pırıl · yedek · `hedef()` noktaları · tepki noktaları · süre.
Ortak yardım sırası (her etkinlik):
1. Yaklaşınca tek seferlik talimat cümlesi.
2. 20 sn ilerleme yoksa `p_mt_yardim1` ya da `p_mt_yardim2`, Babaanne yukarıyı işaret eder (`ESLER16.tepki('ba','isaret',1.5)`).
3. Motorun takılma yardımı (10 sn, ≥ 3 zıplama) ve kayıp kontrolü (8 sn) kendiliğinden çalışır (§10.1 `hedef`).
4. Malzeme yedeği: Feza bölgenin malzeme eşiğini geçince malzeme EKRANDA GÖRÜNEREK, komik bir yolla sepete gelir. Malzeme ekran dışındaysa uçuş ekranın kenarından başlar.

Bir şey çocuk durmadan kendiliğinden bitmez; yedek ancak geçip gidince çalışır.

### Z0 Bahçe kapısı ve küçülme (c0–40) — BAHCE, ≈ 20 sn
- **Cisim.** Yan yatmış sulama kabı `k16Sulama`: c30, w200, h56, `'ustten'`, zıplayarak çıkılır.
- **Başlangıç.** Arkada dev ahşap bahçe kapısı (c2–6) durur. Uzak planda tepede Babaanne'nin taş evi vardır: mutfak penceresi ışıklı, bacası tüter. Ev bütün yol boyunca görünür ve yaklaştıkça büyür (DEV).
- **Giriş.** `bolum16Basla` + 0,25 sn: `p_mt_giris` söylenir (KOORD, oyun.js).
- **Küçülme.** +1,2 sn'de `DEV16.kucul(2.4)` çağrılır ve `OLAY 'mt16Kucul'` yayınlanır.
  - Pırıl Feza'nın başı üstünde döner ve pırıltı serper (`MUTFAK16.fx.yildiz` ×10).
  - Babaanne: `sasir` → `el_salla` → `goster`. Bilbo: `don`, sonra c38'deki dev papatyaya `havla`.
  - +2,0 sn `p_mt_kucul`. +4,5 sn `ESLER16.kart(true,3)` (4 boş siluetli tarif kartı) ve `p_mt_tarif`.
  - Feza bu sırada yürüyebilir.
- **Çiy damlası çanları.** c16, c26, c36'da dev çimen yapraklarının ucunda, y≈600–640. Dokununca ya da kafa değince çınlar (`MZ16.sfx('cin',{n})`), minik bir gökkuşağı saçılır, üç perdeden biri çalar.
- **Hortum.** `MUTFAK16.nesne('konusma',17,720,{anahtar:'p_zipla',r:140})`. Hortuma inişte küçük damla (`pit`). Bilbo hortumun üstünden hoplar (ESLER, basamak kuralı).
- **Sulama kabı.** Dokununca ya da üstüne inince su yayı serper; c33–36'daki üç dev çiçek açar (üç nota). Babaanne alkışlar.
- **`hedef()`.** c20 (y680, hortum geçilene dek), c30 (y720).
- **Tepki noktaları.** c16, c20, c26, c30, c36.

### Z1 Sebze bahçesi (c40–150) — BAHCE, ≈ 75 sn
**Cisimler**
- Marul `k16Marul`: c60 (x2420), w70, h14. OTOMATİK zıplatıcı, guc 900 (tepe 524). Dümdüz yayla s16'nın içinden geçip s14'e (59–65) iner.
- Kabaklar `k16Kabak`: c104 h60, c109 h100, c114 h140. Hepsi w160, `'ustten'`.
- Filiz `k16Filiz`: K3'ün üstünde, alt orta (4620, 580), w60, h14. Otomatik zıplatıcı, guc 900 (tepe 384). Tam üstündeki ayçiçeği rafına (440) iner.
- Yardım kasası `MUTFAK16.kasa(57)`.
- Havuç: çekildikten sonra `k16Havuc` olur, `'ustten'` w240 h36, merkez x5760 (c141–146).

**Etkinlikler**
1. **Saksı merdiveni** (ZORUNLU): her saksı kenarına inişte o saksının "tok" notası çalar. Sardunyaya dokununca yaprakları sallanır ve çiçek döker. Babaanne basamakları adım adım çıkar.
2. **Maydanoz** (1. malzeme): demet c67'de, y≈452, altın hâleyle süzülür.
   - Değince "hışır" sesiyle döne döne sepete uçar: `MUTFAK16.malzeme('maydanoz',x,y)`.
   - Babaanne sepeti kaldırır (`goster`, mutlu), tarif kartında maydanoz resmi dolar.
   - Bilbo aşağıda sapı koklar.
   - Pırıl `p_mt_maydanoz` (Feza c52'yi geçince bir kez).
   - **Yedek:** P.x > nx(75) → bir rüzgâr esintisi demeti uçurup sepete bırakır.
3. **Domates** (2. malzeme, Mario bloğu gibi): alçak domates c84'te, alt kenarı y575. Yerden zıplayınca kafa değer (tam zıplamada kafa 540'a, kısa dokunuşta 558'e çıkar). 3 dokunuşla da düşer.
   - Düşüş "tak" eder, önce Bilbo'nun kafasından seker ("bonk"; Bilbo `silkelen`, kulakları savrulur). Sonra Feza'nın ÜSTÜNDEN yay çizerek Babaanne'nin sepetine girer. Babaanne gülerek ağzını kapatır (`alkis`, mutlu).
   - Yüksek domates c92'de, alt kenarı y455; s14'ten kafayla vurulur. Bonus: Bilbo havada yakalar (`yakala`) ve yay çizerek sepete atar.
   - Pırıl `p_mt_domates` (c78). **Yedek:** P.x > nx(100) → alçak domates kendiliğinden düşer ve aynı yolla sepete girer.
4. **Kabak davulu ve ayçiçeği** (isteğe bağlı):
   - Kabaklara inince düm, tek, tok sesleri çıkar; kabak ezilip yaylanır. Üçü sırayla basılınca kısa bir davul cümlesi çalar. Babaanne ritimde alkışlar, Bilbo her vuruşta hoplar.
   - Filiz Feza'yı ayçiçeğinin başına fırlatır. Ayçiçeği başını Feza'ya çevirip güler, çekirdekleri parlar. Oradan taş ev görünür.
   - Pırıl `p_mt_kabak` (c100).
5. **Kök tümseği** (ZORUNLU).
6. **Dev havuç** (en büyük kahkaha): Feza nx(133)'e varınca ve yerdeyken `P.ucus = {tip:'k16Havuc', ...}` başlar.
   - Kurulum: `ESLER16.devral('havuc',{kim:'ikisi'})`. Babaanne Feza−95'te kırmızı yün atkının ucunu tutar; Feza atkının ortasını tutar. Bilbo Feza+80'de havucun yapraklarını ağzıyla tutar. Yapraklar Feza+150'dedir (≈ c137). Sıra: Babaanne → Feza → Bilbo → havuç.
   - Çekiş: her yeni dokunuş, sola sürükleme ya da 0,5 sn basılı tutma bir çekiş sayılır (`girdi.basili` yükselen kenarı ve süresi). Üçü geriye yaslanır, havuç 6 birim yükselir, "hıı" sesi çıkar (`MZ16.sfx('cek')`).
   - 4. çekişte PAT: havuç Bilbo'nun üstünden yay çizip c141–146'ya yatar (cisim `aktif=true`). Herkes yumuşak toprağa yuvarlanır:
     - Feza `fezaCizPoz` `binis` (oturur gibi) + kıkırdama
     - Babaanne `sasir` → kahkaha (yoksa `mutlu`)
     - Bilbo `karin`
     - toprak ve yaprak pofu; `p_mt_havuc_pat`
   - 2 sn sonra herkes kalkar. Bitiş: `P.ucus=null; P.x=nx(134); P.y=720; P.vy=0; P.ground=true; P.safeX=P.x; P.safeY=720; P.dj=true;` ardından `ESLER16.birak('havuc')`.
   - Pırıl: girişte `p_mt_havuc`. 3 sn dokunuş yoksa Pırıl bir yaprağı kapıp 1,2 sn'de bir çeker. İş en geç 9 sn'de biter.
   - Kamera: `omDikkat('havuc',9,…)` ile Babaanne'den havuca kadar.
   - Feza'yı ve Pırıl'ı bu sırada BAHCE çizer (`fezaCizPoz`, `pirilCizPoz`).
7. **Çit kapısı** c147–150: dokununca gıcırdar ve sallanır.

**`hedef()`**: c42, c60, c84 (y720; domates alınana dek), c104, c133 (havuç bitene dek).
**Tepki noktaları**: c44, c52, c60, c67, c84, c92, c104–114, c124, c133, c143, c148.

### Z2 Kümes (c150–222) — KUMES, ≈ 45 sn
**Cisimler**
- Kümes rampası `k16Rampa`: c188–195'te 8 görünmez basamak, w40, h = 15·k (k=1..8), üstleri 705…600; yürüyerek çıkılır.
- Çatı `k16Cati`: c196–204, w360, h120 (üstü 600).
- Saman yığını `k16Saman`: c206–210, w200, h20. `ustune` küçük sekme vy −420 ve saman pofu.
- Süsler: yem torbası c154; Pıtpıt c177 (tünekte, y560); horoz rüzgârgülü c200 (çatıda); kümes kapısı c215; yumurta oluğu (çizim) c176 → c167.

**Etkinlikler**
1. **Civciv treni:** yem torbasına dokununca (ya da Feza c156'yı geçince bir avuç kendiliğinden dökülür) tohumlar saçılır, üç civciv koşup gagalar. Sonra civcivler tek tek Bilbo'nun sırtına çıkar: `ESLER16.sus('bi','civciv',n)`. Çizimi KUMES `ESLER16.susCiz('civciv', fn)` ile verir; `window.civciv16Ciz(c,x,y,olcek,t,o)` dışa açıktır (finalde de kullanılır). Bilbo şaşkın ve gururludur. Tren c210'a kadar sürer, orada civcivler inip kanat çırpar. Pırıl `p_mt_civciv`.
2. **Saman balyaları** (ZORUNLU): inişte saman çöpü pofu.
3. **Pıtpıt** (3. malzeme) ve civciv sürprizi: Feza tüneğe çıkıp tavuğun yanında durunca (|dx|<60, P.y=560) ya da tavuğa herhangi bir yerden dokununca:
   - Pıtpıt tüylerini kabartır ve kıkırdar gibi sallanır (`gidak`).
   - Yuvadaki ilk yumurta sallanır, çatlar; içinden başında kabuk şapkayla bir civciv çıkar ("cik"). Civciv aşağı hoplayıp trene katılır (`V16.civciv=true`), `p_mt_civciv_cikti`.
   - Ardından Pıtpıt yeni bir yumurta yumurtlar (tüy pufu). Yumurta oluktan sola yuvarlanır, oluğun ucundan sepetin anlık konumuna kavis çizer: `MUTFAK16.malzeme('yumurta')`.
   - Babaanne gözlerini sıkıp yakalar, sonra mutlu olur. `p_mt_yumurta`.
   - Tüneğe çıkan çocuğa ek ödül: tavuk başını Feza'ya sürter, kalpler çıkar.
   - Pırıl `p_mt_tavuk` (c162). **Yedek:** P.x > nx(186) ve yumurta yoksa aynı sıra 2,5 sn'ye kısalmış olarak ekranda oynar.
4. **Çatıdan samana:** rampadan yürüyerek çatıya çıkılır. Horoz rüzgârgülüne dokununca fırıl fırıl döner (`vuu`). Saman yığınına atlayınca "pof" olur, saman tüyleri uçuşur, Feza'nın başında 6 sn saman çöpü kalır (`ESLER16.sus('fe','saman',6)`). Babaanne alkışlar. Pırıl `p_mt_saman` (c196). Düşmenin acımadığını burada öğretiriz.

**`hedef()`**: c154, c164, c176 (y640; yumurta alınana dek), c188.
**Tepki noktaları**: c154, c164, c170, c177, c188, c200, c208, c215.

### Z3 Çamaşır balkonu (c222–320) — KUMES (camasir16.js), ≈ 50 sn
**Cisimler**
- Köpük leğeni `k16Legen`: c309, w120, h60.
- Köpük balonu havuzu `k16Balon` ×3 (sabit havuz, R8).
- Çamaşır sepeti c301–305 (çizim; teleferiğin içinde).

**Etkinlikler**
1. **Korkuluk** (c234–244): sardunya yaprak döker; mandal kutusundaki mandallar tık tık zıplar.
2. **Çorap teleferik** `P.ucus 'k16Corap'`.
   - **Biniş tetiği** P.x ∈ [9900, 10320] (c247,5–258, her yükseklikte; atlanamaz). Bilbo önden kendi küçük mavi çorabına zıplar (c252). Babaanne yastık kılıfına adım atar (c246, `sepette`). Feza büyük çizgili çoraba geçer. Babaanne gecikirse en çok 1,5 sn beklenir. `ESLER16.devral('corap',{kim:'ikisi',cizme:true})`. İpteki sıra Babaanne (Feza−110), Feza, Bilbo (Feza+100).
   - **Yol** `hY(c)` Feza'nın ayak çizgisidir: c249'da 640 → c255'te 560 → c265'te +30 sarkma (590) → c275'te 565 → c285'te +35 sarkma (600) → c296'da 650 → c301'de sepete. Hız 220 ±20 birim/sn, ≈ 9 sn.
   - **Kayış boyunca:**
     - c256–294 arasında 4 sütunda bir mandal vardır (10 tane); Feza geçerken sırayla Babaanne'nin ezgisini çalarlar (`MZ16.nota(i)`).
     - Üst ipteki havlu ve çarşaflar dalgalanır.
     - Her dokunuşta çorap 30 birim hoplar, Feza kıkırdar.
     - Üç sabun köpüğü dokununca "pıt" diye patlar.
     - Örgü patikler c262 ve c284'te ipte asılıdır. Feza'nın çorabı yanlarından geçince patik düşüp ayağına geçer; dokunmak gerekmez. `V16.patik=true`, ikinci patikte `p_mt_patik`. KUMES, `fzShoe(x,ax,ay,rot,far)` işlevini yelek15 kalıbıyla sarar ve `V16.patik` doğruyken pofuduk bir örgü patik çizer (feza.js'e dokunmaz).
     - Pırıl yanda uçar (`pirilCizPoz(g,x,y,olcek,'ucus',tm)`).
     - Feza `fezaCizPoz(...,'binis',...)` ile çizilir.
     - Pırıl: binişte `p_mt_corap`, kalkınca `p_mt_corap_kay` (bir kez).
   - **Bitiş.** Üçü sırayla çamaşır sepetine gömülür:
     - önce Bilbo; başında çorapla çıkar (`ESLER16.sus('bi','corap',true)`, salonda kalkar)
     - sonra Feza (havlu pofu)
     - Babaanne yumuşakça iner ve güler
     Feza sepetten c307'ye hoplar: `P.ucus=null; P.x=nx(307); P.y=720; P.vy=0; P.ground=true; P.safeX=P.x; P.safeY=720; P.dj=true`. `ESLER16.birak('corap')`. Bırakmadan önce Babaanne'yi ≤ Feza−90'a, Bilbo'yu ≥ Feza+80'e yerleştir.
3. **Köpük balonları:**
   - 1,6 sn'de bir havuzdan bir balon çıkar: `'ustten'`, w56, h8. Balonun üst yüzü 650'den saniyede 45 birim yükselir, en çok 430'a varır (R4: pervaz 440, balon 430). Tepede 1,2 sn durup "pıt" diye patlar (`aktif=false`). Feza yumuşakça düşer, köpük pofu çıkar.
   - Leğenin üstünde duran Feza, geçen balona yürüyerek biner (fark ≤ 16).
   - Üstünde Feza yokken balona dokununca balon patlar: gökkuşağı damlası ve nota.
   - Pervazdaki serçe Feza gelince cıvıldar ve tüy bırakır.
   - Pırıl `p_mt_kopuk` (c306).
4. **Kiler kapısı:** c318–320; minicik Feza kapının altından geçer.

**`hedef()`**: c226, c247 (y640; teleferik bitene dek), c309 (y720).
**Tepki noktaları**: c230, c238, c244, (teleferik), c306, c309, c314, c319.

### Z4 Kiler (c320–445) — KILER, ≈ 75 sn
**Cisimler**
- Un çuvalı S1 `k16Cuval`: c333 (x13340), w64, h40. Zıplayarak binilen zıplatıcı, guc 900, tepe 498. Tam üstündeki K1 rafına (560) iner. Yanında c329–330'da iki süs çuval.
- Terazi `k16Terazi`:
  - sol kefe: merkez x13650, w84, h80 (dinlenme üstü 640)
  - sağ kefe: merkez x13890, aynı ölçü
  - direk x13770 (çizim)
  K1'in sağ kenarı 13600'dür; sol kefeye düşüş en az 8 birim yatay ister. Kefeye yerden de zıplanır (+80).
- Kavanozlar `k16Kavanoz` J1..J5: merkez x 14140 / 14260 / 14380 / 14500 / 14620, w100, h 40 / 80 / 120 / 80 / 40.
- Tepsi asansörü `k16Tepsi`: merkez x15295, w110, h10. Üst yüzü 640 ↔ 438 arasında gidip gelir; 80 birim/sn, uçlarda 1 sn bekler. s14 rafının sağ kenarı 15240, A rafının sol kenarı 15360.
- Oklava `k16Oklava`: w120, üst yüzü 440. Merkezi 15700 ↔ 15860 arasında gidip gelir; 70 birim/sn, uçlarda .8 sn bekler. Böylece A rafına (sağ kenar 15640) ve B rafına (sol kenar 15920) değer.
- Kaşık kaydırağı: `P.ucus 'k16Kasik'`.
- Pirinç çuvalı c414 (iniş, süs).
- Sarımsak örgüsü c433 (süs).
- Soğan filesi `k16File`: c437, w60, h30. Zıplayarak binilen zıplatıcı, guc 1060, tepe 437. Tam üstündeki kuru meyve ipine (520) iner.
- Yardım kasası `MUTFAK16.kasa(370)`.

**Etkinlikler**
1. **Giriş** (c320–330): loş bir yer; yüksek pencereden ışık huzmesi ve toz zerreleri düşer (DEV). Pırıl `p_mt_kiler` (c324).
2. **Un çuvalı:** her zıplayışta un pofu çıkar ve 3 sn Feza'nın üstünde un zerresi kalır (`ESLER16.sus('fe','un',3)`). Bilbo 150 birimden yakınsa hapşırır.
3. **Terazi mancınığı** (4. malzeme): sol kefeye inince kefe .25 sn'de 680'e iner (`dy`), sağ kefe 600'e fırlar. Sağ kefedeki un kesesi kavis çizip Babaanne'nin kucağında POF diye patlar.
   - Babaanne unlanır (`ESLER16.sus('ba','un',6)`): önce `sasir`, sonra kahkaha. Bilbo hapşırır.
   - `MUTFAK16.malzeme('un')`, `p_mt_un_al`.
   - 1,5 sn sonra kefeler 640'a döner. Her inişte iğne sallanır ve bir nota çalar. Kefelerin ikisinde de durulabilir.
   - Pırıl `p_mt_terazi` (c336). **Yedek:** P.x > nx(356) ve un yoksa Babaanne terazinin yanından geçerken sol kefeye eliyle bastırır; aynı gösteri onun sepetine olur.
4. **Kavanoz ksilofonu:** kapağa inince "tıng" (Do, Re, Mi, Sol, La → `MZ16.nota`), kapak hoplar, kavanozun içi parlar (reçel kırmızı, bal altın, zeytin yeşil, peynir beyaz, turşu açık yeşil). Dokununca da çalar. Önünden geçerken kapaklar sırayla kıpırdayıp davet eder.
   - Beşi de en az bir kez çalınınca kavanozlar ezgiyi çalar ve üç mini katık kâsesi (reçel, zeytin, peynir) hop hop sepete girer: `V16.katik=['recel','zeytin','peynir']`, `p_mt_katik`.
   - Babaanne ritimde alkışlar; son notada Bilbo uluyarak (`havla`) eşlik eder.
   - Pırıl `p_mt_kavanoz` (c350). **Yedek:** P.x > nx(371) ve katık yoksa Babaanne en alt raftan kâseleri kendisi alır.
5. **Raf kulesi** (isteğe bağlı, bal bonusu):
   - Tepsi bakır parıltısıyla iner ve çıkar, dururken "çın" der. Oklava çizgileri dönerek yuvarlanır.
   - B rafındaki bal kavanozuna (c402) değince ya da dokununca kalp biçiminde bir bal damlası akar ve pencereye bir serçe gelir: `V16.bal=true`, `p_mt_bal`.
   - Babaanne aşağıdan yukarıyı gösterir; Bilbo tepsinin altında kuyruk sallar.
   - Pırıl `p_mt_tepsi` (c368).
6. **Kaşık kaydırağı:** Feza B rafının sağ ucunda (x ≥ 16180, y 440) yürüyünce `P.ucus 'k16Kasik'` 1,8 sn sürer: `kayma` pozu, "vınn" sesi (`sfx`, sözcük değil). Pirinç çuvalına "pof" diye iner. Bitiş c415'te: zemin 720, `ground`, `safeX/Y`, `dj`.
7. **Erzak kutuları** (ZORUNLU): kutulara inişte "tık".
8. **Sarımsak ve biber örgüsü** (c433): dokununca ya da kafa değince şıkır şıkır sallanır; Bilbo kulak dikip bakar.
9. **Soğan filesi** → kuru meyve ipi (s13): asılı kayısı ve incirler dokununca sallanır. `MUTFAK16.nesne('konusma',434,720,{anahtar:'p_ciftzipla',r:120})`. İpe çift zıplamayla da sınırda yetişilir.

**`hedef()`**: c333, c341 (un alınana dek), c353 (katık alınana dek), c418.
**Tepki noktaları**: c324, c329, c333, c341, c347, c353–365, c372, c384, c395, c402, c409, c414, c418, c433, c437, c443.

### Z5 Salon ve örgü köşesi, Z6 büyüme kapısı (c445–516) — SALON, ≈ 45 sn
**Cisimler**
- Koltuk minderi `k16Minder`: merkez x18200 (c452–457), w240, h80. Zıplayarak binilen zıplatıcı, guc 1060, tepe 387.
  - Minderin sol yarısında zıplayan yeniden mindere iner (trambolin).
  - Sağ yarısında zıplayan, tam üstteki koltuk sırtına (raf 455–462, 480) iner.
- Süsler: örgü sepeti c470 ve yerde yumaklar c466–474; perde c492–496; komodin c499; kapı c504–508; ışıklı kapı kasası c508–516.

**Etkinlikler**
1. **Çorap:** P.x ≥ nx(447) iken Bilbo silkelenir; başındaki çorap Feza'nın üstünden yay çizip Babaanne'nin sepetine düşer.
2. **Kaçan yumak:** P.x ≥ nx(449) olunca Babaanne'nin sepetinden pembe bir yumak düşer ve Feza'nın ÜSTÜNDEN yay çizip önüne (sağına) yuvarlanır.
   - Bilbo yumağı kapıp sağa, perdeye kaçar (`ESLER16.devral('yumak',{kim:'bi'})`; Bilbo hep Feza+75'in sağında kalır).
   - Yumaktan geriye ışıldayan bir ip izi açılır: minder → koltuk sırtı → ip cambazı → kitaplık → perde. Feza değdikçe ip tıngırdar. `p_mt_yumak`.
   - Perdenin altında bir kuyruk sallanır. Dokununca ya da Feza 120 birime yaklaşınca Bilbo "hav" diye çıkar ve döner.
   - Yumak ipini sararak Feza'nın üstünden Babaanne'ye yuvarlanır. Babaanne yürürken 3 sn hızlı hızlı örer (`or` + parıltılar), sonra kulak delikli küçük bir bere fırlatır. Bere Bilbo'nun başına "pof" diye oturur ve finale kadar kalır: `V16.bere=true`, `ESLER16.sus('bi','bere',true)`; çizimi SALON `susCiz('bere',fn)` ile verir.
   - Pırıl `p_mt_perde`, `p_mt_bere`. **Yedek:** Feza perdeyi geçerse Bilbo kendisi çıkar; bere yine örülür.
3. **Minder trambolini:** "boing" der. Pırıl `p_mt_koltuk` (c448).
4. **İp cambazı:** çizimde 6 birim sarkar, basınca titrer, her adımda yumuşak bir nota çalar (`MZ16.nota` sırayla). Pırıl ilk çıkışta `p_mt_ip`.
5. **Müzik kutusu** (kitaplık tepesi, c481): dokununca kapağı açılır ve Babaanne'nin ezgisi çalar. Babaanne aşağıda iki yana sallanıp el sallar.
6. **Örgü sepeti:** Feza yerdeki yumaklara yürüyünce yumaklar arkalarında ip izi bırakarak yuvarlanır; dokununca hoplarlar. `window.YD15` (B15'in ortak yün çizimi) varsa o kullanılır, yoksa yerel çizim.
7. **Önlük:** P.x ≥ nx(499) iken Babaanne sepetinden yeşil önlüğü çıkarır (`goster`). Önlük 1,1 sn'lik bir kavisle uçup Feza yürürken üstüne oturur; parıltı ve "ta-da" sesi çıkar. `V16.onluk=true`, `OLAY 'mt16Onluk'`. Bilbo `don` yapar. `p_mt_onluk`. Kilit yok.
8. **Büyüme kapısı** (Z6): P.x ≥ nx(510) iken `DEV16.buyu(1.4)`, `V16.kucuk=false`, `OLAY 'mt16Buyu'`. Pırıl pırıltı serper, `p_mt_buyu`. Kilit yok.

**`hedef()`**: c452, c494 (bere örülene dek), c510.
**Tepki noktaları**: c447, c452, c458, c463–476, c470, c481, c487, c494, c499, c506, c510.

### Z7b Canlanan mutfak (x 21792–22992) — SALON (canli16.js), ≈ 25 sn
**Cisimler**
- Çekmeceler `k16Cekmece`: D1 x21960 (w72, h40), D2 x22040 (w72, h80). Feza 200 birime yaklaşınca .4 sn'de kayarak açılırlar; o ana kadar `aktif=false`.
- Tencere kapakları `k16Kapak`: x 22180 / 22300 / 22420 / 22540, alt orta y640, w60, h12. Otomatik zıplatıcı, guc 760 (tepe 498).
- Kepçe asansörü `k16Kepce`: merkez x22720, w76, h12. Üst yüzü 640 ↔ 438: altta 1,6 sn bekler, 2,6 sn'de çıkar, üstte 1,6 sn bekler, 2,6 sn'de iner. Tezgâhın sağ kenarı 22680, kalıp rafının sol kenarı 22760.
- Kalp kalıbı (raf üstünde, c571), karabiber kavanozu c573, Fokur çaydanlık (tezgâhta c565), tencere davulları (zeminde c556–562).

**Etkinlikler**
1. **Uyanış:** Feza x ≥ 21800 iken Babaanne el çırpar (`alkis`). Tencereler, kepçeler ve çaydanlık Fokur gözlerini açıp esner. `p_mt_uyan`.
2. **Çekmece merdiveni:** "tak-tak" diye açılır. Dokununca açılıp kapanır, içinden kaşıklar el sallar.
3. **Tencere kapakları:** üstlerinden sekerek yürümek Babaanne'nin ezgisini çalar (`MZ16.nota` sırayla); her kapağın altındaki tencere gülümser. Arka arkaya ≥ 3 kapak olursa buhardan konfeti çıkar, eşyalar koro olur, Babaanne iki adım dans eder.
4. **Fokur:** dokununca "düüüt" diye öter (`dudu`), buhardan kalp çıkar.
5. **Kepçe → kalıp rafı:** kalp kalıbı ışıldar; değince sepete süzülür: `V16.kalipKalp=true`, `p_mt_kalip`. Karabiber kavanozuna değince kavanoz hapşırır, ardından Feza da hapşırır (`ESLER16.sus('fe','hapsu',1)`). Pırıl `p_mt_kepce` (c566).
6. **Zemin yolu** hep açıktır. Tencere davullarına dokununca çalarlar; Bilbo kuyruğuyla vurur.

**`hedef()`**: c548 (y720), c568 (y720).
**Tepki noktaları**: c546, c549, c554–563, c565, c567, c571, c573, c556.

---

## 6. Mutfak oyunları (MUTFAK: mutfak-oyun16.js + mutfak-aile16.js)
Tezgâhlar UZAMAZ; adım sayıları aşağı yukarı aynı kalır. Eğlence oyun, şaka ve tepkiyle eklenir. Yerler yalnız `MUTFAK16.X`'ten okunur: `yerler = [X.kofte, X.pisi, X.sofra]`, `aileHedefi = X.final`. Sıra köfte → pişi → sofra.

### 6.1 Ortak düzeltmeler
- **Gerçek tabure.** Her tezgâhta `bx = d.x+40` (sofrada `d.x`) noktasına 4 iç içe `'ustten'` basamak konur (`MUTFAK16.nesne`, alt orta `(bx,720)`): w176/h14,5 · w136/h29 · w100/h43,5 · w64/h58. Feza yürüyerek çıkar (R5). `ayakYuksekligi()` 0 döner (feza.js'teki kanca kalır). Pırıl artık tabağa ya da tavaya binmez.
- **Sıra.** Babaanne tezgâhın SOLUNDA (Feza−150) durur, Bilbo SAĞINDA (Feza+150) oturur. Babaanne'nin tavası ve yardım eli tezgâhın sol ucuna alınır. Konum ve pozlar `ESLER16.devral('tezgah',{kim:'ikisi'})` + `git/poz` ile verilir; tezgâhtan ayrılınca `birak`.
- **Sürüklerken anlık tepki.** Yoğurma ve açma sürükleme sırasında artar; eşik geçince iş hemen ilerler. Dışa `MutfakOyun16.calisma → {tur, oran, aktif}` açılır. `MutfakAile16.elPoz` bunu okur; Feza'nın elleri ve Babaanne'nin `mutfak_yogur/mutfak_cevir` pozu parmakla birlikte oynar.
- **Klavye.** Space her zaman zıplatır. Tezgâh adımı yalnız E ve Enter'la yapılır (bolum16 yönlendiricisi, KOORD).
- **Yol ipucu balonu** (`yolIpucu`) Babaanne'nin değil Bilbo'nun tarafına, Feza'nın sağ üstüne çizilir. Balon ancak hedef 325 birimden uzaksa çıkar.
- **El ipucu** 1,5 sn hareketsizlikte gelir ve 4 sn'de bir tekrarlar.
- **Malzemeler sepetten gelir.** Babaanne tezgâha varınca sepetini boşaltır; toplanan malzemeler hop hop tezgâha dizilir. Yedekle gelen malzeme de sepettedir, akış her zaman aynıdır.
- **Yol kapanmaz.** Feza bitmemiş bir tezgâhı 400 birim geçerse Babaanne kalan adımları 3 sn'lik tatlı bir gösteriyle bitirir ve tabakla arkasından yetişir. Bu iş `MutfakOyun16.tamamla(i)` ile yapılır, sonra sıradaki tezgâh açılır. Final her durumda gelir.
- **`MutfakOyun16.hedef()`** Feza etkin tezgâhın 300 birim yakınındayken `null` döner (oynarken "kayboldu" uyarısı çıkmasın).
- **`MutfakOyun16.yasakKutu()`** → tezgâh yüzeyinin ve yemeğin kutusu `{x0,y0,x1,y1}` ya da `null`. Pırıl bu kutuya girmez (ESLER).
- **Görsel.** Köfte, pişi (halka/çiçek/kalp) ve tabak 2× önbellek tuvaline alınır (her biri ≤ 96×64). Köfteler iri (r 22–26), ızgara izli, maydanoz beneklidir; patatese benzemez. Pişi kabarık, kabarcıklı ve altın kenarlıdır. Çizgiler kalındır. Tezgâh parçacık havuzu en çok 48.
- **Tepki komutları** (eğlence planındaki `mutfakTepki16` yerine): `ESLER16.tepki(kim, ne, sn)` ya da `OLAY.emit('mt16Tepki',{kim,ne,sn})`.

### 6.2 Köfte (X.kofte, ≈ 35 sn)
1. **Malzemeler.** Maydanoza dokununca "hışır" deyip kâseye hoplar. Yumurtaya ilk dokunuşta kâse kenarına "tık" diye vurur; ikinci dokunuşta "çıt" diye kırılır ve sarısı gülen bir güneş gibi kâseye düşer. Pırıl kıkırdar, `p_mt_yumurta_kir`.
2. **Canlı hamur** (mevcut ovalama). Sürüklerken hamur parmağı izler: merkez 6–10 birim kayar, yay k 220, d 14. 0,18 sn'de bir "vıcık" sesi çıkar, perdesi birikimle yükselir. Birikim 1 olunca köfte HEMEN çıkar. `p_mt_yogur`.
3. **Sayma.** Köfteler tabağa konarken Pırıl `p_mt_bir`, `p_mt_iki`, `p_mt_uc` der. Tabaktaki köfteler her yeni köftede 0,08 sn arayla sırayla hoplar. Üçüncüde üç köfte 1,2 sn sağa sola dans eder ve do-mi-sol çalar.
4. **2. köftede şaka.** Bilbo'nun burnu tezgâhın sağ kenarından uzanır ve köfte ona doğru kayar.
   - Babaanne parmak sallar (`isaret`, önce `sasir`, sonra `gulum`) ve köfteyi geri koyar.
   - Feza'nın üstünden Bilbo'ya bir köpek bisküvisi atar. Bilbo havada kapar (`yakala`) ve havlar.
   - `p_mt_bilbo_kofte`. Bilbo insan yemeği YEMEZ.
5. **3. köfte** kâsede kocaman olur (r 21 → 34), tabağa "pat" diye konar ve tabak sallanır. Babaanne şaşırır, sonra kahkaha atar. `p_mt_kocaman`.
6. **Tadım.** Üç köfte bitince Babaanne bir kırıntıyı tadar: `tat` pozu varsa o, yoksa `mutfak_sun` + ifade `mutlu`. Sonra öpücük atar (`opucuk`) ve bir kalp çıkar. Ardından `MUTFAK16.ovgu()` çağrılır.

### 6.3 Pişi (X.pisi, ≈ 40 sn)
1. **Un.** Un kesesine dokununca un dökülür ve "pof" diye bulut kalkar. Bilbo hapşırır; Babaanne'nin yanaklarına ve Feza'nın burnuna 3 sn un konar (`ESLER16.sus`); herkes güler. `p_mt_un`.
2. **Lastik hamur** (mevcut oklava, yol/160). Eşik geçince iş anında ilerler. Parmak tezgâhı aşarsa hamur uzar ve "boyng" diye geri oturur. 3 hamlede biter. `p_mt_ac`.
3. **Kalıp.** Seçenekler halka ve çiçektir; `V16.kalipKalp` ise üçüncü seçenek olarak kalp gelir. Seçilen kalıp havadan hamura "pat" diye iner (ezilme yayı). Babaanne artan hamurdan minik bir kalp yapar; kalp tezgâhın rafında kalır. `p_mt_kalip_sec`. Seçim `V16.kalip`'e yazılır.
4. **Kabar ve çevir** (yeni). Tavada iki pişi vardır; ikisi de balon gibi kabarır (y ölçeği 1 → 1,35, nefes alır gibi) ve 6 kabarcık "pıt pıt" patlar, "tıss" sesi gelir. `p_mt_cevir`.
   - Dokununca pişi havaya fırlar ve döner. Havadayken her dokunuş +1 takla ve "vuu" sesi ekler. Tavaya "pof" diye iner ve jöle gibi titrer.
   - 1. pişi düz döner.
   - 2. pişi çok yükseğe uçar (`p_mt_ucti`), 1 sn ekrandan çıkar, sonra Babaanne'nin spatulasına konar. Babaanne gururlu bir poz verir.
   - 2,5 sn dokunulmazsa Babaanne spatulayla kendisi çevirir (`mutfak_cevir`).
   - Pişi ASLA yanmaz.
5. **Buhar şekilleri.** Tava buharına dokununca buhar sırayla kalp, yıldız, bulut, minik kemik ve Pırıl'ın ibiği şeklini alıp süzülür (5 önbellekli Path2D, `false` döner). `p_mt_buhar` bir kez.
6. Bilbo'nun başı uçan pişiyi aşağı yukarı izler.

### 6.4 Sofra (X.sofra, ≈ 40 sn)
1. **Dört yer, resimli kartlar** (yazı yok): Babaanne'nin tabağında yumak, Feza'nınkinde kalp, Pırıl'ın minik tabağında yıldız resmi vardır. Bilbo'nun kabı yerde, masanın sağındadır.
   - Mevcut tepsi sürükleme ya da tabağa dokunma kalır.
   - Tabak dolunca sahibi tepki verir: Babaanne alkışlar, Pırıl takla atar (`drFree()` ise `drMode('sevin')`), Bilbo kuyruk sallayıp oturur (onun kabına bisküvi konur). `p_mt_sofra`.
2. **Sallanan tepsi.** Sürüklerken yemek yayla sallanır ("tıngır" sesi). Hızlı sürüklenince köfte havaya hoplar ama yine tepsiye konar; ASLA düşmez. Babaanne önce şaşırır, sonra rahatlayıp güler.
3. **Yüz yapma** (yanlışı yok). Kâselerde domates dilimi, zeytin, peynir, reçel ve `V16.bal` ise bal durur. Herhangi bir kâseye dokununca sıradaki tabağa sıradaki parça konur: zeytin göz, domates gülümseme, peynir saç, reçel pembe yanak.
   - Biten yüz göz kırpar ve kıkırdar.
   - Babaanne'nin tabağına maydanoz bukleleri gelince kendi saçına benzediği için kahkaha atar.
   - Dolu tabağa dokununca ifade değişir: gülümseme → göz kırpma → dil → "o" ağız → kahkaha. Her biri bir nota çalar.
   - `p_mt_yuz`.
4. **Katık imzası** (mevcut akış). İlk seçilen katık kâsesi imza olur: `V16.secilenKatik`, `s.tamam=true`. `p_mt_katik_sec`.
5. **Saklambaç.** Sofra adımında Bilbo kendi yanından (sağdan) masa örtüsünün altına girer: örtü kabarır, kuyruk dışarıda sallanır. Örtüye dokununca başını çıkarıp havlar; başında sırayla peçete, minik ekmek ya da dışarıda dil olur. Hiçbir şeyi ilerletmez. `p_mt_saklambac`.
6. **Çay.** Çaydanlığa dokununca iki ince belli bardak "şırr" diye dolar ve buhar kalp olur. Bardaklara dokununca "çın" der: dolu bardak kalın, boş bardak ince ses verir; üçü sırayla çalınınca C-E-G motifi tekrarlanır. Şekerliğe dokununca küp şeker "plop" diye düşer ve halka yayılır. `p_mt_cay`.
7. **Final dalgası.** Örtüdeki 13 yıldız soldan sağa 0,05 sn arayla yanar (`zincir`). `p_mt_kahvalti`. Babaanne tepsiyi terastaki yastıklı köşeye taşır (yürürken, sıra korunarak).

---

## 7. Final: "Hep birlikte kahvaltı" (MUTFAK, mutfak-aile16.js; teras, X.final, ≈ 18 sn)
- **Tetik** (bolum16, değişmez): `MutfakOyun16.tamam && !MutfakAile16.final && |P.x−X.final| < 120 && P.ground` → `MutfakAile16.finalBasla()` → `P.ucus = koltuk` (`'k16AileSofrasi'`), ardından `ESLER16.devral('final',{kim:'ikisi',cizme:true})`. Final modülü Babaanne ve Bilbo'yu `babaanne15Ciz`/`bilbo15Ciz` ile kendisi çizer.
- **Oturma, soldan sağa:**
  - Babaanne X.final−105, yastıklı köşede: `otur` pozu varsa o, yoksa `otur_saril`.
  - Feza X.final, minderde: `fezaCizPoz` `binis`, `opt.mutfakOnluk`.
  - Bilbo X.final+95, mama kabının yanında: `otur`, beresi başında.
  - Pırıl sehpanın sağ üstünde (X.final+40, y≈600); kimsenin yüzünde değil.
  - Bahçe dostları Bilbo'nun da SAĞINDA, korkulukta ve yerde: Pıtpıt, civcivler (kabuk şapkalı da), serçeler (`civciv16Ciz` varsa).
- **Akış:**
  - 0–2,5 sn: herkes oturur; `p_mt_afiyet`.
  - 2,5–8 sn: yeme anı. Her dokunuş sıradaki hareketi oynatır, hiç dokunulmazsa sıra 9 sn'de kendiliğinden tamamlanır:
    1. Feza bir ısırık alır, kırıntılar dökülür.
    2. Babaanne'ye bir lokma uzatır; Babaanne yanağına el koyup abartılı bir "mmm" yüzü yapar.
    3. Pırıl bir kırıntı tadar, ibiği ışıldar.
    4. Feza bisküviyi SAĞA, Bilbo'nun kabına atar (mevcut atış, yönü çevrilmiş); Bilbo kıtır kıtır yer ve `pati` verir.
    5. Çay bardakları "çın" der.
    Yaklaşık 6. sn'de bir serçe Babaanne'nin başına konar; Babaanne kıpırdamadan gözlerini yukarı çevirip kıkırdar.
  - 8–11,5 sn: tarif kartı. Kart Babaanne'nin eline uçar; üstünde 4 malzemenin resmi, seçilen kalıp, katık ve varsa bal vardır. Babaanne kartı kalbine bastırır.
  - 11,5–14 sn: sarılma (`sarilYumurta` + `saril`); `p_mt_sevgi`.
  - 14–18 sn: yukarı süzülen kalp ve güneş ışınları.
  - t = 18: `OLAY 'mutfakSabah16'` → bolum16 → `omFinalPlanla(.45)` → sabah.
- **Dokunuşlar** (zamanlamayı değiştirmez, kilit içinde bile tepki verir):
  - çay bardağı: tokuşturma, `p_mt_cin` (bir kez)
  - Bilbo: kuyruk sallar, `karin`
  - Babaanne: `opucuk`
  - Pırıl: takla
  - hayvanlar: hoplar
- **Sabah:** `shF6Hizli` yolu korunur. Uyku öncesi cümle `p_mt_uyku`, sabah anlatıcısı `a_mt_final1`, ardından genel `a_final2` ve `a_final3` (KOORD, sahne.js). `MutfakResim16.hediye`: seçilen kalıpta pişi, katık, çay; `V16.patik` ise yanında bir çift örgü patik (SAHNE).
- **Yedek:** KOORD `omSonYedek`'e B16 dalı ekler (§13).

---

## 8. Karakterler (ESLER, esler16.js) ve Pırıl
- **Çizim.** Babaanne ve Bilbo yalnız `babaanne15Ciz(c,x,y,olcek,t,o)` ve `bilbo15Ciz(c,x,y,s,t,o)` ile çizilir. B15'in eşlik nesneleri (`BABAANNE15`, `BILBO15`) B16'da yoktur ve kullanılmaz; babaanne15.js ve bilbo15.js B16'da yalnız çizim işlevlerini açar.
  - Babaanne `o.mutfak=true` (önlüklü) ve `o.sepet=false` ile çizilir.
  - ESLER kendi hasır kahvaltı sepetini Babaanne'nin ön eline çizer (`mutfakBabaanne16Eller.onX/onY`; en ≈ 30, boy ≈ 18). Sepetin içi `V16.sepet`'e göre görünür biçimde dolar: maydanoz, domates, yumurta, un kesesi, katık kâseleri, bal, kalp kalıbı, çorap.
- **Takip ve sıra:** Babaanne ≤ Feza−85 (tercihen −100), Bilbo ≥ Feza+75 (tercihen +85).
  - Hız: Babaanne en çok 260, Bilbo en çok 320 birim/sn.
  - Yürüme fazı kat edilen yoldan hesaplanır: Babaanne adım boyu 64; Bilbo yürüyüşte 30, koşuda 62.
  - Feza geri yürürse Babaanne `don` 0 → 1 (≈ .45 sn) ve `yonEski` ile gerçekten döner, aynı yöne yürüyerek çekilir. Bilbo `yw` ile döner.
  - Kimse kimsenin içinden geçmez; devral eden sahip de bu kurala uyar.
- **Eşlik zemini** `MUTFAK16.Z(x)`: yalnız katı (`1`) yüzeylerin profili, basamak kenarlarında ±13 birim yumuşatılır. Tek yönlü raflar ve cisimler eşlikçiler için yoktur; Feza raftayken onlar yerde, aynı x sırasıyla yürür.
  - +1 satırlık basamakta Babaanne diz kaldırıp adım atar, inişte `yuru_in`; Bilbo `zipla` ile hoplar.
- **Düğme.** Kimse zıplama düğmesinin ekran kutusunda durmaz. Babaanne düğmeye girecekse kamera kuralı (B12/B14 dalı) bunu önler. ESLER her kare denetler ve ihlali `console.warn('esler16 dugme')` ile bildirir (test görür).
- **Pırıl'ın yeri.** yerlesim15.js'teki `stepDragon` sarmalama kalıbı B16 için esler16.js'te yeniden yazılır (piril.js'e dokunulmaz).
  - Dinlenme yeri Feza'nın ön üstüdür (x+40, y−110).
  - Babaanne'nin ve Bilbo'nun baş kutusuna ve `MutfakOyun16.yasakKutu()`'ya girmez.
  - Pırıl serbest değilken (`drFree()` yanlışsa: taşıma, kurtarma, yol gösterme) karışılmaz.
- **Üstteki süsler** (`sus`): Babaanne `un`; Bilbo `civciv` (n), `corap`, `bere`, `yumak`, `un`; Feza `un`, `saman`, `hapsu`. Çizim işlevini ilgili bölge `ESLER16.susCiz(ad,fn)` ile kaydeder. ESLER, Babaanne ve Bilbo'nun süslerini onlardan hemen sonra çizer; Feza'nın süslerini `cizOn` katmanında, Feza'nın baş noktasına (yaklaşık `P.x+P.f*2`, `P.y−66`) çizer.
- **Tarif kartı balonu:** `ESLER16.kart(goster, sn)`. Babaanne'nin başı üstünde, 4 resim yuvası vardır (maydanoz, domates, yumurta, un); dolu olanlar renkli, eksikler siluettir. Her yeni malzemede 2 sn kendiliğinden görünür.
- **Dokununca:** Babaanne sırayla el sallar, sepeti gösterir, öpücük atar, göz kırpar. Bilbo sırayla havlar, döner, `karin` yapar, pati verir, silkelenir. İkisi de `false` döner.
- **Bilbo'nun nokta tahmini:** `ESLER16.bilboNokta()` önce `window.BILBO15_NOKTA`'yı kullanır (B15 sahibinden istek); yoksa poz başına sabit kayma tablosu kullanılır.

---

## 9. Görsel dil ve performans (DEV: dev16.js, SAHNE: mutfak-sahne16.js)
- **Görsel dil: "rüya ölçeği, dev ama yumuşak."**
  - Eşyalar oyuncak gibidir: yuvarlak hatlar, sıcak kahve kontur (`#5a3d34`, 2,5–3 birim), 2–3 tonlu mat gölge ve üstte tek bir sıcak ışık kenarı. Parlak plastik benek yok.
  - Dünya ölçekleri: maydanoz sapı 300, domates r55, kabak eni 160–200, kavanoz boyu 120–200, un çuvalı 100, tahta kaşık 400, koltuk minderinin eni 240.
- **Basılabilir yüzey dili** (bütün bölümde tek): üstüne basılan her yüzeyin açık krem bir üst kenarı (`#fff3d6`, 3–4 birim) ve görünür kalınlığı (6–12) vardır.
  - Basılamayan süsler daha soluktur ve arkada durur.
  - Hareketli platformun altında yere düşen yumuşak bir gölge vardır (`DEV16.golge`).
  - Zıplatıcılar dururken hafifçe nefes alır; basınca abartılı ezilip uzar (`o.ez`).
  - Malzemeler altın hâleyle süzülür.
- **Katmanlar:**
  1. uzak: gök, tepeler ve hep görünen taş ev (paralaks .15)
  2. orta: dev bitkiler, kümes duvarı, raf arkası, duvarlar (paralaks .5)
  3. oyun katmanı
  4. ön plan: yalnız ekranın alt köşelerinde, ≤ %8, bulanık yaprak ya da un zerresi. Feza'yı ve düğmenin çevresini kapatmaz.
- **Mekânlar:**
  - Bahçe: damarlı dev yapraklar, cam gibi kırılan çiy damlaları, terakota saksılar, sardunya, çakıl. Böcek ve solucan YOK.
  - Kümes: saman altını, ahşap tahtalar, beyaz benekli kırmızı Pıtpıt, ponpon gibi civcivler.
  - Balkon: cumba, ahşap korkuluk, rengârenk havlu ve çarşaf bayrakları.
  - Kiler: ahşap raflar, etiketsiz renkli kavanozlar, bez çuvallar, sarımsak örgüsü, bakır tepsi; serin yeşil-mavi gölge ve pencereden sıcak ışık huzmesi.
  - Salon: kadife koltuk, kilim, kitaplık, perde; yumaklar YD15 dilinde.
  - Mutfak: mevcut paneller korunur ama ayrışır. Bakır tavalar yalnız 1. odada, çini şerit yalnız 2. odada. 2. odada ocak davlumbazı, ekmek ve pişi rafı. Odalar arasında yumuşak geçiş, 2400 sert eşiği yok.
  - Canlanan mutfak arka paneli (21792–22992, SAHNE): bakır ve tereyağı sarısı, mint çekmeceli dolaplar, asılı kepçeler.
- **Küçülme ve büyüme:**
  - Küçülme (DEV): dünya resmi 2,4 sn'de Feza'nın ayağı çevresinde 0,4'ten 1'e büyür, pırıltı yağar. Yalnız önbellek tuvalleri ölçeklenir. Grid yüzeylerinin çizimi bu sürede soluklaşarak belirir (alpha 0 → 1).
  - Büyüme (DEV + SAHNE): kapı ışığı 0,7 sn'de altın bir parıltıyla dolar. Mutfak arka planı 1,25'ten 1 ölçeğine yerine oturur. DEV, `window.MT16_GECIS = {k: 0..1, x: merkez}` yazar; SAHNE `arka()` içinde bunu okuyup panelini (x, 720) çevresinde ölçekler. Karakterler ve Feza hep net kalır.
- **Performans:**
  - Önbellek en çok 4 resim + 4 zemin paneli tutar (LRU) ve `min(S, 1.5)` ölçekte çizer.
  - Kameranın önündeki sıradaki panel karede EN ÇOK bir iş olarak ısıtılır (`DEV16.isit()`; mutfakta `MutfakResim16` kendi kuyruğuyla).
  - Karede gradyan yok, ekran dışı eleme yapılır, parçacıklar sabit havuzdandır.
  - mutfak-sahne16'nın B16'ya özgü kodu yalnız `BOLUM_NO===16` ve ilk çağrıda kurulur; diğer bölümlerde bellek kullanmaz.
- **Hedef ölçüm:** `OYUN.kareMs` ortalaması ≤ 12 ms, p99 ≤ 20 ms (masaüstü GPU, `?cihaz=tablet`).

---

## 10. Ortak arayüzler

### 10.1 `window.MUTFAK16` (bolum16.js, KOORD; B15'in `YUN15`'i örnek alınmıştır)
```js
MUTFAK16 = {
  T, M16X0: 20640, CANLI_W: 1200, X: {...§4.2}, mx(eskiX),          // sabitler
  bas,                                     // ?b16x sütunu (yoksa 10)
  bolge(x) → 'kapi'|'bahce'|...|'teras',  dn16Gun(x) → 0..1,  Z(x) → eşlikçi zemini y,
  zaman,                                   // oyun saati (sn), carrier guncelle'de artar

  // GEOMETRİ (yalnız yükleme anında, oyun.js'ten önce; aralık dahil):
  zemin(c0, c1, satir, stil),              // c0..c1 sütunlarında satir ve altı katı (1), üstü boş
  raf(c0, c1, satir, stil),                // grid[satir][c] = 2 (tek yönlü)
  yuzeyler,                                // [{tip:1|2, c0, c1, satir, stil}] DEV16 varsayılan çizimi için

  // NESNE: NESNELER'e 'mutfakAilesi' ve 'k16Esler'den ÖNCE ekler. x = o.x ?? nx(c)
  nesne(tip, c, y, o) → n,

  // DURAK: her kayda bir görünmez 'k16Durak' taşıyıcı (kamera ortasına kenetlenir, x0..x1 içinde)
  durak({ ad, x0, x1,                      // SÜTUN aralığı
          kur(), adim(dt), cizArka(tm), ciz(tm), cizOn(tm),
          dokun(x, y, id) → bool, surukle(x, y, id) → bool, birak(x, y, id),
          tus(code) → bool,                // yalnız KeyE / Enter
          hedef() → {x, y} | null,         // YALNIZ ana yoldaki ileri nokta (y = o sütunun katı yüzeyi)
          mesgul() → bool }),              // Feza durakla oynarken true (son 6 sn'de etkileşim) → HEDEF null
  karakter(fn),                            // fn(tm): Babaanne/Bilbo ile aynı katmanda, onlardan hemen önce (ESLER çağırır)
  sonra(fn),                               // fn(dt): eşlikçi adımından hemen sonra
  hedef(),                                 // HEDEF kaynağı (oyun.js); aşağıdaki kurallar

  // ZIPLATICI (R3, R5, R6):
  zipla(o, guc),                           // ustune(o, vy) içinde çağır: P.vy=-guc; P.ground=false; P.bounce=true;
                                           //   P.dj=true; P.buf=0; P.jumpT=0; P.coyote=0; o.ez=1; o.zipT=zaman; OLAY 'mt16Zipla'
  zipBak(o, guc),                          // guncelle(o, dt) içinde çağır: OYUN.ustundeki===o && P.ground &&
                                           //   zaman-(o.zipT||-9) > .15 → zipla (aynı cisme yeniden yürüyerek çıkışta da çalışsın)
  kasa(c),                                 // yardım kasası: c sütununda zeminde gizli 'ustten' w60 h40;
                                           //   Feza ±100 içinde, yerde, 6 sn'de ≥3 zıplama yapıp yukarı çıkamadıysa "pof" ile belirir

  // ÖDÜL VE SES:
  sepeteAt(tur, x, y, {renk, sure:.9}),    // Babaanne'nin sepetine yay çizerek uçar (ESLER16.sepetNoktasi), varınca
                                           //   V16.sepet.push({tur, renk}) + OLAY 'mt16Sepet'
  malzeme(ad, x, y),                       // V16.malz[ad]=true + sepeteAt + ESLER16.kart(true,2) + OLAY 'mt16Malzeme' {ad}
  soyle(k),                                // SES.LINES[k] varsa SES.soyle(k); yoksa sessizce geçer
  ovgu(),                                  // çağrıların 1., 4., 7. ...'sinde ve son övgüden ≥ 25 sn sonra söyler;
                                           //   p_mt_ov1..ov5 sırayla döner
  gul(),                                   // p_mt_gul, en çok 25 sn'de bir
  fx: { pof(x, y, tur, n), nota(x, y, n), kalp(x, y), yildiz(x, y), tuy(x, y, renk), damla(x, y) },
                                           // DEV16.fx varsa ona, yoksa motorun burst'üne gider.
                                           // tur: 'yaprak'|'saman'|'un'|'tuy'|'kopuk'|'toprak'|'hav'
  dekor(fn)                                // fn(x, y): süs tepkisi; EN SONDA denenir, ASLA yutmaz
}
```

**Dokunma yönlendirici** (bolum16.js'te, mevcut olanın genişletilmiş hâli; yakalama evresinde):
1. `DURUM==='oyun'` değilse ya da final sürüyorsa (`MutfakAile16.final`) karışmaz.
2. Görünür düğme dairesi (`GIRDI.dugme`, r+5) oyunundur.
3. Dünya noktası mevcut formülle hesaplanır.
4. Deneme sırası: kaşık zilleri → x0..x1 ±300 içindeki duraklar (Feza'ya yakın olan önce) → `MutfakOyun16.dokun` → `dekor` işlevleri ve `MutfakResim16.dokun` (yutmaz).
5. `true` dönerse olay yutulur, işaretçi yakalanır; `surukle` ve `birak` yalnız o sahibe gider.
6. `P.ucus` doluyken durakların `dokun`'u yine çağrılır (tepki için) ama olay ASLA yutulmaz; uçuş sahibi `girdi`yi okur.

Klavye: Space her zaman zıplar. E ve Enter sırayla şunları dener: durak `tus` → `MutfakOyun16.tus` → kaşık.

**`hedef()` kuralları:**
1. `P.ucus` ya da `V16.final` → `null`.
2. Feza'nın bulunduğu bölgenin durağı `mesgul()` ise → `null`.
3. Durakların `hedef()` dönüşlerinden `x ≥ P.x−65` olanların en yakını seçilir.
4. Durak hedefi yoksa: `MutfakOyun16.hedef()`; o da `null` ise ve sofra bittiyse → `BOLUM.final`.
5. Üst yoldaki malzeme ASLA hedef olmaz; onu Pırıl'ın cümlesi ve ışığı gösterir.

**Çizim sırası (B16):**
1. `MutfakResim16.arka` (DEV dev dünyayı, SAHNE mutfağı çizer)
2. `MutfakResim16.zemin` → DEV16 varsayılan yüzeyleri (stil ≠ `kendi`) → `MUTFAK16.cizArka(tm)` (durakların `cizArka`'sı, kamera ±400 elemesiyle)
3. NESNELER `ciz`: durak taşıyıcıları ve durak nesneleri → `mutfakAilesi` (kaşıklar, tezgâhlar, tabure, final) → `k16Esler` (`karakter` işlevleri → Babaanne → Bilbo → onların süsleri)
4. Feza
5. Pırıl
6. NESNELER `cizOn`: durak `cizOn` → `MutfakOyun16.cizOn` → `k16Esler.cizOn` (Feza süsleri)
7. efektler (fx)
8. `MutfakResim16.on` (ön plan; dev bölgede DEV)

Her çağrıdan sonra kanca `g.setTransform(S,0,0,S,-cam.x*S,-cam.y*S)` yapar ve `globalAlpha=1`, `globalCompositeOperation='source-over'` olarak sıfırlar. Hatalar `omHataBildir('mutfak16.'+ad+'.'+fn, e)` ile bildirilir, oyun durmaz.

### 10.2 `window.DEV16` (dev16.js, DEV)
```js
DEV16 = { stil: {kontur, kalinlik, ustKenar, palet}, onbellek(ad, w, h, fn) → tuval,
          yuzeyCiz(stil, x0, y, x1, kalinlik), golge(x, y, w), isit() → bool,
          kucul(sn), buyu(sn), get olcek, fx: {...§10.1 fx ile aynı imza} }
```
DEV, `MutfakResim16.arka/zemin/on`'u çağrı anında YALNIZ B16'da sarar:
- Kamera x < M16X0+200 iken dev dünya çizilir.
- Kamera geçişteyse önce dev dünya, sonra kitchenOne'ın sol kenarı (kapı pervazı sütunu `on` katmanında dikişi gizler) çizilir.
- Sonra özgün işlev çağrılır.
- `zemin` sarıcısının sonunda `MUTFAK16.cizArka(tm)` çağrılır.

### 10.3 `window.ESLER16` (esler16.js, ESLER)
```js
ESLER16 = { sifirla(x), ba, bi,                         // ba/bi: {x, y, yon, poz} salt okunur
            devral(sahip, {kim:'ba'|'bi'|'ikisi', cizme:false}) → true, birak(sahip),
            git(kim, x, {hiz}), bak(kim, yon), poz(kim, ad, sn),   // devralınmışken (sn yoksa kalıcı)
            tepki(kim, ne, sn),                         // devralınmadan da kısa tepki
            sus(kim, ad, deger|sn|true|false), susCiz(ad, fn),     // kim: 'ba'|'bi'|'fe'
            sepetNoktasi() → {x, y}, bilboNokta() → {basX, basY, sirtX, sirtY, agizX, agizY, yon},
            kart(goster, sn), cizerMi: true }
```
- Babaanne pozları: `dur yuru yuru_in el_salla isaret or otur_or alkis saril ort sasir sepette goster otur_saril opucuk yumak_goster mutfak_yogur mutfak_cevir mutfak_sun`.
- Bilbo pozları: `dur yuru kos otur yat zipla kokla havla uyu sepette kay yakala silkelen don hapsir karin pati kasin esne kovala otur_in kalk yat_in yat_kalk`.
- Olmayan poz istenirse en yakın yedek kullanılır: `cek` → `mutfak_sun`, `tat` → `mutfak_sun` + ifade `mutlu`, `otur` → `otur_saril`, ifade `kahkaha` → `mutlu` + 6 Hz omuz sarsıntısı.
- `OLAY 'mt16Tepki' {kim, ne, sn}` de dinlenir.
- Nesne `'k16Esler'` hep NESNELER'in sonunda tutulur.

### 10.4 MutfakOyun16 / MutfakAile16 eklemeleri (MUTFAK)
- `MutfakOyun16`: mevcutlar (`kur adim ciz cizOn dokun surukle birak tus hedef tamam durum`) + `calisma`, `yasakKutu()`, `tamamla(i)`.
- `MutfakAile16`: mevcutlar (`kur adim ciz finalBasla elPoz onluk ayakYuksekligi final finalT`).
  - `onluk()` yalnız `V16.onluk` ya da `Q.a_mutfak16` iken çizer.
  - `ayakYuksekligi()` → 0.
  - Babaanne ve Bilbo'nun kendi takibi ve çizimi KALKAR (finalde devral ile çizilir).
- `OLAY 'mutfakIs16' {tur, adim, bitti}` korunur.

### 10.5 MZ16 (muzik16.js, MUZIK)
- Mevcut `bagla cubuk karisim dokun birak bitti` korunur.
- Eklenenler:
  - `MZ16.sfx(ad, o)`: adı tanımlı değilse sessizce geçer.
  - `MZ16.nota(i)`: Babaanne ezgisinin i. notasını çalar; mandal, kapak, ip ve kavanoz dizileri bunu kullanır.
  - `MZ16.ezgi()`: müzik kutusu ve koro için kısa tam cümle.
- Evre artık `MUTFAK16.bolge(P.x)`'ten okunur:
  | evre | çalgı ve hız |
  |---|---|
  | kapi | flüt 84 |
  | bahce | piyano + pizz 100 |
  | kumes | + tahta vurmalı 104 |
  | balkon | arp 96 |
  | kiler | loş pizz 92 |
  | salon | vals hissi 90 |
  | mutfak, pisi | piyano 100 (mevcut) |
  | canli | tencere vurmalıları 116 |
  | teras | flüt 94 (mevcut) |
  | final | tek nota (mevcut) |
- `sfx` adları: `pof ting tok dum tek cit sirr cin boing pit tik ciz hisir gidak cik vuu cek dudu guguk sakir vicik oklava boyng tis tingir plop kikir hapsu zincir kutu tada`. `gidak` kısık bir tahta tıkırtısıdır, gerçek tavuk taklidi değildir.
- Her `sfx` müziği en çok 1,5 sn kısar.
- Dosyanın sonundaki "her işte p_aferin" satırı KALKAR.

### 10.6 `V16` (index.html, KOORD)
```js
var V16 = { kucuk: true, malz: {maydanoz:false, domates:false, yumurta:false, un:false}, katik: [], bal: false,
            kalipKalp: false, kalip: null, secilenKatik: null, patik: false, bere: false, civciv: false,
            onluk: false, sepet: [], final: false };
```
| alan | kim yazar |
|---|---|
| `malz.maydanoz`, `malz.domates` | BAHCE |
| `malz.yumurta`, `civciv`, `patik` | KUMES |
| `malz.un`, `katik`, `bal` | KILER |
| `bere`, `onluk`, `kucuk` (büyüme), `kalipKalp` | SALON |
| `kalip`, `secilenKatik`, `final` | MUTFAK |
| `sepet` | MUTFAK16 |

`?b16x` ile atlanan bölgelerin alanları KOORD tarafından "yedekle gelmiş" sayılır (§15.2).

### 10.7 Olaylar (önek `mt16`)
- Yeni: `mt16Kucul`, `mt16Buyu`, `mt16Malzeme {ad}`, `mt16Sepet {tur}`, `mt16Zipla {o, guc}`, `mt16Havuc {asama: 'bas'|'cek'|'pat'|'bitti'}`, `mt16Corap {asama: 'bin'|'kalk'|'bitti'}`, `mt16Kaydir`, `mt16Onluk`, `mt16Bere`, `mt16Patik`, `mt16Tepki {kim, ne, sn}`, `mt16Dokun {ad}` (müzik için).
- Korunanlar: `bolum16Basla`, `mutfakIs16`, `mutfakSabah16`.

### 10.8 Nesne türü adları
Her tür `k16` + Ad ile başlar (`k16Marul`, `k16Terazi`...). Bir türü yalnız sahibinin dosyası kaydeder.

---

## 11. Dosya sahipliği ve aşamalar
| ajan kimliği | aşama | YALNIZ bu dosyalara yazar |
|---|---|---|
| `b16-koord` | 0 ve 2 | src/bolum16.js, index.html, sw.js, src/oyun.js (yalnız §13), src/ses.js, gen_voice.py, sesler16.js (üretilir), src/sahne.js (yalnız B16 dalları), oyunun CLAUDE.md'si, src/BOLUM16.md. Aşama 0'da ayrıca §11.1'deki saplamalar ve sabit bağlama |
| `b16-dev` | 1 | src/dev16.js |
| `b16-sahne` | 1 | src/mutfak-sahne16.js |
| `b16-esler` | 1 | src/esler16.js |
| `b16-bahce` | 1 | src/bahce16.js (Z0, Z1) |
| `b16-kumes` | 1 | src/kumes16.js (Z2), src/camasir16.js (Z3) |
| `b16-kiler` | 1 | src/kiler16.js (Z4) |
| `b16-salon` | 1 | src/salon16.js (Z5, Z6), src/canli16.js (Z7b) |
| `b16-mutfak` | 1 | src/mutfak-oyun16.js, src/mutfak-aile16.js |
| `b16-muzik` | 1 | src/muzik16.js |
| `b16-dogrula` | 2 | kod yazmaz; yalnız scratchpad/b16/ altında betik, ekran görüntüsü ve rapor |

- **B16 ajanlarının DOKUNMAYACAĞI dosyalar** (B15 cila sahiplerinindir): babaanne15.js, bilbo15.js, yerlesim15.js, tepki15.js, dunya15.js, kuzu15.js, B15 durak dosyaları, feza.js, piril.js, B15'in ortak yün modülü.
  - B16'nın bunlardan isteği varsa `scratchpad/b16/istek/B16_<ajan>.md` dosyasına yazılır.
  - Bu sözleşmenin kendi istekleri §11.2'dedir.
- **Ortak dosya kilidi:** index.html, sw.js, oyun.js, ses.js, gen_voice.py, sahne.js ve CLAUDE.md B15 cilasıyla ortaktır.
  - Düzenlemeden önce `scratchpad/b16/ortak.kilit` klasörü `mkdir` ile alınır ve içine `sahip.json {kim, t}` yazılır.
  - Kilit en çok 10 dk tutulur, iş bitince silinir.
  - 30 dk'dan eski kilit sahipsiz sayılır.
  - Değişiklik yalnız `Edit` ile küçük ve hedefli yapılır; dosya baştan yazılmaz.
- Bir ajan başka ajanın dosyasında hata görürse düzeltmez; `istek/B16_<sahip>.md`'ye yazar.

### 11.1 Aşama 0 (`b16-koord`, tek başına; bitince öteki 9 ajan paralel başlar)
1. bolum16.js'i yeniden yazar:
   - grid'den okuyan `topOf`, `cell` ve `yuzey` küresel adları (vlib16 `yuzey`'i kullanır), `nx`, `nesne`
   - COLS 634, `BOLUM` (bolgeler, kamera, final X.final, baslangic), `B16_YAKIN`
   - `MUTFAK16` (§10.1, tam çalışır), `?b16x` (§15.2)
   - kaşık zilleri (X.kasik; çizim elemesi `cam.x > 560` yerine görünürlük denetimi)
   - `Mutfak16 = {ses, kamera}` (oyun.js uyumu; tezgâh listesi `[X.kofte, X.pisi, X.sofra, X.final]`)
   - `mutfakAilesi` türü ve `mutfakSabah16` dinleyicisi
2. index.html: `V16`; B16 yükleme satırı `['babaanne15','bilbo15','dev16','esler16','bahce16','kumes16','camasir16','kiler16','salon16','canli16','mutfak-oyun16','mutfak-aile16','muzik16']`. Hepsi oyun.js'ten önce yüklenir.
3. Saplamalar:
   - bahce16, kumes16, camasir16, kiler16, salon16, canli16: yalnız koruma satırı ve dosya başı açıklama.
   - dev16: düz pastel gök + zemin, bütün `yuzeyler`'i basit krem üst kenarlı kutu olarak çizer, `MutfakResim16` sarıcıları ve `cizArka` çağrısı.
   - esler16: basit takip (Babaanne P.x−100, Bilbo P.x+85, `Z(x)`), çizim, bütün API yöntemleri (basit ya da boş).
4. Eski sabitleri `MUTFAK16.X`/`mx`'e bağlar (§14 listesi). mutfak-oyun16, mutfak-aile16, muzik16 ve mutfak-sahne16'da YALNIZ sabit satırlarına dokunulur. mutfak-aile16'da ayrıca `window.ESLER16` varken Babaanne/Bilbo takibi ve çizimi final dışında kapatılır. Bu, o dosyalara Aşama 0'daki tek dokunuştur; Aşama 1'de dosyalar sahiplerinindir.
5. oyun.js'te §13'teki 7 değişiklik.
6. sw.js: SRC'ye `'dev16','esler16','bahce16','kumes16','camasir16','kiler16','salon16','canli16'` eklenir, CACHE bir artırılır.
7. Duman testi: `?bolum=16&atla&sessiz` ve `b16x` = 10, 516, 600 → hata 0, finale kadar yürünür. `?bolum=15` ve `?atla&sessiz` (B1) açılır.
8. `ilerleme/b16-koord.json` → `{"yuzde":100,"simdi":"Aşama 0 bitti","ss":...}`.

### 11.2 B15 sahiplerinden istekler (isteğe bağlı; yoksa §10.3'teki yedekler kullanılır)
- `babaanne15Ciz` ve `bilbo15Ciz` imzası ile B16'nın kullandığı `o` alanları DEĞİŞMEZ:
  - Babaanne: `poz yon don yonEski pozT pozB gecis faz ifade sepet mutfak u`
  - Bilbo: `poz yon yw ywV kuyruk agiz ezil u faz`
  - `mutfakBabaanne16Eller.onX/onY/sepetX/sepetY` de değişmez. Değişecekse önce `istek/B16_koord.md`'ye haber verilir.
- Babaanne pozları: `otur` (sofrada oturup yeme), `cek`, `tat`; ifade `kahkaha`.
- Bilbo: her `bilbo15Ciz` çağrısında `window.BILBO15_NOKTA = {basX, basY, sirtX, sirtY, agizX, agizY, yon}` yazılması.
- feza.js: dış kontur halkasına B16 için sıcak kahve `'#8a5a48'` (b3/b9 satırının yanına, ≈ 1021). `fzShoe(x, ax, ay, rot, far)` imzası değişmez (patik sarıcısı).

### 11.3 Aşama 2
- **`b16-koord`:**
  - `istek/*` dosyalarını toplar; SES16 satırlarını ses.js'e ekler (§12), `python gen_voice.py --bolum16` çalıştırır.
  - index.html'e `sesler16.js` satırını, sw.js CORE'a `'./sesler16.js'` ekler, CACHE'i bir daha artırır.
  - CLAUDE.md'deki B16 satırını günceller ve bu belgenin §17 günlüğünü yazar.
- **`b16-dogrula`:** §15'i uygular ve `scratchpad/b16/DOGRULA16.md`'ye ajan ajan bulgu listesi yazar.
- **Düzelt:** her sahip yalnız kendi dosyasındaki bulguları düzeltir.

---

## 12. Ses
### 12.1 Banka ve kurallar
- Önek: Pırıl `p_mt_`, anlatıcı `a_mt_`. Babaanne konuşmaz.
- Ayrı banka `sesler16.js` (KOORD):
  - gen_voice.py'ye `OUT16 = os.path.join(ROOT, "sesler16.js")` ve `bolum16(key)` = `^(p|a)_mt_` eklenir.
  - `--bolum16` yalnız bunları yazar. Varsayılan çalıştırmada k16 ayrı yazılır ve `rest`ten hariç tutulur. `write_out` başlığı Bölüm 16 olur.
  - Ses `tr-TR-EmelNeural`; `p_` için −3% +16Hz, `a_` için −18% −3Hz. ffmpeg ile baştaki ve sondaki sessizlik kırpılır.
  - "check (unusual speed)" uyarısı veren satır dinlenip yeniden yazılır.
- ses.js (KOORD):
  - `/*SESLER*/` bloğuna satırlar eklenir.
  - `SES_TEK`: bütün `/^(p|a)_mt_/` anahtarları, şunlar HARİÇ: `p_mt_ov1..5`, `p_mt_bir`, `p_mt_iki`, `p_mt_uc`, `p_mt_gul`, `p_mt_corap_kay`.
  - `SES_SAHNE`: `p_mt_uyku`, `p_mt_giris`, `a_mt_final1`, `p_mt_sevgi`, `p_mt_afiyet`.
  - `soyle()` içinde `BOLUM_NO===16` dalı: `/^p_dost/` ve `/^p_aferin/` susturulur (orman cümlesi dahil).
- sahne.js (KOORD): `uykuK` B16 → `'p_mt_uyku'`; `shFk` B16 → `a_final1` yerine `'a_mt_final1'`.
- Hazır kayıtlardan kullanılanlar: `p_zipla`, `p_ciftzipla`, `p_kurtar1–4`, `p_yol`.
- Yazım kuralları: "Aa", "Oo" ve kısaltmaya benzeyen büyük harfli kısa sözcük yok. "Bak bak" bütün bankada en çok bir kez geçer. Ses taklitleri ("vınn", "pof", "cık") cümleye değil `MZ16.sfx`'e yazılır.
- Her ajan kendi dosyasının başına `/* SES16: p_mt_xxx = "metin" */` satırlarını yazar ve aynısını `istek/B16_<ajan>.md`'ye ekler. Aşağıdaki liste kanoniktir. Ajan, kendi bölgesi için en çok 3 yeni satır önerebilir.
- Kod hep `MUTFAK16.soyle(k)` çağırır; kayıt yoksa sessiz geçer.

### 12.2 Cümleler
| anahtar | metin | kim çağırır |
|---|---|---|
| p_mt_uyku | Bu gece rüyamızda Babaannenin mutfağına gidiyoruz! | KOORD (sahne.js) |
| p_mt_giris | Günaydın Feza! Babaanne kahvaltı hazırlıyor. Hadi, sepeti birlikte dolduralım! | KOORD (oyun.js) |
| p_mt_kucul | Vay! Minicik olduk! Bahçe kocaman bir orman gibi. | BAHCE |
| p_mt_tarif | Babaannenin kartına bak. Maydanoz, domates, yumurta ve un lazım. | BAHCE |
| p_mt_maydanoz | Maydanoz en yukarıda. Raflara zıpla! | BAHCE |
| p_mt_domates | Zıpla, domatese kafanla dokun! | BAHCE |
| p_mt_kabak | Kabaklar davul gibi! Üstlerinde zıpla. | BAHCE |
| p_mt_havuc | Kocaman bir havuç! Hep birlikte çekelim. Ekrana dokun, çek! | BAHCE |
| p_mt_havuc_pat | Çıktı! Hepimiz yuvarlandık! | BAHCE |
| p_mt_civciv | Civcivler acıkmış. Yem torbasına dokun! | KUMES |
| p_mt_tavuk | Tavuk yukarıda, tünekte. Yanına zıpla ya da ona dokun! | KUMES |
| p_mt_civciv_cikti | Yumurtadan bir civciv çıktı! Başında kabuk şapka var. | KUMES |
| p_mt_yumurta | Yumurta sepete yuvarlandı! | KUMES |
| p_mt_saman | Samanın üstüne atla. Hiç acımaz, yumuşacık! | KUMES |
| p_mt_corap | Çoraplar teleferik olmuş! Büyük çoraba bin. | KUMES |
| p_mt_corap_kay | Ekrana dokun, çorap hoplasın! | KUMES |
| p_mt_patik | Babaanne sana patik örmüş! Ayağına geçti. | KUMES |
| p_mt_kopuk | Köpük balonlarına bin, yukarı çıkalım! | KUMES |
| p_mt_kiler | Burası kiler. Un çuvalına zıpla! | KILER |
| p_mt_terazi | Teraziye zıpla, bak ne olacak! | KILER |
| p_mt_un_al | Babaanne una bulandı! Ne komik! | KILER |
| p_mt_kavanoz | Kavanoz kapakları şarkı söylüyor. Üstlerine bas! | KILER |
| p_mt_katik | Reçel, zeytin ve peynir sepete hopladı! | KILER |
| p_mt_tepsi | Tepsiye bin, yukarı çıkalım! | KILER |
| p_mt_bal | Bal kavanozunu buldun! | KILER |
| p_mt_koltuk | Minderde zıpla, koltuğun tepesine çık! | SALON |
| p_mt_ip | İpin üstünde yürü. Her adım bir nota! | SALON |
| p_mt_yumak | Bilbo yumağı kaptı! İpin peşinden git. | SALON |
| p_mt_perde | Perdenin altında bir kuyruk var! Dokun bakalım. | SALON |
| p_mt_bere | Babaanne Bilbo'ya bere ördü! | SALON |
| p_mt_onluk | Önlüğünü giydin! Şimdi mutfağa. | SALON |
| p_mt_buyu | Kapıdan geçince yine büyüyoruz! | SALON |
| p_mt_uyan | Mutfak uyandı! Tencere kapaklarında zıpla. | SALON |
| p_mt_kepce | Kepçeye bin, yukarı çıkalım! | SALON |
| p_mt_kalip | Kalp kalıbını buldun! Pişi kalp olabilir. | SALON |
| p_mt_yumurta_kir | Yumurtaya dokun, kâseye kıralım! | MUTFAK |
| p_mt_yogur | Hamuru parmağınla yoğur! | MUTFAK |
| p_mt_bir / p_mt_iki / p_mt_uc | Bir! / İki! / Üç köfte! | MUTFAK |
| p_mt_kocaman | Vay, kocaman bir köfte! | MUTFAK |
| p_mt_bilbo_kofte | Bilbo, köfte senin için değil! | MUTFAK |
| p_mt_un | Un torbasına dokun! | MUTFAK |
| p_mt_ac | Oklavayla hamuru aç! | MUTFAK |
| p_mt_kalip_sec | Bir kalıp seç, hamura bas! | MUTFAK |
| p_mt_cevir | Pişi kabardı! Dokun, ters çevir! | MUTFAK |
| p_mt_ucti | Hoppala, pişi uçtu! | MUTFAK |
| p_mt_buhar | Buhara dokun, bak ne oluyor! | MUTFAK |
| p_mt_sofra | Tabakları dolduralım! Herkesin tabağı resimli. | MUTFAK |
| p_mt_yuz | Tabaklara komik yüzler yapalım! | MUTFAK |
| p_mt_katik_sec | Son tabağa ne koyalım? Birini seç! | MUTFAK |
| p_mt_saklambac | Bilbo masanın altına saklandı! | MUTFAK |
| p_mt_cay | Çaydanlığa dokun, çay dolsun! | MUTFAK |
| p_mt_kahvalti | Kahvaltı hazır! Haydi terasa, sofraya! | MUTFAK |
| p_mt_afiyet | Afiyet olsun! | MUTFAK |
| p_mt_cin | Çay bardakları çın çın! | MUTFAK |
| p_mt_sevgi | Babaanne seni çok seviyor, Feza! | MUTFAK |
| a_mt_final1 | O sabah Feza, Babaannesiyle kocaman bir kahvaltı hazırlamış. | KOORD (sahne.js) |
| p_mt_yardim1 | Yukarıya bak! Orada bir şey parlıyor. | bütün bölgeler |
| p_mt_yardim2 | Dokunmayı dene, bak ne olacak! | bütün bölgeler |
| p_mt_gul | Çok komik oldu! | `MUTFAK16.gul()` |
| p_mt_ov1 … ov5 | Vay be, harikasın! · Ne güzel oldu! · Babaanne çok sevindi! · Bayıldım buna! · Ellerine sağlık! | `MUTFAK16.ovgu()` |

### 12.3 Zamanlama
Bütün gecikmeler oyun saatiyle yapılır: `MUTFAK16.zaman`, dosyanın kendi sayaçları ya da `omZamanla`. `setTimeout` KULLANILMAZ (duraklatmayı bilmez).

---

## 13. oyun.js ve ortak dosyalardaki KOORD değişiklikleri (tam liste; başka değişiklik yok)
1. 434 (affedici fizik): `if ((BOLUM_NO >= 2 && BOLUM_NO <= 14) || BOLUM_NO === 16) { ... }`.
2. 1121 (HEDEF): `if (BOLUM_NO === 16) return window.MUTFAK16 && MUTFAK16.hedef ? MUTFAK16.hedef() : null;`.
3. 1529 (tezgâh kadrajı iki yönde):
   - `const mutfakKadraj = BOLUM_NO === 16 ? Mutfak16.kamera(px) : null;`
   - Dikeyde mevcut `VH*(W/H)/398` kalır. Yatayda `tezgahZoom = VH*(W/H)/700` (görünür en ≈ 700 birim) ve `omZ.hz = lerp(omZ.hz, Math.max(omZ.hz, tezgahZoom), pay)`.
   - Babaanne düğmenin kutusuna girerse DOGRULA bildirir; MUTFAK tezgâhtaki yeri ya da 700 değeri 760'a kadar ayarlanır.
4. İleri bakış: `(BOLUM_NO === 12 || BOLUM_NO === 14 || BOLUM_NO === 16)`.
5. Zemin kilidi (stepCam, `if (py - ty > alt) {...}` satırından hemen sonra): `if (BOLUM_NO === 16 && !P.ucus) ty = Math.max(ty, Math.min(py - 110, 744 - VHg));` → görüntünün altında zemin (720) +24 görünür, Feza'nın başı da kesilmez.
6. 2087 (giriş): B16 için `'p_mt_giris'`.
7. `omSonYedek` başına B16 dalı:
   ```js
   if (BOLUM_NO === 16) {
     if (!omFinalPlan && DURUM === 'oyun') {
       const A = window.MutfakAile16;
       if (!A && !P.ucus && P.ground && window.MUTFAK16 && Math.abs(P.x - MUTFAK16.X.final) < 6 * T) omFinalPlanla(2);   // final modülü yoksa
       else if (A && A.final && A.finalT > 26) omFinalPlanla(.45);   // final takıldıysa
     }
     return;
   }
   ```

Ortak dosyalarda: index.html (`V16`, yükleme satırı, `sesler16.js`), sw.js (SRC, CORE, CACHE), ses.js ve gen_voice.py (§12), sahne.js (`uykuK`, `shFk`), CLAUDE.md (B16 satırı).

---

## 14. Eski sabitler (Aşama 0'da KOORD bağlar; Aşama 2'de DOGRULA arar)
`grep -nE "\b(240|374|430|486|560|565|290|840|1160|1820|2300|2400|2750|3000|3070|3200|3520|1300)\b"` aşağıdaki dosyalarda çalıştırılır; her eşleşme ya `MUTFAK16.X`/`mx()`'e bağlanmış olmalı ya da yerel çizim ölçüsü olduğu yorumla belirtilmeli.
| dosya | sabitler |
|---|---|
| bolum16.js | 240, 1160/2300, 3200, kasikX 374/430/486, `cam.x > 560`, klavye kaşık aralığı 290–565, tezgahlar |
| mutfak-oyun16.js | yerler [840,1820,2750], aileHedefi 3200, yolIpucu 3070 |
| mutfak-aile16.js | DURAK, SOFRA 3200, `P.x > 3000` (ZEMIN 720 kalır) |
| muzik16.js | 1300/2300 (evre bölge adına geçer) |
| mutfak-sahne16.js | SPAN panel döngüsü, renk eşiği 2400, perde ve pencere x'leri [372…], değirmen SPAN*2+755, kuş ve zerre x'leri [480, SPAN+773] |

---

## 15. Test talimatı
### 15.1 Tarayıcı (bellek kuralı: görünmez, GPU'lu, düşük öncelik, tek tarayıcı, iş bitince kapanır)
```python
# B16_QA_DIR: vlib16.py dosyasının bulunduğu yerel test klasörü.
import os, sys
sys.path.insert(0, os.environ["B16_QA_DIR"])
from vlib16 import *
with Tarayici('?bolum=16&atla&sessiz&b16x=150', kim='b16-kumes') as b:     # dikey: Tarayici(..., w=820, h=1180)
    yuru(b, True, 3); foto(b, 'b16-kumes_01_balya'); print(hatalar(b))
    print(b.ev("[MUTFAK16.bolge(P.x), Math.round(P.x/T), P.y, ESLER16.ba.x, ESLER16.bi.x]"))
```
- Kilit vlib16'dadır (`tarayici.kilit`); en çok ~3 dk tutulur. Kendi başına msedge AÇMA.
- Her zaman `?sessiz`.
- Ekran görüntüleri `scratchpad/b16/ss/<ajan>_<no>_<ne>.jpg`.
- Yardımcılar: `OYUN.press()` (zıplama), `OYUN.keys`, `OYUN.hiz` (zamanı hızlandır), `OYUN.ustundeki`, `OYUN.kareMs`, `isinla(b, sutun)`.

### 15.2 `?b16x=<sütun>` (KOORD)
- `/[?&]b16x=(\d+)/`, 2..COLS−4 arasına kısılır.
- Feza o sütunda `yuzey(c)` üstünde başlar; `ESLER16.sifirla(x)` çağrılır.
- Atlanan bölgelerin `V16` alanları dolu sayılır:
  - maydanoz > 75, domates > 100
  - yumurta ve civciv > 186
  - patik > 300
  - un > 356, katik > 371
  - bere ve onluk > 500
  - kucuk = b16x < 510; ≥ 510 ise küçülme oynamaz
- Test noktaları: 10, 40, 100, 133, 150, 222, 247, 300, 320, 368, 445, 508, 516, 545, 575, 603, 620.

### 15.3 Ajanın kendi testi (her ajan, iş bitmeden)
1. Kendi bölgesinde `hatalar(b)` boş, `omHataK.say` 0.
2. Durmadan yürüyen çocuk: tam hızla bölgeyi geçerken en az 2 etkileşim kendiliğinden görünür, takılma yok, `P.y ≤ 720`.
3. Üst yollar: her raf zinciri tam zıplamayla ve kısa dokunuşla (`OYUN.press` + 0,05 sn sonra bırak) ulaşılır. Zıplatıcılar dümdüz yayla hedef rafa iner.
4. Sıra ve aralık: 0,25 sn'lik örneklerde Babaanne.x ≤ P.x−80 ve Bilbo.x ≥ P.x+70 (devral sahneleri dahil).
5. Yatay (1180×820) ve dikey (820×1180) birer ekran görüntüsü.

### 15.4 DOGRULA (Aşama 2)
- `scratchpad/b16/bot16.py`: zorunlu yol baştan finale iki kez yürünür. Biri klavyeyle tam hızla; öteki yavaş yürüyüşle: CDP `Input.dispatchMouseEvent` ile Feza'nın 60 CSS piksel sağında basılı tutulur (axis ≈ .32). Basamaklarda `OYUN.press` kullanılır.
  - Ölçülenler: toplam süre, `omDusus` sayısı (0 olmalı), takılma.
- Her `MUTFAK16.yuzeyler` girdisinin §4.5 tablosuyla aynı olduğu denetlenir.
- 8 sn ölçümü: ana yolda ardışık tepki noktaları arası ≤ 40 sütun (bölge listeleri + gerçek kayıt).
- Kamera: zemin kilidi s11'de Babaanne'yi gösterir; dikeyde Babaanne düğme kutusunda değil; tezgâhta yatay yakınlaştırma.
- Kare süresi `?cihaz=tablet` ile her bölgede 10 sn.
- Ses: `SES.LINES`'ta bütün §12.2 anahtarları var, `sesler16.js`'te süreleri var.
- §14 grep.
- Bulgular `scratchpad/b16/DOGRULA16.md`'ye sahip başlıkları altında yazılır.

### 15.5 Süre hedefi
| bölge | Z0 | Z1 | Z2 | Z3 | Z4 | Z5+Z6 | köfte | canlı | pişi | sofra | mutfak yürüyüşü | final |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| sn | 20 | 75 | 45 | 50 | 75 | 45 | 35 | 25 | 40 | 40 | 15 | 18 |
- Toplam ≈ 483 sn ≈ 8 dk. Saf yürüyüş ≈ 101 sn. Acele eden çocuk ≈ 5,5–6 dk, her şeyi deneyen ≈ 9,5 dk.
- Ölçüm 9,5 dk'yı aşarsa kesme sırası (harita kısaltılmaz; yalnız isteğe bağlı şey çıkar):
  1. kabak davulu ve ayçiçeği
  2. köpük balonları
  3. oklava (tepsi doğrudan B rafına uzanır)
  4. kitaplığın sağ yolu

### 15.6 Diğer bölümler
`?atla&sessiz` (B1), `?bolum=15&atla&sessiz` ve `?bolum=12&atla&sessiz` açılır, 20 sn yürünür, hata 0. Rafın kavanozu ve sabah hediyesi (`MutfakResim16.kavanoz/hediye`) B16 dışında da çizilir.

---

## 16. İlerleme ve istek dosyaları
- **İlerleme:** `B16_QA_DIR/ilerleme/<ajan>.json`, UTF-8, biçim `{"yuzde": <0–100 tam sayı>, "simdi": "<≤ 60 karakter Türkçe>", "ss": "<son ekran görüntüsünün tam yolu ya da boş>"}`.
  - Başlarken 5 yazılır, her ana adımda güncellenir, bitince 100 olur.
  - `<ajan>` = §11'deki kimlik (`b16-koord`, `b16-dev`, …).
  - pano.py bu klasörü okur.
- **İstek:** `scratchpad/b16/istek/B16_<ajan>.md`. Bunlar başka bir sahibe istek (SES16 satırları, ortak dosya ihtiyacı, B15 karakter isteği) ya da hata bildirimidir. `EBEVEYN_*.md` dosyaları ebeveyn notudur, değiştirilmez.

---

## 17. Ebeveyne sorulacaklar ve günlük
- Sofraya başka insan (Dede, anne, baba, hala) eklensin mi? **Varsayılan: hayır.** Sofrada Babaanne, Feza, Bilbo, Pırıl ve bahçe dostları olur. Eklenirse yalnız var olan çizimler (`anne12Ciz`) "yalnız çizim" korumasıyla kullanılır.
- Tavuk, civciv ve serçe uygun mu (böcek değiller)? Varsayılan: evet.
- Günlük: 10 Aralık 2026 — sözleşme yazıldı (kazanan "Minicik Feza" + 17 aşılanmış fikir; canlanan mutfak 30 sütun olarak araya girdi; ses öneki `p_mt_`).
- Günlük: 10 Aralık 2026 — Aşama 0 bitti (KOORD). Netleşen ayrıntılar (bağlayıcı):
  - `topOf`/`yuzey` yalnız KATI (1) hücreyi sayar; raflar (2) sayılmaz. `?b16x` ve `isinla` Feza'yı o sütunun katı yüzeyine koyar.
  - `MUTFAK16.zemin` üstündeki yalnız katı hücreleri boşaltır, rafları korur (raf zeminden önce ya da sonra yazılabilir). Satır 1..18'e kısılır.
  - `'k16Esler'` nesnesini bolum16.js ekler (hep listenin sonunda); esler16.js yalnız `TUR.kaydet('k16Esler', …)` yapar ve `MUTFAK16.cizKarakter(tm)` ile `MUTFAK16.adimSonra(dt)`'yi çağırır.
  - `ESLER16.susCiz(ad, fn)` çizer imzası: `fn(c, x, y, yon, tm, deger, kim)`; (x, y) başın tepesi (dünya). `sus` için sayı = saniye (yalnız `civciv` için adet).
  - ESLER dokunma tepkilerini `MUTFAK16.dekor` ile alır (yutmaz).
  - Ek MUTFAK16 alanları: `atla` (b16x verildi mi), `ikon(tur, x, y, olcek)` (malzeme resmi: uçuş, sepet, kart), `renk`, `duraklar`, `cizKarakter`, `adimSonra`, `X.panel` = [20640, 22992, 24144].
  - Kamera mutfağa 400 birimden uzakken bolum16 tezgâhları (ve mutfağın eski yol ipucu balonunu) çizmez.
  - mutfak-aile16: `ESLER16` varken Babaanne/Bilbo takibi ve çizimi final dışında kapalı; final başlarken onların yerinden başlar. Final tetiği `ESLER16.devral('final', {kim:'ikisi', cizme:true})` çağırır.
  - Bilinen: dikey ekranda (820×1180) yürürken Babaanne düğmenin sağ kenarına biner (ekran x ≈ 269 px, düğme sağ kenarı ≈ 300 px). B12/B14 ileri bakış dalı yetmiyor; Aşama 2'de KOORD kamera ayarı.
