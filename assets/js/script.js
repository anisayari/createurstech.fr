import { indexCard, matchesCreator, searchTerms } from './filterAndSearch.js';

const grid = document.querySelector('.Grid');
const cards = Array.from(grid.querySelectorAll('.Card'));
const groups = Array.from(document.querySelectorAll('[data-filter-group]'));
const search = document.querySelector('#search');
const count = document.querySelector('#result-count');
const random = document.querySelector('#random-creator');
const dialog = document.querySelector('#display-card-container');
const slot = dialog.querySelector('.preview');
const reset = document.querySelector('#reset-filters');

// A failed remote avatar should reveal the local initial, even when it
// failed before this module loaded or belongs to the cloned dialog card.
function watchAvatars(root) {
  for (const image of root.querySelectorAll('.Card__profileImage')) {
    image.addEventListener('error', () => image.remove(), { once: true });
    if (image.complete && !image.naturalWidth) image.remove();
  }
}
watchAvatars(grid);

const shortNumber = new Intl.NumberFormat('fr-FR', { notation: 'compact', maximumFractionDigits: 1 });
for (const el of grid.querySelectorAll('.follower-counter')) {
  const value = Number(el.textContent.trim());
  if (!Number.isFinite(value)) continue;
  el.title = value.toLocaleString('fr-FR');
  el.textContent = shortNumber.format(value);
  const link = el.closest('a');
  const label = link.getAttribute('aria-label');
  const unit = value > 1 ? 'abonnés' : 'abonné';
  link.setAttribute('aria-label', label + ', ' + el.title + ' ' + unit);
}

// Donner à chaque créateur la même chance d’être en tête, une fois par visite.
for (let i = cards.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [cards[i], cards[j]] = [cards[j], cards[i]];
}
grid.append(...cards);
const entries = cards.map(card => ({
  card, creator: indexCard(card),
}));
let visible = [];

function applyFilters() {
  const words = searchTerms(search.value);
  const filters = groups.map(group => group.querySelector('[aria-pressed="true"]').dataset.filter);
  visible = [];
  for (const { card, creator } of entries) {
    card.hidden = !matchesCreator(creator, filters, words);
    if (!card.hidden) visible.push(card);
  }
  random.disabled = !visible.length;
  reset.hidden = !words.length && !filters.some(Boolean);
  count.textContent = visible.length === 0
    ? 'Aucun profil trouvé. Essayez un autre mot ou effacez les filtres.'
    : visible.length + (visible.length === 1 ? ' profil trouvé' : ' profils trouvés');
}

function select(group, selected) {
  for (const button of group.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
}

for (const group of groups) {
  group.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    select(group, button);
    applyFilters();
  });
}

search.addEventListener('input', applyFilters);
reset.addEventListener('click', () => {
  search.value = '';
  for (const group of groups) select(group, group.querySelector('[data-filter=""]'));
  applyFilters();
  search.focus();
});

random.addEventListener('click', () => {
  if (!visible.length || dialog.open) return;
  const card = visible[Math.floor(Math.random() * visible.length)].cloneNode(true);
  slot.replaceChildren(card);
  watchAvatars(card);
  dialog.showModal();
  document.body.classList.add('no-scroll');
});
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  slot.replaceChildren();
  document.body.classList.remove('no-scroll');
  random.focus();
});

applyFilters();
