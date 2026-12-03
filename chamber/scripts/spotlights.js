
const spotlightContainer = document.querySelector("#spotlights");

async function getSpotlights() {
    try {
        if (!spotlightContainer) {
            throw new Error("Spotlights container not found.");
        }

        const response = await fetch("data/members.json");

        if (!response.ok) {
            throw new Error("Unable to load member information.");
        }

        const data = await response.json();

        // Support an array or an object containing members.
        const members = Array.isArray(data) ? data : data.members;

        if (!Array.isArray(members)) {
            throw new Error("Invalid members JSON format.");
        }

        // Select Gold and Silver members only.
        const eligibleMembers = members.filter(member => {
            const level = String(member.membershipLevel).toLowerCase();

            return level === "gold" ||
                   level === "silver" ||
                   level === "2" ||
                   level === "3";
        });

        if (eligibleMembers.length === 0) {
            spotlightContainer.textContent =
                "No Gold or Silver members are available.";
            return;
        }

        // Randomly shuffle members.
        const shuffledMembers = [...eligibleMembers];

        for (let i = shuffledMembers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [shuffledMembers[i], shuffledMembers[j]] =
                [shuffledMembers[j], shuffledMembers[i]];
        }

        // Display two or three members.
        const numberToDisplay = Math.min(
            shuffledMembers.length,
            Math.random() < 0.5 ? 2 : 3
        );

        const selectedMembers = shuffledMembers.slice(
            0,
            numberToDisplay
        );

        spotlightContainer.innerHTML = "";

        selectedMembers.forEach(member => {
            const card = document.createElement("article");
            card.classList.add("spotlight-card");

            const name = document.createElement("h3");
            name.textContent = member.name;

            const logo = document.createElement("img");
            logo.src = member.image;
            logo.alt = `${member.name} logo`;
            logo.loading = "lazy";

            logo.onerror = () => {
                logo.alt = "Company logo unavailable";
            };

            const phone = document.createElement("p");
            phone.textContent = `Phone: ${member.phone}`;

            const address = document.createElement("p");
            address.textContent = `Address: ${member.address}`;

            const website = document.createElement("a");

            let websiteURL = member.website || "#";

            if (websiteURL !== "#" &&
                !/^https?:\/\//i.test(websiteURL)) {
                websiteURL = `https://${websiteURL}`;
            }

            website.href = websiteURL;
            website.textContent = "Visit Website";

            if (websiteURL !== "#") {
                website.target = "_blank";
                website.rel = "noopener noreferrer";
            }

            const membership = document.createElement("p");
            membership.classList.add("membership");

            const level = String(member.membershipLevel).toLowerCase();

            membership.textContent =
                level === "gold" || level === "3"
                    ? "Gold Member"
                    : "Silver Member";

            card.append(
                logo,
                name,
                phone,
                address,
                website,
                membership
            );

            spotlightContainer.appendChild(card);
        });

    } catch (error) {
        if (spotlightContainer) {
            spotlightContainer.textContent =
                "Business spotlights are currently unavailable.";
        }

        console.error("Spotlight Error:", error);
    }
}

getSpotlights();
