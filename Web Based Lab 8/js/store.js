/* TechZone Gadget Store - Cart, Modal, Toast & Form Interactivity */

document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const cartCountBadge = document.getElementById("cartCount");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotalEl = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastMessageEl = document.getElementById("toastMessage");
  const cartToast = new bootstrap.Toast(toastEl, { delay: 2500 });

  // 1. Add to Cart Buttons -> Update Badge, Modal & Show Toast
  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name");
      const price = parseFloat(button.getAttribute("data-price"));

      const existingItem = cart.find((item) => item.name === name);
      if (existingItem) {
        existingItem.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      updateCartUI();

      // Show confirmation toast
      toastMessageEl.textContent = `${name} (RM ${price.toFixed(2)}) added to cart!`;
      cartToast.show();
    });
  });

  // 2. Render Cart Modal & Update Navbar Badge
  function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartCountBadge.textContent = totalQty;
    cartTotalEl.textContent = `RM ${totalPrice.toFixed(2)}`;

    if (cart.length === 0) {
      cartItemsList.innerHTML = `<li class="list-group-item text-muted text-center">Your cart is currently empty.</li>`;
      return;
    }

    cartItemsList.innerHTML = cart
      .map(
        (item) => `
        <li class="list-group-item d-flex justify-content-between align-items-center">
          <div>
            <strong>${item.name}</strong>
            <div class="small text-muted">RM ${item.price.toFixed(2)} &times; ${item.qty}</div>
          </div>
          <span class="fw-semibold">RM ${(item.price * item.qty).toFixed(2)}</span>
        </li>`
      )
      .join("");
  }

  // 3. Clear Cart Button inside Modal
  clearCartBtn.addEventListener("click", () => {
    cart.length = 0;
    updateCartUI();
  });

  // 4. Active Nav Link Highlighting & Auto-Collapse Mobile Menu on Tap
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navCollapse = document.getElementById("menu");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");

      if (navCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });

  // 5. Contact Form Validation
  const contactForm = document.getElementById("contactForm");
  const contactAlert = document.getElementById("contactAlert");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (contactForm.checkValidity()) {
      contactAlert.classList.remove("d-none");
      contactForm.reset();
      contactForm.classList.remove("was-validated");
    } else {
      contactAlert.classList.add("d-none");
      contactForm.classList.add("was-validated");
    }
  });
});