/* Relative scope works at /game/, /little-hands/ or any GitHub Pages folder. */
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("service-worker.js").catch(() => {}));
}
