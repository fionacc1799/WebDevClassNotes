// 1. Read the controls and keep the current selection in one array.
const searchInput = document.querySelector('#search');
const categoryInput = document.querySelector('#category');
const colorInput = document.querySelector('#color');
const brandInput = document.querySelector('#brand');
const sortInput = document.querySelector('#sort');
const favoritesInput = document.querySelector('#favorites');
const outfitName = document.querySelector('#outfit-name');
const saveButton = document.querySelector('#save-outfit');
const outfitMessage = document.querySelector('#outfit-message');
let selectedIds = [];
let editingId = '';
let draftChanged = false;
const cards = [];

function fillOptions(control, property) {
  const values = [];
  for (let i = 0; i < wardrobeItems.length; i++) {
    const value = wardrobeItems[i][property];
    if (!values.includes(value)) values.push(value);
  }
  values.sort();
  for (let i = 0; i < values.length; i++) {
    const option = document.createElement('option');
    option.value = values[i];
    option.textContent = values[i];
    control.append(option);
  }
}
fillOptions(categoryInput, 'category');
fillOptions(colorInput, 'color');
fillOptions(brandInput, 'brand');

// 2. Attach controls to the original midterm cards.
for (let i = 0; i < wardrobeItems.length; i++) {
  const item = wardrobeItems[i];
  const card = document.getElementById(item.id);
  const actions = document.createElement('div');
  actions.className = 'item-actions';
  const favorite = makeButton('', function () {
    const favorites = wardrobeState.favorites.slice();
    const index = favorites.indexOf(item.id);
    if (index === -1) favorites.push(item.id);
    else favorites.splice(index, 1);
    const saved = saveWardrobe({ favorites: favorites, outfits: wardrobeState.outfits });
    render();
    if (saved && index === -1 && typeof animateFavorite === 'function') animateFavorite(favorite);
  });
  favorite.className = 'favorite-button';
  // A fixed SVG gives the same heart shape in every browser.
  favorite.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg>';
  favorite.setAttribute('aria-label', 'Favorite ' + item.name);
  const label = document.createElement('label');
  label.className = 'check';
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.setAttribute('aria-label', 'Add ' + item.name + ' to outfit');
  checkbox.addEventListener('change', function () {
    const index = selectedIds.indexOf(item.id);
    if (checkbox.checked && index === -1 && selectedIds.length < 8) selectedIds.push(item.id);
    else if (!checkbox.checked && index !== -1) selectedIds.splice(index, 1);
    draftChanged = true;
    outfitMessage.textContent = '';
    renderSelection(checkbox.checked ? item.id : '');
    if (checkbox.checked && typeof showAddedPiece === 'function') showAddedPiece(item, selectedIds.length);
  });
  label.append(checkbox, ' Add to outfit');
  actions.append(favorite, label);
  card.append(actions);
  cards.push({ element: card, item: item, favorite: favorite, checkbox: checkbox, order: i });
}

// 3. All filters are AND conditions: changing one does not reset the others.
function matchesFilters(item) {
  const keyword = searchInput.value.trim().toLowerCase();
  const searchable = (item.name + ' ' + item.category + ' ' + item.subcategory + ' ' + item.color + ' ' + item.brand).toLowerCase();
  if (!searchable.includes(keyword)) return false;
  if (categoryInput.value && categoryInput.value !== item.category) return false;
  if (colorInput.value && colorInput.value !== item.color) return false;
  if (brandInput.value && brandInput.value !== item.brand) return false;
  if (favoritesInput.checked && !wardrobeState.favorites.includes(item.id)) return false;
  return true;
}

function render() {
  let visibleCount = 0;
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const favorite = wardrobeState.favorites.includes(card.item.id);
    card.favorite.setAttribute('aria-pressed', String(favorite));
    card.favorite.title = favorite ? 'Remove from favorites' : 'Add to favorites';
    card.element.hidden = !matchesFilters(card.item);
    if (!card.element.hidden) visibleCount++;
  }

  // A copied array can be sorted without changing the original item order.
  const orderedCards = cards.slice();
  orderedCards.sort(function (a, b) {
    if (sortInput.value === 'az') return a.item.name.localeCompare(b.item.name);
    if (sortInput.value === 'za') return b.item.name.localeCompare(a.item.name);
    return a.order - b.order;
  });
  for (let i = 0; i < orderedCards.length; i++) {
    const element = orderedCards[i].element;
    element.parentElement.append(element);
  }

  const sections = document.querySelectorAll('.subcategory-section, .category-section');
  for (let i = 0; i < sections.length; i++) {
    sections[i].hidden = !sections[i].querySelector('.clothing-card:not([hidden])');
  }
  const categories = document.querySelectorAll('.category-section');
  for (let i = 0; i < categories.length; i++) {
    const count = categories[i].querySelectorAll('.clothing-card:not([hidden])').length;
    categories[i].querySelector('.section-heading p').textContent = count + (count === 1 ? ' ITEM' : ' ITEMS');
  }
  // Hide subcategory links when their destination has no results.
  const subLinks = document.querySelectorAll('.subcategory-nav a');
  for (let i = 0; i < subLinks.length; i++) {
    const destination = document.querySelector(subLinks[i].getAttribute('href'));
    subLinks[i].parentElement.hidden = destination.hidden;
  }
  let message = visibleCount + ' of ' + wardrobeItems.length + ' items';
  if (!visibleCount) message += ' · No matches. Try clearing your filters.';
  document.querySelector('#results').textContent = message;
}

