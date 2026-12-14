
const places = [
    // LANDMARKS
    {
        id: 1,
        name: "Marina Bay Sands",
        category: "landmarks",
        image: "images/marinabay.jpg",
        description: "One of Singapore's most iconic buildings."
    },
    {
        id: 2,
        name: "Merlion Park",
        category: "landmarks",
        image: "images/merlion.jpg",
        description: "Discover Singapore's famous Merlion statue."
    },
    {
        id: 3,
        name: "Singapore Flyer",
        category: "landmarks",
        image: "images/flyer.jpg",
        description: "Enjoy amazing views of Singapore from above."
    },

    // MUSEUMS
    {
        id: 4,
        name: "National Museum",
        category: "museums",
        image: "cardsimg/museum.webp",
        description: "Explore Singapore's history and heritage."
    },
    {
        id: 5,
        name: "ArtScience Museum",
        category: "museums",
        image: "cardsimg/artscience-img.jpeg",
        description: "Discover the connection between art and science."
    },
    {
        id: 6,
        name: "Asian Civilisations Museum",
        category: "museums",
        image: "cardsimg/asian-img.jpeg",
        description: "Learn about the cultures of Asia."
    },

    // PARKS
    {
        id: 7,
        name: "Gardens by the Bay",
        category: "parks",
        image: "images/gardens.jpg",
        description: "Explore beautiful futuristic gardens."
    },
    {
        id: 8,
        name: "Singapore Botanic Gardens",
        category: "parks",
        image: "cardsimg/botanicg-img.jpeg",
        description: "Enjoy nature in this beautiful garden."
    },
    {
        id: 9,
        name: "Fort Canning Park",
        category: "parks",
        image: "cardsimg/fortcanning-img.webp",
        description: "Discover history surrounded by nature."
    },

    // CULTURE
    {
        id: 10,
        name: "Chinatown",
        category: "culture",
        image: "cardsimg/chinatown-img.avif",
        description: "Explore traditional streets and Chinese culture."
    },
    {
        id: 11,
        name: "Little India",
        category: "culture",
        image: "cardsimg/littleindia-img.jpeg",
        description: "Discover colourful streets and Indian traditions."
    },
    {
        id: 12,
        name: "Kampong Glam",
        category: "culture",
        image: "cardsimg/glam-img.jpeg",
        description: "Experience Malay heritage and architecture."
    },

    // FOOD
    {
        id: 13,
        name: "Maxwell Food Centre",
        category: "food",
        image: "cardsimg/maxwell-img.jpeg",
        description: "Taste traditional Singaporean street food."
    },
    {
        id: 14,
        name: "Lau Pa Sat",
        category: "food",
        image: "cardsimg/lapasat-img.jpg",
        description: "Enjoy delicious local dishes and satay."
    },
    {
        id: 15,
        name: "Newton Food Centre",
        category: "food",
        image: "cardsimg/newton-img.webp",
        description: "Discover seafood and traditional local food."
    },

    // SHOPPING
    {
        id: 16,
        name: "Orchard Road",
        category: "shopping",
        image: "cardsimg/orchard-img.avif",
        description: "Explore Singapore's famous shopping street."
    },
    {
        id: 17,
        name: "Jewel Changi Airport",
        category: "shopping",
        image: "cardsimg/airport-img.webp",
        description: "Discover shops, restaurants and the Rain Vortex."
    },
    {
        id: 18,
        name: "Bugis Street",
        category: "shopping",
        image: "cardsimg/bugis-img.jpg",
        description: "Find souvenirs, fashion and local bargains."
    }
];


// GET SAVED FAVORITES
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];


