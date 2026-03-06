// Typing Effect
const roles = [
    "Web Developer",
    "MERN Stack Enthusiast",
    "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
const typingElement = document.querySelector(".typing");

function typeEffect() {
    if (charIndex < roles[roleIndex].length) {
        typingElement.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    } else {
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {
    if (charIndex > 0) {
        typingElement.textContent =
            roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 50);
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, 500);
    }
}

document.addEventListener("DOMContentLoaded", typeEffect);

// Smooth scroll
function scrollToContact() {
    document.getElementById("contact")
        .scrollIntoView({ behavior: "smooth" });
}

// Mobile menu
function toggleMenu() {
    document.querySelector("nav ul").classList.toggle("active");
}
