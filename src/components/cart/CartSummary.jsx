import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import CouponInput from '../form/CouponInput';

function CartSummary({ showCoupon = true, showCheckoutButton = true }) {
  const { subtotal, tax, discount, total, appliedCoupon } = useCart();

  return (
    <aside className="summary-card">
      <h3>Sipariş Özeti</h3>

      {showCoupon && <CouponInput />}

      <div className="summary-rows">
        <div className="summary-row">
          <span>Ara Toplam</span>
          <span>{subtotal} TL</span>
        </div>

        <div className="summary-row">
          <span>KDV (%10)</span>
          <span>{tax} TL</span>
        </div>

        {discount > 0 && (
          <div className="summary-row discount-row">
            <span>İndirim {appliedCoupon ? `(${appliedCoupon.code})` : ''}</span>
            <span>-{discount} TL</span>
          </div>
        )}

        <div className="summary-row">
          <span>Teslimat</span>
          <span style={{ color: 'var(--status-success)', fontWeight: 600 }}>Ücretsiz</span>
        </div>

        <div className="summary-row total-row">
          <span>Toplam Tutar</span>
          <span>{total} TL</span>
        </div>
      </div>

      {showCheckoutButton && (
        <Link to="/siparis" className="btn btn-primary btn-lg btn-full">
          <span>Siparişi Tamamla</span>
          <FiArrowRight size={18} />
        </Link>
      )}
    </aside>
  );
}

export default CartSummary;
