const introScreen = document.getElementById("intro-screen");
const introCount = document.getElementById("intro-count");
const celebrateButton = document.getElementById("celebrate-button");
const secretMessage = document.getElementById("secret-message");
const confettiLayer = document.getElementById("confetti-layer");

function createConfettiBurst() {
  const colors = ["#ff7a59", "#ff4f87", "#ffd166", "#f67280", "#f8b195"];

  for (let index = 0; index < 36; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * 0.25}s`;
    piece.style.transform = `translateY(0) rotate(${Math.random() * 180}deg)`;
    confettiLayer.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 3000);
  }
}

function runIntroSequence() {
  const sequence = ["3", "2", "1"];
  let index = 0;

  document.body.classList.add("page-locked");
  introCount.textContent = sequence[index];

  const timer = setInterval(() => {
    index += 1;

    if (index < sequence.length) {
      introCount.textContent = sequence[index];
      return;
    }

    clearInterval(timer);
    introCount.textContent = "Happy Birthday";

    setTimeout(() => {
      introScreen.classList.add("is-hidden");
      document.body.classList.remove("page-locked");
      document.body.classList.add("is-ready");
    }, 850);
  }, 850);
}

celebrateButton.addEventListener("click", () => {
  secretMessage.hidden = false;
  createConfettiBurst();
});

runIntroSequence();
