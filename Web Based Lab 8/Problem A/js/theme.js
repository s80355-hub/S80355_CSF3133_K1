/* Pantai Permai Resort - Interactive Behaviours */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Set current year dynamically in the footer
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Highlight active nav link & close mobile menu after tapping a link
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const mainNav = document.getElementById("mainNav");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");

      // Collapse mobile hamburger menu if open
      if (mainNav && mainNav.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getInstance(mainNav);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });

  // 3. Highlight nav link automatically while scrolling through sections
  const sections = document.querySelectorAll("header[id], section[id]");
  window.addEventListener("scroll", () => {
    let currentId = "home";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  });

  // 4. Room "Book" buttons -> Pre-select room in Booking Enquiry form & scroll down
  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll(".book-room-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const selectedRoom = button.getAttribute("data-room");
      if (roomSelect) {
        roomSelect.value = selectedRoom;
      }
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    });
  });

  // 5. Bootstrap Form Validation & Success Alert
  const bookingForm = document.getElementById("bookingForm");
  const bookingAlert = document.getElementById("bookingAlert");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (bookingForm.checkValidity()) {
        bookingAlert.classList.remove("d-none");
        bookingForm.reset();
        bookingForm.classList.remove("was-validated");
        bookingAlert.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        bookingAlert.classList.add("d-none");
        bookingForm.classList.add("was-validated");
      }
    });
  }
});