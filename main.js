// Smooth scroll
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Hamburger toggle
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

// Mobile nav toggle
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Get all navbar links
const navItems = document.querySelectorAll(".nav-links a");

// Smooth scroll + close mobile menu
navItems.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    const targetId = link.getAttribute("href").substring(1); // remove # 
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    // Close mobile menu after click
    navLinks.classList.remove("active");
  });
});

// Set current year dynamically
document.getElementById("year").textContent = new Date().getFullYear();
