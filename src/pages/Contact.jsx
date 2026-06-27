export default function Contact() {
  return (
    <section className="page container">
      <div className="contact-grid">
        <div>
          <p className="label-caps">Support</p>
          <h1>Contact Aura Resin</h1>
          <p>
            Ask about custom resin art, seller onboarding, order support, or commission work.
          </p>
          <div className="care-panel">
            <strong>Studio hours</strong>
            <p>Monday to Saturday, 10:00 AM - 6:00 PM</p>
            <p>support@auraresin.example</p>
          </div>
        </div>
        <form className="glass-panel checkout-form">
          <label>
            Name
            <input required />
          </label>
          <label>
            Email
            <input required type="email" />
          </label>
          <label>
            Message
            <textarea required rows="5" />
          </label>
          <button className="button button-dark" type="submit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
