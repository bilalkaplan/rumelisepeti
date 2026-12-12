import { useState } from 'react';
import { FiTag, FiX } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import Button from '../ui/Button';

function CouponInput() {
  const { appliedCoupon, applyCoupon, removeCoupon } = useCart();
  const [code, setCode] = useState('');
  const [feedback, setFeedback] = useState(null);

  const handleApply = (event) => {
    event.preventDefault();
    const result = applyCoupon(code);
    setFeedback(result);
    if (result.ok) {
      setCode('');
    }
  };

  return (
    <div className="coupon-box">
      <label htmlFor="coupon-code-input" className="form-label">
        Kupon / İndirim Kodu
      </label>

      <form className="coupon-input-row" onSubmit={handleApply}>
        <input
          id="coupon-code-input"
          type="text"
          className="form-input"
          placeholder="Örn: YENI20"
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            if (feedback) setFeedback(null);
          }}
        />
        <Button type="submit" variant="secondary" size="sm">
          Uygula
        </Button>
      </form>

      {feedback && (
        <p className={`coupon-feedback ${feedback.ok ? 'ok' : 'err'}`}>{feedback.message}</p>
      )}

      {appliedCoupon && (
        <div className="applied-coupon-pill">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <FiTag size={14} />
            {appliedCoupon.code} (
            {appliedCoupon.discountType === 'percentage'
              ? `%${appliedCoupon.discountValue}`
              : `${appliedCoupon.discountValue} TL`}
            )
          </span>
          <button
            type="button"
            onClick={() => {
              removeCoupon();
              setFeedback(null);
            }}
            style={{ border: 'none', background: 'transparent', color: 'inherit', display: 'inline-flex' }}
            aria-label="Kuponu kaldır"
          >
            <FiX size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

export default CouponInput;
