import TrustBand from '../components/TrustBand.jsx';

export default function About() {
  return (
    <>
      <section className="page container editorial">
        <p className="label-caps">The Brand Story</p>
        <h1>Quiet luxury for resin collectors and handmade studios.</h1>
        <p>
          Aura Resin connects buyers with artisans creating clocks, name plates, floral
          keepsakes, trays, furniture, and custom art. The marketplace keeps the calm gallery
          feel of the original site while adding practical paths for buying and selling.
        </p>
        <div className="stats-grid">
          <div className="glass-panel">
            <strong>120+</strong>
            <span>Curated pieces</span>
          </div>
          <div className="glass-panel">
            <strong>38</strong>
            <span>Independent makers</span>
          </div>
          <div className="glass-panel">
            <strong>4.9</strong>
            <span>Average collector rating</span>
          </div>
        </div>
      </section>
      <TrustBand />
    </>
  );
}
