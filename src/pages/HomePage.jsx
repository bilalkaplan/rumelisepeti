import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiClock, FiCopy, FiTruck } from 'react-icons/fi';
import productsData from '../data/products.json';
import couponsData from '../data/coupons.json';
import { useCart } from '../context/CartContext';
import SearchBar from '../components/ui/SearchBar';
import ProductCard from '../components/product/ProductCard';
import Button from '../components/ui/Button';

const CATEGORY_CARDS = [
  { name: 'Ana Yemekler', image: '/images/products/iskender.jpg' },
  { name: 'Burgerler', image: '/images/products/classic-cheeseburger.jpg' },
  { name: 'Pizzalar', image: '/images/products/margherita.jpg' },
  { name: 'Salatalar', image: '/images/products/sezar-salata.jpg' },
  { name: 'İçecekler', image: '/images/products/limonata.jpg' },
  { name: 'Tatlılar', image: '/images/products/kunefe.jpg' },
];

function HomePage() {
  const navigate = useNavigate();
  const { showToast } = useCart();
  const [searchQuery, setSearchQuery] = useState('');

  const popularProducts = productsData.filter((p) => p.isPopular).slice(0, 6);
  const activeCoupons = couponsData.filter((c) => c.isActive);

  const handleSearchSubmit = (query) => {
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/menu?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/menu');
    }
  };

  const handleCopyCoupon = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    showToast(`${code} kupon kodu kopyalandı.`, 'success');
  };

  return (
    <div>
      {/* Restoran Tanıtım Banner'ı */}
      <section className="hero-bistro">
        <div className="container">
          <div className="hero-bistro-content">
            <h1>RumeliSepeti ile taze lezzetler kapınızda.</h1>
            <p>
              Günlük hazırlanan ana yemekler, burgerler, pizzalar ve tatlılar hızlı teslimatla
              kapınızda.
            </p>

            <div className="hero-search-wrap">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onSubmit={handleSearchSubmit}
                placeholder="Yemek ara... (Örn: Cheeseburger, Margherita)"
                showButton
              />
            </div>

            <div className="hero-meta-notes">
              <span>
                <FiClock size={15} /> Ortalama teslimat: 25–35 dk
              </span>
              <span>
                <FiTruck size={15} /> Ücretsiz teslimat
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Kategorilere Hızlı Erişim Kartları */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <h2 className="section-title">Kategoriler</h2>
            <Link to="/menu" className="text-link">
              <span>Tüm Menü</span>
              <FiArrowRight size={15} />
            </Link>
          </div>

          <div className="category-cards-grid">
            {CATEGORY_CARDS.map((cat) => {
              const count = productsData.filter((p) => p.category === cat.name).length;
              return (
                <Link
                  key={cat.name}
                  to={`/menu?kategori=${encodeURIComponent(cat.name)}`}
                  className="category-quick-card"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="category-quick-img"
                    loading="lazy"
                  />
                  <div className="category-quick-label">
                    <h3>{cat.name}</h3>
                    <span>{count} ürün</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Günün Fırsatı / Kampanya Alanı */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="deal-banner">
            <div>
              <h2>Günün Kampanyaları</h2>
              <p>
                Sepet ekranında aşağıdaki kupon kodlarını kullanarak anında indirim
                uygulayabilirsiniz.
              </p>
              <Link to="/menu" className="btn btn-primary btn-sm">
                <span>Menüye Git</span>
                <FiArrowRight size={15} />
              </Link>
            </div>

            <div className="coupon-cards-stack">
              {activeCoupons.map((coupon) => (
                <div key={coupon.code} className="coupon-promo-card">
                  <div>
                    <span className="coupon-code-pill">{coupon.code}</span>
                    <span className="coupon-desc-text">{coupon.description}</span>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleCopyCoupon(coupon.code)}
                  >
                    <FiCopy size={14} />
                    <span>Kopyala</span>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Öne Çıkan / Popüler Ürünler */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header-row">
            <div>
              <h2 className="section-title">Popüler Ürünler</h2>
              <p className="section-subtitle">En çok tercih edilen yemeklerimiz.</p>
            </div>
            <Link to="/menu" className="text-link">
              <span>{productsData.length} Ürünün Tamamı</span>
              <FiArrowRight size={15} />
            </Link>
          </div>

          <div className="products-grid">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
