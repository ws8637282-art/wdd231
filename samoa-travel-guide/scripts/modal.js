
const dialog = document.querySelector("#attraction-dialog");
const dialogContent = document.querySelector("#dialog-content");
const closeButton = document.querySelector("#close-dialog");

export function openAttractionDialog(place) {
    if (!dialog || !dialogContent) {
        return;
    }

    dialogContent.innerHTML = `
        <h2>${place.name}</h2>
        <p><strong>Category:</strong> ${place.category}</p>
        <p><strong>Location:</strong> ${place.location}</p>
        <p>${place.description}</p>
    `;

    dialog.showModal();
}

if (closeButton && dialog) {
    closeButton.addEventListener("click", () => {
        dialog.close();
    });

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
}
