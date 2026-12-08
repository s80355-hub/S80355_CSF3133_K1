// 4. Automatic Slideshow (cycles every 3 seconds)
let slideIndex = 0;
function runSlideshow() {
    let slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex = (slideIndex % slides.length) + 1;
    slides[slideIndex - 1].style.display = "block";
    setTimeout(runSlideshow, 3000);
}

// 6. Progress Bar Animation on Load
function loadProgress() {
    let bars = document.querySelectorAll(".bar-fill");
    bars.forEach(bar => {
        bar.style.width = bar.getAttribute("data-width");
    });
}

// 7. Collapsible Section Toggle
let collapsibles = document.getElementsByClassName("collapsible");
for (let i = 0; i < collapsibles.length; i++) {
    collapsibles[i].addEventListener("click", function () {
        let content = this.nextElementSibling;
        content.style.display = (content.style.display === "block") ? "none" : "block";
    });
}

// 2. Form Submission Feedback
function submitForm(event) {
    event.preventDefault();
    let name = document.getElementById("username").value;
    document.getElementById("form-status").textContent = "Registered: " + name;
    event.target.reset();
    return false;
}

// Start slideshow and progress bars when page opens
window.onload = function () {
    runSlideshow();
    loadProgress();
};