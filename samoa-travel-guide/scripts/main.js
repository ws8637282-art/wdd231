
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("show");
        menuButton.setAttribute("aria-expanded", isOpen);
    });
}

const year = document.querySelector("#year");

if (year) {
    year.textContent = new Date().getFullYear();
}

const visitorForm = document.querySelector("#visitor-form");
const visitorName = document.querySelector("#visitor-name");
const welcomeMessage = document.querySelector("#welcome-message");

if (visitorForm && visitorName && welcomeMessage) {
    const savedName = localStorage.getItem("visitorName");

    if (savedName) {
        welcomeMessage.textContent = `Welcome back, ${savedName}!`;
        visitorName.value = savedName;
    }

    visitorForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = visitorName.value.trim();

        if (name) {
            localStorage.setItem("visitorName", name);
            welcomeMessage.textContent = `Thank you, ${name}! Your name has been saved.`;
        }
    });
}
