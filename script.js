/* ========================================
   MOBILE MENU
======================================== */

const menuButton = document.querySelector(".menu-btn");

const navigation = document.querySelector(".navbar nav");

menuButton.addEventListener("click", function () {
  navigation.classList.toggle("active");
});

/* ========================================
   CLOSE MENU AFTER CLICK
======================================== */

const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navigation.classList.remove("active");
  });
});

/* ========================================
   SCROLL REVEAL
======================================== */

const elements = document.querySelectorAll(
  ".section, .project, .service, .certificate",
);

const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";

        entry.target.style.transform = "translateY(0)";
      }
    });
  },

  {
    threshold: 0.15,
  },
);

elements.forEach(function (element) {
  element.style.opacity = "0";

  element.style.transform = "translateY(30px)";

  element.style.transition = "all 0.8s ease";

  observer.observe(element);
});

/* ========================================
   PROJECT BUTTON
======================================== */

const projectLinks = document.querySelectorAll(".project-link");

projectLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();

    alert("Add your GitHub or live project URL here.");
  });
});

/* ========================================
   CONSOLE MESSAGE
======================================== */

console.log("Welcome to Sahil Bangar's Portfolio 🚀");
