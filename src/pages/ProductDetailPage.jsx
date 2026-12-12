import { Link, useParams } from 'react-router-dom';
import productsData from '../data/products.json';
import ProductDetail from '../components/product/ProductDetail';
import ProductCard from '../components/product/ProductCard';

function ProductDetailPage() {
  const { id } = useParams();
  const product = productsData.find((item) => String(item.id) === String(id));

  if (!product) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state-box">
            <h2>Ürün bulunamadı</h2>
            <p>Aradığınız ürün menüde yer almıyor veya kaldırılmış olabilir.</p>
            <Link to="/menu" className="btn btn-primary">
              Menüye Dön
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const relatedProducts = productsData
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  return (
    <section className="section">
      <div className="container">
        <ProductDetail key={product.id} product={product} />

        {relatedProducts.length > 0 && (
          <div style={{ marginTop: '64px' }}>
            <div className="section-header-row">
              <div>
                <span className="section-kicker">{product.category}</span>
                <h2 className="section-title">Benzer Lezzetler</h2>
              </div>
            </div>
            <div className="products-grid">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductDetailPage;
