// Automatic slideshow
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide");
    if (slides.length === 0) return;

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}

showSlides();

// Volunteer registration progress bar, percentage text, reset, and completion state
let progress = 0;
const bar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const statusMessage = document.getElementById("status-message");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset-btn");

function renderProgress() {
    if (progress > 100) {
        progress = 100;
    }

    bar.style.width = progress + "%";
    bar.textContent = progress + "%";
    progressText.textContent = progress + "%";

    if (progress === 100) {
        statusMessage.textContent = "Registration full!";
        joinBtn.disabled = true;
    } else {
        statusMessage.textContent = "";
        joinBtn.disabled = false;
    }
}

joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        renderProgress();
    }
});

resetBtn.addEventListener("click", function () {
    progress = 0;
    renderProgress();
});

// Independent collapsible FAQ sections
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = btn.nextElementSibling;
        if (!panel || !panel.classList.contains("content")) return;

        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});