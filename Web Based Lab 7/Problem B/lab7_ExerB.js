// Dynamic Form Progress Bar (increases/decreases by 25% per field)
const fields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("formProgress");
const readyMsg = document.getElementById("readyMsg");

function updateProgress() {
    let filledCount = 0;

    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";

    if (percentage === 100) {
        readyMsg.textContent = "Ready to submit!";
    } else {
        readyMsg.textContent = "";
    }
}

// Listen to both typing ("input") and dropdown selection ("change")
fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Handle Form Submission
function submitMembership(event) {
    event.preventDefault();
    const name = document.getElementById("fullName").value.trim();
    alert("Welcome to KampusFit, " + name + "! Your membership form has been submitted.");
    event.target.reset();
    updateProgress();
    return false;
}