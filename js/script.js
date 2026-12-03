
// ==========================================
// Mobile Navigation
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    // Open and close navigation menu
    menuToggle.addEventListener("click", function () {

        const isMenuOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isMenuOpen);

        menuToggle.setAttribute(
            "aria-label",
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
        );

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars", !isMenuOpen);
            icon.classList.toggle("fa-xmark", isMenuOpen);
        }
    });

    // Close menu after clicking a navigation link
    const navigationLinks = navLinks.querySelectorAll("a");

    navigationLinks.forEach(link => {
        link.addEventListener("click", function () {
            closeNavigationMenu();
        });
    });

    // Close menu using Escape key
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeNavigationMenu();
        }
    });

    // Close menu when switching to desktop screen size
    window.addEventListener("resize", function () {
        if (window.innerWidth > 800) {
            closeNavigationMenu();
        }
    });

    function closeNavigationMenu() {
        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    }
}

// ==========================================
// Automatically Update Footer Year
// ==========================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// ==========================================
// Contact Form Validation
// ==========================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (!name || !email || !subject || !message) {
            formMessage.textContent = "Please fill in all fields.";
            return;
        }

        formMessage.textContent =
            "Your form has been validated successfully. Connect a backend to send your message.";

        contactForm.reset();
    });
}