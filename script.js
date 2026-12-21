const openGift = document.getElementById("openGift");
const gift = document.getElementById("giftWrap");
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const letter = document.getElementById("letterText");
const saveStatus = document.getElementById("saveStatus");
const video = document.getElementById("giftVideo");
const videoPlaceholder = document.getElementById("videoPlaceholder");

function setMusicState(playing) {
  musicToggle.classList.toggle("playing", playing);
  musicLabel.textContent = playing ? "Pause soundtrack" : "Play the soundtrack";
  musicToggle.setAttribute("aria-label", playing ? "Pause background music" : "Play background music");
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

openGift.addEventListener("click", async () => {
  openGift.innerHTML = "<span>Your universe is opening</span><span>✧</span>";
  gift.classList.add("opened");
  await startMusic();
  document.getElementById("letterSection").scrollIntoView({behavior:"smooth"});
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
});

musicToggle.addEventListener("click", async () => {
  if (music.paused) await startMusic();
  else { music.pause(); setMusicState(false); }
});

document.getElementById("editLetter").addEventListener("click", () => {
  letter.focus();
  const range = document.createRange();
  range.selectNodeContents(letter);
  range.collapse(false);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
});

document.getElementById("saveLetter").addEventListener("click", () => {
  localStorage.setItem("agust-letter", letter.innerHTML);
  saveStatus.textContent = "Saved on this device ✓";
});

const savedLetter = localStorage.getItem("agust-letter");
if (savedLetter) letter.innerHTML = savedLetter;

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {threshold:.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const stars = document.getElementById("stars");
for (let i = 0; i < 95; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.style.left = `${Math.random()*100}%`;
  star.style.top = `${Math.random()*100}%`;
  star.style.animationDelay = `${Math.random()*4}s`;
  star.style.animationDuration = `${2+Math.random()*4}s`;
  if (Math.random() > .75) { star.style.width = "3px"; star.style.height = "3px"; }
  stars.appendChild(star);
}

// If the MP4 has been added, hide the placeholder panel.
video.addEventListener("loadedmetadata", () => {
  videoPlaceholder.hidden = true;
});
video.addEventListener("error", () => {
  videoPlaceholder.hidden = false;
});