function clearFilters() {
  searchInput.value = '';
  categoryInput.value = '';
  colorInput.value = '';
  brandInput.value = '';
  favoritesInput.checked = false;
  sortInput.value = 'original';
  render();
}

searchInput.addEventListener('input', render);
const filters = [categoryInput, colorInput, brandInput, sortInput, favoritesInput];
for (let i = 0; i < filters.length; i++) filters[i].addEventListener('change', render);
document.querySelector('#reset').addEventListener('click', clearFilters);

// Top category links also clear incompatible filters, so they always lead somewhere.
const categoryLinks = document.querySelectorAll('.category-nav a');
for (let i = 0; i < categoryLinks.length; i++) {
  categoryLinks[i].addEventListener('click', function () { clearFilters(); });
}

// 4. The selected-piece preview remains visible even when cards are filtered out.
function renderSelection(addedId) {
  if (typeof clearSelectionAnimation === 'function') clearSelectionAnimation();
  document.querySelector('#selection').textContent = selectedIds.length + ' / 8 pieces selected';
  document.querySelector('#selection-count').textContent = '(' + selectedIds.length + ')';
  saveButton.disabled = selectedIds.length < 2 || !outfitName.value.trim();
  document.querySelector('#clear-selection').disabled = selectedIds.length === 0;
  for (let i = 0; i < cards.length; i++) {
    const selected = selectedIds.includes(cards[i].item.id);
    cards[i].checkbox.checked = selected;
    cards[i].checkbox.disabled = selectedIds.length >= 8 && !selected;
    cards[i].element.classList.toggle('is-selected', selected);
  }
  const preview = document.querySelector('#selected-pieces');
  preview.replaceChildren();
  for (let i = 0; i < selectedIds.length; i++) {
    const item = findItem(selectedIds[i]);
    const piece = document.createElement('div');
    piece.className = 'selected-piece';
    const remove = makeButton('Remove', function () {
      selectedIds.splice(selectedIds.indexOf(item.id), 1);
      draftChanged = true;
      renderSelection();
      document.querySelector('#selection').focus();
    });
    remove.setAttribute('aria-label', 'Remove ' + item.name + ' from outfit');
    piece.append(itemImage(item), remove);
    preview.append(piece);
    if (item.id === addedId && typeof animateSelectedPiece === 'function') animateSelectedPiece(piece);
  }
}

outfitName.addEventListener('input', function () {
  draftChanged = true;
  outfitName.setCustomValidity('');
  saveButton.disabled = selectedIds.length < 2 || !outfitName.value.trim();
});
document.querySelector('#clear-selection').addEventListener('click', function () {
  selectedIds = [];
  draftChanged = true;
  outfitMessage.textContent = '';
  renderSelection();
});

// An edit link passes only an outfit ID. The saved record stays in localStorage.
const query = new URLSearchParams(window.location.search);
const requestedEdit = query.get('edit');
if (requestedEdit) {
  const outfit = findOutfit(requestedEdit);
  if (outfit) {
    editingId = outfit.id;
    outfitName.value = outfit.name;
    for (let i = 0; i < outfit.items.length; i++) selectedIds.push(outfit.items[i].id);
    document.querySelector('#builder-title').textContent = 'EDIT YOUR OUTFIT';
    saveButton.textContent = 'Save changes';
    document.querySelector('#cancel-edit').hidden = false;
  } else {
    outfitMessage.textContent = 'This outfit was not found in this browser. You can create a new one below.';
  }
}

document.querySelector('#outfit-form').addEventListener('submit', function (event) {
  event.preventDefault();
  const name = outfitName.value.trim();
  if (!name || name.length > 60 || selectedIds.length < 2 || selectedIds.length > 8) return;
  const pieces = [];
  for (let i = 0; i < selectedIds.length; i++) pieces.push({ id: selectedIds[i] });
  let id = editingId;
  if (!id) {
    id = 'look-' + Date.now();
    while (findOutfit(id)) id += '-new';
  }
  const outfit = { id: id, name: name, items: pieces };
  const outfits = wardrobeState.outfits.slice();
  if (editingId) {
    for (let i = 0; i < outfits.length; i++) {
      if (outfits[i].id === editingId) outfits[i] = outfit;
    }
  } else outfits.push(outfit);
  if (!saveWardrobe({ favorites: wardrobeState.favorites, outfits: outfits })) return;
  const wasEditing = Boolean(editingId);
  editingId = '';
  selectedIds = [];
  draftChanged = false;
  event.target.reset();
  document.querySelector('#builder-title').textContent = 'MAKE IT AN OUTFIT';
  document.querySelector('#cancel-edit').hidden = true;
  saveButton.textContent = 'Save outfit';
  // Remove the edit parameter after saving, so a refresh starts a new outfit.
  if (requestedEdit) history.replaceState(null, '', 'index.html#outfit-builder');
  renderSelection();
  outfitMessage.textContent = (wasEditing ? 'Updated “' : 'Saved “') + name + '”. Open Outfits to see it.';
});

// Avoid silently losing a selection when moving between the two pages.
const pageLinks = document.querySelectorAll('a[href="outfits.html"]');
for (let i = 0; i < pageLinks.length; i++) {
  pageLinks[i].addEventListener('click', function (event) {
    if (draftChanged && (selectedIds.length || outfitName.value.trim() || editingId)) {
      if (!confirm('Leave without saving this outfit?')) event.preventDefault();
      else draftChanged = false;
    }
  });
}
window.addEventListener('beforeunload', function (event) {
  if (draftChanged && (selectedIds.length || outfitName.value.trim() || editingId)) {
    event.preventDefault();
    event.returnValue = '';
  }
});

render();
renderSelection();
