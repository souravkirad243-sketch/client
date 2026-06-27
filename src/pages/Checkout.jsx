import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../components/CartContext.jsx';
import { formatCurrency } from '../data/utils.js';

export default function Checkout() {
  const { items, subtotal, shipping, total, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    setPlaced(true);
    clearCart();
  };

  if (placed) {
    return (
      <section className="page container empty-state glass-panel">
        <h1>Order placed</h1>
        <p>Your demo checkout is complete. Payment integration can be connected later.</p>
        <Link className="button button-dark" to="/marketplace">
          Back to Marketplace
        </Link>
      </section>
    );
  }

  return (
    <section className="page container">
      <div className="split-heading">
        <div>
          <p className="label-caps">Secure Checkout</p>
          <h1>Complete Your Order</h1>
        </div>
      </div>
      <form className="checkout-grid" onSubmit={submit}>
        <div className="glass-panel checkout-form">
          <label>
            Full name
            <input required />
          </label>
          <label>
            Email
            <input required type="email" />
          </label>
          <label>
            Shipping address
            <textarea required rows="4" />
          </label>
          <label>
            Payment method
            <select>
              <option>Card ending demo</option>
              <option>UPI / Razorpay later</option>
            </select>
          </label>
          <button className="button button-dark" type="submit" disabled={items.length === 0}>
            Place Order
          </button>
        </div>
        <aside className="summary glass-panel">
          <h2>Review</h2>
          {items.map((item) => (
            <div key={item.id}>
              <span>
                {item.name} x {item.quantity}
              </span>
              <strong>{formatCurrency(item.price * item.quantity)}</strong>
            </div>
          ))}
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
        </aside>
      </form>
    </section>
  );
}
