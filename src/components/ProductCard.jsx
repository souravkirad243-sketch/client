import { Link } from 'react-router-dom';
import { useCart } from './CartContext.jsx';
import { formatCurrency } from '../data/utils.js';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const isSoldOut = product.stock === 0;

  return (
    <article className={`product-card glass-panel ${isSoldOut ? 'is-muted' : ''}`}>
      <Link to={`/products/${product.id}`} className="product-image-link" aria-label={product.name}>
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="badge">{product.badge}</span>}
        {isSoldOut && <span className="sold-out">Out of Stock</span>}
      </Link>
      <div className="product-content">
        <div className="product-meta">
          <span className="label-caps">{product.category}</span>
          <span className="rating">
            <span className="material-symbols-outlined fill">star</span>
            {product.rating}
          </span>
        </div>
        <Link to={`/products/${product.id}`} className="product-title">
          {product.name}
        </Link>
        <p className="seller">Artisan: {product.seller}</p>
        <div className="card-bottom">
          <span className="price">{formatCurrency(product.price)}</span>
          <button
            type="button"
            className="button button-dark small"
            disabled={isSoldOut}
            onClick={() => addToCart(product)}
          >
            {isSoldOut ? 'Notify Me' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
