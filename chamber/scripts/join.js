
// Set the timestamp when the page loads
const timestampField = document.querySelector("#timestamp");

if (timestampField) {
    timestampField.value = new Date().toISOString();
}

// Set the current year
const yearElement = document.querySelector("#currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Close membership modals
document.querySelectorAll(".close-modal").forEach((button) => {
    button.addEventListener("click", () => {
        button.closest("dialog").close();
    });
});

// Close modal when clicking outside its content
document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
});
