import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useCart } from './CartContext.jsx';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/sell', label: 'Sell Product' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          Aura Resin
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <Link className="icon-button cart-link" to="/cart" aria-label="Cart">
            <span className="material-symbols-outlined">shopping_cart</span>
            {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
          </Link>
          <Link className="icon-button hide-small" to="/login" aria-label="Login">
            <span className="material-symbols-outlined">person</span>
          </Link>
          <button
            className="icon-button menu-button"
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="material-symbols-outlined">{open ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/login" onClick={() => setOpen(false)}>
            Login / Signup
          </NavLink>
        </nav>
      )}
    </header>
  );
}
