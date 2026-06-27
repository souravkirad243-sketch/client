import { useState } from 'react';
import { categories } from '../data/products.js';
import { saveLocalProduct } from '../data/utils.js';

const initialForm = {
  name: '',
  price: '',
  category: 'Wall Art',
  description: '',
  seller: '',
  contact: '',
};

export default function SellProduct() {
  const [form, setForm] = useState(initialForm);
  const [preview, setPreview] = useState('');
  const [status, setStatus] = useState('');

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const handleImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const submit = (event) => {
    event.preventDefault();
    const product = {
      id: `${form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
      name: form.name,
      price: Number(form.price),
      category: form.category,
      description: form.description,
      seller: form.seller,
      contact: form.contact,
      rating: 5,
      stock: 1,
      materials: ['Seller submitted'],
      badge: 'New Artisan',
      image:
        preview ||
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDjgajorfJKXzSWL6NL1Wn_-j80X5H0FoU9xIKPs04jBmFHvKF9RH3ssPlwCY47HQPvrZAaqCrhdjWWLDmEkqlmcbDvjA4rbYtosRHPuSG9wPyHbwx9tsGED64zzh0MB6_0skim_NcOrfZpp2NdvaJQimIs-zUG9zJ_DVkKnWJWr9mSth3faAju4iFKgOpEuGR6L4wg1dB4ZKTA27iWmWvspvTsxSr3rKxkBxg2xmnkI_FEz1MDRX9LmV6V3X6McnWONklpSIsOu_c',
    };
    saveLocalProduct(product);
    setForm(initialForm);
    setPreview('');
    setStatus('Your listing has been saved locally and will appear in the marketplace.');
  };

  return (
    <section className="page container">
      <div className="split-heading">
        <div>
          <p className="label-caps">Artisan Studio</p>
          <h1>Sell a Resin Product</h1>
          <p>List handmade resin art with the details buyers need to trust your craft.</p>
        </div>
      </div>

      <form className="sell-form glass-panel" onSubmit={submit}>
        <div className="form-grid">
          <label>
            Product name
            <input required value={form.name} onChange={(event) => update('name', event.target.value)} />
          </label>
          <label>
            Price
            <input
              required
              min="1"
              type="number"
              value={form.price}
              onChange={(event) => update('price', event.target.value)}
            />
          </label>
          <label>
            Category
            <select value={form.category} onChange={(event) => update('category', event.target.value)}>
              {categories
                .filter((item) => item !== 'All Artworks')
                .map((item) => (
                  <option key={item}>{item}</option>
                ))}
            </select>
          </label>
          <label>
            Seller name
            <input required value={form.seller} onChange={(event) => update('seller', event.target.value)} />
          </label>
          <label className="span-2">
            Contact details
            <input
              required
              value={form.contact}
              onChange={(event) => update('contact', event.target.value)}
              placeholder="Email, phone, or WhatsApp"
            />
          </label>
          <label className="span-2">
            Description
            <textarea
              required
              rows="5"
              value={form.description}
              onChange={(event) => update('description', event.target.value)}
            />
          </label>
          <label className="span-2 upload-box">
            Image upload preview
            <input accept="image/*" type="file" onChange={handleImage} />
            {preview && <img src={preview} alt="Uploaded product preview" />}
          </label>
        </div>
        <button className="button button-dark" type="submit">
          Publish Listing
        </button>
        {status && <p className="success-text">{status}</p>}
      </form>
    </section>
  );
}
