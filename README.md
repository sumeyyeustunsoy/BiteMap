# BiteMap

Yemek deneyimlerini, mekânları, fiyatları, puanları ve kişisel notları kaydetmek için Vue 3 + Tailwind CSS ile hazırlanmış tek sayfalı web uygulaması.

## Gereksinimler

- Node.js 20.19+ veya 22.12+
- npm

## Yerelde çalıştırma

```bash
npm install
npm run dev
```

Üretim derlemesi için `npm run build`, derlemeyi yerelde görüntülemek için `npm run preview` kullanılır.

## Özellikler

- Yemek deneyimi ekleme, listeleme, düzenleme ve silme
- Arama, kategori filtresi ve sıralama
- LocalStorage ile tarayıcıda kalıcı veri saklama
- Fiyat, puan, tarih, mekân, kategori, not ve isteğe bağlı görsel bağlantısı
- Mobil uyumlu Vue + Tailwind arayüzü

## Yapı

Özellik bazlı Clean Architecture ve MVVM yaklaşımı kullanılır. Vue görünümü `presentation/views` ve `presentation/components` içinde; ekran durumunu ve işlemlerini yöneten ViewModel composable'ı `presentation/viewmodels` içinde; veri kaynağı `data/repositories` içinde; iş modeli `domain/entities` içindedir. LocalStorage ilk sürümün deposudur.

```text
src/
  app/                         Uygulama kabuğu
  features/experiences/
    domain/entities/           Yemek deneyimi modeli
    data/repositories/         LocalStorage veri deposu
    presentation/
      components/              Tekrar kullanılabilir Vue bileşenleri
      viewmodels/              Composition API ViewModel
      views/                   Sayfa görünümü
  shared/                      Ortak arayüz ve yardımcılar
```

## GitHub güvenliği

`.gitignore`, bağımlılık klasörlerini, derleme çıktısını, ortam dosyalarını, anahtar/sertifika dosyalarını, logları ve yerel IDE/işletim sistemi dosyalarını Git dışında bırakır. `.env.example` gizli değer içermez. Gerçek sırları `.env.local` dosyasında tutun; bu dosya commit edilmez. GitHub'a göndermeden önce `git status --ignored` ile durumu gözden geçirin.

```bash
git init
git add .
git status
git commit -m "Create BiteMap food discovery app"
```

## Not

Bu çalışma, proje yönergesinde listelenen CRUD, JavaScript kütüphanesi ve LocalStorage beklentilerini karşılayacak biçimde hazırlanmıştır. PDF'nin tam içeriği bu klasörde bulunmadığından madde madde son karşılaştırma yapılmamıştır.

## Ekran görüntüleri

### Ana sayfa

![BiteMap ana sayfa](screenshots/anasayfa.png)

### Keşiflerim

![Keşiflerim ekranı](screenshots/kesiflerim.png)

### Keşif düzenleme

![Keşif düzenleme ekranı](screenshots/dzenle_ekrani.png)

### Düzenleme ve silme

![Keşif düzenleme ve silme işlemleri](screenshots/duzenle_sil.png)

### Kişisel harita ve mekânlar

![Kişisel harita ve mekânlar ekranı](screenshots/mekanyerleri.png)
