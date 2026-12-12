const PAYMENT_METHODS = [
  { id: 'Kapıda Nakit', label: 'Kapıda Nakit' },
  { id: 'Kapıda Kredi Kartı', label: 'Kapıda Kredi Kartı' },
  { id: 'Online Ödeme', label: 'Online Ödeme' },
];

function PaymentOptions({ selected, onChange }) {
  return (
    <div className="form-section">
      <h3>Ödeme Yöntemi</h3>
      <div className="radio-cards-grid">
        {PAYMENT_METHODS.map((method) => (
          <label
            key={method.id}
            className={`radio-card ${selected === method.id ? 'selected' : ''}`}
          >
            <input
              type="radio"
              name="paymentMethod"
              value={method.id}
              checked={selected === method.id}
              onChange={(e) => onChange(e.target.value)}
            />
            <span>{method.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

export default PaymentOptions;
