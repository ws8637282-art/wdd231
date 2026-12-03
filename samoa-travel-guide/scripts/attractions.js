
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
        displayAttractions(attractions);
    } catch (error) {
        container.textContent = "Sorry, attractions could not be loaded. Please try again.";
        console.error("Error:", error);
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

        card.innerHTML = `
            <img src="${place.image}" alt="${place.name}" loading="lazy" width="400" height="250">
            <div class="card-content">
                <h3>${place.name}</h3>
                <p><strong>Category:</strong> ${place.category}</p>
                <p><strong>Location:</strong> ${place.location}</p>
                <p>${place.description}</p>
                <button class="details-button" data-id="${place.id}">More Information</button>
            </div>
        `;

        container.appendChild(card);
    });

    container.querySelectorAll(".details-button").forEach((button) => {
        button.addEventListener("click", () => {
            const selected = attractions.find(
                (place) => place.id === Number(button.dataset.id)
            );

            if (selected) {
                openAttractionDialog(selected);
            }
        });
    });
}

filter.addEventListener("change", () => {
    const selectedCategory = filter.value;

    const filtered = selectedCategory === "all"
        ? attractions
        : attractions.filter((place) => place.category === selectedCategory);

    displayAttractions(filtered);
});

loadAttractions();
