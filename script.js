
// GUARDIANX - Interactive Website

// Navbar scroll effect
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.style.background = "rgba(11, 16, 32, 0.95)";
        navbar.style.boxShadow = "0 5px 25px rgba(0,0,0,0.3)";
    } else {
        navbar.style.background = "rgba(11, 16, 32, 0.65)";
        navbar.style.boxShadow = "none";
    }
});

// Scroll reveal animation
const sections = document.querySelectorAll(".content-section");

sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(35px)";
    section.style.transition = "opacity 0.8s ease, transform 0.8s ease";
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => observer.observe(section));

console.log("GUARDIANX SYSTEM INITIALIZED");
