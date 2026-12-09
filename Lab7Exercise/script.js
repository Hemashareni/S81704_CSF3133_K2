
// ===================================
// 1. AUTOMATIC IMAGE SLIDESHOW
// ===================================

let slideIndex = 0;
let slideshowTimer;

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlides(index) {

    if (slides.length === 0) return;

    slideIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === slideIndex);

        if (dots[i]) {
            dots[i].classList.toggle("active", i === slideIndex);
        }
    });
}

function startSlideshow() {

    clearInterval(slideshowTimer);

    if (slides.length === 0) return;

    showSlides(slideIndex);

    slideshowTimer = setInterval(() => {
        showSlides(slideIndex + 1);
    }, 3800);
}

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {
        showSlides(index);
        startSlideshow();
    });

});


// ===================================
// 2. PROGRESS BAR ANIMATION
// ===================================

function animateProgressBars() {

    const fills = document.querySelectorAll(".progress-fill");

    fills.forEach(fill => {

        const target = Number(fill.dataset.target) || 0;

        fill.style.width = "0%";

        requestAnimationFrame(() => {

            requestAnimationFrame(() => {
                fill.style.width = target + "%";
            });

        });

    });

}

const replayButton = document.getElementById("replay-progress-btn");

if (replayButton) {
    replayButton.addEventListener("click", animateProgressBars);
}


// ===================================
// 3. COLLAPSIBLE FAQ
// ===================================

const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach(button => {

    button.addEventListener("click", () => {

        const answer = button.nextElementSibling;

        const isOpen =
            button.getAttribute("aria-expanded") === "true";

        button.setAttribute("aria-expanded", String(!isOpen));

        button.querySelector("span").textContent =
            isOpen ? "+" : "−";

        if (isOpen) {

            answer.style.maxHeight = null;

        } else {

            answer.style.maxHeight =
                answer.scrollHeight + "px";

        }

    });

});


// ===================================
// 4. SIGN-UP FORM VALIDATION
// ===================================

const signupForm = document.getElementById("signup-form");

if (signupForm) {

    signupForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("full-name").value.trim();

        const email = document.getElementById("email").value.trim();

        const interest = document.getElementById("interest").value;

        const feedback = document.getElementById("form-message");

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name || !email) {

            feedback.style.color = "#f87171";

            feedback.textContent =
                "Please enter your name and email address.";

            return;

        }

        if (!emailPattern.test(email)) {

            feedback.style.color = "#f87171";

            feedback.textContent =
                "Please enter a valid email address.";

            return;

        }

        feedback.style.color = "#ff9b70";

        feedback.textContent =
            `Welcome, ${name}! You selected ${interest}.`;

        signupForm.reset();

    });

}


// ===================================
// 5. ACTIVE NAVIGATION ON SCROLL
// ===================================

const sections = document.querySelectorAll("header[id], section[id]");

const navLinks = document.querySelectorAll(".nav-link");

function updateNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY + 180 >= sectionTop) {

            currentSection = section.id;

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", updateNavigation);


// ===================================
// 6. INITIALIZE WEBSITE
// ===================================

document.addEventListener("DOMContentLoaded", () => {

    startSlideshow();

    animateProgressBars();

    updateNavigation();

});


// ===================================
// 7. PAUSE SLIDESHOW WHEN TAB IS HIDDEN
// ===================================

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        clearInterval(slideshowTimer);

    } else {

        startSlideshow();

    }

});
