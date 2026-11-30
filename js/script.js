const STORAGE_KEY = 'rexs-store-categories';
const DEFAULTS = ['Pakaian', 'Aksesoris', 'Sepatu'];
const WA_NUMBER = '6281234567890'; // ganti dengan nomor WhatsApp tokomu (format 62...)
const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

let categories = loadCategories();

function loadCategories() {
  let data = null;
  try {
    data = JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    data = null;
  }
  if (!Array.isArray(data)) return DEFAULTS.map((name) => ({ name, products: [] }));
  // data lama (hanya nama kategori) diubah ke format baru
  return data.map((c) => (typeof c === 'string' ? { name: c, products: [] } : c));
}

function saveCategories() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
}

function fillCategorySelect() {
  const select = document.getElementById('prodCat');
  const prev = select.value;
  select.innerHTML = '';
  categories.forEach((cat, i) => select.add(new Option(cat.name, i)));
  if (prev !== '' && categories[prev]) select.value = prev;
}

function makePlaceholder(name) {
  const div = document.createElement('div');
  div.className = 'pimg ph';
  div.textContent = name.charAt(0).toUpperCase();
  return div;
}

function makeImage(prod) {
  if (!prod.image) return makePlaceholder(prod.name);
  const img = document.createElement('img');
  img.className = 'pimg';
  img.src = prod.image;
  img.alt = prod.name;
  img.onerror = () => img.replaceWith(makePlaceholder(prod.name));
  return img;
}

function createProductCard(prod, ci, pi) {
  const card = document.createElement('article');
  card.className = 'product';
  card.style.animationDelay = `${pi * 0.08}s`;

  const body = document.createElement('div');
  body.className = 'product-body';

  const name = document.createElement('h4');
  name.textContent = prod.name;

  const price = document.createElement('p');
  price.className = 'price';
  price.textContent = rupiah.format(prod.price);

  const msg = `Halo, saya mau pesan ${prod.name} (${rupiah.format(prod.price)}) dari Rexs Store`;
  const buy = document.createElement('a');
  buy.className = 'buy';
  buy.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  buy.target = '_blank';
  buy.rel = 'noopener';
  buy.textContent = 'Pesan via WA';

  const del = document.createElement('button');
  del.className = 'del';
  del.title = 'Hapus produk';
  del.textContent = '✕';
  del.addEventListener('click', () => removeProduct(ci, pi));

  body.append(name, price, buy);
  card.append(makeImage(prod), body, del);
  return card;
}

function render() {
  const catalog = document.getElementById('catalog');
  catalog.innerHTML = '';
  document.getElementById('empty').hidden = categories.length > 0;
  fillCategorySelect();

  categories.forEach((cat, ci) => {
    const section = document.createElement('section');
    section.className = 'category';

    const head = document.createElement('div');
    head.className = 'cat-head';

    const title = document.createElement('h3');
    title.textContent = cat.name;

    const delCat = document.createElement('button');
    delCat.className = 'btn-danger';
    delCat.textContent = 'Hapus kategori';
    delCat.addEventListener('click', () => removeCategory(ci));

    head.append(title, delCat);
    section.appendChild(head);

    if (cat.products.length === 0) {
      const note = document.createElement('p');
      note.className = 'empty-cat';
      note.textContent = 'Belum ada produk di kategori ini.';
      section.appendChild(note);
    } else {
      const grid = document.createElement('div');
      grid.className = 'product-grid';
      cat.products.forEach((prod, pi) => grid.appendChild(createProductCard(prod, ci, pi)));
      section.appendChild(grid);
    }

    catalog.appendChild(section);
  });
}

function removeCategory(ci) {
  if (!confirm(`Hapus kategori "${categories[ci].name}" beserta semua produknya?`)) return;
  categories.splice(ci, 1);
  saveCategories();
  render();
}

function removeProduct(ci, pi) {
  if (!confirm(`Hapus produk "${categories[ci].products[pi].name}"?`)) return;
  categories[ci].products.splice(pi, 1);
  saveCategories();
  render();
}

document.getElementById('catForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('catInput');
  const name = input.value.trim();
  if (!name) return;

  if (categories.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
    alert('Kategori tersebut sudah ada.');
    return;
  }

  categories.push({ name, products: [] });
  saveCategories();
  render();
  input.value = '';
  input.focus();
});

document.getElementById('prodForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const catIndex = document.getElementById('prodCat').value;
  const nameInput = document.getElementById('prodName');
  const priceInput = document.getElementById('prodPrice');
  const imageInput = document.getElementById('prodImage');
  const name = nameInput.value.trim();
  if (catIndex === '' || !categories[catIndex] || !name) return;

  categories[catIndex].products.push({
    name,
    price: Number(priceInput.value),
    image: imageInput.value.trim(),
  });
  saveCategories();
  render();
  nameInput.value = '';
  priceInput.value = '';
  imageInput.value = '';
  nameInput.focus();
});

render();
