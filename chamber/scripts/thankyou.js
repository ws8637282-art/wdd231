
// Get the submitted form information from the URL
const params = new URLSearchParams(window.location.search);

// Display submitted information
const fields = [
    "firstName",
    "lastName",
    "email",
    "phone",
    "businessName"
];

fields.forEach((field) => {
    const element = document.getElementById(field);

    if (element) {
        element.textContent = params.get(field) || "Not provided";
    }
});

// Display and format the submission timestamp
const timestampElement = document.getElementById("timestamp");
const timestampValue = params.get("timestamp");

if (timestampElement && timestampValue) {
    const date = new Date(timestampValue);

    timestampElement.textContent = isNaN(date.getTime())
        ? "Not available"
        : date.toLocaleString();
} else if (timestampElement) {
    timestampElement.textContent = "Not available";
}

// Display current year
const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
