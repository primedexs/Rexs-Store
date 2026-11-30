const STORAGE_KEY = 'rexs-store-categories';
const DEFAULTS = ['Pakaian', 'Aksesoris', 'Sepatu'];

let categories = loadCategories();

function loadCategories() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [...DEFAULTS];
  } catch {
    return [...DEFAULTS];
  }
}

function saveCategories() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
}

function render() {
  const grid = document.getElementById('grid');
  grid.innerHTML = '';
  document.getElementById('empty').hidden = categories.length > 0;

  categories.forEach((name, index) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.animationDelay = `${index * 0.08}s`;

    const badge = document.createElement('div');
    badge.className = 'badge';
    badge.textContent = name.charAt(0).toUpperCase();

    const title = document.createElement('h3');
    title.textContent = name;

    const del = document.createElement('button');
    del.className = 'del';
    del.title = 'Hapus kategori';
    del.textContent = '✕';
    del.addEventListener('click', () => removeCategory(index));

    card.append(badge, title, del);
    grid.appendChild(card);
  });
}

function removeCategory(index) {
  if (!confirm(`Hapus kategori "${categories[index]}"?`)) return;
  categories.splice(index, 1);
  saveCategories();
  render();
}

document.getElementById('addForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('catInput');
  const name = input.value.trim();
  if (!name) return;

  if (categories.some((c) => c.toLowerCase() === name.toLowerCase())) {
    alert('Kategori tersebut sudah ada.');
    return;
  }

  categories.push(name);
  saveCategories();
  render();
  input.value = '';
  input.focus();
});

render();
