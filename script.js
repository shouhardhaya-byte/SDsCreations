// Scroll animation for sections
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
  const trigger = window.innerHeight * 0.85;
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < trigger) section.classList.add("visible");
  });
});

// Header color effect on scroll
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    header.style.background = "rgba(0,0,0,0.4)";
  } else {
    header.style.background = "rgba(255,255,255,0.05)";
  }
});


  

