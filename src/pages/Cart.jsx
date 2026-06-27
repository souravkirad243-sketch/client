import { Link } from 'react-router-dom';
import { useCart } from '../components/CartContext.jsx';
import { formatCurrency } from '../data/utils.js';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, subtotal, shipping, total } = useCart();

  return (
    <section className="page container">
      <div className="section-heading">
        <div>
          <p className="label-caps">Collector Bag</p>
          <h1>Your Cart</h1>
        </div>
        <Link to="/marketplace" className="text-link">
          Continue Shopping
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="empty-state glass-panel">
          <h2>Your cart is empty</h2>
          <p>Browse the curated gallery and add pieces to your collector bag.</p>
          <Link className="button button-dark" to="/marketplace">
            Shop Marketplace
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item glass-panel" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div>
                  <p className="label-caps">{item.category}</p>
                  <h2>{item.name}</h2>
                  <p>{formatCurrency(item.price)}</p>
                </div>
                <input
                  aria-label={`Quantity for ${item.name}`}
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(event) => updateQuantity(item.id, event.target.value)}
                />
                <button className="text-button" type="button" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </article>
            ))}
          </div>
          <aside className="summary glass-panel">
            <h2>Order Summary</h2>
            <div>
              <span>Subtotal</span>
              <strong>{formatCurrency(subtotal)}</strong>
            </div>
            <div>
              <span>Shipping</span>
              <strong>{formatCurrency(shipping)}</strong>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <strong>{formatCurrency(total)}</strong>
            </div>
            <Link className="button button-dark full" to="/checkout">
              Checkout
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
