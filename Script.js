/* ===========================
   Confetti
=========================== */

function launchConfetti() {
  if (typeof confetti !== "function") return;

  confetti({
    particleCount: 180,
    spread: 120,
    origin: { y: 0.6 }
  });

  setTimeout(() => {
    confetti({
      particleCount: 120,
      angle: 60,
      spread: 70,
      origin: { x: 0 }
    });

    confetti({
      particleCount: 120,
      angle: 120,
      spread: 70,
      origin: { x: 1 }
    });
  }, 250);
}

/* ===========================
   Background Music
=========================== */

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

if (music && musicBtn) {

  music.volume = 0.35;

  musicBtn.addEventListener("click", () => {

    if (music.paused) {
      music.play();
      musicBtn.innerHTML = "🔊";
    } else {
      music.pause();
      musicBtn.innerHTML = "🔈";
    }

  });

  document.body.addEventListener("click", () => {
    if (music.paused) {
      music.play().catch(() => {});
      musicBtn.innerHTML = "🔊";
    }
  }, { once: true });

}

/* ===========================
   Lily Petals
=========================== */

const petals = document.querySelector(".petals");

function createPetal() {

  if (!petals) return;

  const petal = document.createElement("span");

  petal.className = "petal";

  petal.style.left = Math.random() * 100 + "vw";

  petal.style.animationDuration =
    6 + Math.random() * 6 + "s";

  petal.style.animationDelay =
    Math.random() * 2 + "s";

  petal.style.opacity =
    0.4 + Math.random() * 0.6;

  petal.style.transform =
    `rotate(${Math.random() * 360}deg)`;

  petals.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 13000);

}

setInterval(createPetal, 500);

/* ===========================
   Countdown
=========================== */

const countdown = document.getElementById("countdown");

if (countdown) {

  const birthday = new Date("August 21, 2026 00:00:00");

  function updateCountdown() {

    const now = new Date();

    const diff = birthday - now;

    if (diff <= 0) {

      countdown.innerHTML =
        "🎉 It's finally here! Happy Birthday Syeda Hiba!";

      launchConfetti();

      return;

    }

    const days =
      Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours =
      Math.floor(diff / (1000 * 60 * 60)) % 24;

    const mins =
      Math.floor(diff / (1000 * 60)) % 60;

    const secs =
      Math.floor(diff / 1000) % 60;

    countdown.innerHTML =
      `${days}d ${hours}h ${mins}m ${secs}s`;

  }

  updateCountdown();

  setInterval(updateCountdown, 1000);

}

/* ===========================
   Final Reveal
=========================== */

window.addEventListener("load", () => {

  document.body.classList.add("loaded");

  launchConfetti();

});
