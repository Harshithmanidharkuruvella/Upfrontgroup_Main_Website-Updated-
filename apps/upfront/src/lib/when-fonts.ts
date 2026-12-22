/** Runs `redraw` whenever web fonts finish loading, for text drawn on a canvas. Returns a stop function. */
export function whenFonts(redraw: () => void) {
  let alive = true;
  const run = () => alive && redraw();
  Promise.all(["700 80px Outfit", "400 40px Inter"].map((font) => document.fonts.load(font))).then(run, () => {});
  // The stylesheet itself may arrive later than this script.
  document.fonts.addEventListener("loadingdone", run);
  return () => {
    alive = false;
    document.fonts.removeEventListener("loadingdone", run);
  };
}
