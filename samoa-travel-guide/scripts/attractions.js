
import { openAttractionDialog } from "./modal.js";

const container = document.querySelector("#attractions-container");
const filter = document.querySelector("#category-filter");
const resultCount = document.querySelector("#result-count");

let attractions = [];

async function loadAttractions() {
    try {
        const response = await fetch("data/attractions.json");

        if (!response.ok) {
            throw new Error("Could not load attractions.");
        }

        attractions = await response.json();

        if (!Array.isArray(attractions)) {
            throw new Error("Attractions data is not valid.");
        }

        displayAttractions(attractions);

    } catch (error) {
        container.textContent =
            "Sorry, attractions could not be loaded. Please try again.";

        resultCount.textContent = "Unable to load attractions.";

        console.error("Error loading attractions:", error);
    }
}

function displayAttractions(items) {
    container.innerHTML = "";

    resultCount.textContent = `${items.length} attractions found.`;

    if (items.length === 0) {
        container.textContent = "No attractions found.";
        return;
    }

    items.forEach((place) => {
        const card = document.createElement("article");
        card.classList.add("attraction-card");

        // Create attraction image
        const image = document.createElement("img");
        image.src = place.image;
        image.alt = place.name;
        image.loading = "lazy";
        image.width = 400;
        image.height = 250;

        // Show an error if an image cannot load
        image.addEventListener("error", () => {
            image.alt = `${place.name} image unavailable`;
        });

        // Create card content
        const content = document.createElement("div");
        content.classList.add("card-content");

        const heading = document.createElement("h3");
        heading.textContent = place.name;

        const category = document.createElement("p");
        category.textContent = `Category: ${place.category}`;

        const location = document.createElement("p");
        location.textContent = `Location: ${place.location}`;

        const description = document.createElement("p");
        description.textContent = place.description;

        // Create details button
        const button = document.createElement("button");
        button.classList.add("details-button");
        button.type = "button";
        button.textContent = "More Information";

        button.addEventListener("click", () => {
            openAttractionDialog(place);
        });

        // Add everything to the card
        content.append(
            heading,
            category,
            location,
            description,
            button
        );

        card.append(image, content);

        container.appendChild(card);
    });
}

// Filter attractions by category
filter.addEventListener("change", () => {
    const selectedCategory = filter.value;

    const filtered = selectedCategory === "all"
        ? attractions
        : attractions.filter(
            (place) => place.category === selectedCategory
        );

    displayAttractions(filtered);
});

// Load attraction data
loadAttractions();
