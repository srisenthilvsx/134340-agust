
const openGift = document.getElementById("openGift");
const gift = document.getElementById("giftWrap");
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const letter = document.getElementById("letterText");
const saveStatus = document.getElementById("saveStatus");
const video = document.getElementById("giftVideo");
const videoPlaceholder = document.getElementById("videoPlaceholder");

// MUSIC CONTROLS

function setMusicState(playing) {
  musicToggle.classList.toggle("playing", playing);

  musicLabel.textContent = playing
    ? "Pause soundtrack"
    : "Play the soundtrack";

  musicToggle.setAttribute(
    "aria-label",
    playing ? "Pause background music" : "Play background music"
  );
}

async function startMusic() {
  try {
    await music.play();
    setMusicState(true);
  } catch {
    setMusicState(false);
    musicLabel.textContent = "Tap to play soundtrack";
  }
}

// CHRISTMAS GIFT OPENING

openGift.addEventListener("click", async () => {
  openGift.innerHTML =
    "<span>Your universe is opening</span><span>✧</span>";

  gift.classList.add("opened");

  await startMusic();

  document
    .getElementById("letterSection")
    .scrollIntoView({ behavior: "smooth" });

  document.querySelectorAll(".reveal").forEach(el => {
    el.classList.add("visible");
  });
});

// MUSIC BUTTON

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    await startMusic();
  } else {
    music.pause();
    setMusicState(false);
  }
});

// EDIT LETTER

document.getElementById("editLetter").addEventListener("click", () => {
  letter.focus();

  const range = document.createRange();
  range.selectNodeContents(letter);
  range.collapse(false);

  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
});

// SAVE LETTER

document.getElementById("saveLetter").addEventListener("click", () => {
  localStorage.setItem(
    "agust-letter-final",
    letter.innerHTML
  );

  saveStatus.textContent = "Saved on this device ✓";
});

// LOAD SAVED LETTER
// A fresh storage key prevents older saved drafts from replacing
// the new Christmas letter.

const savedLetter = localStorage.getItem("agust-letter-final");

if (savedLetter) {
  letter.innerHTML = savedLetter;
}

// REVEAL ANIMATIONS

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(el => {
  observer.observe(el);
});

// BACKGROUND STARS

const stars = document.getElementById("stars");

for (let i = 0; i < 95; i++) {
  const star = document.createElement("span");

  star.className = "star";

  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;

  star.style.animationDelay = `${Math.random() * 4}s`;
  star.style.animationDuration = `${2 + Math.random() * 4}s`;

  if (Math.random() > 0.75) {
    star.style.width = "3px";
    star.style.height = "3px";
  }

  stars.appendChild(star);
}

// VIDEO PLACEHOLDER

video.addEventListener("loadedmetadata", () => {
  videoPlaceholder.hidden = true;
});

video.addEventListener("error", () => {
  videoPlaceholder.hidden = false;
});
