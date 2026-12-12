import { Link } from 'react-router-dom';
import { FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import Badge from '../ui/Badge';

function CartIcon({ onClick }) {
  const { itemCount } = useCart();

  return (
    <Link to="/sepet" className="cart-icon-link" onClick={onClick} aria-label={`Sepetim (${itemCount} ürün)`}>
      <FiShoppingBag size={18} aria-hidden="true" />
      <span>Sepet</span>
      {itemCount > 0 && <Badge variant="primary">{itemCount}</Badge>}
    </Link>
  );
}

export default CartIcon;
