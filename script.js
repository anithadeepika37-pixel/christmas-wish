const CHRISTMAS_YEAR = 2026;
const targetDate = new Date(CHRISTMAS_YEAR, 11, 25, 0, 0, 0, 0); // Visitor's local midnight
const params = new URLSearchParams(window.location.search);
const recipientFromLink = params.get("to");

const creatorCard = document.getElementById("creatorCard");
const surpriseCard = document.getElementById("surpriseCard");
const createForm = document.getElementById("createForm");
const recipientInput = document.getElementById("recipientInput");
const recipientName = document.getElementById("recipientName");
const wishName = document.getElementById("wishName");
const countdownMessage = document.getElementById("countdownMessage");
const eyebrow = document.getElementById("eyebrow");
const countdown = document.getElementById("countdown");
const giftStage = document.getElementById("giftStage");
const reveal = document.getElementById("reveal");
const copyStatus = document.getElementById("copyStatus");
const music = document.getElementById("music");
const soundButton = document.getElementById("soundButton");

let celebrationStarted = false;
let soundOn = false;
let countdownTimer = null;

function cleanName(value) {
  return (value || "").replace(/[<>]/g, "").trim().slice(0, 40);
}

function showCreator() {
  creatorCard.classList.remove("hidden");
  surpriseCard.classList.add("hidden");
}

function showSurprise(name) {
  const safeName = cleanName(name) || "Friend";
  creatorCard.classList.add("hidden");
  surpriseCard.classList.remove("hidden");
  recipientName.textContent = safeName;
  wishName.textContent = safeName;
  updateCountdown();
  countdownTimer = window.setInterval(updateCountdown, 1000);
}

createForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = cleanName(recipientInput.value);
  if (!name) return;
  const url = new URL(window.location.href);
  url.searchParams.set("to", name);
  window.history.replaceState({}, "", url);
  showSurprise(name);
  copyStatus.textContent = "Your personal surprise is ready to share!";
});

function updateCountdown() {
  const remaining = targetDate.getTime() - Date.now();
  if (remaining <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => document.getElementById(id).textContent = "00");
    startCelebration();
    return;
  }
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

function startCelebration() {
  if (celebrationStarted) return;
  celebrationStarted = true;
  window.clearInterval(countdownTimer);
  eyebrow.textContent = "MERRY CHRISTMAS!";
  countdownMessage.textContent = "The wait is over. Your Christmas surprise is here!";
  countdown.classList.add("hidden");
  giftStage.classList.add("hidden");
  reveal.classList.remove("hidden");
  launchFireworks();
  launchConfetti();
  setInterval(launchFireworks, 1900);
}

function launchFireworks() {
  const colors = ["#f7d77e", "#ff6675", "#8de0ae", "#a9c8ff", "#ffffff"];
  for (let i = 0; i < 4; i++) {
    const spark = document.createElement("span");
    spark.className = "firework";
    spark.style.setProperty("--x", `${12 + Math.random() * 76}%`);
    spark.style.setProperty("--y", `${12 + Math.random() * 55}%`);
    spark.style.setProperty("--spark", colors[Math.floor(Math.random() * colors.length)]);
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 1200);
  }
}

function launchConfetti() {
  const colors = ["#f4d58b", "#d94b58", "#4aa77b", "#ffffff"];
  for (let i = 0; i < 85; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.setProperty("--left", `${Math.random() * 100}%`);
    piece.style.setProperty("--color", colors[Math.floor(Math.random() * colors.length)]);
    piece.style.setProperty("--duration", `${3 + Math.random() * 4}s`);
    piece.style.setProperty("--sway", `${-100 + Math.random() * 200}px`);
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 7500);
  }
}

function makeSnowflake() {
  const flake = document.createElement("span");
  flake.className = "snowflake";
  flake.textContent = Math.random() > .5 ? "❄" : "✦";
  flake.style.left = `${Math.random() * 100}vw`;
  flake.style.fontSize = `${8 + Math.random() * 12}px`;
  flake.style.setProperty("--drift", `${-70 + Math.random() * 140}px`);
  flake.style.animationDuration = `${6 + Math.random() * 8}s`;
  document.body.appendChild(flake);
  setTimeout(() => flake.remove(), 14500);
}
setInterval(makeSnowflake, 260);

document.getElementById("copyLinkButton").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    copyStatus.textContent = "Link copied! Share it on WhatsApp 🎄";
  } catch {
    copyStatus.textContent = "Copy this page's URL from your browser address bar.";
  }
});

document.getElementById("replayButton").addEventListener("click", () => {
  launchFireworks();
  launchConfetti();
});

soundButton.addEventListener("click", async () => {
  if (!soundOn) {
    try {
      await music.play();
      soundOn = true;
      soundButton.querySelector("span").textContent = "Sound on";
    } catch {
      soundButton.querySelector("span").textContent = "Tap to retry";
    }
  } else {
    music.pause();
    soundOn = false;
    soundButton.querySelector("span").textContent = "Sound off";
  }
});

// If the link includes a recipient, show their surprise; otherwise show the link creator form.
if (recipientFromLink) {
  showSurprise(recipientFromLink);
} else {
  showCreator();
}
