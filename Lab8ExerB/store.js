document.addEventListener("DOMContentLoaded", function () {
  const cart = [];
  const badgeEl = document.getElementById("cartBadge");
  const listEl = document.getElementById("cartItemsList");
  const totalEl = document.getElementById("cartTotal");
  const clearBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const toast = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl) : null;

  function renderCart() {
    if (badgeEl) {
      badgeEl.textContent = String(cart.length);
    }

    if (!listEl || !totalEl) return;

    if (cart.length === 0) {
      listEl.innerHTML = '<li class="list-group-item text-secondary">Your cart is empty.</li>';
      totalEl.textContent = "RM 0.00";
      return;
    }

    let total = 0;
    listEl.innerHTML = "";

    cart.forEach(function (item) {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `<span>${item.name}</span><strong>RM ${item.price.toFixed(2)}</strong>`;
      listEl.appendChild(li);
    });

    totalEl.textContent = `RM ${total.toFixed(2)}`;
  }

  document.querySelectorAll(".add-to-cart-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      const name = button.getAttribute("data-name");
      const price = parseFloat(button.getAttribute("data-price")) || 0;

      cart.push({ name, price });
      renderCart();

      if (toast && toastBodyEl) {
        toastBodyEl.textContent = `${name} added to cart (RM ${price.toFixed(2)}).`;
        toast.show();
      }
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      cart.length = 0;
      renderCart();
    });
  }

  // Contact form validation
  const contactForm = document.getElementById("contactForm");
  const contactSuccess = document.getElementById("contactSuccess");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (contactForm.checkValidity()) {
        if (contactSuccess) contactSuccess.classList.remove("d-none");
        contactForm.reset();
        contactForm.classList.remove("was-validated");
      } else {
        if (contactSuccess) contactSuccess.classList.add("d-none");
        contactForm.classList.add("was-validated");
      }
    });
  }
});
