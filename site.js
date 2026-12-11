const menuButton = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuButton && primaryNav) {
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    primaryNav.classList.toggle("is-open", !expanded);
  });
}

const teaserButton = document.querySelector(".play-button");
const teaser = document.querySelector(".teaser-art");
const teaserCaption = document.querySelector("#teaser-caption");
const teaserScenes = [
  "A signal rises through the dark.",
  "Five colors ignite.",
  "Five wings take flight.",
  "Gatchaman — five hearts, one horizon."
];
let teaserTimeout;
let teaserScene = 0;
let teaserPlaying = false;
let teaserStarted = 0;
let teaserRemaining = 9000;

function showTeaserScene(index) {
  teaserScene = index;
  teaserCaption.textContent = teaserScenes[index];
  teaser.dataset.scene = String(index);
}

function scheduleTeaser() {
  if (!teaserPlaying) return;
  const sceneDuration = teaserRemaining / (teaserScenes.length - teaserScene);
  teaserStarted = Date.now();
  teaserTimeout = window.setTimeout(() => {
    teaserRemaining -= Date.now() - teaserStarted;
    if (teaserScene < teaserScenes.length - 1) {
      showTeaserScene(teaserScene + 1);
      scheduleTeaser();
    } else {
      stopTeaser();
      teaserCaption.textContent = "Concept teaser complete.";
    }
  }, sceneDuration);
}

function stopTeaser() {
  window.clearTimeout(teaserTimeout);
  teaserPlaying = false;
  teaser.classList.remove("is-playing", "is-paused");
  teaserButton.setAttribute("aria-pressed", "false");
  teaserButton.setAttribute("aria-label", "Replay concept teaser");
  teaserButton.querySelector(".play-icon").textContent = "↻";
  teaserRemaining = 9000;
}

if (teaserButton && teaser && teaserCaption) {
  teaserButton.addEventListener("click", () => {
    if (teaserPlaying) {
      teaserRemaining -= Date.now() - teaserStarted;
      window.clearTimeout(teaserTimeout);
      teaserPlaying = false;
      teaser.classList.remove("is-playing");
      teaser.classList.add("is-paused");
      teaserButton.setAttribute("aria-label", "Resume concept teaser");
      teaserButton.querySelector(".play-icon").textContent = "▶";
      return;
    }
    if (teaser.classList.contains("is-paused")) {
      teaserPlaying = true;
      teaser.classList.remove("is-paused");
      teaser.classList.add("is-playing");
      teaserButton.setAttribute("aria-label", "Pause concept teaser");
      teaserButton.querySelector(".play-icon").textContent = "Ⅱ";
      scheduleTeaser();
      return;
    }
    showTeaserScene(0);
    teaserRemaining = 9000;
    teaserPlaying = true;
    teaser.classList.add("is-playing");
    teaserButton.setAttribute("aria-pressed", "true");
    teaserButton.setAttribute("aria-label", "Pause concept teaser");
    teaserButton.querySelector(".play-icon").textContent = "Ⅱ";
    scheduleTeaser();
  });
}

const newsletterForm = document.querySelector("#newsletter-form");
const newsletterStatus = document.querySelector("#newsletter-status");

if (newsletterForm && newsletterStatus) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!newsletterForm.reportValidity()) return;
    newsletterStatus.textContent = "Thanks for trying the demo. No subscription was sent or saved.";
  });
}
