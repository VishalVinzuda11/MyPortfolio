const texts = [
  "Hello, I'm Vishal",
  "Python Full Stack Developer",
  "AI & Web Technologies"
];

let index = 0;
let charIndex = 0;

function typeEffect() {
  if (charIndex < texts[index].length) {
    document.getElementById("hero-text").innerHTML += texts[index].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 80);
  } else {
    setTimeout(eraseEffect, 1500);
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    document.getElementById("hero-text").innerHTML = texts[index].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseEffect, 40);
  } else {
    index = (index + 1) % texts.length;
    setTimeout(typeEffect, 200);
  }
}
typeEffect();
// NAV ACTIVE SCROLL
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;

    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    // ❌ Skip HOME
    if (current !== "hero" && link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menu.addEventListener("click", () => {
  nav.classList.toggle("active");
});

function sendMail() {
  let parms = {
    name : document.getElementById("name").value,
    email : document.getElementById("email").value,
    subject : document.getElementById("subject").value,
    msg : document.getElementById("msg").value,
  }

  emailjs.send("service_m2h8ce8","template_fo7ak5k",parms).then(alert("Email Sent !!"))
}