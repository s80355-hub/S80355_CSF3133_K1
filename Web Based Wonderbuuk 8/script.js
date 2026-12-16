// 1. Interactive Service Category Filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const serviceItems = document.querySelectorAll(".service-item");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        // Update active button state
        filterButtons.forEach((btn) => {
            btn.classList.remove("active", "btn-primary-brand");
            btn.classList.add("btn-outline-primary-brand");
        });
        button.classList.add("active", "btn-primary-brand");
        button.classList.remove("btn-outline-primary-brand");

        const category = button.getAttribute("data-filter");

        // Show or hide matching service cards
        serviceItems.forEach((item) => {
            if (category === "all" || item.getAttribute("data-category") === category) {
                item.classList.remove("d-none");
            } else {
                item.classList.add("d-none");
            }
        });
    });
});

// 2. Quick-Select Service from Card to Contact Form
const selectServiceButtons = document.querySelectorAll(".select-service-btn");
const serviceDropdown = document.getElementById("serviceSelect");

selectServiceButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const chosenService = btn.getAttribute("data-service");
        serviceDropdown.value = chosenService;
        document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    });
});

// 3. Bootstrap Custom Form Validation & Interactive Confirmation
const inquiryForm = document.getElementById("inquiryForm");
const formAlert = document.getElementById("formAlert");

inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!inquiryForm.checkValidity()) {
        event.stopPropagation();
        inquiryForm.classList.add("was-validated");
        return;
    }

    const name = document.getElementById("clientName").value.trim();
    const selectedService = serviceDropdown.value;

    formAlert.textContent = `Thank you, ${name}! Your inquiry regarding "${selectedService}" has been received. Our consultant will contact you shortly.`;
    formAlert.classList.remove("d-none");

    inquiryForm.reset();
    inquiryForm.classList.remove("was-validated");
});