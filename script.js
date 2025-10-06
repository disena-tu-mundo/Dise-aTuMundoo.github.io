// Animaciones al hacer scroll
function reveal() {
  const reveals = document.querySelectorAll(".reveal");
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 150;
    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    } else {
      reveals[i].classList.remove("active");
    }
  }
}
window.addEventListener("scroll", reveal);

// Efecto interactivo en botones
const btns = document.querySelectorAll(".btn, button");
btns.forEach(btn => {
  btn.addEventListener("mousemove", e => {
    const x = e.offsetX;
    const y = e.offsetY;
    btn.style.background = `radial-gradient(circle at ${x}px ${y}px, #f28b30, #073a3c)`;
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.background = "#f28b30";
  });
});