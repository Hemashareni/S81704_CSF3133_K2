// Form completion progress bar (25% per filled required field)
const trackedFields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("form-progress-bar");
const progressPercent = document.getElementById("progress-percent");
const readyMessage = document.getElementById("ready-message");

function updateFormProgress() {
    let filledCount = 0;

    trackedFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressPercent.textContent = percentage + "%";

    if (percentage === 100) {
        progressBar.style.backgroundColor = "#16a34a";
        readyMessage.textContent = "Ready to submit!";
    } else {
        progressBar.style.backgroundColor = "#4f46e5";
        readyMessage.textContent = "";
    }
}

trackedFields.forEach(function (field) {
    field.addEventListener("input", updateFormProgress);
    field.addEventListener("change", updateFormProgress);
});

// Coach Contact button interaction
const contactBtn = document.getElementById("contact-coach-btn");
const contactInfo = document.getElementById("contact-info");

contactBtn.addEventListener("click", function () {
    contactInfo.textContent = "Email: coach.andy@kampusfit.edu.my | Office Hours: Mon–Thu, 4:30 PM – 6:00 PM";
});

// Form submission confirmation
const membershipForm = document.getElementById("membership-form");
const formFeedback = document.getElementById("form-feedback");

membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const userName = document.getElementById("full-name").value.trim();
    const chosenActivity = document.getElementById("activity").value;
    formFeedback.textContent = "Welcome to KampusFit, " + userName + "! Registered for " + chosenActivity + ".";
});