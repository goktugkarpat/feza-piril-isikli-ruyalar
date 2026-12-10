# Babaannemin Yün Ülkesi — Bölüm 15 sözleşmesi

Feza, Babaanne, halasının köpeği Bilbo ve Pırıl'ın birlikte gezdiği yün rüyası. 5 yaş; yalnız Türkçe; okuma, kaybetme, süre baskısı yok. Yeni düğme yok. Ana yol kesilmez; hiçbir etkinlik kapı değildir. Rüya henüz RAFTA DEĞİL: yalnız `?bolum=15` ile açılır (rafa ekleme RAF sahibinin işi).

## Ebeveyn kararları (9 Aralık 2026)
- Rafın en başına gelecek; 6–8 dakika sürecek.
- Feza ona "Babaanne" diyor; Babaanne çok örgü örer, Feza'ya yelek örer. Babaanne KONUŞMAZ (yüz ve hareketle anlatır). Talimatları Pırıl söyler.
- Kedi yok. Köpek: halanın çikolata Labrador'u Bilbo (mavi, beyaz puanlı bandana).
- Görsel dil: hacimli, canlı, yumuşak yün dünyası. Düz/desenli kumaş, halı, perde, nakış, altın süs, saten panorama YOK (B13'ün ilk sürümü bu yüzden reddedildi). Karakterler örgüden değil, üstlerinde dikiş izi yok; yalnız dünya yünden.

## Duraklar (sütun; T=40, zemin y=720)
| # | Durak | Sütun | Dosya |
|---|---|---|---|
| 1 | Yumak Tepeleri (ponponlarda zıplama) | 0–130 | bolum15.js + dunya15.js |
| 2 | Düğme Deresi (iri düğme basamaklar) | 130–260 | bolum15.js + dunya15.js |
| 3 | Örgü Köprü | 260–470 | kopru15.js |
| 4 | Kuzu Çayırı | 470–720 | kuzu15.js |
| 5 | Bilbo ipe dolanır + yumak at-getir | 720–900 | bilbooyun15.js |
| 6 | Feza'nın yeleği | 900–1080 | yelek15.js |
| 7 | Yün çiçek bahçesi | 1080–1280 | cicek15.js |
| 8 | Kurdele kaydırağı | 1280–1480 | kaydirak15.js |
| 9 | Bere balonla uçuş | 1480–1900 | balon15.js |
| 10 | Battaniye Tepesi finali (c1990) | 1900–2040 | final15.js |
Gün ilerleyişi: durak 1–4 öğleden sonra (0), 5–7 altın saat (.33), 8 gün batımı (.66), 9 balonda turuncudan mora ve ilk yıldızlar (1580: .8, 1740: .92), 10 yıldızlı gece (1)  (`dn15Gun`).

## Dosyalar
- `bolum15.js`: 2040 sütunluk düz harita (satır 18), kamera bölgeleri, durak 1–2 nesneleri, aralardaki seyrek süsler, `?b15x`, **durak kancası `window.YUN15`**, `yunFinalBitti` → sabah finali.
- `dunya15.js`: gök (4 önbellekli gök arasında karışım), güneş ışığı, pamuk bulutlar, 4 paralaks yumak-tepe katmanı (imza: iki dev örgü şişi saplanmış yumak), gece yıldızları, yün çim zemin (iri tombul ilmek kenarı), ip dere, bütün yol boyunca parlak ip (ileriye kayan ışıltı), pamuk tüyleri, hafif kenar ışığı; nesne türleri `k15Agac k15Cali k15Ponpon k15Yumak k15Dere k15Dugme k15Esler k15Durak`; `window.dn15Gun(x)`.
- `babaanne15.js` (`BABAANNE15`, `babaanne15Ciz`), `bilbo15.js` (`BILBO15`, `bilbo15Ciz`): arayüz TASARIM.md'de. `k15Esler` taşıyıcısı her kare `adim(dt, P, zemin)` ve `ciz(g)` çağırır; `zemin` hem işlev (`zemin(x)` → 720) hem sayı (720) gibi kullanılabilir.
- Durak modülleri yukarıdaki tablo; `muzik15.js`, `sahne15.js` (her bölümde), `sesler15.js`. Dosya yoksa bölüm yine açılır.
- `index.html`: `BOLUM_SECENEKLERI`'ne 15, `V15`, betik seçiminde `bolum15`, `BOLUM_NO === 15` yükleme satırı, `src/sahne15.js` ve `sesler15.js` satırları.

## Motor notu (oyun.js'e dokunmadan)
`oyun.js` çizim adlarını yalnız 2–14 için `dnN...` olarak arar; öteki numaralarda Bölüm 1'in `drawBackground/drawWorld/drawMotes/drawPetals/drawForeground/drawVignette` adlarını çağırır. `dunya15.js` YALNIZ `BOLUM_NO === 15` iken bu adlara kendi çizimlerini bağlar (Bölüm 1'in dosyası değişmez). Aynı sebeple B15'te: dünya ısıtma kuyruğu (`omIsit`) çağrılmaz → `dunya15.js` kendi kuyruğunu işletir: rüyanın 1,2. saniyesinden sonra karede en çok bir önbellek (4 gün aşaması × 4 tepe katmanı + zemin + gök + yıldız + bulut) hazırlanır; `dn15Isit()` de yayınlanır, fizik sabitleri Bölüm 1'inkidir (`OM.COYOTE` vb.), `OYUN.bolumSayisi` 14 kalır. RAF sahibi `oyun.js`'e 15'i eklerken istenirse `OM_DR_ON`'a `dn15` dalı eklenebilir; o zaman `dunya15.js` `dn15Background…` adlarını da yayınlamalı.

## Durak ekleme (durak sahipleri için)
Durak dosyan `dunya15.js`'ten SONRA yüklenir (index.html sırası). Dosyanın ilk satırı: `if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15) { /* hiçbir şey yapma */ } else { ... }` (ya da IIFE içinde `return`).

### 1. Kayıt: `YUN15.durak({...})`
```js
YUN15.durak({
  ad: 'kopru', x0: 260, x1: 470,          // SÜTUN aralığın (bu aralığa göre çizim elemesi ve dokunma yönlendirmesi yapılır)
  kur()        { /* oyun başlarken bir kez (motorun nesneleriKur'u) */ },
  adim(dt)     { /* her kare; DURUM==='oyun' denetimini kendin yap. dt saniye */ },
  cizArka(tm)  { /* zeminin hemen üstü, bütün nesnelerden ÖNCE (yere yayılan şeyler, köprü gövdesi) */ },
  ciz(tm)      { /* dünya nesneleri katmanı: Babaanne/Bilbo/Feza'dan ÖNCE */ },
  cizOn(tm)    { /* Feza'nın ÖNÜNDE (az kullan: Feza hep net görünsün) */ },
  dokun(x, y, id)   { /* dünya koordinatı; İSABET varsa true döndür → olay yutulur, Feza oraya yürümez */ },
  surukle(x, y, id) { /* parmak hareketi; true → yutulur */ },
  birak(x, y, id)   { /* parmak kalktı */ }
});
```
- Bütün çizim işlevlerinde dünya dönüşümü kuruludur (`g.setTransform(S,0,0,S,-cam.x*S,-cam.y*S)`); çağrıdan sonra kanca dönüşümü, `globalAlpha`'yı ve birleşimi sıfırlar. Ekran dışında çizme; gradyanı karede kurma (önbellek tuvali).
- Hepsi isteğe bağlı; hata olursa kanca `omHataBildir` ile bildirir, oyun durmaz.
- `dokun` yalnız `DURUM==='oyun'` iken ve zıplama düğmesi dışında, aralığının ±300 birim yakınındaki dokunuşlarda çağrılır. Boşa dokunuş hiçbir şeyi ilerletmez; isabet yoksa `true` DÖNDÜRME. **Yürüme parmağını yutma:** çocuk yürümek için ekrana basılı tutar; `true` yalnız gerçekten sürüklenecek/tutulacak küçük bir nesneye (isabet alanı nesnenin kendisi kadar) basıldığında döndürülmeli. Sadece tepki veren şeyler (süs, karakter) tepki verip `false` döndürür → Feza yine yürür. Dünyanın kendi süsleri (`dunyaDokun`) hiç yutmaz.

### 2. Motorun nesneleri (cisimler)
Durak, motorun kendi nesne sistemini de kullanabilir (B12/B13 kalıbı): `TUR.kaydet('k15Kopru', {kur, guncelle(o,dt), ciz(o,tm), cizOn(o,tm), ustune(o,vy), dokun(o)})` + `nesne('k15Kopru', sutun, 720, {...})`. Türleri `k15` + durak adıyla başlat.
- Üstten basılan (yandan geçilir): `o.cisim = {w, h, tip:'ustten', aktif:true, dx:0, dy:0}` — kutunun ALT ORTASI `o.x, o.y`; üst yüzey `o.y - h`. Hareket ederse kare başına `dx/dy` yaz (Feza taşınır).
- Zıplatan: ya `tip:'ziplat', guc:1050` (DİKKAT: yandan katı duvar gibi davranır → yolu kapatır; yol üstünde kullanma) ya da yol üstü için `tip:'ustten'` + `ustune(o){ P.vy=-1060; P.ground=false; P.dj=true; P.buf=0; }` (dunya15.js `k15Ponpon` örneği).
- `tip:'kati'` yol üzerinde KULLANMA.
- Yakınlık dokunması: `o.r` verilirse Feza `r` birim yaklaşınca `dokun(o)` bir kez çağrılır (`o.dokundu=false` ile yeniden açılır).

### 3. Zemin: boşluk / yükselti
`YUN15.zemin(c0, c1, satir)` — dosya yüklenirken (oyun başlamadan) çağır. `satir` 18 = y720 (varsayılan), 17 = 40 birim yüksek, 19 = 40 birim çukur. Yükselti/çukuru `cizArka` ile kendin çiz (düz yün çimi örtecek biçimde). Feza'nın düşüp takılabileceği boşluk AÇMA: dere/köprü gibi yerlerde zemin katı kalır, görüntü üstte çizilir (Düğme Deresi örneği: ip akışı `k15Dere` Feza'yı karşı kıyıya taşır).

### 4. Feza'nın kontrolünü geçici devralma (yolculuk, kaydırak, balon)
Motorun `P.ucus` kalıbı (bkz. `yolculuk12.js`, `ucus.js`): `P.ucus = { tip: 'k15Balon', adim(dt, girdi) { /* P.x, P.y'yi kendin yaz */ } }`. `girdi` = `{eksenX, eksenY, basili, hedefX, hedefY}` (parmağın/klavyenin yönü; `hedefX/Y` parmağın dünya noktası ya da null). P.ucus doluyken normal fizik/düşme yoktur, ekrandaki her parmak uçuş girdisidir (zıplama düğmesi yok). Bitince yumuşak iniş: `P.ucus = null; P.y = 720; P.vy = 0; P.ground = true; P.safeX = P.x; P.safeY = 720;`. Işınlama yok; kamera kendisi izler.
Babaanne/Bilbo: `BABAANNE15.devral('balon')` … `birak('balon')`; `BILBO15.git(x) / poz(ad, sn) / tasi(renk)`.

