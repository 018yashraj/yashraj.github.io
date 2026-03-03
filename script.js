// Responsive Navbar
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Dark Mode Toggle
const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Smooth Scroll
document.querySelectorAll(".nav-links a").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
        navLinks.classList.remove("active");
    });
});

// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const formMessage = document.getElementById("formMessage");

    if(name.length < 3) {
        formMessage.textContent = "Name must be at least 3 characters.";
        formMessage.style.color = "red";
        return;
    }

    if(!email.includes("@")) {
        formMessage.textContent = "Enter a valid email address.";
        formMessage.style.color = "red";
        return;
    }

    if(message.length < 10) {
        formMessage.textContent = "Message must be at least 10 characters.";
        formMessage.style.color = "red";
        return;
    }

    formMessage.textContent = "Thank you! We will contact you soon.";
    formMessage.style.color = "green";
    this.reset();
});
