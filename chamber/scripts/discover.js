
import { discoverPlaces } from "../data/discover.mjs";

const gallery = document.querySelector("#discover-gallery");
const message = document.querySelector("#visit-message");

/* DISPLAY DISCOVER PLACES */

function displayPlaces() {
    if (!gallery || !Array.isArray(discoverPlaces)) {
        console.error("Discover gallery or places data not found.");
        return;
    }

    gallery.innerHTML = "";

    discoverPlaces.forEach((place, index) => {
        const card = document.createElement("article");
        card.classList.add("discover-card", `card${index + 1}`);

        const heading = document.createElement("h2");
        heading.textContent = place.name;

        const figure = document.createElement("figure");

        const image = document.createElement("img");
        image.src = place.image;
        image.alt = place.alt;
        image.width = 300;
        image.height = 200;
        image.loading = "lazy";

        figure.appendChild(image);

        const address = document.createElement("address");
        address.textContent = place.address;

        const description = document.createElement("p");
        description.textContent = place.description;

        const button = document.createElement("button");
        button.textContent = "Learn More";
        button.classList.add("learn-more");
        button.type = "button";
        button.setAttribute(
            "aria-label",
            `Learn more about ${place.name}`
        );

        button.addEventListener("click", () => {
            alert(
                `${place.name}\n${place.address}\n\n${place.description}`
            );
        });

        card.append(
            heading,
            figure,
            address,
            description,
            button
        );

        gallery.appendChild(card);
    });
}

/* DISPLAY VISITOR MESSAGE */

function displayVisitMessage() {
    if (!message) return;

    const now = Date.now();
    const previousVisit = localStorage.getItem("lastVisit");

    if (!previousVisit) {
        message.textContent =
            "Welcome! Let us know if you have any questions.";
    } else {
        const difference = now - Number(previousVisit);
        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        if (!Number.isFinite(days) || days < 0) {
            message.textContent =
                "Welcome! Let us know if you have any questions.";
        } else if (days < 1) {
            message.textContent = "Back so soon! Awesome!";
        } else {
            const dayWord = days === 1 ? "day" : "days";

            message.textContent =
                `You last visited ${days} ${dayWord} ago.`;
        }
    }

    localStorage.setItem("lastVisit", now);
}

/* FOOTER INFORMATION */

function displayFooterInfo() {
    const year = document.querySelector("#current-year");
    const modified = document.querySelector("#last-modified");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    if (modified) {
        modified.textContent = document.lastModified;
    }
}

/* RUN FUNCTIONS */

displayPlaces();
displayVisitMessage();
displayFooterInfo();