### 5. Ortak durum ve olaylar
- `V15 = {renkler:[], yelekRenk:null, kuzu:0, balon:false, yumak:0, final:false}` (`index.html`). Yeni alan: `V15.x = V15.x || …`.
- Olay öneki `yun` (ör. `OLAY.emit('yunKopruTamam')`). Final: işi bitince **`OLAY.emit('yunFinalBitti')`** → kanca `omFinalPlanla(2)` ile sabah finaline geçer.
- Gün ışığı: `dn15Gun(x)` (x dünya birimi; 0 öğleden sonra … 1 yıldızlı gece). Kendi renklerini buna göre ton (gece tamamen karanlık değil; karakterler okunur).

### 5b. Karakter sırası ve yerleşim (TASARIM3)
- Ponpon ağaçlar ve çalılar yolun GERİSİNDE (zemin karolarından önce) çizilir; ön ilmek sırası dipleri örter.
- Çizim sırası: arka süsler (ağaç, çalı, ana yumak — yolun gerisinde) → `cizArka` → dünya nesneleri (ponpon, düğme) → `YUN15.karakter(fn)` katmanı (ör. takip eden kuzular; `fn(tm)`) → Babaanne → durakların `ciz` katmanı (çiçek vb.) → Feza → Pırıl → durakların `cizOn` katmanı → Bilbo. Feza'yı kapatan ön süs koyma.
- `YUN15.sonra(fn)` — `fn(dt)` her kare Babaanne/Bilbo adımlarından hemen SONRA çağrılır (yerleşim/aralık düzeltmeleri için; `yerlesim15.js`).
- Dünyanın kendi dokunma tepkileri (`dunya15.js`): ponpon ağaç sallanır ve 1–2 ponpon döker, bulut pofurdayıp tüy salar, zıplatan ponpon/düğme/ana yumak dokununca tepki verir. Dokunma yönlendirmesinde dünya EN SONDA denenir (durakların isabeti önce gelir).

### 6. Test
`?sessiz&atla&bolum=15&b15x=<sütun>` → Feza o sütunda başlar; Babaanne arkasında, Bilbo önünde kurulur.

### Kopyalanabilir örnek modül
```js
/* ornek15.js — örnek durak: dokununca açılan bir yün çiçeği (sütun 1100). */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15 || !window.YUN15) return;
  const X = 1100 * T + T / 2, Y = 720;
  let acik = 0, hedef = 0;
  YUN15.durak({
    ad: 'ornek', x0: 1080, x1: 1120,
    adim(dt) { if (DURUM === 'oyun') acik += (hedef - acik) * Math.min(1, dt * 4); },
    ciz() {
      g.fillStyle = '#6fb287'; g.fillRect(X - 4, Y - 90, 8, 90);
      g.fillStyle = '#f4a995'; g.beginPath(); g.arc(X, Y - 100, 20 + acik * 25, 0, Math.PI * 2); g.fill();
    },
    dokun(x, y) {
      if (Math.hypot(x - X, y - (Y - 100)) > 90) return false;   // isabet yok → yutma
      hedef = 1; OLAY.emit('yunOrnekAcildi', {x: X, y: Y - 100}); return true;
    }
  });
})();
```

## Bu aşamada yapılan / yapılmayan
- Yapıldı: durak 1–2 (ponpon ağaçlar ve çalılar sallanır; 5 iri ponpon basınca ezilip yaylanarak zıplatır; parlak ip bütün yol boyunca, ileriye kayan ışıltıyla; ana yumak Feza'nın ~340 birim önünde yuvarlanarak sütun 256'ya kadar ilerler; 6 iri düğme basamak — basınca batar/sallanır, dokununca kendi ekseninde dönüp yerine oturur; ip dere düşmeye izin vermez, Feza'yı karşı kıyıya taşır), 2040 sütunluk harita, gün ilerleyişi, durak kancası, `?b15x`.
- Eğlence (TASARIM3): ponpon ağaca dokununca silkinip 1–2 küçük ponpon döker (yere düşüp seker, Feza çarpınca yuvarlanır); buluta dokununca pofurdayıp tüy salar; zıplatan ponponlar ezilip uzayarak fırlatır; düğmeye basınca/dokununca "tık" diye batıp döner (kalınlığı görünür); ana yumak yuvarlanırken yalnız sarım çizgileri döner (ışık yerinde), önündeki ponpondan sekerek geçer, dokununca hoplar. Sesler `MZ15.cal`: zip, pit, pof, yuvarla, bulut.
- Yapılmadı: rafa ekleme (sahne.js / oyun.js seçim listesi / sw.js / README), ses kayıtları, renkli yumak toplama (`V15.renkler` dolduran durak sahipleridir).

## Tam rüya için kalanlar
- Ana yumak şimdilik sütun 256'da durur (Örgü Köprü kendi yumaklarını kullanıyor); istenirse sonraki duraklarda da önde yuvarlanabilir.
- Rafa ekleme: `oyun.js` seçim listesi/`bolumSayisi`, `sahne.js` kavanoz + sabah hatırası (`sahne15.js`), `sw.js` `SRC`/`CORE`'a bütün 15 dosyaları + `CACHE` sürümü, README ve oyunun CLAUDE.md'si, Pırıl'ın giriş cümlesi (`p_..._giris` dalı oyun.js'te).
- Gerçek iPad/Safari'de kare hızı ölçümü.

## Cila turu (10 Aralık 2026)
Bu bölüm yukarıdaki sözleşmeye EKTİR, yukarıdaki hiçbir kural gevşemez. Cila turunda çalışan bütün B15 ajanlarının tek kaynağı burasıdır. Belirsizlikte bu bölüm geçerlidir; değiştirmek yalnız `b15-koord`'un işidir (değişikliği §C11 günlüğüne yazar). Bölüm 16'nın uzatılması ayrı sözleşmededir: `src/BOLUM16.md` (`b16-koord` yazar). İki tur aynı anda yürür; ortak dosya kuralları §C7'dedir.

### C0. Ebeveynin isteği (aynen)
> "feza-piril-isikli-ruyalar'da babannenin mutfağı çok kısa, orayı ciddi şekilde uzatalım ve sadece de bir şey yemek yapma vs olmasın... yine biraz platform da olsun oraya gelmeden ya da işte sen nasıl yaratıcı düşünürsen... buna ek olarak yünlü babanne oyununu da elden geçirelim, daha güzel görünsün, animasyonlar daha iyi olsun ve yün, pamuk ve yumak hissi çok güzel verilsin... ayrıca mini oyunlara da eğlence kat..."

Bu bölümün karşılığı:
1. Yün Ülkesi daha güzel görünür: ortak yün dili (§C2) ve tek yün doku kütüphanesi `YD15` (§C3).
2. Animasyonlar iyileşir: Babaanne ayak basarak yürür, Bilbo'nun ayakları kaymaz, ikincil hareketler yaylıdır (§C2.3).
3. Yün, pamuk, yumak hissi: her yumakta iplik sarımı + lif hâlesi + gevşek uç; pamuk lifli; ponpon yumuşak; zemin örgü (§C2).
4. Mini oyunlara eğlence: B15'in on durağı (§C4) ve B16'nın üç tezgâhı (§C5, özet).
Mutfağın uzatılması (platformlu yolculuk, yeni bölgeler) yalnız `src/BOLUM16.md`'dedir.

Ebeveynin ek istekleri (`scratchpad/b16/istek/EBEVEYN_yumaklar.md`, YÜKSEK ÖNCELİK):
- 11:43 "Arka plandaki büyük yumaklar biraz daha yumak gibi ve daha kaliteli görünebilir aslında." → dunya15 tepe katmanları ve iki şişli imza yumak (`b15-dunya` + `b15-yd`): çapraz sarım kuşakları, büküm izi, lif hâlesi, gevşek uç, tepe ışığı + alt gölge + sıcak sırt ışığı, sarımlar arası oyuk gölgesi, 2–3 tonlu melanj, her yumak bir kez yüksek çözünürlüklü önbelleğe.
- 11:55 "Kuzular da daha pamuk gibi görünsün." → kuzu yünü C-bukle DEĞİL, üst üste binen farklı boylarda pamuk öbekleri (`b15-kuzu`, §C2.2 ve D4).

