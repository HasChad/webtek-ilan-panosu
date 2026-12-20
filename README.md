# Staj ve İş İlanı Panosu

**Ad Soyad:** Harun Yahya Akbulut
**Site:** https://HasChad.github.io/webtek-ilan-panosu/

## Adımlar
- **Adım 0:** GitHub'da `webtek-ilan-panosu` deposunu açtım, Pages'i main / root olarak etkinleştirdim.
- **Adım 1:** header, nav, iki section ve footer ile anlamsal iskeleti kurdum; `#durum` ve `#ilanlar` öğelerini ekledim.
- **Adım 2:** `#basvuru` formunu yazdım. Zorunlu alanlar, e-posta, `pattern` ile telefon ve URL doğrulaması var. `form.js` sayfa yenilenmeden iletiyi gösterip formu temizliyor.
- **Adım 3:** `stil.css` dosyasında `--ton: 18` ve `--ana` rengiyle temayı kurdum.
- **Adım 4:** İlanları `repeat(auto-fit, minmax(280px, 1fr))` ile duyarlı bir ızgaraya dizdim.
- **Adım 5:** `app.js` içindeki iki boşluğu doldurdum, `ilanlar.json` dosyasına 9 ve 10 numaralı ilanları ekledim.
- **Adım 6:** `#alan` seçim kutusu ve `#arama` kutusu birlikte `filter` ile çalışıyor; sonuç yoksa `bos` durumu gösteriliyor.
- **Adım 7:** `.basvur` düğmeleri ve `#liste-sayisi` sayacı; liste `localStorage`'da `basvuracaklarim` anahtarıyla saklanıyor. Olay delegasyonu kullandım.
- **Adım 8:** Veri çekme kodunu `veri.js` modülüne taşıdım, `app.js` içinde `import` ile kullandım, betik `type="module"` oldu.

## Yapay zekâ kullanımı
Kodun ilk taslağı için yapay zekâ kullandım. Her satırı inceleyip anladım, Deneyin kutularını kendim yaptım.
