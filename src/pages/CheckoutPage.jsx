import { Link } from 'react-router-dom';
import { FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import CheckoutForm from '../components/form/CheckoutForm';

function CheckoutPage() {
  const { cartItems } = useCart();

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <h1>Sipariş Formu</h1>
          <p>Teslimat adresinizi ve ödeme yönteminizi seçerek siparişinizi tamamlayın.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {cartItems.length === 0 ? (
            <div className="empty-state-box">
              <FiShoppingBag className="empty-state-icon" aria-hidden="true" />
              <h2>Sipariş verebilmek için sepetinizde ürün olmalı</h2>
              <p>Menümüzden dilediğiniz lezzetleri seçip sepetinize ekleyebilirsiniz.</p>
              <Link to="/menu" className="btn btn-primary">
                Menüye Git
              </Link>
            </div>
          ) : (
            <CheckoutForm />
          )}
        </div>
      </section>
    </div>
  );
}

export default CheckoutPage;
