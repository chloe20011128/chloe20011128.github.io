const track = document.querySelector(".spring-carousel-track");
const controls = document.querySelector(".spring-carousel-controls");
const [previous, next] = controls.querySelectorAll("button");
const count = controls.querySelector(".spring-carousel-count");
const lastPhoto = track.children.length - 1;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let trackWidth = track.clientWidth;
let activePhoto = 0;

function currentPhoto() {
  return Math.min(lastPhoto, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
}

function updateControls() {
  if (track.clientWidth !== trackWidth) {
    trackWidth = track.clientWidth;
    track.scrollTo({ left: activePhoto * trackWidth, behavior: "instant" });
  }
  activePhoto = currentPhoto();
  const label = `${activePhoto + 1} / ${lastPhoto + 1}`;
  previous.setAttribute("aria-disabled", String(activePhoto === 0));
  next.setAttribute("aria-disabled", String(activePhoto === lastPhoto));
  if (count.textContent !== label) count.textContent = label;
}

function goToPhoto(index) {
  if (index < 0 || index > lastPhoto) return;
  track.scrollTo({
    left: index * track.clientWidth,
    behavior: reduceMotion.matches ? "instant" : "smooth",
  });
}

previous.addEventListener("click", () => goToPhoto(currentPhoto() - 1));
next.addEventListener("click", () => goToPhoto(currentPhoto() + 1));
track.addEventListener("scroll", updateControls, { passive: true });
window.addEventListener("resize", updateControls);
track.addEventListener("keydown", (event) => {
  const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (direction === undefined) return;
  event.preventDefault();
  goToPhoto(currentPhoto() + direction);
});
updateControls();
controls.hidden = false;
