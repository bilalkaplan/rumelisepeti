import ProductCard from './ProductCard';
import Button from '../ui/Button';

function ProductList({ products, onResetFilters }) {
  if (products.length === 0) {
    return (
      <div className="empty-state-box">
        <h2>Aradığınız kriterde ürün bulunamadı</h2>
        <p>Farklı bir kategori seçebilir veya arama filtresini temizleyebilirsiniz.</p>
        {onResetFilters && (
          <Button variant="primary" onClick={onResetFilters}>
            Filtreleri Temizle
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;
