import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingBag, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import CartItem from './CartItem';
import CartSummary from './CartSummary';
import Button from '../ui/Button';
import Modal from '../ui/Modal';

function Cart() {
  const { cartItems, itemCount, clearCart } = useCart();
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  if (cartItems.length === 0) {
    return (
      <div className="empty-state-box">
        <FiShoppingBag className="empty-state-icon" aria-hidden="true" />
        <h2>Sepetiniz şu an boş</h2>
        <p>
          Menümüzdeki taze burgerler, taş fırın pizzalar ve ana yemeklerden dilediğinizi
          sepetinize ekleyebilirsiniz.
        </p>
        <Link to="/menu" className="btn btn-primary btn-lg">
          Menüye Göz At
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="cart-layout">
        <div className="cart-list-card">
          <div className="cart-list-header">
            <h3>Sepetteki Ürünler ({itemCount})</h3>
            <Button
              variant="danger"
              size="sm"
              onClick={() => setConfirmClearOpen(true)}
            >
              <FiTrash2 size={14} />
              <span>Sepeti Temizle</span>
            </Button>
          </div>

          {cartItems.map((item) => (
            <CartItem key={item.key} item={item} />
          ))}
        </div>

        <CartSummary />
      </div>

      <Modal
        isOpen={confirmClearOpen}
        title="Sepeti Temizle"
        onClose={() => setConfirmClearOpen(false)}
      >
        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
          Sepetinizdeki tüm ürünleri silmek istediğinize emin misiniz?
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <Button variant="ghost" onClick={() => setConfirmClearOpen(false)}>
            Vazgeç
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              clearCart();
              setConfirmClearOpen(false);
            }}
          >
            Evet, Temizle
          </Button>
        </div>
      </Modal>
    </>
  );
}

export default Cart;
