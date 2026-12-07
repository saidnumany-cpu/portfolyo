# Said Numan Yücel — Portfolyo

Grafik tasarım, editoryal, tipografi, video ve web uygulaması çalışmalarımı içeren kişisel portfolyo sitesi.

Herhangi bir derleme adımı yok; düz HTML, CSS ve JavaScript. Vercel'e bağlandığında `main` dalına yapılan her push otomatik olarak yayına alınır.

## Yapı

- `index.html` / `en/index.html` — ana sayfa (TR / EN). Çalışmalar bölümünde 5 öne çıkan iş ve "Diğer çalışmalar" kartları yana kayan şeritlerde (oklar `main.js` ile eklenir)
- `calismalar/<proje>.html` / `en/calismalar/<proje>.html` — her projenin kendi sayfası (adres: `/calismalar/<proje>`)
- `sergiler/<sergi>.html` / `en/sergiler/<sergi>.html` — sergi sayfaları; ana sayfadaki "Sergiler" listesinden bağlanır
- `404.html` — bulunamayan sayfa
- `sitemap.xml`, `robots.txt` — Google için; yeni proje sayfası eklersen site haritasına da ekle
- `style.css` — tasarım sistemi ve duyarlı (mobil uyumlu) düzen
- `main.js` — menü, kategori filtresi, görsel büyütme, kaydırma animasyonları
- `img/` — WebP formatında çalışma görselleri
- `3d/nexus-x/` — Nexus-X kutusu ve şişesinin etkileşimli 3D mockup'ı (Three.js). Konsept Evren sayfasına iframe ile gömülü; `?lang=en` İngilizce etiketleri açar. Dokular `3d/nexus-x/tex/` içinde, baskı PDF'lerinden kırpıldı

## Liquid Glass

Butonlar, dil/tema düğmeleri ve kategori çipleri [Liquid Glass UI](https://liquidglass.onemorethink.dev) (MIT, Bilal Abdullah Gürşen) ile WebGL2 cam olarak çiziliyor. Bir öğeye `data-glass` (şeffaf) ya da `data-glass="tinted"` (kendi arka plan rengiyle) eklemek yeterli; ayarlar için `liquid-glass/src/entry.tsx` başındaki notlara bak. WebGL2 yoksa öğeler normal CSS görünümünde kalır.

`/liquid-glass.js` derlenmiş dosyadır. Kaynağı değiştirirsen yeniden derle:

```bash
cd liquid-glass && npm install && npm run build
```

## Lokal önizleme

```bash
npx serve .
```

## Yeni proje eklemek

1. `calismalar/` içindeki bir proje sayfasını kopyala, adını değiştir (örn. `calismalar/yeni-is.html`) ve içeriğini güncelle. Aynısını `en/calismalar/` için yap.
2. Ana sayfaya ızgara kartı ekle (`<a class="pcard" ...>`) ya da öne çıkanlardan biriyle yer değiştir.
3. Önceki / Sonraki bağlantılarını ve `sitemap.xml`'i güncelle.
4. Görsellere `width` ve `height` ekle (sayfa yüklenirken zıplamasın diye).
