
const map = L.map("map").setView([54, -2], 5);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "© OpenStreetMap contributors"
}).addTo(map);

// Marker clustering with fallback
const markerCluster = typeof L.markerClusterGroup === "function"
  ? L.markerClusterGroup()
  : L.layerGroup();

map.addLayer(markerCluster);

// Category icons
const categoryIcons = {
  "Castle": "🏰",
  "Town": "🏘️",
  "City": "🏙️",
  "National Park": "⛰️",
  "National Landscape": "🌿",
  "Abbey": "⛪",
  "Aqueduct": "🌉",
  "Viewpoint": "🌄",
  "Church": "⛪",
  "Coast": "🌊",
  "Wildlife": "🦋",
  "Zoo": "🦁",
  "Historic Architecture": "🏛️"
};

// Generate photo paths without leading zeros
places.forEach(place => {
  place.photos = [];

  for (let i = 1; i <= place.count; i++) {
    place.photos.push(`photos/${place.base}-${i}.jpg`);
  }
});

// Automatically populate category filter
const categoryFilter = document.getElementById("categoryFilter");

categoryFilter.innerHTML = '<option value="All">All categories</option>';

const categories = [...new Set(
  places.map(place => place.category)
)].sort();

categories.forEach(category => {
  const option = document.createElement("option");
  option.value = category;
  option.textContent = category;
  categoryFilter.appendChild(option);
});

// Create marker icon
function createIcon(category) {
  const emoji = categoryIcons[category] || "📍";

  return L.divIcon({
    html: `<div class="custom-marker">${emoji}</div>`,
    className: "custom-div-icon",
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });
}

// Create popup
function createPopup(place, index) {
  const galleryId = `gallery-${index}`;

  let galleryHtml = `
    <div class="pswp-gallery" id="${galleryId}">
  `;

  place.photos.forEach((photo, photoIndex) => {
    galleryHtml += `
      <a href="${photo}"
         data-pswp-width="2000"
         data-pswp-height="1333"
         target="_blank"
         rel="noopener">

        ${photoIndex === 0 ? `
          <img
            src="${photo}"
            class="popup-img"
            alt="${place.name}"
            style="width:100%; height:auto;"
          >
        ` : ""}
      </a>
    `;
  });

  galleryHtml += "</div>";

  const websiteHtml = place.website
    ? `
      <p>
        <a href="${place.website}"
           target="_blank"
           rel="noopener">
          Visit website ↗
        </a>
      </p>
    `
    : "";

  return `
    <div class="popup-title">
      ${place.name}
    </div>

    <span class="popup-category">
      ${place.category}
    </span>

    <p class="popup-description">
      ${place.description}
    </p>

    ${websiteHtml}

    ${galleryHtml}

    <span class="popup-help">
      Click photo to open fullscreen gallery
      (${place.photos.length} photos)
    </span>
  `;
}

// Render markers
function renderMarkers() {
  markerCluster.clearLayers();

  const searchText = document
    .getElementById("searchBox")
    .value.toLowerCase().trim();

  const selectedCategory = categoryFilter.value;

  places.forEach((place, index) => {

    const searchableText = [
      place.name,
      place.description,
      place.category
    ].join(" ").toLowerCase();

    const matchesSearch =
      searchableText.includes(searchText);

    const matchesCategory =
      selectedCategory === "All" ||
      place.category === selectedCategory;

    if (matchesSearch && matchesCategory) {

      const marker = L.marker(place.coords, {
        icon: createIcon(place.category)
      });

      marker.bindPopup(
        createPopup(place, index),
        { maxWidth: 380 }
      );

      markerCluster.addLayer(marker);
    }
  });
}

// Search and category controls
document.getElementById("searchBox")
  .addEventListener("input", renderMarkers);

categoryFilter
  .addEventListener("change", renderMarkers);

// Display markers immediately
renderMarkers();

// Load PhotoSwipe independently
// Map and photos remain functional if PhotoSwipe fails
import(
  "https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe-lightbox.esm.js"
)
.then(({ default: PhotoSwipeLightbox }) => {

  const lightbox = new PhotoSwipeLightbox({
    gallery: ".pswp-gallery",
    children: "a",
    pswpModule: () => import(
      "https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.esm.js"
    )
  });

  lightbox.init();

  // Update actual image dimensions for PhotoSwipe
  map.on("popupopen", event => {
    const gallery = event.popup
      .getElement()
      .querySelector(".pswp-gallery");

    if (!gallery) return;

    gallery.querySelectorAll("a").forEach(link => {
      const image = new Image();

      image.onload = () => {
        link.dataset.pswpWidth = image.naturalWidth;
        link.dataset.pswpHeight = image.naturalHeight;
      };

      image.src = link.href;
    });
  });

})
.catch(error => {
  console.warn("PhotoSwipe unavailable:", error);
  console.log("Photos can still be opened directly.");
});

console.log("Photo Map loaded successfully.");
console.log("Locations:", places.length);
