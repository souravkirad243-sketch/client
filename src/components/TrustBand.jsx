const items = [
  ['favorite', 'Handmade with Love'],
  ['lock', 'Secure Payments'],
  ['public', 'Worldwide Shipping'],
  ['verified', 'Curated Artisans'],
];

export default function TrustBand() {
  return (
    <section className="trust-band">
      <div className="container trust-grid">
        {items.map(([icon, label]) => (
          <div className="trust-item" key={label}>
            <span className="material-symbols-outlined">{icon}</span>
            <span className="label-caps">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
