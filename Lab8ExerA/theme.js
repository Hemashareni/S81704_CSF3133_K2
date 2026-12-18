document.addEventListener("DOMContentLoaded", function () {
  // 1. Dynamic footer year
  const yearSpan = document.getElementById("footerYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Close mobile navbar collapse after tapping a link
  const navCollapseEl = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll("#mainNav .nav-link");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        bsCollapse.hide();
      }
    });
  });

  // 3. Highlight active nav link while scrolling
  const sections = document.querySelectorAll("body[id], section[id]");
  window.addEventListener("scroll", function () {
    let currentId = "home";
    const scrollPos = window.scrollY + 120;

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
  });

  // 4. Close modal when clicking "Enquire with Offer"
  const claimOfferBtn = document.getElementById("claimOfferBtn");
  const offerModalEl = document.getElementById("offerModal");
  if (claimOfferBtn && offerModalEl) {
    claimOfferBtn.addEventListener("click", function () {
      const modalInstance = bootstrap.Modal.getOrCreateInstance(offerModalEl);
      modalInstance.hide();
    });
  }

  // 5. Bootstrap form validation + success alert
  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("formSuccessAlert");

  if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (bookingForm.checkValidity()) {
        successAlert.classList.remove("d-none");
        bookingForm.reset();
        bookingForm.classList.remove("was-validated");
        successAlert.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        successAlert.classList.add("d-none");
        bookingForm.classList.add("was-validated");
      }
    });
  }
});
