/**
 * How many pixels a canvas may draw. Starts sharp and steps down when frames keep running late,
 * so a slower phone gets a slightly softer picture instead of a stutter.
 */
export function pixelBudget(max: number, onChange: () => void) {
  const least = 0.75;
  let ratio = Math.min(window.devicePixelRatio || 1, max);
  let last = 0;
  let late = 0;
  return {
    get ratio() {
      return ratio;
    },
    /** Call once per drawn frame. */
    tick(now: number) {
      const elapsed = now - last;
      last = now;
      if (elapsed > 200) return; // paused or in the background, not slow
      late = elapsed > 26 ? late + 1 : Math.max(0, late - 1);
      if (late < 16 || ratio <= least) return;
      ratio = Math.max(least, ratio * 0.75);
      late = 0;
      onChange();
    },
  };
}
