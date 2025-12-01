const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.innerHTML = isOpen ? "✕" : "☰";
});


const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault(); 

    const nameValue = document.getElementById("name").value.trim();
    const emailValue = document.getElementById("email").value.trim();
    const messageValue = document.getElementById("message").value.trim();

    if (nameValue === "" || emailValue === "" || messageValue === "") {
        feedback.textContent = "Please fill out all fields.";
        feedback.style.color = "red";
        return;
    }

   
    feedback.textContent = "Thank you for your message!";
    feedback.style.color = "lightgreen";

    contactForm.reset(); 
});
