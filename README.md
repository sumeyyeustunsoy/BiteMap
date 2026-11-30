# BiteMap

Yemek deneyimlerini ve gittiğin mekânları; fiyat, puan ve kişisel notlarınla kaydedebileceğin Vue 3 ve Tailwind CSS ile hazırlanmış bir web uygulaması.

**Canlı uygulama:** [bitemap-dm9z.netlify.app](https://bitemap-dm9z.netlify.app)

## Neler yapabilirsin?

- Yemek keşfi ekleyebilir; yemek adı, mekân, fiyat, kategori, puan, tarih, fotoğraf ve kısa not bilgilerini kaydedebilirsin.
- Kayıtlarını listeleyebilir, düzenleyebilir veya silebilirsin.
- Yemek, mekân ya da not adına göre arama yapabilir; kategoriye göre filtreleyebilirsin.
- Keşifleri tarihe, fiyata veya puana göre artan ya da azalan sıralayabilirsin.
- Kalp simgesiyle keşiflerini favorilere ekleyip ayrı bir ekranda görebilirsin.
- Kişisel haritanda kaydettiğin mekânları arayabilir ve Google Haritalar'da açabilirsin.
- Ana sayfadaki toplam keşif, ortalama puan ve harcama bilgilerini takip edebilirsin.

## Nasıl kullanılır?

### Keşif ekleme

Üst menüdeki **Keşif ekle** düğmesine veya ana sayfadaki keşif ekleme düğmesine tıkla. Formu doldurup **Keşfi kaydet** seçeneğine bas. Yemek adı ve fiyat zorunludur; diğer alanlar isteğe bağlıdır.

### Kayıtları bulma ve sıralama

**Keşiflerim** ekranındaki arama alanı yemek, mekân veya notlarda arama yapar. Yanındaki kategori menüsüyle kayıtları filtreleyebilir; sıralama menüsünden en yeni, fiyat veya puan sırasını seçebilirsin. Ana sayfada en fazla 6 keşif gösterilir. Daha fazla kaydın varsa **Daha fazla** düğmesiyle tüm listeyi açabilirsin.

### Düzenleme ve silme

Bilgisayarda bir keşif kartının fotoğraf alanının üzerine geldiğinde **düzenle** ve **sil** düğmeleri görünür. Klavyeyle gezinirken bu düğmeler odaklandığında da görünür. Telefonda dokunmatik kullanım için düğmeler sürekli görünür. Silme işlemi onay penceresiyle tamamlanır.

### Favoriler ve kişisel harita

Karttaki kalp simgesi keşfi favorilere ekler veya favorilerden çıkarır. Üst menüden **Favorilerim** ekranını açabilirsin. **Kişisel haritam** düğmesi, keşiflerinde kaydettiğin mekânları listeler; her mekânı arayabilir ve Google Haritalar'da açabilirsin. Haritada bir mekânın görünmesi için keşfe mekân adı eklenmiş olmalıdır.

## Verilerin saklanması

Keşifler tarayıcının **LocalStorage** alanında saklanır. Bu nedenle veriler aynı tarayıcıda ve cihazda kalır; farklı tarayıcıya veya cihaza otomatik aktarılmaz. Tarayıcı verilerini temizlemek kayıtları silebilir.

## Yerelde çalıştırma

Gereksinimler: Node.js 20.19+ veya 22.12+ ve npm.

```bash
npm install
npm run dev
```

Üretim sürümünü oluşturmak için:

```bash
npm run build
```

Oluşan üretim sürümünü yerelde görüntülemek için:

```bash
npm run preview
```

## Proje yapısı

Proje, özellik bazlı Clean Architecture ve MVVM yaklaşımıyla düzenlenmiştir.

```text
src/
  app/                         Uygulama kabuğu
  features/experiences/
    domain/entities/           Keşif modeli
    data/repositories/         LocalStorage veri deposu
    presentation/
      components/              Kartlar, formlar ve diyaloglar
      viewmodels/              Ekran durumu ve işlemleri
      views/                   Keşif ve favori ekranları
  shared/                      Ortak bileşenler ve yardımcılar
```

## Teknolojiler

- Vue 3
- Vite
- Tailwind CSS
- JavaScript
- LocalStorage
- Lucide Icons

## Güvenlik

Gizli ortam dosyaları, bağımlılıklar ve derleme çıktıları `.gitignore` ile Git dışında tutulur. Gerçek gizli değerleri depoya ekleme.


## Ekran görüntüleri

### Ana sayfa

![BiteMap ana sayfa](screenshots/anasayfa.png)

### Keşiflerim

![Keşiflerim ekranı](screenshots/kesiflerim.png)

### Keşif düzenleme

![Keşif düzenleme ekranı](screenshots/dzenle_ekrani.png)

### Düzenleme ve silme

![Düzenleme ve silme düğmeleri](screenshots/duzenle_sil.png)

### Kişisel harita ve mekânlar

![Kişisel harita ve mekânlar](screenshots/mekanyerleri.png)


