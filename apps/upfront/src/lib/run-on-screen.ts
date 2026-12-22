/** Calls `draw` every frame while `element` is on or near the screen, and not at all otherwise. Returns a stop function. */
export function runOnScreen(element: Element, draw: (now: number) => void) {
  let frame = 0;
  let visible = false;
  const loop = (now: number) => {
    draw(now);
    frame = visible ? requestAnimationFrame(loop) : 0;
  };
  const watch = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) frame ||= requestAnimationFrame(loop);
    },
    { rootMargin: "120px" },
  );
  watch.observe(element);
  return () => {
    visible = false;
    cancelAnimationFrame(frame);
    watch.disconnect();
  };
}
