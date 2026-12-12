import { FiX } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';

function Toast() {
  const { toasts, dismissToast } = useCart();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-item toast-${toast.type}`}>
          <span>{toast.message}</span>
          <button
            type="button"
            className="toast-close"
            onClick={() => dismissToast(toast.id)}
            aria-label="Bildirimi kapat"
          >
            <FiX size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}

export default Toast;
