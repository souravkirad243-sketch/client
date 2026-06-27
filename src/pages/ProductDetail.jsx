import { Link, useParams } from 'react-router-dom';
import { useCart } from '../components/CartContext.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { products } from '../data/products.js';
import { formatCurrency, readLocalProducts } from '../data/utils.js';

export default function ProductDetail() {
  const { id } = useParams();
  const product = [...readLocalProducts(), ...products].find((item) => item.id === id);
  const { addToCart } = useCart();

  if (!product) {
    return (
      <section className="page container empty-state">
        <h1>Product not found</h1>
        <Link className="button button-dark" to="/marketplace">
          Back to Marketplace
        </Link>
      </section>
    );
  }

  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  return (
    <section className="page container">
      <div className="detail-grid">
        <div className="detail-image glass-panel">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="detail-copy">
          <p className="label-caps">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="detail-seller">By {product.seller}</p>
          <div className="detail-price">{formatCurrency(product.price)}</div>
          <p>{product.description}</p>
          <div className="chip-list">
            {product.materials?.map((material) => (
              <span className="chip muted" key={material}>
                {material}
              </span>
            ))}
          </div>
          <div className="detail-actions">
            <button
              className="button button-dark"
              type="button"
              disabled={product.stock === 0}
              onClick={() => addToCart(product)}
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <Link className="button button-ghost" to="/checkout">
              Checkout
            </Link>
          </div>
          <div className="care-panel">
            <strong>Collector care</strong>
            <p>Ships with padded packaging, resin care notes, and artisan authenticity details.</p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section compact">
          <div className="section-heading">
            <h2>Related pieces</h2>
            <Link className="text-link" to="/marketplace">
              View Gallery
            </Link>
          </div>
          <div className="product-grid three">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
