// Registers the generated service worker and remembers the browser's install
// prompt. Kept out of the React tree so a page still renders when registration
// fails (private mode, older browsers, or a host that serves sw.js oddly).
export const PWA_UPDATE_EVENT = "irannegasht:update-ready";

let installPrompt = null;
const installPromptListeners = new Set();

// The event can fire before React mounts, so it is captured at module scope.
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
    for (const listener of installPromptListeners) listener(event);
  });
  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    for (const listener of installPromptListeners) listener(null);
  });
}

export function readInstallPrompt() {
  return installPrompt;
}

export function clearInstallPrompt() {
  installPrompt = null;
}

export function onInstallPrompt(listener) {
  installPromptListeners.add(listener);
  return () => installPromptListeners.delete(listener);
}

function siteRoot() {
  const nested = window.location.pathname.includes("/pages/");
  return new URL(nested ? "../" : "./", window.location.href);
}

export function registerServiceWorker() {
  if (!import.meta.env.PROD) return;
  if (!("serviceWorker" in navigator)) return;

  const start = () => {
    const root = siteRoot();
    navigator.serviceWorker
      .register(new URL("sw.js", root), { scope: root.pathname })
      .then((registration) => {
        registration.addEventListener("updatefound", () => {
          const worker = registration.installing;
          if (!worker) return;
          worker.addEventListener("statechange", () => {
            // A waiting worker plus an existing controller means an update is
            // ready for a tab that is already open.
            if (worker.state === "installed" && navigator.serviceWorker.controller) {
              window.dispatchEvent(new CustomEvent(PWA_UPDATE_EVENT, { detail: { registration } }));
            }
          });
        });
      })
      .catch(() => {
        // Offline support is an enhancement; the site stays usable without it.
      });
  };

  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
}
