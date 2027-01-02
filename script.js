// Mobile Menu Functionality

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

menuToggle.addEventListener("click", function() {
    sidebar.classList.toggle("open");
});

// Dashboard Buttons Functionality

const buttons = document.querySelectorAll(".feature button");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const featureName =
            button.parentElement.querySelector("h3").innerText;

        if (featureName.includes("Whiteboard")) {
    window.location.href = "whiteboard.html";

} else if (featureName.includes("Notes")) {
    window.location.href = "notes.html";

} else if (featureName.includes("AI Study Assistant")) {
    window.location.href = "ai.html";

} else {
    alert(featureName + " coming soon!");
}

    });

});