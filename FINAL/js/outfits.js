// Build the saved looks from objects, using the same catalog as the closet.
const savedGrid = document.querySelector('#saved-outfits');
const outfitMessage = document.querySelector('#outfit-message');
let lastDeleted = null;

function renderOutfits() {
  savedGrid.replaceChildren();
  const count = wardrobeState.outfits.length;
  document.querySelector('#outfit-total').textContent = count + ' SAVED · 3 INSPIRATION';
  document.querySelector('#saved-status').textContent = count ? count + (count === 1 ? ' saved look' : ' saved looks') + ' · stored in this browser' : 'No saved looks yet. Choose 2–8 pieces in Closet to create your first outfit.';
  for (let i = 0; i < count; i++) {
    const outfit = wardrobeState.outfits[i];
    const card = document.createElement('article');
    card.className = 'clothing-card outfit-card';
    const board = document.createElement('div');
    board.className = 'outfit-board';
    const pieces = document.createElement('ul');
    pieces.className = 'outfit-pieces';
    for (let j = 0; j < outfit.items.length; j++) {
      const item = findItem(outfit.items[j].id);
      const link = document.createElement('a');
      link.href = 'index.html#' + item.id;
      link.setAttribute('aria-label', 'View ' + item.name + ' in my closet');
      link.append(itemImage(item));
      board.append(link);
      const listItem = document.createElement('li');
      listItem.textContent = item.name;
      pieces.append(listItem);
    }
    const heading = document.createElement('h3');
    heading.textContent = outfit.name; // User input is text, never executable HTML.
    heading.className = 'saved-outfit-name';
    const actions = document.createElement('div');
    actions.className = 'item-actions';
    const edit = document.createElement('a');
    edit.href = 'index.html?edit=' + encodeURIComponent(outfit.id) + '#outfit-builder';
    edit.className = 'button-link';
    edit.textContent = 'Edit outfit';
    edit.setAttribute('aria-label', 'Edit ' + outfit.name);
    const remove = makeButton('Delete outfit', function () {
      const outfits = wardrobeState.outfits.slice();
      outfits.splice(i, 1);
      if (!saveWardrobe({ favorites: wardrobeState.favorites, outfits: outfits })) return;
      lastDeleted = { outfit: outfit, position: i };
      renderOutfits();
      showUndo();
    });
    remove.setAttribute('aria-label', 'Delete ' + outfit.name);
    actions.append(edit, remove);
    card.append(board, heading, pieces, actions);
    savedGrid.append(card);
  }
}

// Deletion is reversible. Keep the last deleted look available until navigation.
function showUndo() {
  outfitMessage.replaceChildren();
  const text = document.createElement('span');
  text.textContent = 'Deleted “' + lastDeleted.outfit.name + '”. ';
  const undo = makeButton('Undo delete', function () {
    const outfits = wardrobeState.outfits.slice();
    outfits.splice(lastDeleted.position, 0, lastDeleted.outfit);
    if (!saveWardrobe({ favorites: wardrobeState.favorites, outfits: outfits })) return;
    lastDeleted = null;
    outfitMessage.textContent = 'Outfit restored.';
    renderOutfits();
    document.querySelector('#saved-title').focus();
  });
  outfitMessage.append(text, undo);
  undo.focus();
}
renderOutfits();
