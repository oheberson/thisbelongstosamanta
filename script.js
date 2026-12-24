const INTRO_MS = 2400;

function revealPage() {
  document.body.classList.remove("is-intro");
  document.body.classList.add("is-ready");
}

function markAudioReady(song, audio) {
  const showPlayer = () => song.classList.add("is-ready");
  const keepWaiting = () => song.classList.remove("is-ready");

  audio.addEventListener("loadedmetadata", showPlayer);
  audio.addEventListener("canplay", showPlayer);
  audio.addEventListener("error", keepWaiting);

  audio.load();
}

window.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  window.setTimeout(revealPage, reduceMotion ? 0 : INTRO_MS);

  document.querySelectorAll(".song").forEach((song) => {
    const audio = song.querySelector("audio");
    if (audio) {
      markAudioReady(song, audio);
    }
  });
});
