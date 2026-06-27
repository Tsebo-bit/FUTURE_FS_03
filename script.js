const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");
const fadeElements = document.querySelectorAll(".fade-in");
const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");


menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "Light Mode";
    } else {
        themeToggle.textContent = "Dark Mode";
    }
});


window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const selectedFilter = button.getAttribute("data-filter");

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });
        button.classList.add("active");

        portfolioItems.forEach(function (item) {
            const itemCategory = item.getAttribute("data-category");

            if (selectedFilter === "all" || selectedFilter === itemCategory) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }
        });
    });
});

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

fadeElements.forEach(function (element) {
    observer.observe(element);
});


function showError(inputId, message) {
    const input = document.getElementById(inputId);
    const error = input.parentElement.querySelector(".error-message");
    error.textContent = message;
}


function clearErrors() {
    const errors = document.querySelectorAll(".error-message");

    errors.forEach(function (error) {
        error.textContent = "";
    });

    successMessage.textContent = "";
}


contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let formIsValid = true;

    if (name === "") {
        showError("name", "Please enter your name.");
        formIsValid = false;
    }

    if (phone === "") {
        showError("phone", "Please enter your phone number.");
        formIsValid = false;
    }

    if (email === "") {
        showError("email", "Please enter your email address.");
        formIsValid = false;
    } else if (!emailPattern.test(email)) {
        showError("email", "Please enter a valid email address.");
        formIsValid = false;
    }

    if (service === "") {
        showError("service", "Please select a service.");
        formIsValid = false;
    }

    if (date === "") {
        showError("date", "Please choose a preferred date.");
        formIsValid = false;
    }

    if (message === "") {
        showError("message", "Please write a short message.");
        formIsValid = false;
    }

    if (formIsValid) {
        successMessage.textContent = "Thank you. Your message is ready to be sent.";
        contactForm.reset();
    }
});
