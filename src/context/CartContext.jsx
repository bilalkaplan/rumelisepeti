import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import initialOrders from '../data/orders.json';
import couponsData from '../data/coupons.json';
import productsData from '../data/products.json';

const CART_STORAGE_KEY = 'rumelisepeti_cart';
const ORDERS_STORAGE_KEY = 'rumelisepeti_orders';
const COUPON_STORAGE_KEY = 'rumelisepeti_coupon';
const TAX_RATE = 0.1;

const CartContext = createContext();

export function getDiscountedPrice(price, discount = 0) {
  if (!discount || discount <= 0) return price;
  return Math.round(price * (1 - discount / 100));
}

export function buildCartItemKey(productId, size = '', extras = [], note = '') {
  const normalizedExtras = [...extras].sort().join('|');
  const normalizedNote = (note || '').trim().toLowerCase();
  return `${productId}__${size || 'standart'}__${normalizedExtras}__${normalizedNote}`;
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialOrders;
    } catch {
      return initialOrders;
    }
  });

  const [appliedCouponCode, setAppliedCouponCode] = useState(() => {
    try {
      return localStorage.getItem(COUPON_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (appliedCouponCode) {
      localStorage.setItem(COUPON_STORAGE_KEY, appliedCouponCode);
    } else {
      localStorage.removeItem(COUPON_STORAGE_KEY);
    }
  }, [appliedCouponCode]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const addToCart = useCallback(
    ({ product, quantity = 1, size = '', extras = [], note = '', unitPriceOverride = null }) => {
      const defaultSize =
        size || (product.sizes && product.sizes.length > 0 ? product.sizes[0].name : '');

      let unitPrice = unitPriceOverride;
      if (unitPrice === null) {
        const matchedSize = product.sizes?.find((item) => item.name === defaultSize);
        const baseRaw = matchedSize ? matchedSize.price : product.price;
        const discountedBase = getDiscountedPrice(baseRaw, product.discount);
        const extrasTotal = extras.reduce((sum, extraName) => {
          const found = product.extras?.find((ex) => ex.name === extraName);
          return sum + (found ? found.price : 0);
        }, 0);
        unitPrice = discountedBase + extrasTotal;
      }

      const key = buildCartItemKey(product.id, defaultSize, extras, note);

      setCartItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.key === key);
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }

        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            image: product.image,
            category: product.category,
            size: defaultSize,
            extras: [...extras],
            note: (note || '').trim(),
            price: unitPrice,
            quantity,
          },
        ];
      });

      showToast(`${product.name} sepete eklendi.`, 'success');
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (key) => {
      setCartItems((prev) => prev.filter((item) => item.key !== key));
      showToast('Ürün sepetten çıkarıldı.', 'info');
    },
    [showToast]
  );

  const updateQuantity = useCallback((key, nextQuantity) => {
    if (nextQuantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }

    setCartItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: nextQuantity } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setAppliedCouponCode('');
    showToast('Sepet temizlendi.', 'info');
  }, [showToast]);

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const appliedCoupon = useMemo(() => {
    if (!appliedCouponCode) return null;
    const found = couponsData.find(
      (c) => c.code.toUpperCase() === appliedCouponCode.toUpperCase() && c.isActive
    );
    if (!found || subtotal < found.minOrderAmount) return null;
    return found;
  }, [appliedCouponCode, subtotal]);

  const discount = useMemo(() => {
    if (!appliedCoupon || subtotal === 0) return 0;
    if (appliedCoupon.discountType === 'percentage') {
      return Math.round((subtotal * appliedCoupon.discountValue) / 100);
    }
    return Math.min(appliedCoupon.discountValue, subtotal);
  }, [appliedCoupon, subtotal]);

  const tax = useMemo(() => Math.round(subtotal * TAX_RATE), [subtotal]);

  const total = useMemo(() => Math.max(0, subtotal + tax - discount), [subtotal, tax, discount]);

  const itemCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const applyCoupon = useCallback(
    (rawCode) => {
      const code = rawCode.trim().toUpperCase();
      if (!code) {
        return { ok: false, message: 'Lütfen bir kupon kodu girin.' };
      }

      const found = couponsData.find((c) => c.code.toUpperCase() === code);
      if (!found) {
        return { ok: false, message: 'Geçersiz kupon kodu.' };
      }
      if (!found.isActive) {
        return { ok: false, message: 'Bu kupon kodunun süresi dolmuştur.' };
      }
      if (subtotal < found.minOrderAmount) {
        return {
          ok: false,
          message: `Bu kupon en az ${found.minOrderAmount} TL tutarındaki siparişlerde geçerlidir.`,
        };
      }

      setAppliedCouponCode(found.code);
      const label =
        found.discountType === 'percentage'
          ? `%${found.discountValue} indirim`
          : `${found.discountValue} TL indirim`;
      showToast(`${found.code} uygulandı (${label}).`, 'success');
      return { ok: true, message: `${found.code} başarıyla uygulandı.` };
    },
    [subtotal, showToast]
  );

  const removeCoupon = useCallback(() => {
    setAppliedCouponCode('');
    showToast('Kupon kodu kaldırıldı.', 'info');
  }, [showToast]);

  const placeOrder = useCallback(
    ({ address, deliveryTime, scheduledDateTime, paymentMethod, orderNote }) => {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const newOrder = {
        id: `ord-${Date.now()}`,
        orderNumber: `RS-2026-${randomNum}`,
        date: new Date().toISOString(),
        status: 'Hazırlanıyor',
        items: cartItems.map((item) => ({
          productId: item.productId,
          name: item.name,
          image: item.image,
          quantity: item.quantity,
          size: item.size,
          extras: item.extras,
          note: item.note,
          price: item.price,
        })),
        address,
        deliveryTime:
          deliveryTime === 'scheduled' && scheduledDateTime
            ? `İleri Tarih (${scheduledDateTime.replace('T', ' ')})`
            : 'Hemen',
        paymentMethod,
        orderNote: (orderNote || '').trim(),
        couponCode: appliedCoupon ? appliedCoupon.code : '',
        subtotal,
        tax,
        discount,
        total,
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCartItems([]);
      setAppliedCouponCode('');
      showToast(`Siparişiniz alındı (${newOrder.orderNumber})!`, 'success');
      return newOrder;
    },
    [cartItems, appliedCoupon, subtotal, tax, discount, total, showToast]
  );

  const reorder = useCallback(
    (order) => {
      order.items.forEach((orderItem) => {
        const product = productsData.find((p) => p.id === orderItem.productId);
        const fallbackProduct = {
          id: orderItem.productId,
          name: orderItem.name,
          image: orderItem.image || '/images/products/classic-cheeseburger.jpg',
          category: product ? product.category : 'Menü',
          price: orderItem.price,
          sizes: product ? product.sizes : [],
          extras: product ? product.extras : [],
          discount: 0,
        };

        const key = buildCartItemKey(
          fallbackProduct.id,
          orderItem.size,
          orderItem.extras || [],
          orderItem.note || ''
        );

        setCartItems((prev) => {
          const existingIndex = prev.findIndex((item) => item.key === key);
          if (existingIndex > -1) {
            const updated = [...prev];
            updated[existingIndex] = {
              ...updated[existingIndex],
              quantity: updated[existingIndex].quantity + orderItem.quantity,
            };
            return updated;
          }
          return [
            ...prev,
            {
              key,
              productId: fallbackProduct.id,
              name: fallbackProduct.name,
              image: fallbackProduct.image,
              category: fallbackProduct.category,
              size: orderItem.size || '',
              extras: [...(orderItem.extras || [])],
              note: orderItem.note || '',
              price: orderItem.price,
              quantity: orderItem.quantity,
            },
          ];
        });
      });

      showToast(`${order.orderNumber} numaralı siparişin ürünleri sepete eklendi.`, 'success');
    },
    [showToast]
  );

  const value = {
    cartItems,
    orders,
    appliedCoupon,
    subtotal,
    tax,
    discount,
    total,
    itemCount,
    toasts,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    applyCoupon,
    removeCoupon,
    placeOrder,
    reorder,
    showToast,
    dismissToast,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export default CartContext;
