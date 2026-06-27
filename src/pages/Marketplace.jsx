import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import { categories, products } from '../data/products.js';
import { readLocalProducts } from '../data/utils.js';

export default function Marketplace() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All Artworks');
  const [maxPrice, setMaxPrice] = useState(50000);
  const [sort, setSort] = useState('recommended');

  const allProducts = useMemo(() => [...readLocalProducts(), ...products], []);

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = allProducts.filter((product) => {
      const matchesQuery =
        product.name.toLowerCase().includes(normalized) ||
        product.seller.toLowerCase().includes(normalized) ||
        product.category.toLowerCase().includes(normalized);
      const matchesCategory = category === 'All Artworks' || product.category === category;
      return matchesQuery && matchesCategory && product.price <= maxPrice;
    });

    return filtered.sort((a, b) => {
      if (sort === 'low') return a.price - b.price;
      if (sort === 'high') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      return Number(Boolean(b.badge)) - Number(Boolean(a.badge));
    });
  }, [allProducts, category, maxPrice, query, sort]);

  return (
    <section className="page container">
      <div className="marketplace-heading">
        <div>
          <p className="breadcrumb">Home / Marketplace</p>
          <h1>Curated Gallery</h1>
          <p>Discover unique, handcrafted resin art pieces from independent artisans.</p>
        </div>
        <span className="result-count">{filteredProducts.length} Results</span>
      </div>

      <div className="market-layout">
        <aside className="filters glass-panel">
          <label>
            <span className="label-caps">Search</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search clocks, coasters, artisans..."
            />
          </label>

          <div>
            <span className="label-caps">Categories</span>
            <div className="chip-list vertical">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={category === item ? 'chip active' : 'chip'}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <label>
            <span className="label-caps">Price up to {Number(maxPrice).toLocaleString('en-IN')}</span>
            <input
              type="range"
              min="1000"
              max="50000"
              step="500"
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
            />
          </label>
        </aside>

        <div className="market-results">
          <div className="sort-row">
            <div className="chip-list">
              <span className="chip muted">{category}</span>
              <span className="chip muted">Under INR {Number(maxPrice).toLocaleString('en-IN')}</span>
            </div>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="recommended">Recommended</option>
              <option value="rating">Highest Rated</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state glass-panel">
              <h2>No artworks found</h2>
              <p>Try a broader search, a different category, or a higher price range.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
