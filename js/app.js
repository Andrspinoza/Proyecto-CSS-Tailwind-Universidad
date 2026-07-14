const menuButton = document.getElementById("menu-button");
const mobileMenu = document.getElementById("mobile-menu");
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");
const currentYear = document.getElementById("current-year");

function closeMobileMenu() {
    mobileMenu.classList.add("hidden");
    menuButton.setAttribute("aria-expanded", "false");
}

if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", function () {
        const menuIsHidden = mobileMenu.classList.contains("hidden");

        mobileMenu.classList.toggle("hidden");
        menuButton.setAttribute("aria-expanded", String(menuIsHidden));
    });

    document.querySelectorAll("#mobile-menu a").forEach(function (link) {
        link.addEventListener("click", closeMobileMenu);
    });
}

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        formMessage.classList.remove("hidden");
        contactForm.reset();
    });
}

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
