# RumeliSepeti — Online Restoran Sipariş Sistemi

**BLG331 - Web Teknolojileri Dönem Projesi** kapsamında React JS (Vite), React Router, Context API (`CartContext`), saf CSS (CSS Değişkenleri) ve Local Storage kullanılarak geliştirilmiş online restoran sipariş platformudur.

- **Canlı Demo:** [https://rumelisepeti.vercel.app](https://rumelisepeti.vercel.app)
- **GitHub Deposu:** [https://github.com/bilalkaplan/rumelisepeti](https://github.com/bilalkaplan/rumelisepeti)

## Özellikler

- **Ana Sayfa (`/`):** Restoran tanıtım banner'ı, arama çubuğu, 6 kategoriye hızlı erişim kartları, kopyalanabilir kupon kodlu kampanya alanı ve popüler ürünler.
- **Menü (`/menu`):** 6 kategoride 24 ürün (Ana Yemekler, Burgerler, Pizzalar, Salatalar, İçecekler, Tatlılar), kategori filtresi, canlı arama, URL parametre senkronizasyonu ve fiyata göre artan/azalan sıralama.
- **Ürün Detay (`/urun/:id`):** Büyük ürün görseli, besin değerleri (kalori, protein, karbonhidrat, yağ), porsiyon seçimi, ekstra malzeme checkbox'ları, adet seçici, sipariş notu ve anlık toplam fiyat hesaplama.
- **Sepet (`/sepet`):** Ürün listesi, varyant bazlı ayrım (farklı porsiyon/ekstra kombinasyonları), adet güncelleme, silme, onay modallı sepeti temizleme, ara toplam / %10 KDV / indirim / toplam tutar hesabı ve kupon kodu doğrulama (`YENI20`, `RUMELI50`, `TATLI15`).
- **Sipariş Formu (`/siparis`):** Kontrollü bileşenlerle hazırlanmış teslimat, adres, teslimat zamanı (Hemen / İleri Tarih) ve ödeme yöntemi formu + alan bazlı doğrulama + yükleme göstergesi (`Loader`).
- **Sipariş Onay (`/siparis-onay`):** Programatik yönlendirme (`useNavigate`), onay animasyonu, sipariş numarası, tahmini teslimat süresi ve özet.
- **Siparişlerim (`/siparislerim`):** Local Storage'da saklanan geçmiş siparişler, durum rozetleri (*Hazırlanıyor*, *Yolda*, *Teslim Edildi*), detay modalı ve tek tıkla **"Tekrar Sipariş Ver"** akışı.
- **Responsive Tasarım:** Masaüstü, tablet ve mobil ekranlara tam uyumlu düzen ve mobil görünümde hamburger menü.

## Kullanılan Teknolojiler

- **React 19** (Vite)
- **React Router DOM** (Dinamik route `/urun/:id`, programatik yönlendirme, 404 fallback)
- **Context API** (`CartContext`)
- **Saf CSS + CSS Custom Properties** (`variables.css`, `global.css`, `components.css`)
- **React Icons** (`react-icons`)
- **Local Storage API** (Sepet, kupon ve geçmiş sipariş kalıcılığı)

## Kurulum ve Çalıştırma

### Gereksinimler
- Node.js (v18+)
- npm

### Adımlar

```bash
# 1. Proje klasörüne girin
cd rumelisepeti

# 2. Bağımlılıkları yükleyin
npm install

# 3. Geliştirme sunucusunu başlatın
npm run dev
```

Uygulama geliştirme sunucusunda açılır. Üretim derlemesi için:

```bash
npm run build
npm run preview
```

## Test Kupon Kodları

- `YENI20` — Tüm siparişlerde %20 indirim
- `RUMELI50` — 300 TL ve üzeri siparişlerde 50 TL indirim
- `TATLI15` — 200 TL ve üzeri siparişlerde %15 indirim
- `YAZ10` — Pasif (süresi dolmuş) kupon doğrulama testi için

## Proje Klasör Yapısı

```text
rumelisepeti/
├── public/
│   ├── favicon.svg
│   └── images/products/               # 25 adet yerel ürün ve banner fotoğrafı
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx             # Logo, menü linkleri, sepet ikonu, hamburger menü
│   │   │   ├── Footer.jsx             # Konum, çalışma saatleri ve sosyal bağlantılar
│   │   │   └── Layout.jsx             # Sayfa düzeni wrapper'ı ve Toast katmanı
│   │   ├── product/
│   │   │   ├── ProductCard.jsx        # Ürün önizleme kartı ve hızlı sepete ekle
│   │   │   ├── ProductList.jsx        # Ürün grid listesi ve boş durum
│   │   │   ├── ProductDetail.jsx      # Porsiyon, ekstra, besin değerleri ve not
│   │   │   ├── CategoryFilter.jsx     # Kategori filtreleme menüsü
│   │   │   └── ExtraOptions.jsx       # Checkbox ekstra malzeme seçimi
│   │   ├── cart/
│   │   │   ├── Cart.jsx               # Ana sepet görünümü ve temizleme onayı
│   │   │   ├── CartItem.jsx           # Tekil sepet satırı
│   │   │   ├── CartSummary.jsx        # Ara toplam, KDV, indirim ve toplam özeti
│   │   │   └── CartIcon.jsx           # Navbar sepet ikonu ve adet rozeti
│   │   ├── form/
│   │   │   ├── CheckoutForm.jsx       # Validasyonlu sipariş formu
│   │   │   ├── AddressForm.jsx        # İl, ilçe, mahalle ve açık adres alanları
│   │   │   ├── PaymentOptions.jsx     # Kapıda Nakit / Kart / Online ödeme seçimi
│   │   │   └── CouponInput.jsx        # Kupon kodu uygulama bileşeni
│   │   └── ui/
│   │       ├── SearchBar.jsx          # Ürün arama bileşeni
│   │       ├── QuantitySelector.jsx   # +/- adet seçici
│   │       ├── Button.jsx             # Özelleştirilebilir buton
│   │       ├── Modal.jsx              # Açılır pencere bileşeni
│   │       ├── Toast.jsx              # Bildirim mesajları
│   │       ├── Badge.jsx              # Sayı ve durum rozeti
│   │       └── Loader.jsx             # Yükleniyor göstergesi
│   ├── context/
│   │   └── CartContext.jsx            # Global sepet, kupon, sipariş ve LocalStorage yönetimi
│   ├── data/
│   │   ├── products.json              # 6 kategoride 24 ürün verisi
│   │   ├── orders.json                # Başlangıç örnek geçmiş siparişleri
│   │   └── coupons.json               # Kupon kodları
│   ├── pages/
│   │   ├── HomePage.jsx               # /
│   │   ├── MenuPage.jsx               # /menu
│   │   ├── ProductDetailPage.jsx      # /urun/:id
│   │   ├── CartPage.jsx               # /sepet
│   │   ├── CheckoutPage.jsx           # /siparis
│   │   ├── OrderConfirmationPage.jsx  # /siparis-onay
│   │   ├── OrdersPage.jsx             # /siparislerim
│   │   └── NotFoundPage.jsx           # 404 fallback
│   ├── styles/
│   │   ├── variables.css              # CSS değişkenleri
│   │   ├── global.css                 # Genel tipografi ve sayfa kabuğu
│   │   └── components.css             # Tüm bileşen ve responsive stiller
│   ├── App.jsx                        # Provider ve Route tanımlamaları
│   └── main.jsx                       # Uygulama giriş noktası
├── index.html
├── package.json
├── vercel.json                        # SPA yönlendirme kuralı
└── vite.config.js
```
