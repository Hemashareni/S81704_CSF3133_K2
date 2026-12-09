// =========================================
// 1. Automatic Slideshow Logic
// =========================================
let slideIndex = 0;
let slideshowTimer = null;

function showSlides(index) {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");

  if (slides.length === 0) return;

  if (index >= slides.length) slideIndex = 0;
  else if (index < 0) slideIndex = slides.length - 1;
  else slideIndex = index;

  slides.forEach((slide) => {
    slide.style.display = "none";
  });
  dots.forEach((dot) => dot.classList.remove("active"));

  slides[slideIndex].style.display = "block";
  if (dots[slideIndex]) dots[slideIndex].classList.add("active");
}

function startSlideshow() {
  clearInterval(slideshowTimer);
  showSlides(slideIndex);
  slideshowTimer = setInterval(() => {
    showSlides(slideIndex + 1);
  }, 3800);
}

function jumpToSlide(n) {
  slideIndex = n;
  startSlideshow();
}

// =========================================
// 2. Animated Progress Bars
// =========================================
function animateProgressBars() {
  const fills = document.querySelectorAll(".progress-fill");
  const labels = document.querySelectorAll(".progress-percent");

  fills.forEach((fill, idx) => {
    const target = Number(fill.getAttribute("data-target")) || 0;
    fill.style.transition = "none";
    fill.style.width = "0%";
    if (labels[idx]) labels[idx].textContent = "0%";

    requestAnimationFrame(() => {
      setTimeout(() => {
        fill.style.transition = "width 1.2s cubic-bezier(0.22, 1, 0.36, 1)";
        fill.style.width = `${target}%`;
        if (labels[idx]) labels[idx].textContent = `${target}%`;
      }, 120);
    });
  });
}

// =========================================
// 3. Collapsible FAQ Sections
// =========================================
function initCollapsibles() {
  const buttons = document.querySelectorAll(".collapsible-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      const content = btn.nextElementSibling;
      const icon = btn.querySelector(".icon");

      btn.setAttribute("aria-expanded", String(!isExpanded));
      btn.classList.toggle("active", !isExpanded);

      if (!isExpanded) {
        content.style.maxHeight = `${content.scrollHeight}px`;
        if (icon) icon.textContent = "−";
      } else {
        content.style.maxHeight = "0px";
        if (icon) icon.textContent = "+";
      }
    });
  });
}

// =========================================
// 4. Sign-Up Form Validation & Feedback
// =========================================
function initSignupForm() {
  const form = document.getElementById("signup-form");
  const feedback = document.getElementById("form-message");

  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("full-name").value.trim();
    const emailInput = document.getElementById("email").value.trim();
    const interest = document.getElementById("interest").value;

    if (!nameInput || !emailInput) {
      feedback.style.color = "#f87171";
      feedback.textContent = "Please enter both your name and email address.";
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput)) {
      feedback.style.color = "#f87171";
      feedback.textContent = "Please enter a valid email address.";
      return;
    }

    feedback.style.color = "#38bdf8";
    feedback.textContent = `Welcome, ${nameInput}! You're on the list for ${interest}.`;
    form.reset();
  });
}

// =========================================
// 5. Active Side Navigation Highlight on Scroll
// =========================================
function initScrollSpy() {
  const sections = document.querySelectorAll("header[id], section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let currentId = "";
    const scrollPos = window.scrollY + 180;

    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  });
}

// =========================================
// Initialize Everything on Load
// =========================================
document.addEventListener("DOMContentLoaded", () => {
  startSlideshow();
  animateProgressBars();
  initCollapsibles();
  initSignupForm();
  initScrollSpy();

  const replayBtn = document.getElementById("replay-progress-btn");
  if (replayBtn) {
    replayBtn.addEventListener("click", animateProgressBars);
  }
});
