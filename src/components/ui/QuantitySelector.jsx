import { FiMinus, FiPlus } from 'react-icons/fi';

function QuantitySelector({ quantity, onIncrease, onDecrease, min = 1 }) {
  return (
    <div className="qty-selector" role="group" aria-label="Adet seçici">
      <button
        type="button"
        className="qty-btn"
        onClick={onDecrease}
        disabled={quantity <= min}
        aria-label="Adet azalt"
      >
        <FiMinus />
      </button>
      <span className="qty-value" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        className="qty-btn"
        onClick={onIncrease}
        aria-label="Adet artır"
      >
        <FiPlus />
      </button>
    </div>
  );
}

export default QuantitySelector;
