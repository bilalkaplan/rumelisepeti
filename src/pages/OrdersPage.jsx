import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiEye, FiRefreshCw, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';

function getStatusVariant(status) {
  if (status === 'Teslim Edildi') return 'status-delivered';
  if (status === 'Yolda') return 'status-way';
  return 'status-preparing';
}

function formatDate(isoDate) {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

function OrdersPage() {
  const navigate = useNavigate();
  const { orders, reorder } = useCart();
  const [selectedOrder, setSelectedOrder] = useState(null);

  const handleReorder = (order) => {
    reorder(order);
    navigate('/sepet');
  };

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <h1>Siparişlerim</h1>
          <p>
            Geçmiş siparişlerinizi görüntüleyebilir, detayları inceleyebilir ve tek tıkla tekrar
            sipariş verebilirsiniz.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {orders.length === 0 ? (
            <div className="empty-state-box">
              <FiShoppingBag className="empty-state-icon" aria-hidden="true" />
              <h2>Henüz siparişiniz bulunmuyor</h2>
              <p>İlk siparişinizi vermek için menümüzdeki taze lezzetleri inceleyin.</p>
              <Link to="/menu" className="btn btn-primary">
                Menüye Göz At
              </Link>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <article key={order.id} className="order-card">
                  <div className="order-card-top">
                    <div>
                      <div className="order-num">{order.orderNumber}</div>
                      <div className="order-date">{formatDate(order.date)}</div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
                      <strong style={{ fontSize: '1.12rem' }}>{order.total} TL</strong>
                    </div>
                  </div>

                  <div className="order-card-mid">
                    <div className="order-items-preview">
                      {order.items.map((item) => `${item.quantity}x ${item.name}`).join(' · ')}
                    </div>

                    <div className="order-card-actions">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setSelectedOrder(order)}
                      >
                        <FiEye size={15} />
                        <span>Detayları Gör</span>
                      </Button>

                      <Button size="sm" onClick={() => handleReorder(order)}>
                        <FiRefreshCw size={15} />
                        <span>Tekrar Sipariş Ver</span>
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Modal
        isOpen={Boolean(selectedOrder)}
        title={selectedOrder ? `Sipariş Detayı · ${selectedOrder.orderNumber}` : ''}
        onClose={() => setSelectedOrder(null)}
      >
        {selectedOrder && (
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '16px',
              }}
            >
              <span className="order-date">{formatDate(selectedOrder.date)}</span>
              <Badge variant={getStatusVariant(selectedOrder.status)}>
                {selectedOrder.status}
              </Badge>
            </div>

            <div className="checkout-mini-list" style={{ maxHeight: 'none' }}>
              {selectedOrder.items.map((item, idx) => (
                <div key={`${item.productId}-${idx}`} className="checkout-mini-item">
                  <div>
                    <strong>
                      {item.quantity}x {item.name}
                    </strong>
                    {item.size && (
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Porsiyon: {item.size}
                      </div>
                    )}
                    {item.extras && item.extras.length > 0 && (
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Ekstralar: {item.extras.join(', ')}
                      </div>
                    )}
                    {item.note && (
                      <div style={{ fontSize: '0.78rem', fontStyle: 'italic', color: 'var(--text-muted)' }}>
                        Not: &ldquo;{item.note}&rdquo;
                      </div>
                    )}
                  </div>
                  <strong>{item.price * item.quantity} TL</strong>
                </div>
              ))}
            </div>

            {selectedOrder.address && (
              <div
                style={{
                  padding: '12px 14px',
                  backgroundColor: 'var(--bg-page)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: '16px',
                  fontSize: '0.86rem',
                }}
              >
                <strong>Teslimat Adresi:</strong> {selectedOrder.address.firstName}{' '}
                {selectedOrder.address.lastName} ({selectedOrder.address.phone})
                <br />
                {selectedOrder.address.neighborhood}, {selectedOrder.address.fullAddress} —{' '}
                {selectedOrder.address.district} / {selectedOrder.address.city}
                <br />
                <strong>Ödeme:</strong> {selectedOrder.paymentMethod}
              </div>
            )}

            <div className="summary-rows">
              <div className="summary-row">
                <span>Ara Toplam</span>
                <span>{selectedOrder.subtotal} TL</span>
              </div>
              <div className="summary-row">
                <span>KDV (%10)</span>
                <span>{selectedOrder.tax} TL</span>
              </div>
              {selectedOrder.discount > 0 && (
                <div className="summary-row discount-row">
                  <span>İndirim {selectedOrder.couponCode ? `(${selectedOrder.couponCode})` : ''}</span>
                  <span>-{selectedOrder.discount} TL</span>
                </div>
              )}
              <div className="summary-row total-row">
                <span>Toplam</span>
                <span>{selectedOrder.total} TL</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <Button variant="ghost" onClick={() => setSelectedOrder(null)}>
                Kapat
              </Button>
              <Button
                onClick={() => {
                  const target = selectedOrder;
                  setSelectedOrder(null);
                  handleReorder(target);
                }}
              >
                <FiRefreshCw size={15} />
                <span>Tekrar Sipariş Ver</span>
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default OrdersPage;
