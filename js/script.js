
// ==========================================
// DARK / LIGHT THEME
// ==========================================

const themeToggle = document.getElementById("themeToggle");
const body = document.body;

function applyTheme(theme) {

    if (theme === "dark") {
        body.classList.add("dark-theme");
    } else {
        body.classList.remove("dark-theme");
    }

    if (themeToggle) {

        const icon = themeToggle.querySelector("i");
        const text = themeToggle.querySelector("span");

        if (theme === "dark") {

            icon.className = "fas fa-sun";
            text.textContent = "Light Mode";

            themeToggle.setAttribute(
                "aria-label",
                "Switch to light theme"
            );

        } else {

            icon.className = "fas fa-moon";
            text.textContent = "Dark Mode";

            themeToggle.setAttribute(
                "aria-label",
                "Switch to dark theme"
            );
        }
    }
}


// Load saved theme
const savedTheme = localStorage.getItem("novaTheme") || "light";

applyTheme(savedTheme);


// Theme toggle button
if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        const isDark = body.classList.contains("dark-theme");

        const newTheme = isDark ? "light" : "dark";

        applyTheme(newTheme);

        localStorage.setItem("novaTheme", newTheme);

    });
}


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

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


    // Close menu using Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeNavigationMenu();
        }

    });


    // Close menu when switching to desktop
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
// FOOTER YEAR
// ==========================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ==========================================
// CONTACT FORM VALIDATION
// ==========================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    const formMessage = document.getElementById("formMessage");


    function showFieldError(input, errorId, errorText) {

        const errorElement = document.getElementById(errorId);

        input.classList.add("input-error");
        input.setAttribute("aria-invalid", "true");

        errorElement.textContent = errorText;
    }


    function clearFieldError(input, errorId) {

        const errorElement = document.getElementById(errorId);

        input.classList.remove("input-error");
        input.removeAttribute("aria-invalid");

        errorElement.textContent = "";
    }


    // Validate name
    function validateName() {

        const name = nameInput.value.trim();

        if (name.length < 2) {

            showFieldError(
                nameInput,
                "nameError",
                "Please enter at least 2 characters."
            );

            return false;
        }

        if (!/^[\p{L}\p{M} .'-]+$/u.test(name)) {

            showFieldError(
                nameInput,
                "nameError",
                "Please enter a valid name."
            );

            return false;
        }

        clearFieldError(nameInput, "nameError");

        return true;
    }


    // Validate email
    function validateEmail() {

        const email = emailInput.value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            showFieldError(
                emailInput,
                "emailError",
                "Please enter a valid email address."
            );

            return false;
        }

        clearFieldError(emailInput, "emailError");

        return true;
    }


    // Validate subject
    function validateSubject() {

        const subject = subjectInput.value.trim();

        if (subject.length < 3) {

            showFieldError(
                subjectInput,
                "subjectError",
                "Subject must contain at least 3 characters."
            );

            return false;
        }

        clearFieldError(subjectInput, "subjectError");

        return true;
    }


    // Validate message
    function validateMessage() {

        const message = messageInput.value.trim();

        if (message.length < 10) {

            showFieldError(
                messageInput,
                "messageError",
                "Message must contain at least 10 characters."
            );

            return false;
        }

        clearFieldError(messageInput, "messageError");

        return true;
    }


    // Clear errors while typing
    nameInput.addEventListener("input", function () {

        if (nameInput.value.trim().length >= 2) {
            clearFieldError(nameInput, "nameError");
        }

    });


    emailInput.addEventListener("input", function () {

        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
            clearFieldError(emailInput, "emailError");
        }

    });


    subjectInput.addEventListener("input", function () {

        if (subjectInput.value.trim().length >= 3) {
            clearFieldError(subjectInput, "subjectError");
        }

    });


    messageInput.addEventListener("input", function () {

        if (messageInput.value.trim().length >= 10) {
            clearFieldError(messageInput, "messageError");
        }

    });


    // Submit form
    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        formMessage.textContent = "";
        formMessage.className = "form-message";

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isSubjectValid = validateSubject();
        const isMessageValid = validateMessage();

        if (
            !isNameValid ||
            !isEmailValid ||
            !isSubjectValid ||
            !isMessageValid
        ) {

            formMessage.textContent =
                "Please correct the highlighted fields.";

            formMessage.classList.add("error-message");

            const firstInvalidField = contactForm.querySelector(
                ".input-error"
            );

            if (firstInvalidField) {
                firstInvalidField.focus();
            }

            return;
        }


        formMessage.textContent =
            "Your details have been validated successfully! A backend is required to send your message.";

        formMessage.classList.add("success-message");

        contactForm.reset();

    });

}
