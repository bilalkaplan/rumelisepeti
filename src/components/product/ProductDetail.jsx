import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingBag } from 'react-icons/fi';
import { getDiscountedPrice, useCart } from '../../context/CartContext';
import ExtraOptions from './ExtraOptions';
import QuantitySelector from '../ui/QuantitySelector';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

function ProductDetail({ product }) {
  const { addToCart } = useCart();

  const initialSize =
    product.sizes && product.sizes.length > 0
      ? product.sizes.find((s) => s.price === product.price)?.name || product.sizes[0].name
      : '';

  const [selectedSize, setSelectedSize] = useState(initialSize);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  const handleToggleExtra = (extraName) => {
    setSelectedExtras((prev) =>
      prev.includes(extraName) ? prev.filter((item) => item !== extraName) : [...prev, extraName]
    );
  };

  const unitPrice = useMemo(() => {
    const matchedSize = product.sizes?.find((item) => item.name === selectedSize);
    const rawBase = matchedSize ? matchedSize.price : product.price;
    const basePrice = getDiscountedPrice(rawBase, product.discount);
    const extrasPrice = selectedExtras.reduce((sum, extraName) => {
      const found = product.extras?.find((ex) => ex.name === extraName);
      return sum + (found ? found.price : 0);
    }, 0);
    return basePrice + extrasPrice;
  }, [product, selectedSize, selectedExtras]);

  const rawSelectedPrice =
    product.sizes?.find((item) => item.name === selectedSize)?.price ?? product.price;
  const discountedSelectedPrice = getDiscountedPrice(rawSelectedPrice, product.discount);
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addToCart({
      product,
      quantity,
      size: selectedSize,
      extras: selectedExtras,
      note,
      unitPriceOverride: unitPrice,
    });
  };

  return (
    <div>
      <nav className="breadcrumb" aria-label="Sayfa konumu">
        <Link to="/">Ana Sayfa</Link>
        <span>/</span>
        <Link to="/menu">Menü</Link>
        <span>/</span>
        <Link to={`/menu?kategori=${encodeURIComponent(product.category)}`}>{product.category}</Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="product-detail-grid">
        <div>
          <div className="product-detail-media">
            <img src={product.image} alt={product.name} className="product-detail-img" />
            <div className="product-card-badges">
              {product.discount > 0 && <Badge variant="primary">%{product.discount} İndirim</Badge>}
              {product.isNew && <Badge variant="olive">Yeni</Badge>}
              {product.isPopular && <Badge variant="gold">Popüler</Badge>}
            </div>
          </div>

          {product.nutrition && (
            <div className="nutrition-grid" aria-label="Besin değerleri">
              <div className="nutrition-box">
                <span className="nutrition-val">{product.nutrition.calories} kcal</span>
                <span className="nutrition-label">Kalori</span>
              </div>
              <div className="nutrition-box">
                <span className="nutrition-val">{product.nutrition.protein} g</span>
                <span className="nutrition-label">Protein</span>
              </div>
              <div className="nutrition-box">
                <span className="nutrition-val">{product.nutrition.carbs} g</span>
                <span className="nutrition-label">Karbonhidrat</span>
              </div>
              <div className="nutrition-box">
                <span className="nutrition-val">{product.nutrition.fat} g</span>
                <span className="nutrition-label">Yağ</span>
              </div>
            </div>
          )}
        </div>

        <div className="detail-panel">
          <span className="product-card-cat">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="detail-price-row">
            <span className="detail-price-current">{discountedSelectedPrice} TL</span>
            {product.discount > 0 && (
              <span className="price-old">{rawSelectedPrice} TL</span>
            )}
          </div>
          <p className="detail-desc">{product.description}</p>

          {/* Porsiyon Seçimi */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="option-block">
              <span className="option-block-title">Porsiyon Seçimi</span>
              <div className="size-options-grid">
                {product.sizes.map((size) => {
                  const discounted = getDiscountedPrice(size.price, product.discount);
                  return (
                    <button
                      key={size.name}
                      type="button"
                      className={`size-option-btn ${selectedSize === size.name ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size.name)}
                    >
                      <span className="size-name">{size.name}</span>
                      <span className="size-price">{discounted} TL</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Ekstra Malzeme Seçimi */}
          <ExtraOptions
            extras={product.extras}
            selectedExtras={selectedExtras}
            onToggle={handleToggleExtra}
          />

          {/* Sipariş Notu */}
          <div className="option-block">
            <label htmlFor="product-note" className="option-block-title">
              Sipariş Notu (İsteğe Bağlı)
            </label>
            <textarea
              id="product-note"
              className="note-textarea"
              placeholder="Örn: Soğansız olsun, sos ayrı gelsin..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          {/* Adet & Sepete Ekle */}
          <div className="detail-buy-row">
            <QuantitySelector
              quantity={quantity}
              onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
              onIncrease={() => setQuantity((q) => q + 1)}
            />

            <Button size="lg" onClick={handleAddToCart} style={{ flex: 1 }}>
              <FiShoppingBag size={18} />
              <span>Sepete Ekle · {totalPrice} TL</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
