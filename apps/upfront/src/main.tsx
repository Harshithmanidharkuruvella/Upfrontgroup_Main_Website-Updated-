import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// After a new release, a page left open asks for files that no longer exist: load the new release, once.
window.addEventListener("vite:preloadError", () => {
  const last = Number(sessionStorage.getItem("reloaded-at") ?? 0);
  if (Date.now() - last < 30_000) return;
  sessionStorage.setItem("reloaded-at", String(Date.now()));
  window.location.reload();
});

createRoot(document.getElementById("root")!).render(<App />);
