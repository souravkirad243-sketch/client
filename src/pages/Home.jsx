import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import TrustBand from '../components/TrustBand.jsx';
import { collectionImages, heroImage, products } from '../data/products.js';

export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <>
      <section className="hero">
        <img className="hero-bg" src={heroImage} alt="" loading="eager" />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <p className="label-caps">Resin Art Marketplace</p>
          <h1>Elevate Your Space with Artisanal Resin</h1>
          <p>
            Discover curated, hand-poured creations that preserve memory and define quiet
            luxury.
          </p>
          <div className="action-row">
            <Link className="button button-dark" to="/marketplace">
              Shop the Collection
            </Link>
            <Link className="button button-ghost" to="/sell">
              Sell Your Art
            </Link>
          </div>
        </div>
      </section>

      <TrustBand />

      <section className="section container">
        <div className="section-heading">
          <div>
            <p className="label-caps">Curated Collections</p>
            <h2>Designed for homes with memory</h2>
          </div>
          <Link to="/marketplace" className="text-link">
            View All
          </Link>
        </div>
        <div className="collection-grid">
          <Link to="/marketplace" className="collection-card large">
            <img src={collectionImages.nameplates} alt="Bespoke resin name plates" loading="lazy" />
            <span>Featured</span>
            <h3>Bespoke Name Plates</h3>
          </Link>
          <Link to="/marketplace" className="collection-card">
            <img src={collectionImages.trays} alt="Artisan resin trays" loading="lazy" />
            <h3>Resin Trays</h3>
          </Link>
          <Link to="/marketplace" className="collection-card">
            <img src={collectionImages.wedding} alt="Resin wedding keepsakes" loading="lazy" />
            <h3>Wedding Gifts</h3>
          </Link>
        </div>
      </section>

      <section className="section soft-section">
        <div className="container">
          <div className="center-heading">
            <p className="label-caps">The Collection</p>
            <h2>Trending Masterpieces</h2>
          </div>
          <div className="product-grid four">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
