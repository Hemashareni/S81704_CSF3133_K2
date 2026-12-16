
// FUTURETECH SOLUTIONS JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    // CONTACT FORM VALIDATION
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
                formMessage.textContent = "Please complete all fields.";
                formMessage.style.color = "red";
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                formMessage.textContent = "Please enter a valid email address.";
                formMessage.style.color = "red";
                return;
            }

            formMessage.textContent =
                "Thank you, " + name + "! Your message has been received successfully.";

            formMessage.style.color = "green";

            contactForm.reset();
        });

    }

    // NAVIGATION ACTIVE LINK
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".navbar .nav-link").forEach(function (link) {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });

});
