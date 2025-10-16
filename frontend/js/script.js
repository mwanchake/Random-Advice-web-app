const adviceText = document.getElementById('advice');
const newAdviceBtn = document.getElementById('new-advice');
const saveFavoriteBtn = document.getElementById('save-favorite');
const spinner = document.getElementById('spinner');
const favoritesList = document.getElementById('favorites-list');
const shareWhatsApp = document.getElementById('share-whatsapp');
const shareTwitter = document.getElementById('share-twitter');

let currentAdvice = "";
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

// Display favorites on load
displayFavorites();

// Fetch random advice (uses body.loading to show spinner)
async function getAdvice() {
  document.body.classList.add('loading');
  adviceText.textContent = "";
  try {
    const response = await fetch('https://api.adviceslip.com/advice', { cache: "no-store" });
    const data = await response.json();
    currentAdvice = data.slip.advice;
    adviceText.textContent = `"${currentAdvice}"`;
    updateShareLinks(currentAdvice);
    changeBackground();
    // enable save button if disabled
    saveFavoriteBtn.disabled = false;
  } catch (error) {
    adviceText.textContent = "Oops! Could not load advice 😢";
  } finally {
    document.body.classList.remove('loading');
  }
}

// Change background color
function changeBackground() {
  const colors = [
    "linear-gradient(135deg, #89f7fe, #66a6ff)",
    "linear-gradient(135deg, #ff9a9e, #fad0c4)",
    "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
    "linear-gradient(135deg, #fddb92, #d1fdff)",
    "linear-gradient(135deg, #fbc2eb, #a6c1ee)"
  ];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.background = randomColor;
}

// Save current advice
function saveFavorite() {
  if (currentAdvice && !favorites.includes(currentAdvice)) {
    favorites.unshift(currentAdvice); // newest first
    if (favorites.length > 20) favorites.pop(); // limit storage
    localStorage.setItem("favorites", JSON.stringify(favorites));
    displayFavorites();
    saveFavoriteBtn.setAttribute('aria-pressed', 'true');
    setTimeout(() => saveFavoriteBtn.setAttribute('aria-pressed', 'false'), 800);
  }
}

// Display all favorites
function displayFavorites() {
  favoritesList.innerHTML = "";
  favorites.forEach((advice, index) => {
    const li = document.createElement("li");
    li.textContent = advice;
    const delBtn = document.createElement("button");
    delBtn.textContent = "🗑";
    delBtn.title = "Remove favorite";
    delBtn.onclick = () => removeFavorite(index);
    li.appendChild(delBtn);
    favoritesList.appendChild(li);
  });
}

// Remove a favorite
function removeFavorite(index) {
  favorites.splice(index, 1);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  displayFavorites();
}

// Update share links
function updateShareLinks(advice) {
  const text = encodeURIComponent(`${advice} — via Random Advice`);
  shareWhatsApp.href = `https://wa.me/?text=${text}`;
  shareTwitter.href = `https://twitter.com/intent/tweet?text=${text}`;
}

// Event listeners
newAdviceBtn.addEventListener('click', getAdvice);
saveFavoriteBtn.addEventListener('click', saveFavorite);

// Load one advice initially
getAdvice();
