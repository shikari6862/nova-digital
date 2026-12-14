
// MOBILE MENU

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});


// CLOSE MENU AFTER CLICKING A LINK

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});


// CONTACT FORM


// IMPROVED CONTACT FORM


const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const status = document.getElementById("form-status");
    const sendBtn = document.getElementById("send-btn");

    if (!name || !email || !message) {
        status.textContent = "Please fill in all fields.";
        return;
    }

    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";
    status.textContent = "";

    try {

        const response = await fetch(
            "https://formsubmit.co/ajax/nandakavya83@gmail.com",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    message: message,
                    _subject: "New enquiry from Nova Digital"
                })
            }
        );

        const result = await response.json();

        if (response.ok && result.success) {

            status.textContent =
                "Thank you, " + name + "! Your message has been sent.";

            contactForm.reset();

        } else {

            status.textContent =
                "Unable to send your message. Please try again.";

        }

    } catch (error) {

        status.textContent =
            "Connection error. Please try again later.";

    }

    sendBtn.disabled = false;
    sendBtn.textContent = "Send Message";

});


// DARK AND LIGHT MODE

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        themeToggle.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }

});

// REMEMBER USER'S THEME

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
}

// SCROLL TO TOP

const scrollTopBtn = document.getElementById("scroll-top");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }

});

scrollTopBtn.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// SCROLL REVEAL

const revealElements = document.querySelectorAll(
    ".services, .portfolio, .stats, .about, .testimonials, .contact"
);

const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {

    element.classList.add("reveal");
    revealObserver.observe(element);

});

// PORTFOLIO FILTER FUNCTIONALITY

const filterButtons = document.querySelectorAll(".filter-btn");

const portfolioCards = document.querySelectorAll(".portfolio-card");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedFilter = button.dataset.filter;

        // Update active button

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Filter portfolio cards

        portfolioCards.forEach(function(card) {

            const category = card.dataset.category;

            if (selectedFilter === "all" ||
                category === selectedFilter) {

                card.classList.remove("hide");

            } else {

                card.classList.add("hide");

            }

        });

    });

});
// PROJECT DETAILS MODAL

const projectModal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");

const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalTechnologies = document.getElementById("modal-technologies");
const modalFeatures = document.getElementById("modal-features");

const projectDetails = {

    shopify: {
        title: "E-Commerce Website",
        description: "A modern online shopping website concept designed to provide customers with a clean and simple shopping experience.",
        technologies: ["HTML", "CSS", "JavaScript"],
        features: [
            "Modern shopping interface",
            "Product display layout",
            "Responsive website design"
        ]
    },

    restaurant: {
        title: "Restaurant Branding",
        description: "A creative restaurant website and branding concept designed to present a restaurant's identity and menu attractively.",
        technologies: ["HTML", "CSS", "JavaScript"],
        features: [
            "Restaurant-inspired visual identity",
            "Attractive food presentation",
            "Responsive layout"
        ]
    },

    business: {
        title: "Business Landing Page",
        description: "A professional landing page concept designed to introduce a business, highlight its services and encourage customer enquiries.",
        technologies: ["HTML", "CSS", "JavaScript"],
        features: [
            "Professional hero section",
            "Services presentation",
            "Contact call-to-action"
        ]
    }

};

// Open project popup

document.querySelectorAll(".portfolio-card").forEach(card => {

    card.addEventListener("click", () => {

        const project = card.dataset.project;
        const details = projectDetails[project];

        if (!details) return;

        modalTitle.textContent = details.title;
        modalDescription.textContent = details.description;

        modalTechnologies.innerHTML = "";

        details.technologies.forEach(technology => {
            const tag = document.createElement("span");
            tag.textContent = technology;
            modalTechnologies.appendChild(tag);
        });

        modalFeatures.innerHTML = "";

        details.features.forEach(feature => {
            const item = document.createElement("li");
            item.textContent = feature;
            modalFeatures.appendChild(item);
        });

        projectModal.classList.add("active");

    });

});

// Close popup

modalClose.addEventListener("click", () => {
    projectModal.classList.remove("active");
});

// Close when clicking outside popup

projectModal.addEventListener("click", event => {

    if (event.target === projectModal) {
        projectModal.classList.remove("active");
    }

});

// Close with Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        projectModal.classList.remove("active");
    }

});