### C1. Bağlayıcı kurallar (her ajan, her satırda)
1. **Ebeveynin üç kuralı** (yukarıda ve oyunun CLAUDE.md'sinde): gerçek dönüş; sıra kuzular → Babaanne → Feza → Bilbo, Feza–Babaanne ≥ 85, Feza–Bilbo ≥ 75, kimse zıplama düğmesinin altında değil, Pırıl kimsenin yüzünde değil; 8 sn'den uzun boşluk yok. Şakalar da bu kurala uyar: Bilbo'nun şakaları Feza'nın SAĞINDA, Babaanne'ninkiler SOLUNDA olur. Nesneler (yumak, bere, terlik, kare) yay çizerek karakterlerin ÜSTÜNDEN uçabilir; karakterler birbirinin içinden geçmez. Bilbo'nun daire koşusu da Feza+75'in sağında kalır.
2. **Görsel dil:** dünya yündür; karakterler (Feza, Babaanne, Bilbo, Pırıl) örgüden DEĞİLDİR, üstlerinde dikiş yoktur. Desenli kumaş, nakış, `setLineDash` dikişi, altın süs, saten YOK. Bu turda temizlenecekler: dunya15 `KUMAS_YER` maketleri (şal kumaşı, keçe çatı dikişi, nakış zikzağı), final15 nakış motifleri, balon15 "nakış" halkalarının görüntüsü. Yelek ve battaniye yün NESNESİDİR, ilmek dokusu alabilir.
3. **Böcek yok:** cicek15'teki örme kelebek aynı davranışla minik yün kuşa döner. Korkutucu hiçbir şey yok: hırlama, acıtan çarpma, "başı döndü" yok; yumak kafaya şapka gibi konar.
4. **Yol kesilmez, kaybetme yok, iş zorlaşmaz.** Her ekleme isteğe bağlıdır. Zıplama isteyen her şey dokunarak da olur. Kendiliğinden tamamlama korunur. Hiçbir şey düşüp kaybolmaz.
5. **Yürüme parmağını yutma:** `dokun` yalnız gerçekten tutulup sürüklenen küçük nesnede `true` döner. Süs, karakter ve zıplatıcı tepki verir, `false` döner.
6. **Babaanne konuşmaz** (yüz, el, sepet). Talimatı Pırıl verir. Övgü ara sıra ve çeşitli: `YN15ovgu()` (§C6); durak kendi "Aferin"ini söylemez.
7. **Değişkenlik rastgele değil SIRALI:** listeler döner, ilk seferde en komik olan gelir (ebeveyn aynı şakayı test edebilir). "Tepki merdiveni": aynı şeye 4 sn içinde arka arkaya dokununca tepki büyür (1. küçük, 3. büyük, 5. gizli sürpriz).
8. **Zamanlama oyun saatiyle** (`omZamanla` ya da dosyanın kendi sayacı); `setTimeout` YOK. Var olanlar çevrilir: cicek15 st.258, tepki15 st.117. Yay kalıbı her yerde aynı: `v += (-k*x - d*v)*dt; x += v*dt` (ezilme/uzama için k 180–300, d 12–18).
9. **iPad 60 fps:** karede `createLinear/RadialGradient`, `shadowBlur`, `filter`, `getImageData`, yeni tuval ya da nesne, renk dizesi birleştirme YOK. Doku = bir kez üretilen önbellek tuvali; karede yalnız `drawImage`, basit yol ve hazır pattern. Kamera ±400 dışı çizilmez. Parçacıklar sabit havuzdan.
10. **Mantık sınırı:** aşağıda adıyla yazılan eğlence ve hata değişiklikleri DIŞINDA oyun mantığı, `yerlesim15.js`, aralık hesapları, `o.cisim`ler, isabet alanları, OLAY adları ve V15 alanları değişmez. Yeni alan `V15.x = V15.x || …` ile açılır.
11. **Geriye uyum (B16):** `babaanne15.js` ve `bilbo15.js` B16'da da yüklenir. `babaanne15Ciz(c,x,y,olcek,t,o)` ve `bilbo15Ciz(c,x,y,s,t,o)` imzaları ile B16'nın okuduğu `o` alanları DEĞİŞMEZ (`src/BOLUM16.md` §11.2): Babaanne `poz yon don yonEski pozT pozB gecis faz ifade sepet mutfak u`; Bilbo `poz yon yw ywV kuyruk agiz ezil u faz`; `mutfakBabaanne16Eller.onX/onY/sepetX/sepetY`. Yeni özellik yeni bir `o.` alanıyla açılır ya da B16'yı bozmayacak biçimde kendiliğinden çalışır.
12. Klasik script, `'use strict'`, IIFE, file:// ile çalışır; Türkçe yorum; dosya başında yeni cümlelerin `SES15` listesi. Cümle çağırırken `SES.LINES[k]` varsa söylenir (kayıt gelmeden de hata olmaz).

### C2. Görsel hedef: yün, pamuk, yumak hissi (somut teknikler)
#### C2.1 Ortak yün sözlüğü
- **Işık** hep sağ üstten: `YD15.ISIK = [.62, -.78]` (Feza'nın kenar ışığı `fzRim(.72,-.69)` ile aynı yön).
- **Mat yün:** parlak benek, specular ve "üst ışıltı elipsi" YOK. Değer farkı yumuşak (açık en çok +%18, gölge en çok −%22). Alt kenarda ortam kapanması (AO) gölgesi.
- **Her yumakta üç imza:**
  - (a) iplik kuşakları: 3–4 çapraz kuşak × 9–13 paralel iplik, küre hacmine göre eğrilen yaylar. Her iplik koyu kenar + orta ton + ince açık orta çizgiden oluşur (yuvarlak iplik okunur); aralarda büküm izi ve hafif oyuk gölgesi; rastgele 2–3 iplik yakın tona kayar (melanj).
  - (b) lif hâlesi: siluetin dışına taşan kısa, kıvrık, yarı saydam lifler; ışık alan sağ üst kenarda daha parlak; 6–10 uzun başıboş lif; yüzeyde kısa lif ışıltıları.
  - (c) gevşek uç: sarkan ya da kıvrılan kısa bükümlü ip, ortak rüzgârla salınır.
- **Pamuk:** üst üste yumuşak toplar + kenarda çekilmiş lif tutamları + çok hafif keçe benekleri (α .05) + şeftali alt gölge. "Çekik" varyantında tutamlar 1,6 kat uzun (pofurdama anı).
- **Ponpon:** siluetin içinde biten sık, kısa tutamlar; kenarda ince açık lifler; koyu radyal diken YOK; basılınca yastık gibi ezilir. Basık hâlde bile yastık okunur, tırtıl değil (k15Ponpon 150×84 → 140×96).
- **Örgü:** stockinette V (her ilmek iki tombul eğik bacak, sütun araları koyu kanal), ribana (dikey kabartma sütunlar, yuvarlanmış kenar), tığ "granny square". Her ilmekte ±%5 renk oynaması (benekli yün).
- **Bükümlü ip:** koyu alt vuruş + iki tonlu 45° çapraz desenli orta vuruş + ince açık çizgi (neon ray değil).
- **Rüzgâr:** tek ortak değer `YD15.ruzgar(t) = .5*sin(t*.37) + .5*sin(t*.13+1)`; ağaç salınımı, ip uçları, lif titreşimi ve tüy sürüklenmesi hep bunu kullanır (bütünlük buradan gelir).
- **Palet:** dunya15 `RENK` (lavanta/nane/somon/hardal) korunur; yakın planda doygunluk biraz artar, uzak planda sis azalır.

#### C2.2 Yerlere göre
| Yer | Bugün | Hedef | Sahip |
|---|---|---|---|
| Dev yumak tepeleri | parlak küre, sis .7/.54/.36/.18, düz ton örtüsü, yarım çözünürlük → sabun köpüğü | YD15 yumak parçalarıyla bileşim (top başına 3 drawImage); sis .5/.36/.2/.06; tepeler arası AO lekesi; multiply ton + alfa maskesi (+ α .06 ince sıcak/soğuk ton); katman ölçeği .5/.55/.8/1; boş üst kırpma (yTop); k=3 iri örgü battaniye tepeleri (ilmek dokulu kubbe, ribana kenar); aralarda sarkık bükümlü ipler, 2 yumağa daha şiş, k=2'de makara | dunya15 |
| İmza yumak (iki şiş) | plastik top | ahşap tonlu topuzlu şişler, giriş noktasında sarım sürer, gevşek uç | dunya15 |
| Zemin | balık pulu, karo dikiş çizgisi | stockinette V (iw 20, ih 16), aşağıda koyulaşıp kaybolur; ribanalı yuvarlanmış tüp üst kenar; gerisinde ≤ 10 birim yün çim ilmekleri; lif hâlesi; üretim ölçeği 1,5. Dikişsiz: `createPattern(zi,'repeat-x')` + `pattern.setTransform(DOMMatrix)` ile gün aşaması başına TEK `fillRect` (dere için sol ve sağ iki tane); karışımda alttaki aşama α 1. Yedek: cihaz pikseline yuvarlanmış, 1 birim bindirilmiş karolar | dunya15 |
| Bulut | gradyanlı daireler | `YD15.bulutResmi`; dokununca .25 sn "çekik" geçiş, x ölçeği 1+.1·pf, lif pofu | dunya15 |
| Ponpon, ağaç, çalı | 90 koyu diken (deniz kestanesi) | `YD15.ponponResmi` (pon adları aynı); ağaç gövdesi bükümlü iple sarılı, dipte sarkan uç; taçta rüzgârla ±1 birim lif titreşimi; çalıda 2–3 pamuk koza | dunya15 |
| Ana yumak, ip yolu | plastik top, neon ray | YD15 yumak (lod b, dönen sarım), gevşek ucu ip yolunun başına bağlı; ip yolu hardal-altın bükümlü yün (koyu alt `#b8862e` α .6 7, desen 5, açık `#fff0c0` α .6 1,5), kayan ışıltı yumuşak leke sprite'ı, 15 sütunda bir düğüm kabartısı | dunya15 |
| Dere | mavi şeritler | 512×300 ip demeti karosu (9 bükümlü şerit, koyu kanallar), 3 dilim farklı hızda kayar, yavaş dikey sinüs; köpük = 6 pamuk topu; kıyıdaki dikine yeşil şerit kalkar, zemin tüpü suya kıvrılır | dunya15 |
| Uzak maketler | kumaş, dikiş, nakış | şal avlusu → iki direk arasında ipe asılı 3 yün çilesi; keçe çatılı ev → yumak kubbe ev (ahşap kapı, ribana baca, duman yerine pamuk tüyü); çark kalır, dikişsiz, kanatlarda yün çilesi | dunya15 |
| Tüyler | 3 beyaz elips | `YD15.lifTutam` + pamuk; Feza'ya 120 px'ten yakın olanlar onun hızıyla itilir, zıplayınca dağılır; iniş ve koşuda (~28 birimde bir) ayak altında lif pofu | dunya15 |
| Kuzu yünü | düz tonlu bulut kesiği | PAMUK (ebeveyn ek isteği): farklı boylarda üst üste binen yuvarlak öbekler, her birinde yumuşak iç gölge + tepe ışığı, kenarda yarı saydam lif hâlesi, içten aydınlık beyaz-krem (renkli kuzular pastel ama pamuk dokulu); yürürken öbekler hafif zıplayıp esner; dokununca "pof" kabarıp tüy saçar; okşarken öbekler titrer; yüz ve bacaklar net. Öbek sprite'ları renk başına önbellekte (3 boy) | kuzu15 |
| Köprü | mısır koçanı gibi karolar | sürekli gökkuşağı örgü atkı şeridi (`ilmekKaro`, en 28, 3 renkli şerit), koyu arka dikdörtgen kalkar, ribana üst kenar, kıvrık alt kenar + püskül; uçlarda toprağa saplı dev şiş direkleri, aralarında sarkık bükümlü ip korkuluk; kıyı tombul ribana kenar; bulut denizi düzensiz pamuk kümeleri, arkada daha soluk pamuk sırası | kopru15 |
| Bilbo'nun ipi ve yumakları | iki düz çizgi, voleybol topu | bükümlü ip; Bilbo'nun gövdesine sarılı 2–3 halka; tombul ip düğümleri; YD15 yumaklar (r 22–24) | bilbooyun15 |
| Yelek durağı | voleybol topu yumaklar, ince yelek | YD15 yumaklar; yelekte ilmek çizgisi ≥ .9, ince ilmek dokusu, ribana yaka, ponpon düğmeler; süsler iri 3B ponpon rozetler | yelek15 |
| Çiçek bahçesi | düz çizgi sap, düz halka | şönil sap (geniş düşük alfalı açık vuruş + şönil pattern), ilmek dokulu yaprak, "yumak çözülür" açılışı (dönen tomurcuk, .4 sn spiral ip, pamuk pofu, kapalıyken kıpırdayan ip ucu); gerçek ahşap şişler + yarım örülmüş atkı + dipte yumak; ilmekler kalın bükümlü halka; arka sıra küçük tomurcuklar (.7) ve ponpon çalılar | cicek15 |
| Kaydırak kurdelesi | pembe hortum | örgü atkı (3 sıra tombul V, ribana kenarlar, lif kenarı, uçlarda püskül); örgü kılıflı direkler; görünür ponpon basamaklar; dönen makara | kaydirak15 |
| Bere balon | düz bezier + 12 daire | lif kenarlı, ribana sütunlu bere (3 şişme basamağı önbellekte: .6, .8, 1); YD15 ponpon tepe (rüzgârda yaylı); pamuk bulutlar (dağılırken lif uzar); bükümlü sepet ipleri; kalkışta çözülüp inişte sarılan yumak çapa | balon15 |
| Battaniye | düz ızgara, nakış | önbellekli bileşik tuval (yalnız kare oturunca yeniden), karede 12 dikey dilim dalga, sarkan köşeler, püskül, köşe ponponları; kareler tığ granny square; hatıra kimliği karenin ortasındaki gerçek minik yumak/ponpon/düğme (`hatiraCiz` dahil); minder yassı yumak | final15 |
| Ponpon resmi, yumak ailesi, sahne yumağı | 3 ayrı ponpon dili, düz dolgu | `YD15.ponponResmi` (PP API aynı), `aileCiz`/`firlaCiz` YD15 yumak + mevcut yüz; `sh15Yumak` YD15; battaniye final15 ile aynı granny dili | tepki15, sahne15 |

#### C2.3 Animasyon hedefleri
- **Babaanne (`babaanne15.js`):**
  - Ayak basan yürüyüş: faz yoldan ilerlediği için ayak yeri fazdan analitik hesaplanır. Duruş evresinde (f < .5) ayak dünyada sabittir (kayma 0; bugün adım başına ~5 birim), salınımda yay çizerek yeni basma noktasına gider (yükseklik 5, hızlıda 4); hazır `ikBacak` kullanılır; topuk vuruşunda AY −.3, parmakla itişte +.35; basmada kalça −1,2, ortada +.6. `o.adimBoy` (varsayılan 64, hızlıda 48); `o.ikYuru === false` ise eski `yuruBacak`.
  - İkincil hareket (1D sönümlü yaylar, girdi x geçmişinden ivme + dönüş + adım vuruşu): saç bukleleri (k 60, d 7), hırka eteği (k 40, d 6), sepet (k 25, d 3 + yatay sarkaç), YENİ küpe sarkacı, gövde eğimi (başlarken −.04 geri sonra ileri aşma; dururken öne aşıp oturma). Sepet inip kalkması doğrusal .3 sn yerine yaylı.
  - Yüz: göz kırpma 2,4–6 sn rastgele, %20 çift kırpma. Bakış (gözbebeği ≤ 1,1, baş ≤ .08 rad): `o.bakX/bakY` > `BABAANNE15.bak(x,y,sn)` > Feza'nın başı (uzaklık < 320).
  - Örgü ('or', 'otur_or'): şişler 2,6 Hz'de çaprazlanır, her "tık"ta 60 ms durur; sepetteki yumaktan şişlere bükümlü ip; ip çekilince sepet yumağı .15 sn titreyip döner; şişte son V15 rengindeki örgü parçası 1,5 sn'de bir sıra uzar (sınırlı döngü).
  - Dolan sepet: ×1,3; yumak sayısı `min(9, 3 + V15.renkler.length + V15.sepet)`, 9 yuvada önceden hesaplı, 6 ve üstünde en üstte taşan ponpon; `BABAANNE15.sepetHop(renk)` = ezilme yayı (k 300, d 12) + 3 lif pofu + Babaanne .6 sn sepete bakıp gülümser. Sepet büyümesi yalnız `o.sepet` doğruyken (B16 `o.sepet=false` çizer).
  - Hırkada örgü dokusu ya da dikiş YOK; yalnız dirsek ve belde yumuşak kıvrım gölgesi. `BABAANNE15_ELLER`, pozlardaki el yerleri, `adim()` takip ve sıra mantığı ile B16 `o.mutfak` dalı değişmez.
- **Bilbo (`bilbo15.js`):**
  - Mesafeye bağlı adım fazı: `st.adim += |Δx| / adimBoy · 2π` (yürüyüş 30, tırıs 50, dörtnala 70 + .1·(v−220), en çok 95). `o.adim` verilmezse eski zaman tabanlı faz (duraklar ve B16 bozulmaz).
  - Yürüyüş ↔ YENİ tırıs (çapraz çiftler, kısa havada kalma) ↔ dörtnala hıza göre karışır: `w_yuru = 1 − smooth((v−90)/40)`, `w_dort = smooth((v−200)/40)`.
  - Dörtnala: taban gy −4 → 0, havada kalma döngünün yalnız %22'si; ön patiler inerken gövde .06 öne eğilip ezilir (ez .25), arka patiler iterken gerilir. Kabul: karelerin ≥ %70'inde en az bir pati yerde ("havada süzülme" biter).
  - Poz geçişi: görünen poz değişince .12 sn R karışımı (sabit FIELD listesi); otur_in/kalk/yat_in/yat_kalk korunur.
  - Kulak 2 düğümlü yay zinciri; kuyruk kök + gecikmeli uç (k 90, d 9); kulak ve kuyruk ucunda tüy tutamı.
  - Labrador oranı: L1 = L2 14 → 15,5; gövde rx −%8; göğüs +%6; baş +%4; `BI15_OLCEK` .72 → .70 (boy ≈ 60 korunur). 'sepette' ve 'kay' çapaları ölçülüp korunur (balon15 ve kaydirak15 bağlı).
  - Tüy: göğüste 3, yanakta 2, kulak ucunda 2, kuyruk ucunda 3 kısa kıvrık vuruş; karın altında koyu yumuşak şerit, sırtta ince ışık yayı.
- **Karakter tonu (dunya15):** akşam ve gecede Babaanne ve Bilbo çıkartma gibi durmasın. `dn15KarakterCiz(ciz,x,y)`: karakter ofscreen çizilir → source-atop `dn15Ton` rengi → kenar ışığı (ışığın tersine 1,2·S px kaydırılmış kopya destination-out, kalan bant source-in ile ışık rengi) → ana tuval. Gündüz çok hafif ton; kenar ışığı gün ≥ .33. iPad'de karakter başına > .35 ms ise kenar ışığı yalnız gün ≥ .66. Yere temas gölgesi önbellekli oval sprite.
- **Feza:** `window.FZ_ORTAM(bx, by)` kancası (feza.js okur, dunya15 yalnız `BOLUM_NO === 15` iken atar, nesne yeniden kullanılır). Dış kontur erik `#8a5878` α .3, iç hat `#3a1d3c` α .7 (krem gökte erimez). Gün aşamasına göre: gündüz ton `#ffc89a` .06 + çim yansıması `#5fbf8f` .05, kenar `#ffe0a8`; altın saat ton `#ffb070` .09, kenar `#ffc070`; gün batımı ton `#e07aa0` .08, alt lila .07, kenar `#ffb3cf`; gece ton `#7f86d8` .1, alt `#3a3f8a` .08, kenar lavanta `#c9b8ff` .4; `amb` gün aşamasına göre. FZ_ORTAM yoksa her bölümde davranış birebir aynıdır. Feza'nın pozları ve iskeleti DEĞİŞMEZ (saç zıplatma, iniş ezilmesi bütün bölümleri etkileyeceği için yok).
- **Feza'nın üstünde kalan süsler** (kuzu tüyü 4 sn, saçta pembe ponpon 6 sn, kafada ponpon): sahibi kendi `karakter`/`cizOn` katmanında Feza'nın baş noktasına (≈ `P.x + P.f*2`, `P.y − 66`) çizer; feza.js'e dokunmaz.

### C3. `window.YD15` — ortak yün doku kütüphanesi (YENİ `src/yundoku15.js`, sahibi `b15-yd`)
Her bölümde `src/sahne15.js`'ten ÖNCE yüklenir; BOLUM_NO denetimi yoktur; tamamen tembeldir (yüklenince hiçbir şey üretmez ve çizmez); global olarak yalnız `window.YD15` açılır. B15'in bütün dosyaları, `sahne15.js` ve B16'nın salon yumakları (`src/BOLUM16.md` §9) kullanır. İmzalar SABİTTİR; değişmesi gerekirse önce `istek/B15_b15-koord.md` ve `istek/B16_koord.md`'ye yazılır. Çağıran hep yedekli çağırır: `window.YD15 ? YD15.yumak(...) : eskiCizim(...)`; varlığı çağrı anında denetlenir, yükleme sırasına güvenilmez.
```js
YD15 = { surum: 1, ISIK: [.62, -.78], ruzgar(t),
  palet(renk) → {a, o, k, g, l, rgba: {...}},                        // '#rrggbb'; önbellekli, dizeler hazır
  yumak(c, x, y, r, renk, o),     // o: {don:0, ez:0 (+ ezilme / − uzama, alttan), uc:1, ucFaz, hale:1, tohum:0, golgeY:null}
  yumakResmi(renk, lod, tohum) → {govde, sarim, hale, R0},            // ham önbellekler (dunya15 tepeleri bileşir)
  ponpon(c, x, y, r, renk, o),    // o: {sx, sy, don, hale}
  ponponResmi(renk, lod),
  pamuk(c, x, y, r, o),           // o: {renk:'#fffaf2', golge:'#f3c9b8', tohum, cekik:0..1}
  bulutResmi(tur /*0..2*/, cekik /*0|1*/),                            // 420×180 pamuk bulut
  ilmekKaro(renk, o), ribanaKaro(renk, o), ipKaro(renk), ipDesen(c, renk) → CanvasPattern,
  ip(c, x0, y0, cx, cy, x1, y1, kalin, renk, o), lifTutam(c, x, y, r, renk, a),
  pof(x, y, renk, n, guc), parcacikAdim(dt), parcacikCiz(c),           // 48'lik sabit havuz, dünya koordinatı
  isitIste([tur, renk, lod]), isit() → bool }                         // karede ≤ 1 iş; kuyruk boşsa true
```
- LOD (r·S ekran pikseli): ≤ 22 'k' (R0 32), ≤ 70 'o' (R0 80), üstü 'b' (R0 160); S yoksa 'o'. Anahtar renk + lod + tohum%3. LRU: b 12, o 32, k 48 (≈ 12 MB).
- Yumak katmanları: `govde` (tek radyal, ışık sağ üstte, düşük kontrast, alt-sol AO halkası α .22; koyu kontur yok, konturun işini lif hâlesi görür), `sarim` (kuşak açıları tohuma göre −.9/.35/1.25/2.1; her iplik büyük daire elipsinin ön yarı yayı, üç vuruş: koyu α .5 R0·.07, orta R0·.05, açık α .55 R0·.018; source-atop kenar karartma), `hale` (140–220 kısa kıvrık lif + 6–10 uzun lif + α .12 dış halka). Çizim: govde → rotate(don) sarim → hale (don·.3) → gevşek uç canlı (3 noktalı `ip`, rüzgârla); ezilme alttan ölçeklenir. Açık çizgi ipliğin ortasında olduğu için sarım dönünce ışık tutarlı kalır.
- Ponpon: 36–48 küçük daire siluet + radyal gövde + 360–520 kısa tutam (R0·1.02'yi aşmaz) + source-atop alt iç gölge + 60 ince açık kenar lifi.
- Pamuk: 12–18 radyal daire + şeftali alt gölge + 30–50 çekilmiş lif tutamı + 200 keçe beneği.
- Örgü karoları olc 2 ile, bacaklarda gradyan yok (ucuz), eni iw·sütun olduğu için dikişsiz tekrar eder.
- Üretim: iş başına ≤ 8 ms (iPad ≈ masaüstü × 3); 'b' yumak iki işe bölünür (govde+sarim, hale); yüklemede yalnız 4 temel tepe rengi × 'b' × tohum 0 (masaüstünde ≤ 40 ms, ölçülür).
- İlk adım: `b15-yd` Aşama 0'da API İSKELETİNİ yazar (bütün imzalar, basit yedek: yumak = daire + 3 yay). Öteki ajanlar ilk saatten gerçek çağrıyla test eder; içi sonra dolar. Test sayfası scratchpad'de durur, projeye konmaz.

### C4. Durak durak: görsel + eğlence + hata
Görsel işler §C2.2'dedir; burada eğlence ve hata düzeltmeleri var. Her durak yeni cümlelerini dosya başındaki `SES15` listesine ve `scratchpad/b16/istek/B15_<ajan>.md`'ye yazar (ses.js'e kendisi eklemez, §C7). Sesler `MZ15.cal(ad, o)` ile çağrılır (ad tanımlı değilse sessizce geçer).

**D1–D2 Yumak Tepeleri + Düğme Deresi** (`dunya15.js`; `bolum15.js` değişmez): §C2.2'deki dünya işleri (ebeveyn ek isteği 11:43 burada). Dökülen ponpon yere değince `YD15.pof`; k15Ponpon ezilince lif hâlesi yanlara taşar ve inişte pof; tüyler Feza'ya tepki verir; PUF tüyleri 1/60 yerine gerçek dt ile (st.490). Isıtma kuyruğu: mevcut ISIT + `YD15.isit()` + sonraki gün aşaması + durakların `isitIste` istekleri (sütun önceliğiyle). Tepe önbelleği yalnız mevcut, sonraki ve önceki gün aşaması (LRU 3 aşama × 4 katman); aşama sınırına 160 sütun kala sonraki aşama kuyruğun başına. Değişmeyenler: `kamUygula/kamGeriAl`, dokunma yönlendirmesi, `k15Dere` taşıması, cisimler, `dunyaDokun` isabetleri.

**D3 Örgü Köprü** (`kopru15.js`):
1. Dokun, hızlandır: yumağa ya da köprüye dokununca 3 ilmek birden örülür (`kp15Ilerlet(b, 3*KP15_IW)`, en çok .25 sn'de bir), yumak hoplar, Babaanne'nin şişleri tıkırdar; 5. ardışık dokunuşta yumak fırıldak döner, lif saçar. Bugünkü ~45 sn'lik yavaş itiş kısalır.
2. İtiş ezgi olur: her ilmekte `yunIlmek {no, nota: MZ15.tema(no)}`; köprü bitince ezginin tamamı hızlı çalar. Ksilofon notası ve zıplama dalgası örülmüş HER parçada çalışır (st.342/388 koşulu gevşer).
3. Üç vadi, üç sürpriz: vadi 1 gökkuşağı atkı; vadi 2 kaçak yumak (Feza ilk değince titreyip yokuş aşağı kaçar, 1,6 sn, zikzak örer, karşı kıyıda hoplayarak bekler; Feza'yı bulutlar zaten taşır); vadi 3 örgü file trambolini (4 sütun, 'ustten' + `ustune` vy −820, file sarkar, yaylanır, nota; yürüyerek geçince yalnız hafif çöker, zorla zıplatmaz).
4. Vadiler arasındaki 6–8 sn'lik boşlukta bulut denizinden kuzu başları çıkıp bakar; dokununca "mee" + puf ile batar, 4 sn sonra başka yerden çıkar (arka katman, sıra kuralını etkilemez).
5. Bilbo şakası HER köprü sonunda (st.256 aralık koşulu kalkar), sırayla: hapşırık → yumak burnunda fok gibi 1 sn dengelenir, kafayla sepete yollanır → yumak kafasına şapka gibi konar, silkelenince düşer (`yunBilboSaka`; Bilbo Feza'nın sağındaki yerinde).
6. Yumak sepete varınca `BABAANNE15.sepetHop`; sabit beyaz parlama elipsi kalkar; yumaktan köprüye inen bükümlü ip.
- Cümleler: `p_yn_kopru_hizli` "Yumağa dokun, daha hızlı örülsün!", `p_yn_kopru_kacti` "Hoppala, yumak kaçıyor! Peşinden!", `p_yn_kopru_file` "Ortadaki fileye zıpla, hop hop!", `p_yn_kopru_zipla` "Köprüde zıpla, bak ne oluyor!".

**D4 Kuzu Çayırı** (`kuzu15.js`, ortak `kuzu15Ciz` dahil; görselde pamuk yünü ebeveyn ek isteği):
1. Dört kişilik, hep aynı sırada: gıdıkçı (okşanınca sırt üstü yuvarlanır, poz 'sirt', `kikir`); uykucu (horladıkça burnunda pamuk balonu şişip söner, dokununca "pıt" patlar, tek göz açar, esner); hapşırıkçı (hapşırınca yünü iki kat pofurlar, birkaç tüy Feza'nın üstünde 4 sn kalır); saklambaççı (ponpon çalının arkasında, kulak ucu görünür, Feza 200 birim yaklaşınca fırlayıp meler, dokununca yeniden saklanmaya çalışır ama yünü taşar; "cee" seslendirilmez, yalnız animasyon).
2. Görünür sarım: okşadıkça yünden spiral bir iplik çekilir, kuzunun yanında dönen ve BÜYÜYEN yumağa sarılır (r 0 → 40), `vizz` perdesi ilerlemeyle yükselir; kuzu topaç gibi dönüp incelir. 5 yapraklı rozet (rozetCiz st.218) KALKAR; ilerlemeyi yumağın boyu gösterir. Yumak sepete varınca `BABAANNE15.sepetHop`.
3. Kırpılan kuzu "brrr" titrer (.6 sn ezilme yayı); Babaanne yay çizen minik örgü bere atar, "pof" oturur, kuzu hoplar (`o.bere`, `yunKuzuBere`); bere peşte de kalır.
4. Lideri izle: Feza zıplayınca peşteki kuzular .12 sn arayla yerlerinde zıplar, her biri bir nota; çift zıplamada takla (aralık ve sıra değişmez).
5. Yün yastıkları: kırpılan yün yolda pofuduk yığın olarak kalır ('ustten', h 14 ≤ 16, yürüyerek geçilir); üstüne zıplayınca "pof", vy −700, pamuk tüyü (çayıra platform anı).
6. Boşluk dolgusu: çayırdaki ponpon çiçekler (st.659) Feza geçince eğilip tüy salar, dokununca nota; kuzu geri çekilmek (st.367–371) yerine Feza'ya bakarak yana hoplar, sonra yine ona döner (aralık korunur). İzleyen kuzuların görsel ölçeği en çok ×1,08 (binme olursa eski).
- Cümleler: `p_yn_kuzu_gidik` "Kuzu gıdıklanıyor! Ne komik!", `p_yn_kuzu_saklan` "Bir kuzu saklandı. Nerede acaba?", `p_yn_kuzu_bere` "Babaanne kuzuya bere ördü!", `p_yn_kuzu_zipla` "Sen zıplayınca kuzular da zıplıyor!".

**D5 Bilbo oyunları** (`bilbooyun15.js`). Testte doğrulanan hata: durmadan yürüyen çocukta düğüm oyunu hiç oynanmıyor (aralikBekci st.435–437 ipi .36 sn'de koparıyor) ve yumak oyunu hiç başlamıyor ('yanina' evresi davet penceresini kaçırıyor).
1. Yürüyerek de çözülen düğümler: iki düğüm ipin Feza tarafına, gövde hizasına (y 650–690) taşınır, Feza değince "pıt" çözülür, ip yaylanır, nota yükselir; üçüncü düğüm havada (y ≈ 600), kafayla zıplayarak ya da dokunarak çözülür. st.437'deki tek seferde koparma yerine Feza 104 birime gelince kalan düğümler .15 sn arayla zincirleme kendiliğinden çözülür (çocuk görür).
2. Çözülme gösterisi: gövdede 2–3 ip halkası (`BILBO15.govde()`; arka yarım, Bilbo, ön yarım); kurtulunca Bilbo topaç gibi 2 tur döner, ip açılıp ağzında yumak olur, yumağı YOLUN ÜSTÜNE Feza+110'a bırakıp 'davet' pozuna geçer → yumak oyunu KESİN başlar. Oyun bitince ip sahnede kalmaz (st.621–637).
3. Atış gücü: `at()` (st.456) savurma hızına göre 150–450 birim (ALAN1'e kenetli; kısa dokunuş 180), yumak yolda iki kez seker, ponpon ağaca çarparsa ağaç silkinip ponpon döker, açılan ip izi bırakır ve geri sarılır; YR 16 → 24 (isabet aynı ya da büyük).
4. Yakalama çeşitleri (VARYANT st.72 genişler, sırayla): havada kapış + takla → kafaya konar → karnı üstü kayar → ipe dolanıp yuvarlanır, sonra kendisi çözülür → Feza'nın sağında küçük daire koşusu → 5. atışta yumak yerine Babaanne'nin TERLİĞİ (Babaanne şaşırır, sonra kahkaha; terlik yay çizerek ona uçar).
5. Çekiştirme: ağızdaki yumağa her dokunuşta ip esner, Bilbo geri geri çeker, kuyruğu hızlanır; 3. dokunuşta bırakır, popo üstü oturur, dili dışarıda.
- Devralınan Bilbo çizimi `dn15KarakterCiz` ile (yedekli). Bilbo hep Feza'nın sağında.
- Cümleler: `p_yn_bilbo_dugum` "Düğümlere yürü, pıt pıt çözülsün!", `p_yn_bilbo_guclu` "Kuvvetli at, uzağa gitsin!", `p_yn_bilbo_cek` "Yumağı çek! Bilbo bırakmıyor!", `p_yn_bilbo_terlik` "Bilbo yumak yerine terlik getirdi!".

**D6 Feza'nın yeleği** (`yelek15.js`). Testte doğrulanan hata: yürüyen çocuk yumak belirdikten .76 sn sonra gövdesiyle değerek yanlışlıkla seçiyor; süs yürüyüşte hiç seçilmiyor; Babaanne devralınmazsa (st.368) 'or' evresi k=0'da sonsuza kalıyor (st.453).
1. Mario blokları: 3 iri yumak (YR 30) Feza'nın başının üstünde (y ≈ ZY−150) süzülüp hoplar; kafayla zıplayınca ya da dokununca "boing" ezilir, ipliği Babaanne'nin şişlerine uçar. Gövdeyle değince seçme KALKAR (st.426–435).
2. Süs rozetleri (yün yıldız yastığı, ponpon kalp, ponpon çiçek) Feza'nın ÖNÜNDE iri ve parlak süzülür; zıplayarak ya da dokunarak alınır, uçup yeleğe "pıt" yapışır. 30 sn yardımı ve Babaanne'nin kendi seçmesi kalır.
3. Birlikte örme: iplik Feza'nın elindeki yumaktan Babaanne'ye uzanır; Feza'ya ya da Babaanne'ye her dokunuşta bir sıra parlayarak eklenir, V ilmekler sıçrar, `tikir` (`yunYelekSira`, hiz +0,9).
4. Örgünün ortasında bir kez Bilbo sağdan boynunu uzatıp yumağı kapar; Babaanne ipi olta gibi çekip geri alır, Bilbo popo üstü kayar; Babaanne önce şaşırır, sonra güler (Bilbo hep sağda).
5. Ta-da: `OYUN.omDikkat` ile 2,5 sn yakın kadraj, Feza iki kez döner, 24 lif ve ponpon konfeti, Bilbo iki sevinç havlaması, Babaanne 'opucuk', Pırıl takla, yelek kısa kenar ışığı halkası.
6. Takılma çaresi: 'or' evresinde 1 sn ilerleme yoksa `yuruyerek = true`.
- İri süs nesneleri yolun gerisine alınır (y −22, ölçek .85, gölgeleri karakterlerin arkasında): karakterler "balonun içinde" görünmez. Devralınan Babaanne `dn15KarakterCiz` ile.
- Cümleler: `p_yn_yelek_zipla` "Zıpla, kafanla yumağa dokun!", `p_yn_yelek_sus` "Yeleğine bir süs seç. Zıpla ya da dokun!", `p_yn_yelek_birlikte` "Babaanneye dokun, birlikte örelim!", `p_yn_yelek_bilbo` "Bilbo yumağı kaptı! Babaanne geri aldı.".

**D7 Yün çiçek bahçesi** (`cicek15.js`). Sorun: yürüyen çocuk hiçbir şey yapmadan bahçeyi bitiriyor (st.318); "ritim" ritim değil; Bilbo hapşırığı yürürken iptal oluyor (st.435–442).
1. Zıpla, patlasın: yürüyünce tomurcuk yalnız yarım açılır (utangaç "pıt"); zıplayıp inince 140 birim içindekiler patlamış mısır gibi zincirleme tam açılır (.07 sn arayla, yükselen nota, pamuk pufu); dokununca da açılır; yarım kalanlar bölge ekrandan çıkınca açılır (st.318'in yerine).
2. Domino: tam açılan çiçek .25 sn sonra komşusunu açar (zincir en çok 3, `yunCicekZincir`); notalar `MZ15.tema`dan türer, çocuk yürürken Babaanne'nin teması çiçeklerden çalar.
3. Gerçek çal-tekrar (st.353–415): Pırıl önce 2, sonra 3, sonra 4 ilmeği sırayla yakar; her dokunuş o ilmeğin notası, yanlış yok; sıra tutunca şişler "tık-tık" vurur, dev çiçek bir kat büyür; 3 denemeden sonra yeniden gösterir; 20 sn sonra kendiliğinden; kendiliğinden örülme SIS_B+330 yerine kamera ölçütüne bağlanır.
4. Dev çiçek trambolini açılınca başı ışıldar, Pırıl söyler; ponpon başa her inişte nota bir basamak yükselir, 8. inişte tepedeki pamuk bulut tüy konfeti yağdırır.
5. Bilbo kendi önündeki "hapşu çiçeğine" varınca hapşırır (Feza'nın hızına bağlı iptal kalkar); pembe polen tüyü onu kaplar (`o.sapka = 'pembeTuy'`); silkelenince tüyler Feza'nın saçında 6 sn minik pembe ponpon olur.
6. Örme kelebek → minik yün kuş (aynı polen taşıma, dokununca `cin`); Babaanne bir tomurcuğu koklayıp saçına çiçek takar (`o.sacCicek`, rüyanın sonuna kadar).
- st.258 `setTimeout` oyun saatine geçer; ölü `cicekYap` (st.58–104) kalkar.
- Cümleler: `p_yn_cicek_zipla` "Zıpla! Çiçekler patlayarak açılsın!", `p_yn_cicek_dinle` "Önce dinle, sonra sen çal!", `p_yn_cicek_trambolin` "Kocaman çiçeğin üstüne zıpla!", `p_yn_cicek_kus` "Minik kuş çiçeğe polen götürüyor.".

**D8 Kurdele kaydırağı** (`kaydirak15.js`):
1. Hatalar: st.332'deki satır sonu yorumu `P.vx = …; P.vy = 0; P.ground = false; P.f = …` atamalarını yutuyor → atamalar ayrı satıra alınır. `dokun()` yığında ve zıplatanda (st.607–608) tepki verir ama `false` döner.
2. Ksilofon basamaklar: 10 görünmez basamak görünür tombul ponpon basamak olur; basınca ezilir, her biri gamın bir notasını çalar.
3. Kayış boyunca sürekli `kayis` sesi (3 sn sınırı kalkar); tümsek hoplarında yükselen nota; takla atınca ışıltı izi ve "yuppi" kolları (`yunKayTakla`); toplanan ponponlar Feza'nın arkasında renkli kuyruk olur (sayı görünür), yığına çarpınca havai fişek gibi saçılır.
4. Gömülme: ponponlar tek tek saçılıp yaylanarak geri yuvarlanır, pamuk pofu; Feza ve Bilbo başlarını AYNI anda çıkarır, ikisinin de kafasında ponpon, birlikte "hapşu"; Babaanne kahkaha.
5. "Bir daha kay": zıplatan ışıldar, Pırıl bir kez söyler; 2. kayışta kurdele gökkuşağı renklerine döner, Bilbo önden karnı üstü kayar; 3. kayışta Pırıl da kayar (`pirilCizPoz`); `V15.kaydirak` toplamı kutlanır.
6. Kurdele Feza'nın altında yalnız çizimde çöker (kurY'ye KZ.x çevresinde Gauss çukur; aynı ofset Feza çizimine de), arkasında dalgalanarak toparlanır; makara kayış hızıyla döner. ponSprite → YD15. Devralınan karakterler `dn15KarakterCiz`.
- Cümleler: `p_yn_kaydirak_tekrar` "Ponpona bas, bir daha kay!", `p_yn_kaydirak_takla` "Tümsekte dokun, takla at!".

**D9 Bere balon** (`balon15.js`). Sorun: ~54 sn sakin uçuş, ponponların çoğu kendiliğinden toplanıyor; `p_yn_balon_yardim` ve `p_yn_balon_sevinc` hiç çağrılmıyor.
1. Ponponların yarısı bandın üst ve alt kenarına konur (parmak anlam kazanır); kaçanları Bilbo sepetten eğilip ağzıyla kapar (kaybetme yok).
2. Yay bulutlar: 8 buluttan 3'ü balon değince ezilip balonu yumuşakça yukarı sektirir (`boing`); birinin üstünde uyuyan kuzu, dokununca ayağını sallayıp meler.
3. Rüzgâr: `yunBalonRuzgar`da `vuu`; Babaanne'nin örgüsünden uçan ip 2 sn gökte kalp çizer, herkesin saçı savrulur.
4. Yıldızlar 4 → 9; dokundukça temanın notalarını sırayla çalar; dokuzu da çalınınca kayan yıldız ve kalp.
5. Balonun arkasında 16 noktalı halka tampondan dalgalanan çok renkli ip izi; dokununca atlama ipi gibi dalgalanıp nota çalar.
6. "Nakış" halkaları görselde kalın bükümlü yün çember (mekanik aynı); içinden geçince çember sarılıp yumak olur ve sepete uçar. İnişte `p_yn_balon_sevinc`, 15 sn yönlendirme yoksa `p_yn_balon_yardim`. 4–5 sn'de bir olay zamanlayıcısı (bulut, yıldız, kuzu, rüzgâr) — 8 sn kuralı.
- Babaanne ve Bilbo çizimi `dn15KarakterCiz` ile (gece tonunun en çok gerektiği yer).
- Cümleler: `p_yn_balon_halka` "Balonu halkanın içinden geçir!", `p_yn_balon_ruzgar` "Rüzgâr geldi! Sıkı tutun!", `p_yn_balon_bilbo` "Bilbo ponponu ağzıyla yakaladı!".

**D10 Battaniye Tepesi** (`final15.js`):
1. Kareleri getirenler: biri Bilbo'nun ağzında sağdan, biri peşteki bir kuzunun sırtında soldan (kuzu sırası korunur), biri Pırıl'la gelir; yerleştiren yine çocuktur.
2. Canlı kareler: bekleyenler "beni seç" der gibi sırayla ezilip uzayarak zıplar; dokununca kıkırdar; sürüklerken gökkuşağı ip izi; yerine oturunca kenarında tığ "tik-tik-tik" dolanır (.6 sn, `yunKareDikis`).
3. `BOS_SIRA` 5 → 7; son kare oturunca battaniye sallanır, püskül ponponlar sıçrar. Nakış motifleri (`nakisResmi`, st.64–99, 646, 894) KALKAR; düz renk halkalı tığ kareleri gelir.
4. 34 sn'lik izlemeye dokunuşlar: battaniye altındaki Bilbo kabartısına dokununca kuyruk sallanır, boğuk "hav"; yıldızlara dokununca yün ip o yıldıza uzanır (çocuğun takımyıldızı; 21–25 sn'deki ip önce çocuğun sırasını izler); Pırıl iyi geceler öpücüğünü öğretir.
- Dosya başlığındaki eski "20 sn / 75 sn" yardım yorumu düzeltilir (kod: 8 sn / 5 sn / 40 sn'den sonra .9 sn). Akış ve sinema zamanlaması değişmez. Karakterler `dn15KarakterCiz` ile.
- Cümleler: `p_yn_final_getir` "Bilbo da bir kare getirdi!", `p_yn_final_opucuk` "Babaanneye öpücük gönder. Ona dokun!", `p_yn_final_yildiz` "Yıldızlara dokun, iple birleştir!".

**Genel tepkiler ve sahne** (`tepki15.js`, `sahne15.js`):
1. Tepki merdiveni: Feza hop → yüksek hop → ta-da → (yelek varsa) yeleğini gösterip döner; Bilbo hav → silkelen → davet → kuyruk_kovala → karnı üstü yuvarlanma; Babaanne tikir → yumak gösterir → öpücük → kahkaha. Dokunuş bugünkü gibi yalnız Feza'da yutulur.
2. `window.YN15ovgu()` (§C6).
3. Ponpon dizisi bitince ödül değişir: yağmur yerine bazen "ponpon treni" (ponponlar sıraya girip Babaanne'nin sepetine hoplar). `diziBitti` (st.117) oyun saatine geçer.
4. Sepete uçan her ponpon `V15.sepet`'i artırır + `BABAANNE15.sepetHop`.
5. İp salıncak bükümlü ip; mantar-minder pamuk dokulu.
6. sahne15 her bölümde yüklenir: YD15 yoksa eski çizim KESİN çalışır. `sh15Yelek` yelek15 ile tutarlı; st.114 `'#ee aa94'.replace` yerine düz `'#eeaa94'`.
- Övgü cümleleri: `p_yn_ovgu1` "Ne güzel oldu!", `p_yn_ovgu2` "Vay be, harika!", `p_yn_ovgu3` "Babaanne çok sevindi!", `p_yn_ovgu4` "Bilbo da bayıldı!".

**Müzik** (`muzik15.js`):
- Yeni `MZ15.cal` adları, her biri kendi ARA beklemesiyle: `boing` (.08, o.g güç), `kikir` (.5, 5 hızlı yükselen pentatonik "pıt"), `hapsu` (.6, o.n ince/kalın), `vuu` (.8), `cin` (.05, o.n nota), `vizz` (.3, o.h hız), `tak` (.1), `zincir` (.2, o.n adımlı arpej), `tirr` (.4, aşağı glissando). `kayis`: hıza bağlı sürekli hışırtı; `cal('kayis', {v})` her kare güncellenir, `{v:0}` durdurur; 'kay'ın 3 sn kırpması kalkar.
- `MZ15.tema(i)` → Babaanne temasının i. notası (MIDI); kopru15 ve cicek15 ezgileri bundan türer.
- Dinleyiciler: `yunBalonRuzgar`→vuu, `yunBalonBitti`→senlik, `yunCicekTamam`→parilti, `yunKuzuBere`→pof+kikir, `yunBilboSaka`→kikir, `yunKayTakla`→vuu, `yunKareDikis`→tikir, `yunCicekZincir`→zincir; `yunIlmek`te `e.nota` varsa o nota çalar.
- Kaydırakta yukarıdan aşağı akan kalimba motifi; balonda temanın geniş flüt varyasyonu. Ses asla oyunu durdurmaz (try/catch).

### C5. B16 tezgâh oyunları — eğlence maddeleri (özet)
BAĞLAYICI METİN `src/BOLUM16.md` §6'dır (uygulayan `b16-mutfak`, sözleşmeyi `b16-koord` yazar). Burada yalnız özet ve B15 karakterlerini etkileyen noktalar var. Ebeveyn "sadece yemek yapma olmasın" dediği için tezgâh adım sayıları UZAMAZ; eğlence oyun, şaka ve tepki olarak eklenir. Hiçbir şey düşmez, yanmaz; Bilbo yemeği yemez.
- **Köfte:** hamur parmağı izleyerek ezilip uzar (yay k 220, d 14), `vicik` sesi perdesi birikimle yükselir; eşik geçince köfte hemen çıkar (parmağın kalkması beklenmez); Feza'nın elleri sürüklerken de yoğurur (`MutfakOyun16.calisma`). Pırıl sayar ("Bir!", "İki!", "Üç köfte!"), tabaktakiler sırayla hoplar, üçüncüde 1,2 sn dans (do-mi-sol). 2. köftede Bilbo burnunu uzatır, Babaanne parmak sallar, sonra bisküvi atar, Bilbo havada kapar. 3. köfte kâsede kocaman olur (r 21 → 34), tabağa "pat" konar, Babaanne kahkaha. Un çuvalı "puf" (1. dokunuşta bulut Bilbo'ya gider, hapşırır; 3.'de kalp bulut). Üç köfte bitince Babaanne tadar ve parmak öpücüğü.
- **Pişi:** lastik hamur (oklava yola göre yuvarlanır, tezgâh aşılırsa "boyng" diye geri oturur, eşikte anında ilerler); kalıp "pat" iner, Babaanne artan hamurdan rafta kalan minik kalp yapar; tavada pişi kabarır, kabarcıklar "pıt pıt", dokununca takla atarak çevrilir (havadayken her dokunuş +1 takla; 3+ taklada ekrandan çıkıp "vuuu… pat" döner; halka pişi ikinci oynayışta spatula sapına geçer); 2,5 sn dokunulmazsa Babaanne kendisi çevirir; buhar şekilleri (kalp, yıldız, bulut, minik kemik, Pırıl'ın ibiği); ilk açmada un Bilbo'ya savrulur, hapşırır. Pişi asla yanmaz.
- **Sofra:** üç tabağın sahibi (Babaanne, Pırıl, Feza) dolunca tepki verir; tabaklar gülen yüz olur (dokununca ifade değişir, üçüne sırayla dokununca do-mi-sol koro); sürüklerken tepsi yayla sallanır, köfte hoplar ama asla düşmez; masa altında Bilbo saklambacı (örtüye dokununca başını çıkarır, kafasında sırayla peçete, minik ekmek); çay bardakları `cin`, üçü sırayla çalınınca kaşık zillerinin C-E-G motifi; son katık yüzü süsler, örtüdeki yıldızlar dalga gibi yanar.
- **Küçük düzeltmeler:** klavyede Space yeniden zıplar (tezgâh adımı yalnız E/Enter); muzik16 son satırındaki "her işte p_aferin" kalkar; yiyecekler 2× önbellek sprite'ı, köfte r 13 → 17; tezgâh parçacık havuzu 48, ek yük ≤ .8 ms/kare; tezgâh kodu yeni sabit dünya x'i yazmaz.
- **Adlar BOLUM16.md'ye göredir** (eğlence taslağındaki eski adlar geçersiz): olay `mt16Tepki {kim, ne, sn}` (eski `mutfakTepki16` değil); ses öneki `p_mt_` (eski `p_mf_` değil), banka `sesler16.js`; övgü `MUTFAK16.ovgu()`.
- **B15 karakterlerinden B16 istekleri** (`src/BOLUM16.md` §11.2; isteğe bağlı, yoksa B16 yedek kullanır):
  - `b15-karakter`: Babaanne pozları `otur` (sofrada oturup yeme), `cek`, `tat`; ifade `kahkaha` (gözler ^^, açık ağız, 6 Hz omuz sarsıntısı). Bilbo her `bilbo15Ciz` çağrısında `window.BILBO15_NOKTA = {basX, basY, sirtX, sirtY, agizX, agizY, yon}` yazar. `BI15_OLCEK` ve oranlar bu turda değiştiği için bu yayın ZORUNLUDUR (B16'nın poz başına sabit kayma tablosu eskir).
  - `b15-dunya`: feza.js dış kontur halkasında B16 için sıcak kahve `'#8a5a48'` (b3/b9 satırının yanına, ≈ 1021). `fzShoe(x, ax, ay, rot, far)` imzası değişmez (B16 patik sarıcısı).
- B16 ajanları B15 dosyalarına (`babaanne15.js`, `bilbo15.js`, `yerlesim15.js`, `tepki15.js`, `dunya15.js`, `kuzu15.js`, durak dosyaları, `feza.js`, `piril.js`, `yundoku15.js`) DOKUNMAZ; isteklerini `scratchpad/b16/istek/B16_<ajan>.md`'ye yazar. İlgili B15 sahibi bu dosyaları okur ve uygular.

### C6. Ortak sözleşmeler (paralel çalışmanın dikişleri)
- **Karakter uzantıları** (`b15-karakter`; hepsi isteğe bağlı, çağıran `typeof` ile denetler):
  - Babaanne: `BABAANNE15.bak(x, y, sn)`, `BABAANNE15.sepetHop(renk)`, `o.adimBoy`, `o.ikYuru`, `o.bakX/bakY`, `o.sacCicek`, ifade `kahkaha`, pozlar `tat`, `cek`, `otur`; sepet `V15.sepet`'e göre dolar.
  - Bilbo: `BILBO15.govde()` → `{x, y, rx, ry, yon}` (dünya, son çizim); pozlar `davet` (popo havada, kuyruk fırıl fırıl), `zoom` (eğik dörtnala, dil dışarıda), `tasi` (ağzında nesneyle gururlu adım), `popo`, `kuyruk_kovala`, `fok` (burun ucu noktası döner); `BILBO15.tasi({tur:'yumak'|'terlik'|'kare'|'pecete', renk})` (eski `tasi(renk)` de çalışır); `o.sapka = 'ponpon'|'yumak'|'pecete'|'pembeTuy'`; `o.adim`, `o.hiz`; `window.BILBO15_NOKTA`; `tepki()` sırasına `davet`.
  - Kuzu (`b15-kuzu`): `kuzu15Ciz`'e `o.bere` (renk) ve poz `sirt` (sırt üstü, bacaklar havada).
- **Dünya** (`b15-dunya`): `window.dn15KarakterCiz(ciz, x, y)` (`ciz(c)` karakteri dünya koordinatında `c`'ye çizer; yoksa çağıran doğrudan `ciz(g)`); `window.dn15Ton(x)` → `{gun, ton, tonA, alt, altA, kenar, kenarA, kdx, kdy}` (24 kutu önceden hesaplı, dizeler hazır); `window.FZ_ORTAM(bx, by)` yalnız B15'te.
- **Övgü** (`b15-tepki`): `window.YN15ovgu()` — döner liste `p_yn_ovgu1–4`, `p_aferin3/5/7`; en çok 25 sn'de bir, %50 olasılıkla. Duraklar "tamam" anında bunu çağırır. Not: ses.js st.753 `o.bitti` verilmiş `p_yn_` talimatlarını susturur; övgü ve şaka cümleleri `bitti` seçeneğiyle ÇAĞRILMAZ.
- **Olaylar** (önek `yun`, yeni): `yunIlmek {no, nota}` (mevcut olaya alan eklenir), `yunKuzuBere {renk}`, `yunBilboSaka {tur}`, `yunYelekSira {n}`, `yunCicekZincir {n}`, `yunKayTakla`, `yunKareDikis`.
- **Durum:** `V15.sepet` (sepete giren ponpon/yumak sayısı; yazanlar tepki15, kuzu15, kopru15; okuyan babaanne15). Başka yeni V15 alanı açan, adını `b15-koord`'a bildirir (§C11 günlüğü).
- Yay, parçacık ve zamanlama kalıpları: §C1 madde 8–9.

### C7. Dosya sahipliği (çakışmasız, dosya başına tek sahip)
Bir ajan yalnız kendi satırındaki dosyalara yazar. Başka ajanın dosyasında hata ya da ihtiyaç görürse düzeltmez, `scratchpad/b16/istek/B15_<sahip>.md`'ye yazar.

| ajan kimliği | aşama | YALNIZ bu dosyalara yazar | iş |
|---|---|---|---|
| `b15-yd` | 0 (iskelet) + 1 | src/yundoku15.js (YENİ) | §C3 |
| `b15-dunya` | 1 | src/dunya15.js; src/feza.js (yalnız ton bloğu ≈ 966–981, dış kontur ≈ 1021 ve `fzAmb` ≈ 830–842) | §C2.2 dünya satırları, D1–D2, karakter tonu, `FZ_ORTAM` (veren ve okuyan aynı ajanda), B16 kahve kontur |
| `b15-karakter` | 1 | src/babaanne15.js, src/bilbo15.js (B16'da da kullanıldıkları için tek sahip) | §C2.3, §C6 karakter uzantıları, §C5 B16 istekleri, B16 regresyonu |
| `b15-kopru` | 1 | src/kopru15.js | D3 |
| `b15-kuzu` | 1 | src/kuzu15.js | D4 (ebeveyn ek isteği: pamuk kuzular) |
| `b15-bilbooyun` | 1 | src/bilbooyun15.js | D5 |
| `b15-yelek` | 1 | src/yelek15.js | D6 |
| `b15-cicek` | 1 | src/cicek15.js | D7 |
| `b15-kaydirak` | 1 | src/kaydirak15.js | D8 |
| `b15-balon` | 1 | src/balon15.js | D9 |
| `b15-final` | 1 | src/final15.js | D10 |
| `b15-tepki` | 1 | src/tepki15.js, src/sahne15.js | genel tepkiler, `YN15ovgu`, sahne |
| `b15-muzik` | 1 | src/muzik15.js | müzik |
| `b15-koord` | 0 ve 2 | src/BOLUM15.md, sesler15.js (üretilir); ortak kilitle ve küçük `Edit` ile: index.html, sw.js, src/ses.js (yalnız `/*SESLER*/` bloğuna `p_yn_` satırları), oyunun CLAUDE.md'si (yalnız B15 satırı); isteğe bağlı src/bolum15.js (yalnız kamera zoom) | entegrasyon, ses, belge, son ölçüm ve kabul |

- Bu turda kimsenin değiştirmediği dosyalar: `yerlesim15.js`, `bolum15.js` (zoom hariç), `oyun.js`, `piril.js`, `gen_voice.py`, `sahne.js`.
- B16 dosyalarına (`bolum16.js`, `mutfak-*16.js`, `muzik16.js`, `dev16.js`, `esler16.js`, B16 bölge dosyaları, `sesler16.js`, `src/BOLUM16.md`) B15 ajanları DOKUNMAZ; istek `scratchpad/b16/istek/B16_koord.md`'ye yazılır.
- **Ortak dosya kilidi** (`src/BOLUM16.md` §11 ile aynı): index.html, sw.js, oyun.js, ses.js, gen_voice.py, sahne.js ve CLAUDE.md B16 turuyla ortaktır (B16 sözleşmesinde bunların sahibi `b16-koord`'dur; `b15-koord` yalnız kendi küçük B15 eklemelerini yapar). Düzenlemeden önce `scratchpad/b16/ortak.kilit` klasörü `mkdir` ile alınır, içine `sahip.json {kim, t}` yazılır; en çok 10 dk tutulur, iş bitince silinir; 30 dk'dan eski kilit sahipsiz sayılır. Değişiklik yalnız küçük ve hedefli `Edit` ile yapılır; dosya baştan yazılmaz. sw.js CACHE sürümü her seferinde dosyadaki o anki değerin bir fazlası yapılır.
- **Aşamalar:**
  - Aşama 0: `b15-yd` YD15 API iskeletini yazar. Ardından `b15-koord` kilitle index.html'e `<script src="src/yundoku15.js"></script>` satırını `src/sahne15.js` satırından hemen ÖNCE (her bölüm) ekler, sw.js `SRC`'ye `'yundoku15'` ekler, CACHE'i bir artırır; B1, B15 ve B16 açılışını duman testiyle denetler. Bitince Aşama 1 ajanları paralel başlar (iskelet gelmeden başlayan ajan, `window.YD15` yokken eski çizimle çalışır).
  - Aşama 1: tablodaki 13 ajan paralel çalışır. Aynı dosyanın görsel ve eğlence işleri aynı ajandadır. Her ajan yeni cümlelerini `istek/B15_<ajan>.md`'ye yazar.
  - Aşama 2 (`b15-koord`): istekleri toplar; kilitle `p_yn_` satırlarını ses.js bloğuna ekler (blok geçerli JSON kalır; `p_yn_`/`a_yn_` anahtarları SES_TEK'e kendiliğinden girer, st.890); `python gen_voice.py --bolum15` çalıştırır → yalnız `sesler15.js` (EmelNeural, baş ve son sessizlik kırpılmış; "Aa/Oo" ve kısaltmaya benzeyen sözcük yok; "unusual speed" uyarılı satır dinlenip yeniden yazılır; Mac'te ses çalınmaz); sw.js CACHE'i bir daha artırır; bu dosyaya yeni kancaları ve kalıcı notları işler, §C11 günlüğünü yazar; CLAUDE.md B15 satırına tek cümle ekler ("ortak yün modülü `yundoku15.js`, her bölümde yüklenir"); toplu ölçüm, önce/sonra paftası ve §C9 kabul denetimini yapar; bulguları `scratchpad/b16/DOGRULA15.md`'ye sahip başlıkları altında yazar. Sonra her sahip yalnız kendi dosyasındaki bulguları düzeltir.
- Git commit/push YOK; GitHub'a yalnız ebeveyn "yükle" deyince gönderilir.

### C8. Performans bütçesi (iPad profili: `?cihaz=tablet`, DPR ≤ 1,5, 60 fps kilidi)
- Kare 16,6 ms; B15 çizimi iPad'de ≤ 9 ms, masaüstünde ≤ 5 ms. Ölçüm `OYUN.kareMs` ortalaması ve p95; önce/sonra p95 artışı ≤ %15, kare düşmesi yok.

| Katman | Süre (iPad) | Ek sınır |
|---|---|---|
| Arka plan (gök + bulut + 4 tepe) | ≤ 2,5 ms | geçiş dışında drawImage ≤ 14; tam ekran üst üste çizim ≤ 3,2× (yTop kırpmasıyla) |
| Zemin + ip + dere + yol gerisi süsler | ≤ 1,5 ms | zemin 1–2 `fillRect` |
| Nesneler + duraklar | ≤ 2,5 ms | durak başına eğlence eki ≤ 1,2 ms |
| Babaanne / Bilbo / kuzular (≤ 4) | ≤ .6 / ≤ .5 / ≤ 1 ms | — |
| Karakter ton + kenar ışığı | ≤ .6 ms | karakter başına > .35 ms ise kenar ışığı yalnız gün ≥ .66 |
| Parçacık | ≤ .3 ms | YD15 havuzu 48; olay başına ≤ 12 parçacık, saniyede ≤ 3 olay |

- Bellek: B15 önbellek toplamı ≤ 45 MB (tepe katmanları LRU 3 gün aşaması ≈ 3 × 6,5 MB; YD15 sprite LRU ≈ 12 MB; zemin 3 × 1,3 MB; diğer ≤ 6 MB; durak başına yeni önbellek ≤ 1,5 MB). Eski 16 tam aşama katmanı tutulmaz.
- Üretim: iş başına ≤ 8 ms, karede ≤ 1 iş (rüyanın 1,2. saniyesinden sonra). İlk karede gerekenler (o anki aşamanın zemini, 4 katmanı, gök, 4 temel yumak) yüklemede üretilir, masaüstünde ≤ 120 ms. Sonrakiler ısıtma kuyruğundan, sütun önceliğiyle.
- Ölçüm noktaları: `b15x` 40, 300, 600, 950, 1150, 1350, 1600, 1950; her birinde 10 sn sürekli yürüyüş.

### C9. Test
Tarayıcı (bellek kuralı: görünmez, ekran kartıyla — swiftshader yok —, düşük öncelikli, TEK tarayıcı, iş bitince kendi süreç ağacını kapatır; kendi başına msedge AÇMA; kilit vlib16'da, en çok ~3 dk tutulur; paralel ajanlar kilit bekler):
```python
# B16_QA_DIR: vlib16.py dosyasının bulunduğu yerel test klasörü.
import os, sys
sys.path.insert(0, os.environ["B16_QA_DIR"])
from vlib16 import *
with Tarayici('?bolum=15&atla&sessiz&b15x=470', kim='b15-kuzu') as b:   # dikey: Tarayici(..., w=820, h=1180)
    yuru(b, True, 3); foto(b, 'b15-kuzu_01_oksa'); print(hatalar(b))
    print(b.ev("[Math.round(P.x/T), P.y, OYUN.kareMs]"))
```
- Kütüphane: `B16_QA_DIR/vlib16.py`. Adres hep `?bolum=15&atla&sessiz&b15x=<sütun>` (ses çalmaz). Yardımcılar: `isinla(b, sutun)`, `yuru(b, sag, sn)`, `foto(b, ad)`, `hatalar(b)`, `b.dokun(x, y)`, `b.ev(js)`, `OYUN.press()`, `OYUN.hiz`, `OYUN.kareMs`. Ekran görüntüleri `scratchpad/b16/ss/<ajan>_<no>_<ne>.jpg`.
- Durak test sütunları: köprü 260, kuzu 470, Bilbo 733, yelek 938 (+ ışınlama 963), çiçek 1080, kaydırak 1282, balon 1490, final 1893. Önce/sonra pafta noktaları (`scratchpad/b16/ss/once15_sheet.jpg` ile aynı): 40, 200, 340, 600, 760, 960, 1150, 1350, 1600, 1950.
- **Her ajanın kendi testi** (iş bitmeden):
  1. `hatalar(b)` boş, `omHataBildir` yok.
  2. Durmadan yürüyen çocuk botu (`scratchpad/b15b/yuru.py` kalıbı): durağını tam hızla geçerken en az 2 etkileşim kendiliğinden görünür, takılma yok. D5'te düğüm oyunu ve yumak oyunu bu botla OYNANIR; D6'da yelek yanlışlıkla seçilmez.
  3. Kural 2: .25 sn'lik örneklerde sıra kuzular < Babaanne < Feza < Bilbo; Feza–Babaanne ≥ 85, Feza–Bilbo ≥ 75 (anlık ölçüm payı 5 birim; şakalar ve devral anları dahil); kimse zıplama düğmesinin ekran kutusunda değil; Pırıl yüzlerde değil.
  4. Yatay (1180×820) ve dikey (820×1180) birer ekran görüntüsü; işine göre yakın plan (yumak, ponpon, zemin, kuzu, koşan Bilbo, yürüyen Babaanne, battaniye).
  5. `OYUN.kareMs` durağında, `?cihaz=tablet`, önce/sonra.
  6. `b15-karakter` ve `b15-dunya` (feza.js) için ek: B16 regresyonu `?bolum=16&atla&sessiz` (B16 aynı anda yeniden yazıldığı için ölçüt: Babaanne ve Bilbo hatasız çiziliyor, `babaanne15`/`bilbo15`/`feza` kaynaklı hata yok); feza.js için B1, B9, B12, B15, B16 kısa pafta (FZ_ORTAM yokken birebir aynı).
- **Kabul ölçütleri** (`b15-koord`, Aşama 2):
  1. Yakından her yumakta iplik sarımı + lif hâlesi + gevşek uç var, parlak benek yok; arka plan dev yumakları "yumak" okunur (ebeveyn ek isteği).
  2. Kuzular pamuk öbekli; yürürken öbekler esner; dokununca pof (ebeveyn ek isteği).
  3. Ponponlarda diken yok; basılı ponpon yastık gibi.
  4. Zeminde V sütunları seçiliyor; karo sınırında dikiş yok (sınır x'indeki piksel sütunu komşularından en çok ±3 değer farklı).
  5. Bilbo koşuda karelerin ≥ %70'inde en az bir pati yerde; yürüyüş, tırıs ve dörtnala arasında ani poz atlaması yok.
  6. Babaanne'nin duruş ayağı dünyada ≤ 1 birim kayıyor (geçici test yayınıyla ölçülür).
  7. Akşam ve gecede karakterler tonlu, çıkartma gibi değil; Feza krem gökte seçiliyor.
  8. Nakış, dikiş, kumaş ve kelebek yok (maketler, final kareleri, balon halkaları, bahçe).
  9. Her durakta yürüyen botla ≥ 2 etkileşim; 8 sn'den uzun boşluk yok.
  10. Konsol hatası 0; kural 2 temiz; B1 ve B16 açılıyor.
  11. §C8 bütçesi tutuyor.

### C10. İlerleme ve istek dosyaları
- **İlerleme:** `B16_QA_DIR/ilerleme/<AJAN>.json`; `<AJAN>` = §C7'deki kimlik (`b15-yd`, `b15-dunya`, `b15-karakter`, …, `b15-koord`). UTF-8, biçim B16 ile aynı: `{"yuzde": <0–100 tam sayı>, "simdi": "<≤ 60 karakter Türkçe>", "ss": "<son ekran görüntüsünün tam yolu ya da boş>"}`. Başlarken 5 yazılır, her ana adımda güncellenir, bitince 100 olur. `pano.py` bu klasörü okur.
- **İstek:** `scratchpad/b16/istek/B15_<sahip>.md` (B15 içi istek, yeni cümle listesi, hata bildirimi); B16'ya istek `istek/B16_koord.md`. `EBEVEYN_*.md` dosyaları ebeveyn notudur, değiştirilmez.

### C11. Açık kararlar ve günlük
- Varsayılanlar (ebeveyne sorulabilir): örme kelebek → minik yün kuş; balon "nakış" halkaları → yün çember; kuzu rozeti kalkar, ilerlemeyi büyüyen yumak gösterir; kamera zoom .92 → .95 yalnız kural 2 paftası temizse (`b15-koord`).
- Günlük: 10 Aralık 2026 — cila turu bölümü yazıldı (görsel/animasyon planı ile eğlence planı birleştirildi; dosya başına tek sahip; ebeveynin 11:43 ve 11:55 ek istekleri eklendi; kuzu yünü C-bukle yerine pamuk öbekleri; B16 adları `mt16Tepki` / `p_mt_` olarak hizalandı).
- 10 Aralık 2026 — Aşama 0 bitti: `src/yundoku15.js` index.html'de `src/sahne15.js`'ten hemen önce (her bölüm); sw.js `SRC`'ye `'yundoku15'`, CACHE v184 → v185. Duman testi: B1, B15, B16 açılıyor, `YD15.surum` 1, `yumak/ponpon/pamuk` çağrıları hatasız, konsol hatası 0. Aşama 1 başlayabilir.
