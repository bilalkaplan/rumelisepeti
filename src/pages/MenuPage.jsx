import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import productsData from '../data/products.json';
import { getDiscountedPrice } from '../context/CartContext';
import CategoryFilter from '../components/product/CategoryFilter';
import ProductList from '../components/product/ProductList';
import SearchBar from '../components/ui/SearchBar';

const CATEGORIES = [
  'Ana Yemekler',
  'Burgerler',
  'Pizzalar',
  'Salatalar',
  'İçecekler',
  'Tatlılar',
];

function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('default');

  const rawCategory = searchParams.get('kategori') || 'Tümü';
  const activeCategory = CATEGORIES.includes(rawCategory) ? rawCategory : 'Tümü';
  const searchQuery = searchParams.get('q') || '';

  const categoryCounts = useMemo(() => {
    const counts = { all: productsData.length };
    CATEGORIES.forEach((cat) => {
      counts[cat] = productsData.filter((p) => p.category === cat).length;
    });
    return counts;
  }, []);

  const handleCategoryChange = (category) => {
    const nextParams = new URLSearchParams(searchParams);
    if (category === 'Tümü') {
      nextParams.delete('kategori');
    } else {
      nextParams.set('kategori', category);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleSearchChange = (value) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value.trim()) {
      nextParams.set('q', value);
    } else {
      nextParams.delete('q');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleResetFilters = () => {
    setSortBy('default');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const list = productsData.filter((product) => {
      const matchesCategory =
        activeCategory === 'Tümü' || product.category === activeCategory;
      const matchesQuery =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort(
        (a, b) =>
          getDiscountedPrice(a.price, a.discount) - getDiscountedPrice(b.price, b.discount)
      );
    }

    if (sortBy === 'price-desc') {
      return [...list].sort(
        (a, b) =>
          getDiscountedPrice(b.price, b.discount) - getDiscountedPrice(a.price, a.discount)
      );
    }

    return list;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <h1>Menü</h1>
          <p>
            6 kategoride {productsData.length} ürün. Kategori seçebilir, arama yapabilir ve fiyata
            göre sıralayabilirsiniz.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="menu-layout">
            <CategoryFilter
              categories={CATEGORIES}
              activeCategory={activeCategory}
              onSelect={handleCategoryChange}
              counts={categoryCounts}
            />

            <div>
              <div className="menu-toolbar">
                <div className="menu-toolbar-search">
                  <SearchBar
                    value={searchQuery}
                    onChange={handleSearchChange}
                    placeholder="Menüde ürün ara..."
                  />
                </div>

                <select
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Fiyata göre sırala"
                >
                  <option value="default">Önerilen Sıralama</option>
                  <option value="price-asc">Fiyat: Düşükten Yükseğe</option>
                  <option value="price-desc">Fiyat: Yüksekten Düşüğe</option>
                </select>
              </div>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '18px' }}>
                <strong>{filteredProducts.length}</strong> ürün listeleniyor
                {activeCategory !== 'Tümü' ? ` · ${activeCategory}` : ''}
              </p>

              <ProductList products={filteredProducts} onResetFilters={handleResetFilters} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MenuPage;
