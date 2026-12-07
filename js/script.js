console.log("script.js loaded");

const API_KEY = "jI7uS0h9VkpgpaxheLiZHxWJzTYDSpTj";
const gifContainer = document.querySelector("#gif-container");
const searchInput = document.querySelector("#search-input");
const fetchButton = document.querySelector("#fetch-gif-btn");

function buildUrl(query) {
  const params = new URLSearchParams({
    api_key: API_KEY,
    q: query,
    limit: 25,
    offset: 0,
    rating: "g",
    lang: "en",
    bundle: "messaging_non_clips",
  });
  return `https://api.giphy.com/v1/gifs/search?${params}`;
}

async function getGifs(query = "happy") {
  try {
    const response = await fetch(buildUrl(query));
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const json = await response.json();
    return json.data.map((gif) => gif.images.original.url);
  } catch (error) {
    console.error("Failed to fetch GIFs:", error);
    return [];
  }
}

function renderGifs(images) {
  gifContainer.innerHTML = "";
  for (const url of images) {
    const img = document.createElement("img");
    img.src = url;
    img.className = "col-3 mb-3";
    img.alt = "GIF";
    gifContainer.appendChild(img);
  }
}

async function search() {
  const query = searchInput.value.trim() || "happy";
  const images = await getGifs(query);
  console.log(images);
  renderGifs(images);
}


search();


fetchButton.addEventListener("click", search);


searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") search();
});