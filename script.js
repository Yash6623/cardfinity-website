const card = document.getElementById("smartCard");

document.addEventListener("mousemove", (e) => {
  if (!card) return;

  const x = (window.innerWidth / 2 - e.clientX) / 38;
  const y = (window.innerHeight / 2 - e.clientY) / 38;

  card.style.animation = "none";
  card.style.transform = `rotateY(${-x}deg) rotateX(${y}deg)`;
});

document.addEventListener("mouseleave", () => {
  if (!card) return;
  card.style.animation = "floatCard 4s ease-in-out infinite";
});

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  revealElements.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

const waitlistForm = document.getElementById("waitlistForm");
const emailInput = document.getElementById("emailInput");
const formMessage = document.getElementById("formMessage");

waitlistForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();

  if (!email) {
    formMessage.textContent = "Please enter your email.";
    return;
  }

  formMessage.textContent = "Thank you! You are on the Cardfinity early access list.";
  emailInput.value = "";
});