// CREATE CARD
function createCard(place) {

    const isFavorite = favorites.includes(place.id);

    return `
        <div class="place-card">

            <img src="${place.image}" alt="${place.name}">

            <div class="card-content">

                <h3>${place.name}</h3>

                <p>${place.description}</p>

                <div class="card-actions">

                    <a class="card-link"
                       href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name + " Singapore")}"
                       target="_blank"
                       rel="noopener">
                       Explore
                    </a>

                    <button
                        class="favorite-button ${isFavorite ? "active" : ""}"
                        data-id="${place.id}"
                        aria-label="Add ${place.name} to favorites">
                        ${isFavorite ? "♥" : "♡"}
                    </button>

                </div>
            </div>
        </div>
    `;
}


// DISPLAY ALL CATEGORIES
function displayPlaces() {

    const categories = [
        "landmarks",
        "museums",
        "parks",
        "culture",
        "food",
        "shopping"
    ];

    categories.forEach(category => {

        const container = document.getElementById(category + "-cards");

        if (!container) return;

        const filteredPlaces = places.filter(
            place => place.category === category
        );

        container.innerHTML = filteredPlaces
            .map(place => createCard(place))
            .join("");
    });

    displayFavorites();

     updateFavoritesCount();
}


// DISPLAY FAVORITES
function displayFavorites() {

    const container = document.getElementById("favorites-cards");

    if (!container) return;

    const favoritePlaces = places.filter(
        place => favorites.includes(place.id)
    );

    if (favoritePlaces.length === 0) {
        container.innerHTML = "<p>You haven't saved any favorites yet.</p>";
        return;
    }

    container.innerHTML = favoritePlaces
        .map(place => createCard(place))
        .join("");
}

// UPDATE FAVORITES COUNTER
function updateFavoritesCount() {

    const counter = document.getElementById("favorites-count");

    if (!counter) return;

    counter.textContent = favorites.length;
}


// SEARCH ATTRACTIONS

const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const searchResults = document.getElementById("search-results");

function searchAttractions() {

    const searchTerm = searchInput.value
        .toLowerCase()
        .trim();

    // Clear previous results
    searchResults.innerHTML = "";

    // Empty search
    if (searchTerm === "") {
        searchResults.innerHTML = "";
        return;
    }

    // Filter attractions
    const filteredPlaces = places.filter(place => {

        return (
            place.name.toLowerCase().includes(searchTerm) ||
            place.category.toLowerCase().includes(searchTerm) ||
            place.description.toLowerCase().includes(searchTerm)
        );

    });

    // No results
    if (filteredPlaces.length === 0) {

        searchResults.innerHTML = `
            <p class="search-message">
                No attractions found. Try another search!
            </p>
        `;

        return;
    }

    // Display results
    searchResults.innerHTML = filteredPlaces
        .map(place => createCard(place))
        .join("");
}


// Search while typing
searchInput.addEventListener("input", searchAttractions);


// Search button
searchButton.addEventListener("click", searchAttractions);


// Press Enter to search
searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchAttractions();
    }

});



// ADD OR REMOVE FAVORITES
document.addEventListener("click", function(event) {

    const button = event.target.closest(".favorite-button");

    if (!button) return;

    const id = Number(button.dataset.id);

    if (favorites.includes(id)) {

        favorites = favorites.filter(
            favoriteId => favoriteId !== id
        );

    } else {

        favorites.push(id);

    }

    localStorage.setItem("favorites", JSON.stringify(favorites));

    displayPlaces();
});


// START
displayPlaces();



// CATEGORY BUTTONS
const categoryButtons = document.querySelectorAll(".category-btn");
const categorySections = document.querySelectorAll(".category-section");

categoryButtons.forEach(button => {
    button.addEventListener("click", function(event) {
        event.preventDefault();

        const targetId = this.getAttribute("href").replace("#", "");
        const targetSection = document.getElementById(targetId);

        if (!targetSection) {
            console.log("Categoria não encontrada:", targetId);
            return;
        }

        const alreadyOpen = targetSection.classList.contains("active");

        // Close all categories
        categorySections.forEach(section => {
            section.classList.remove("active");
        });

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Open selected category
        if (!alreadyOpen) {
            targetSection.classList.add("active");
            this.classList.add("active");

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});
