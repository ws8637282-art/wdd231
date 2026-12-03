
const spotlightContainer = document.querySelector("#spotlights");

async function getSpotlights() {
    try {
        if (!spotlightContainer) {
            console.error("Spotlights container not found.");
            return;
        }

        const response = await fetch("data/members.json");

        if (!response.ok) {
            throw new Error("Unable to load member information.");
        }

        const data = await response.json();

        // Get members from the JSON file.
        const members = Array.isArray(data) ? data : data.members;

        if (!Array.isArray(members)) {
            throw new Error("Invalid members JSON format.");
        }

        // Select Gold and Silver members.
        const eligibleMembers = members.filter(member => {
            const level = String(member.membershipLevel).toLowerCase();

            return (
                level === "gold" ||
                level === "silver" ||
                level === "2" ||
                level === "3"
            );
        });

        if (eligibleMembers.length === 0) {
            spotlightContainer.textContent =
                "No Gold or Silver members are available.";
            return;
        }

        // Shuffle members randomly.
        const shuffledMembers = [...eligibleMembers];

        for (let i = shuffledMembers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [shuffledMembers[i], shuffledMembers[j]] =
                [shuffledMembers[j], shuffledMembers[i]];
        }

        // Select two or three members.
        const numberToDisplay = Math.min(
            shuffledMembers.length,
            Math.random() < 0.5 ? 2 : 3
        );

        const selectedMembers = shuffledMembers.slice(
            0,
            numberToDisplay
        );

        // Clear loading message.
        spotlightContainer.innerHTML = "";

        // Create business cards.
        selectedMembers.forEach(member => {
            const card = document.createElement("article");
            card.classList.add("spotlight-card");

            const name = document.createElement("h3");
            name.textContent = member.name || "Business Name";

            const logo = document.createElement("img");
            logo.src = member.image || "images/logo.svg";
            logo.alt = `${member.name || "Business"} logo`;
            logo.loading = "lazy";

            logo.onerror = () => {
                logo.src = "images/logo.svg";
                logo.alt = "Chamber of Commerce logo";
                logo.onerror = null;
            };

            const phone = document.createElement("p");
            phone.textContent = `Phone: ${member.phone || "Not available"}`;

            const address = document.createElement("p");
            address.textContent = `Address: ${member.address || "Not available"}`;

            const website = document.createElement("a");

            let websiteURL = member.website || "";

            if (websiteURL && !/^https?:\/\//i.test(websiteURL)) {
                websiteURL = `https://${websiteURL}`;
            }

            if (websiteURL) {
                website.href = websiteURL;
                website.target = "_blank";
                website.rel = "noopener noreferrer";
            } else {
                website.textContent = "Website unavailable";
            }

            if (websiteURL) {
                website.textContent = "Visit Website";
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
        console.error("Spotlight Error:", error);

        if (spotlightContainer) {
            spotlightContainer.textContent =
                "Business spotlights are currently unavailable.";
        }
    }
}

getSpotlights();
