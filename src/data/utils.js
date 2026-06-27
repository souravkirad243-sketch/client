export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function readLocalProducts() {
  try {
    return JSON.parse(localStorage.getItem('aura-resin-seller-products')) || [];
  } catch {
    return [];
  }
}

export function saveLocalProduct(product) {
  const current = readLocalProducts();
  localStorage.setItem('aura-resin-seller-products', JSON.stringify([product, ...current]));
}
