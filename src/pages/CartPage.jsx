import Cart from '../components/cart/Cart';

function CartPage() {
  return (
    <div>
      <section className="page-header">
        <div className="container">
          <h1>Sepetim</h1>
          <p>Siparişinizi onaylamadan önce ürün adetlerini güncelleyebilir veya kupon kodu uygulayabilirsiniz.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Cart />
        </div>
      </section>
    </div>
  );
}

export default CartPage;
