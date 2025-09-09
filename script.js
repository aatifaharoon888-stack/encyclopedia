// Typewriter effect + gentle entrance
const MESSAGE = "Hello my encyclopedia from Netlify";

function typeText(el, text, speed = 50) {
  el.textContent = "";
  let i = 0;
  const tick = () => {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(tick, speed);
    }
  };
  tick();
}

function revealCard() {
  const card = document.querySelector(".card");
  card.animate(
    [
      { opacity: 0, transform: "translateY(12px) scale(.98)" },
      { opacity: 1, transform: "translateY(0) scale(1)" }
    ],
    { duration: 700, easing: "cubic-bezier(.2,.7,.2,1)", fill: "both" }
  );
}

window.addEventListener("DOMContentLoaded", () => {
  const h1 = document.getElementById("headline");
  const noscript = h1.querySelector(".noscript");
  if (noscript) noscript.style.display = "none"; // hide fallback
  revealCard();
  typeText(h1, MESSAGE, 55);

  document.getElementById("replay").addEventListener("click", () => {
    typeText(h1, MESSAGE, 45);
  });
});