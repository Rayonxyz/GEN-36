const FAVORITES_KEY = "quote-machine-favorites";

const adviceText = document.querySelector("#advice-text");
const statusMessage = document.querySelector("#status");
const getAdviceButton = document.querySelector("#get-advice");
const saveAdviceButton = document.querySelector("#save-advice");
const favoritesList = document.querySelector("#favorites-list");
const favoritesCount = document.querySelector("#favorites-count");

let currentAdvice = null;
let favorites = loadFavorites();

async function getJson(url) {
  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");

    return Array.isArray(saved)
      ? saved.filter(
          (item) =>
            item &&
            item.id != null &&
            typeof item.advice === "string"
        )
      : [];
  } catch (error) {
    console.error("Could not load saved favourites:", error);
    return [];
  }
}

// Updates the favourites data, saves it, and redraws the list and count.
function updateFavorites(nextFavorites) {
  favorites = nextFavorites;

  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch (error) {
    console.error("Could not save favourites:", error);
    statusMessage.textContent = "Could not save favourites in this browser.";
  }

  renderFavorites();
}

function renderFavorites() {
  favoritesCount.textContent =
    `${favorites.length} ${favorites.length === 1 ? "saved favourite" : "saved favourites"}`;

  if (favorites.length === 0) {
    favoritesList.innerHTML =
      '<li class="rounded-xl bg-slate-50 px-4 py-5 text-center text-sm text-slate-500">Your saved advice will appear here.</li>';
    return;
  }

  favoritesList.innerHTML = favorites
    .map(
      (favorite) => `
        <li data-id="${encodeURIComponent(String(favorite.id))}" class="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-4">
          <p class="flex-1 leading-7 text-slate-700"></p>
          <button type="button" data-action="remove" class="shrink-0 rounded-lg px-2 py-1 text-sm font-semibold text-slate-500 transition hover:bg-rose-50 hover:text-rose-700" aria-label="Remove favourite">Remove</button>
        </li>
      `
    )
    .join("");

  favoritesList.querySelectorAll("li").forEach((item, index) => {
    item.querySelector("p").textContent = favorites[index].advice;
  });
}

async function fetchAdvice() {
  getAdviceButton.disabled = true;
  saveAdviceButton.disabled = true;
  statusMessage.textContent = "Loading advice…";

  try {
    const data = await getJson("https://api.adviceslip.com/advice");

    if (!data.slip || !data.slip.advice || data.slip.id == null) {
      throw new Error("The advice response was incomplete.");
    }

    currentAdvice = {
      id: data.slip.id,
      advice: data.slip.advice,
    };

    adviceText.textContent = currentAdvice.advice;
    statusMessage.textContent = "Here’s your advice.";
    updateSaveButton();
  } catch (error) {
    console.error("Could not fetch advice:", error);
    currentAdvice = null;
    adviceText.textContent =
      "We couldn’t load advice right now. Please try again.";
    statusMessage.textContent =
      "There was a problem connecting to the advice service.";
  } finally {
    getAdviceButton.disabled = false;
  }
}

function updateSaveButton() {
  const alreadySaved =
    currentAdvice &&
    favorites.some(
      (favorite) => String(favorite.id) === String(currentAdvice.id)
    );

  saveAdviceButton.disabled = !currentAdvice || alreadySaved;
  saveAdviceButton.textContent = alreadySaved
    ? "Already saved"
    : "Save favourite";
}

getAdviceButton.addEventListener("click", fetchAdvice);

saveAdviceButton.addEventListener("click", () => {
  if (!currentAdvice) return;

  const duplicate = favorites.some(
    (favorite) => String(favorite.id) === String(currentAdvice.id)
  );

  if (duplicate) {
    updateSaveButton();
    return;
  }

  updateFavorites([...favorites, currentAdvice]);
  statusMessage.textContent = "Advice saved to your favourites.";
  updateSaveButton();
});

favoritesList.addEventListener("click", (event) => {
  const removeButton = event.target.closest('[data-action="remove"]');
  if (!removeButton) return;

  const favoriteId = decodeURIComponent(
    removeButton.closest("li").dataset.id
  );

  updateFavorites(
    favorites.filter((favorite) => String(favorite.id) !== favoriteId)
  );

  updateSaveButton();
  statusMessage.textContent = "Favourite removed.";
});

renderFavorites();