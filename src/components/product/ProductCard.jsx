import { Link } from 'react-router-dom';
import { FiPlus } from 'react-icons/fi';
import { getDiscountedPrice, useCart } from '../../context/CartContext';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const finalPrice = getDiscountedPrice(product.price, product.discount);

  const handleQuickAdd = () => {
    addToCart({
      product,
      quantity: 1,
      size: product.sizes && product.sizes.length > 0 ? product.sizes[0].name : '',
      extras: [],
      note: '',
    });
  };

  return (
    <article className="product-card">
      <Link to={`/urun/${product.id}`} className="product-img-link">
        <img
          src={product.image}
          alt={product.name}
          className="product-img"
          loading="lazy"
        />
        {product.discount > 0 ? (
          <div className="product-card-badges">
            <Badge variant="primary">%{product.discount} İndirim</Badge>
          </div>
        ) : product.isNew ? (
          <div className="product-card-badges">
            <Badge variant="olive">Yeni</Badge>
          </div>
        ) : null}
      </Link>

      <div className="product-card-body">
        <Link to={`/urun/${product.id}`} className="product-card-title">
          {product.name}
        </Link>
        <p className="product-card-desc">{product.description}</p>

        <div className="product-card-footer">
          <div className="price-stack">
            <span className="price-current">{finalPrice} TL</span>
            {product.discount > 0 && <span className="price-old">{product.price} TL</span>}
          </div>

          <Button size="sm" onClick={handleQuickAdd}>
            <FiPlus size={15} />
            <span>Sepete Ekle</span>
          </Button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
