export function registerInput(targetEl, { onNext, onPrev, swipeThreshold = 40 }) {
  let swipeStartX = 0;
  let swipeStartY = 0;
  let swipeEndX = 0;
  let swipeEndY = 0;
  let mouseDown = false;

  const processSwipe = () => {
    const dx = swipeEndX - swipeStartX;
    const dy = swipeEndY - swipeStartY;

    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > swipeThreshold) {
      if (dx < 0) {
        onNext();
      } else {
        onPrev();
      }
    }
  };

  const touchStart = (e) => {
    const touch = e.changedTouches[0];
    swipeStartX = swipeEndX = touch.clientX;
    swipeStartY = swipeEndY = touch.clientY;
  };

  const touchMove = (e) => {
    const touch = e.changedTouches[0];
    swipeEndX = touch.clientX;
    swipeEndY = touch.clientY;
  };

  const touchEnd = () => {
    processSwipe();
  };

  const mouseDownHandler = (e) => {
    mouseDown = true;
    swipeStartX = swipeEndX = e.clientX;
    swipeStartY = swipeEndY = e.clientY;
  };

  const mouseMoveHandler = (e) => {
    if (!mouseDown) return;
    swipeEndX = e.clientX;
    swipeEndY = e.clientY;
  };

  const mouseUpHandler = (e) => {
    if (!mouseDown) return;
    mouseDown = false;
    swipeEndX = e.clientX;
    swipeEndY = e.clientY;
    processSwipe();
  };

  targetEl.addEventListener("touchstart", touchStart, { passive: true });
  targetEl.addEventListener("touchmove", touchMove, { passive: true });
  targetEl.addEventListener("touchend", touchEnd, { passive: true });

  targetEl.addEventListener("mousedown", mouseDownHandler);
  targetEl.addEventListener("mousemove", mouseMoveHandler);
  targetEl.addEventListener("mouseup", mouseUpHandler);
  targetEl.addEventListener("mouseleave", mouseUpHandler);

  return () => {
    targetEl.removeEventListener("touchstart", touchStart);
    targetEl.removeEventListener("touchmove", touchMove);
    targetEl.removeEventListener("touchend", touchEnd);
    targetEl.removeEventListener("mousedown", mouseDownHandler);
    targetEl.removeEventListener("mousemove", mouseMoveHandler);
    targetEl.removeEventListener("mouseup", mouseUpHandler);
    targetEl.removeEventListener("mouseleave", mouseUpHandler);
  };
}
