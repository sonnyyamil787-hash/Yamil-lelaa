// Animación del corazón y confetti
document.addEventListener("DOMContentLoaded", () => {
  const heart = document.querySelector(".heart-container svg");
  const confettiContainer = document.getElementById("confetti-container");

  if (!confettiContainer) {
    const div = document.createElement("div");
    div.id = "confetti-container";
    document.body.appendChild(div);
  }

  if (heart) {
    heart.addEventListener("click", () => {
      gsap.to(heart, { scale: 1.2, duration: 0.3, yoyo: true, repeat: 1 });

      for (let i = 0; i < 30; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");
        confetti.innerHTML = "💖";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDuration = 2 + Math.random() * 3 + "s";
        document.getElementById("confetti-container").appendChild(confetti);

        setTimeout(() => {
          confetti.remove();
        }, 5000);
      }
    });
  }
});
