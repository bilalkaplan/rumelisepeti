import { Link, useLocation } from 'react-router-dom';
import { FiCheckCircle, FiHome, FiList } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

function OrderConfirmationPage() {
  const location = useLocation();
  const { orders } = useCart();

  const order = location.state?.order || orders[0];

  if (!order) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state-box">
            <h2>Aktif sipariş bilgisi bulunamadı</h2>
            <p>Yeni bir sipariş oluşturmak için menüye göz atabilirsiniz.</p>
            <Link to="/menu" className="btn btn-primary">
              Menüye Git
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <div className="confirm-card">
          <div className="confirm-icon-circle" aria-hidden="true">
            <FiCheckCircle />
          </div>
          <h1>Siparişiniz Alındı!</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
            Teşekkür ederiz, {order.address?.firstName}. Mutfağımız siparişinizi özenle hazırlamaya
            başladı.
          </p>

          <div className="confirm-meta-grid">
            <div className="confirm-meta-box">
              <span>Sipariş Numarası</span>
              <strong>{order.orderNumber}</strong>
            </div>
            <div className="confirm-meta-box">
              <span>Tahmini Teslimat</span>
              <strong>
                {order.deliveryTime === 'Hemen' ? '25 – 35 dk' : order.deliveryTime}
              </strong>
            </div>
            <div className="confirm-meta-box">
              <span>Ödeme Yöntemi</span>
              <strong>{order.paymentMethod}</strong>
            </div>
          </div>

          <div className="confirm-summary-box">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '12px' }}>Sipariş Özeti</h3>
            <div className="checkout-mini-list" style={{ maxHeight: 'none' }}>
              {order.items.map((item, idx) => (
                <div key={`${item.productId}-${idx}`} className="checkout-mini-item">
                  <div>
                    <strong>
                      {item.quantity}x {item.name}
                    </strong>
                    {item.size && (
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {item.size}
                        {item.extras && item.extras.length > 0
                          ? ` · ${item.extras.join(', ')}`
                          : ''}
                      </div>
                    )}
                  </div>
                  <span style={{ fontWeight: 600 }}>{item.price * item.quantity} TL</span>
                </div>
              ))}
            </div>

            <div className="summary-rows" style={{ marginBottom: 0 }}>
              <div className="summary-row">
                <span>Ara Toplam</span>
                <span>{order.subtotal} TL</span>
              </div>
              <div className="summary-row">
                <span>KDV (%10)</span>
                <span>{order.tax} TL</span>
              </div>
              {order.discount > 0 && (
                <div className="summary-row discount-row">
                  <span>İndirim {order.couponCode ? `(${order.couponCode})` : ''}</span>
                  <span>-{order.discount} TL</span>
                </div>
              )}
              <div className="summary-row total-row">
                <span>Toplam Tutar</span>
                <span>{order.total} TL</span>
              </div>
            </div>
          </div>

          <div className="confirm-actions">
            <Link to="/siparislerim" className="btn btn-primary">
              <FiList size={17} />
              <span>Siparişlerimi Görüntüle</span>
            </Link>
            <Link to="/" className="btn btn-secondary">
              <FiHome size={17} />
              <span>Ana Sayfa</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OrderConfirmationPage;
