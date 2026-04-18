// NAVIGATION
function showSection(sectionId) {
    let sections = document.querySelectorAll(".section");

    sections.forEach(sec => {
        sec.classList.add("hidden");
    });

    document.getElementById(sectionId).classList.remove("hidden");
}

// VIEW MORE BUTTON
function toggleMore() {
    let text = document.getElementById("moreText");
    text.classList.toggle("hidden");
}

// DOWNLOAD CV
function downloadCV() {
    alert("Downloading CV... (demo only)");
}

// FORM VALIDATION
function submitForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("formMessage");

    if (name === "" || email === "") {
        message.innerText = "Please fill out all fields!";
        message.style.color = "red";
    } else {
        message.innerText = "Form submitted successfully!";
        message.style.color = "green";
    }
}