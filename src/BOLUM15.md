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
