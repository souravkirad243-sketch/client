import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid container">
        <div>
          <Link className="brand footer-brand" to="/">
            Aura Resin
          </Link>
          <p>© 2026 Aura Resin. Curated artisanal excellence.</p>
        </div>
        <div className="footer-links">
          <Link to="/about">The Brand Story</Link>
          <Link to="/marketplace">Curated Gallery</Link>
          <Link to="/sell">Artisan Terms</Link>
          <Link to="/contact">Support</Link>
          <Link to="/login">Account</Link>
        </div>
      </div>
    </footer>
  );
}
