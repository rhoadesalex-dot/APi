console.log("script.js loaded");

const endpoint =
  "https://api.giphy.com/v1/gifs/search?api_key=jI7uS0h9VkpgpaxheLiZHxWJzTYDSpTj&q=happy&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips";

let images = [];

async function getGifs() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const json = await response.json();
    images = json.data.map((gif) => gif.images.original.url);

    console.log(images);
  }
}