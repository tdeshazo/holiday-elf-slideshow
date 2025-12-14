import { createSlideshow } from "./slideshow.js";
import { registerInput } from "./input.js";

const AUTO_DELAY = 5000;
const SWIPE_THRESHOLD = 40;
const FALLBACK_PLAYLIST = [
  { src: "media/video/trapped.mp4", type: "video" },
  { src: "media/images/pokemon.jpg", type: "image" },
  { src: "media/images/ikea.jpg", type: "image" },
  { src: "media/images/heelers.jpg", type: "image" },
  { src: "media/images/bobs_burgers.jpg", type: "image" },
  { src: "media/images/camping.jpg", type: "image" },
  { src: "media/images/surgeons.jpg", type: "image" },
  { src: "media/video/sabers.mp4", type: "video" },
  { src: "media/images/vikings.jpg", type: "image" },
  { src: "media/images/shrek.jpg", type: "image" },
  { src: "media/images/sealab.jpg", type: "image" },
  { src: "media/images/romeo.jpg", type: "image" },
  { src: "media/images/bathroom.jpg", type: "image" },
  { src: "media/images/rave.jpg", type: "image" },
  { src: "media/video/drive.mp4", type: "video" },
  { src: "media/images/pyramids1.jpg", type: "image" },
  { src: "media/images/ninjago.jpg", type: "image" },
  { src: "media/images/mountain.jpg", type: "image" },
  { src: "media/images/dont_starve.jpg", type: "image" },
  { src: "media/images/alien.jpg", type: "image" },
  { src: "media/images/lego.jpg", type: "image" },
  { src: "media/video/space.mp4", type: "video" },
  { src: "media/images/kurtzgesagt.png", type: "image" },
  { src: "media/images/knights.jpg", type: "image" },
  { src: "media/images/kayak.jpg", type: "image" },
  { src: "media/images/hackers.jpg", type: "image" },
  { src: "media/images/goosebumps.jpg", type: "image" },
  { src: "media/images/gingerbread.jpg", type: "image" },
  { src: "media/video/matrix.mp4", type: "video" },
  { src: "media/images/doom.jpg", type: "image" },
  { src: "media/images/dnd.jpg", type: "image" },
  { src: "media/images/cowboys.jpg", type: "image" },
  { src: "media/images/bluey1.jpg", type: "image" },
  { src: "media/images/beach.jpg", type: "image" },
  { src: "media/images/adventure_time.jpg", type: "image" },
  { src: "media/video/goat.mp4", type: "video" },
  { src: "media/images/safari.jpg", type: "image" },
  { src: "media/images/minecraft.jpg", type: "image" },
  { src: "media/images/metal.jpg", type: "image" },
  { src: "media/images/diary.jpg", type: "image" },
  { src: "media/images/androids.jpg", type: "image" },
];

async function loadPlaylist() {
  // file:// protocol blocks fetch for local JSON; fall back to bundled list
  if (window.location.protocol === "file:") {
    console.warn("Using fallback playlist because file:// cannot fetch JSON.");
    return FALLBACK_PLAYLIST;
  }

  const response = await fetch("data/playlist.json");
  if (!response.ok) {
    throw new Error(`Failed to load playlist: ${response.status}`);
  }
  return response.json();
}

function wireButtons(slideshow) {
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  const handleNext = () => {
    slideshow.next();
    slideshow.startAutoRotate();
  };

  const handlePrev = () => {
    slideshow.prev();
    slideshow.startAutoRotate();
  };

  prevBtn?.addEventListener("click", handlePrev);
  nextBtn?.addEventListener("click", handleNext);

  return { handleNext, handlePrev };
}

function initGestureHandling(imageFrameEl, handlers) {
  registerInput(imageFrameEl, {
    swipeThreshold: SWIPE_THRESHOLD,
    onNext: handlers.handleNext,
    onPrev: handlers.handlePrev,
  });
}

async function bootstrap() {
  const photoEl = document.getElementById("photo");
  const videoEl = document.getElementById("video");
  const indicatorDotsEl = document.getElementById("indicatorDots");
  const imageFrameEl = document.getElementById("imageFrame");

  try {
    const mediaItems = await loadPlaylist();
    const slideshow = createSlideshow(
      mediaItems,
      { photoEl, videoEl, indicatorDotsEl },
      AUTO_DELAY
    );

    if (mediaItems?.length) {
      slideshow.showMedia(0);
      slideshow.startAutoRotate();
    }

    const handlers = wireButtons(slideshow);
    initGestureHandling(imageFrameEl, handlers);
  } catch (err) {
    console.error(err);
    indicatorDotsEl.textContent = "Unable to load playlist.";
  }
}

document.addEventListener("DOMContentLoaded", bootstrap);
