// Shared data helpers. Arrays and objects are saved as JSON (Weeks 11–12).
const storageKey = 'my-wardrobe-final-v1';
let storageProblem = '';
let wardrobeState = loadWardrobe();

function findItem(id) {
  for (let i = 0; i < wardrobeItems.length; i++) {
    if (wardrobeItems[i].id === id) return wardrobeItems[i];
  }
  return null;
}

function findOutfit(id) {
  for (let i = 0; i < wardrobeState.outfits.length; i++) {
    if (wardrobeState.outfits[i].id === id) return wardrobeState.outfits[i];
  }
  return null;
}

// Validate saved data before drawing it. Do not trust image paths from storage.
function validWardrobe(data) {
  if (!data || !Array.isArray(data.favorites) || !Array.isArray(data.outfits)) return false;
  for (let i = 0; i < data.favorites.length; i++) {
    if (!findItem(data.favorites[i])) return false;
  }
  const outfitIds = [];
  for (let i = 0; i < data.outfits.length; i++) {
    const outfit = data.outfits[i];
    if (!outfit || typeof outfit.id !== 'string' || outfitIds.includes(outfit.id)) return false;
    if (typeof outfit.name !== 'string' || !outfit.name.trim() || outfit.name.length > 60) return false;
    if (!Array.isArray(outfit.items) || outfit.items.length < 2 || outfit.items.length > 8) return false;
    const itemIds = [];
    for (let j = 0; j < outfit.items.length; j++) {
      const item = outfit.items[j];
      if (!item || !findItem(item.id) || itemIds.includes(item.id)) return false;
      itemIds.push(item.id);
    }
    outfitIds.push(outfit.id);
  }
  return true;
}

function loadWardrobe() {
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      const saved = JSON.parse(raw);
      if (!validWardrobe(saved)) throw new Error('Invalid saved data');
      return saved;
    }
  } catch (error) {
    storageProblem = 'Saved data could not be read. You can browse, but saving is disabled so existing data is not overwritten. Check your browser storage settings.';
  }
  return { favorites: [], outfits: [] };
}

function showStorageMessage(message) {
  const notice = document.querySelector('#storage-message');
  notice.textContent = message;
  notice.hidden = !message;
}

// Write the proposed next state first. Only change the displayed state on success.
function saveWardrobe(nextState) {
  if (storageProblem) {
    showStorageMessage(storageProblem);
    return false;
  }
  try {
    localStorage.setItem(storageKey, JSON.stringify(nextState));
    wardrobeState = nextState;
    showStorageMessage('');
    return true;
  } catch (error) {
    showStorageMessage('This change was not saved. Your browser storage may be full or unavailable. Your previous saved items are unchanged.');
    return false;
  }
}

function makeButton(text, action) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.addEventListener('click', action);
  return button;
}

function itemImage(item) {
  const image = document.createElement('img');
  image.src = item.src;
  image.alt = item.name;
  image.loading = 'lazy';
  image.className = 'clothing-photo';
  return image;
}

showStorageMessage(storageProblem);
