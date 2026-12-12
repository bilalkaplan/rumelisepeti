import { Link } from 'react-router-dom';
import { FiTrash2 } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import QuantitySelector from '../ui/QuantitySelector';
import Button from '../ui/Button';

function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item-row">
      <Link to={`/urun/${item.productId}`}>
        <img src={item.image} alt={item.name} className="cart-item-img" />
      </Link>

      <div>
        <Link to={`/urun/${item.productId}`} className="cart-item-title">
          {item.name}
        </Link>
        {item.size && <div className="cart-item-meta">Porsiyon: {item.size}</div>}
        {item.extras && item.extras.length > 0 && (
          <div className="cart-item-meta">Ekstralar: {item.extras.join(', ')}</div>
        )}
        {item.note && <div className="cart-item-note">Not: &ldquo;{item.note}&rdquo;</div>}
        <div className="cart-item-meta" style={{ marginTop: '4px' }}>
          Birim fiyat: {item.price} TL
        </div>
      </div>

      <div className="cart-item-controls">
        <span className="cart-item-price">{item.price * item.quantity} TL</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <QuantitySelector
            quantity={item.quantity}
            min={0}
            onDecrease={() => updateQuantity(item.key, item.quantity - 1)}
            onIncrease={() => updateQuantity(item.key, item.quantity + 1)}
          />
          <Button
            variant="danger"
            size="sm"
            onClick={() => removeFromCart(item.key)}
            aria-label={`${item.name} ürününü sepetten sil`}
            title="Sil"
          >
            <FiTrash2 size={15} />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
