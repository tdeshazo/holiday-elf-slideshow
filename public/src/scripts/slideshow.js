const DEFAULT_AUTO_DELAY = 5000;

export function createSlideshow(mediaItems, elements, autoDelay = DEFAULT_AUTO_DELAY) {
  const { photoEl, videoEl, indicatorDotsEl } = elements;
  let currentIndex = 0;
  let intervalId = null;

  const hasMedia = () => Array.isArray(mediaItems) && mediaItems.length > 0;

  const renderIndicators = () => {
    indicatorDotsEl.innerHTML = "";
    mediaItems.forEach((_, idx) => {
      const dot = document.createElement("div");
      dot.classList.add("dot");
      if (idx === currentIndex) {
        dot.classList.add("active");
      }
      indicatorDotsEl.appendChild(dot);
    });
  };

  const showMedia = (index) => {
    if (!hasMedia()) return;

    currentIndex = (index + mediaItems.length) % mediaItems.length;
    const item = mediaItems[currentIndex];

    videoEl.pause();
    videoEl.currentTime = 0;
    renderIndicators();

    if (item.type === "video") {
      photoEl.style.opacity = 0;
      photoEl.style.display = "none";

      videoEl.style.display = "block";
      videoEl.style.opacity = 0;

      videoEl.src = item.src;
      videoEl.load();
      setTimeout(() => {
        videoEl.style.opacity = 1;
        const playPromise = videoEl.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      }, 80);
    } else {
      videoEl.style.opacity = 0;
      videoEl.style.display = "none";

      photoEl.style.display = "block";
      photoEl.style.opacity = 0;

      setTimeout(() => {
        photoEl.src = item.src;
        photoEl.onload = () => {
          photoEl.style.opacity = 1;
        };
      }, 80);
    }
  };

  const startAutoRotate = () => {
    stopAutoRotate();
    if (!hasMedia()) return;
    intervalId = setInterval(() => {
      showMedia(currentIndex + 1);
    }, autoDelay);
  };

  const stopAutoRotate = () => {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };

  const next = () => showMedia(currentIndex + 1);
  const prev = () => showMedia(currentIndex - 1);

  return { showMedia, startAutoRotate, stopAutoRotate, next, prev };
}
