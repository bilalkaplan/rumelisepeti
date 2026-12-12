import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheck } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import AddressForm from './AddressForm';
import PaymentOptions from './PaymentOptions';
import Button from '../ui/Button';
import Loader from '../ui/Loader';

const PHONE_REGEX = /^(05\d{9}|5\d{9}|\+905\d{9})$/;

function getMinDateTimeValue() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
}

function CheckoutForm() {
  const navigate = useNavigate();
  const { cartItems, subtotal, tax, discount, total, appliedCoupon, placeOrder } = useCart();

  const [values, setValues] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    city: 'İstanbul',
    district: '',
    neighborhood: '',
    fullAddress: '',
    deliveryTime: 'now',
    scheduledDateTime: '',
    paymentMethod: 'Kapıda Kredi Kartı',
    orderNote: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors = {};
    const cleanPhone = values.phone.replace(/[\s()-]/g, '');

    if (!values.firstName.trim()) nextErrors.firstName = 'Ad alanı zorunludur.';
    if (!values.lastName.trim()) nextErrors.lastName = 'Soyad alanı zorunludur.';
    if (!cleanPhone) {
      nextErrors.phone = 'Telefon numarası zorunludur.';
    } else if (!PHONE_REGEX.test(cleanPhone)) {
      nextErrors.phone = 'Geçerli bir cep telefonu girin (Örn: 05XX XXX XX XX).';
    }

    if (!values.city.trim()) nextErrors.city = 'İl bilgisi zorunludur.';
    if (!values.district.trim()) nextErrors.district = 'İlçe bilgisi zorunludur.';
    if (!values.neighborhood.trim()) nextErrors.neighborhood = 'Mahalle bilgisi zorunludur.';
    if (values.fullAddress.trim().length < 10) {
      nextErrors.fullAddress = 'Lütfen en az 10 karakterlik açık adres girin.';
    }

    if (values.deliveryTime === 'scheduled') {
      if (!values.scheduledDateTime) {
        nextErrors.scheduledDateTime = 'Lütfen ileri teslimat tarih ve saatini seçin.';
      } else if (new Date(values.scheduledDateTime).getTime() <= Date.now()) {
        nextErrors.scheduledDateTime = 'Teslimat zamanı şu andan ileri bir tarih olmalıdır.';
      }
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const order = placeOrder({
        address: {
          firstName: values.firstName.trim(),
          lastName: values.lastName.trim(),
          phone: values.phone.trim(),
          city: values.city.trim(),
          district: values.district.trim(),
          neighborhood: values.neighborhood.trim(),
          fullAddress: values.fullAddress.trim(),
        },
        deliveryTime: values.deliveryTime,
        scheduledDateTime: values.scheduledDateTime,
        paymentMethod: values.paymentMethod,
        orderNote: values.orderNote,
      });

      setIsSubmitting(false);
      navigate('/siparis-onay', { state: { order } });
    }, 450);
  };

  if (isSubmitting) {
    return (
      <div className="form-card">
        <Loader text="Siparişiniz oluşturuluyor..." />
      </div>
    );
  }

  return (
    <form className="checkout-layout" onSubmit={handleSubmit} noValidate>
      <div className="form-card">
        {/* Teslimat Bilgileri */}
        <div className="form-section">
          <h3>Teslimat Bilgileri</h3>
          <div className="form-grid-2">
            <div className="form-field">
              <label htmlFor="chk-firstName" className="form-label">
                Ad
              </label>
              <input
                id="chk-firstName"
                name="firstName"
                type="text"
                className={`form-input ${errors.firstName ? 'has-error' : ''}`}
                placeholder="Adınız"
                value={values.firstName}
                onChange={handleChange}
              />
              {errors.firstName && <span className="field-error">{errors.firstName}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="chk-lastName" className="form-label">
                Soyad
              </label>
              <input
                id="chk-lastName"
                name="lastName"
                type="text"
                className={`form-input ${errors.lastName ? 'has-error' : ''}`}
                placeholder="Soyadınız"
                value={values.lastName}
                onChange={handleChange}
              />
              {errors.lastName && <span className="field-error">{errors.lastName}</span>}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="chk-phone" className="form-label">
              Telefon
            </label>
            <input
              id="chk-phone"
              name="phone"
              type="tel"
              className={`form-input ${errors.phone ? 'has-error' : ''}`}
              placeholder="05XX XXX XX XX"
              value={values.phone}
              onChange={handleChange}
            />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </div>
        </div>

        {/* Adres Bilgileri */}
        <AddressForm values={values} errors={errors} onChange={handleChange} />

        {/* Teslimat Zamanı */}
        <div className="form-section">
          <h3>Teslimat Zamanı</h3>
          <div className="radio-cards-grid cols-2">
            <label className={`radio-card ${values.deliveryTime === 'now' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="deliveryTime"
                value="now"
                checked={values.deliveryTime === 'now'}
                onChange={handleChange}
              />
              <span>Hemen (25 – 35 dk)</span>
            </label>

            <label
              className={`radio-card ${values.deliveryTime === 'scheduled' ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name="deliveryTime"
                value="scheduled"
                checked={values.deliveryTime === 'scheduled'}
                onChange={handleChange}
              />
              <span>İleri Tarih / Saat</span>
            </label>
          </div>

          {values.deliveryTime === 'scheduled' && (
            <div className="form-field" style={{ marginTop: '12px' }}>
              <label htmlFor="chk-datetime" className="form-label">
                Teslimat Tarih ve Saati
              </label>
              <input
                id="chk-datetime"
                name="scheduledDateTime"
                type="datetime-local"
                min={getMinDateTimeValue()}
                className={`form-input ${errors.scheduledDateTime ? 'has-error' : ''}`}
                value={values.scheduledDateTime}
                onChange={handleChange}
              />
              {errors.scheduledDateTime && (
                <span className="field-error">{errors.scheduledDateTime}</span>
              )}
            </div>
          )}
        </div>

        {/* Ödeme Yöntemi */}
        <PaymentOptions
          selected={values.paymentMethod}
          onChange={(method) => setValues((prev) => ({ ...prev, paymentMethod: method }))}
        />

        {/* Sipariş Notu */}
        <div className="form-section">
          <label htmlFor="chk-note" className="form-label" style={{ display: 'block', marginBottom: '8px' }}>
            Kurye / Sipariş Notu (İsteğe Bağlı)
          </label>
          <textarea
            id="chk-note"
            name="orderNote"
            className="note-textarea"
            placeholder="Örn: Zile basmayın, kapıya bırakabilirsiniz..."
            value={values.orderNote}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Sağ Sütun: Sipariş Özeti & Onay */}
      <aside className="summary-card">
        <h3>Sipariş Özeti</h3>

        <div className="checkout-mini-list">
          {cartItems.map((item) => (
            <div key={item.key} className="checkout-mini-item">
              <div>
                <strong>
                  {item.quantity}x {item.name}
                </strong>
                {item.size && (
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.size}</div>
                )}
              </div>
              <span style={{ fontWeight: 600 }}>{item.price * item.quantity} TL</span>
            </div>
          ))}
        </div>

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
          <div className="summary-row total-row">
            <span>Ödenecek Tutar</span>
            <span>{total} TL</span>
          </div>
        </div>

        <Button type="submit" size="lg" fullWidth>
          <FiCheck size={18} />
          <span>Siparişi Onayla · {total} TL</span>
        </Button>
      </aside>
    </form>
  );
}

export default CheckoutForm;
