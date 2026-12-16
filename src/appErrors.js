/**
 * Last-resort handlers for errors React cannot catch (event handlers, timers,
 * rejected promises, failed dynamic imports). They log the technical detail for
 * debugging and show one short bilingual message instead of a blank page or a
 * raw system error.
 *
 * Render errors are handled separately by components/ErrorBoundary.jsx.
 */
import { announceStatus, errorNotices } from "./status.js";

let installed = false;

export function installGlobalErrorHandlers() {
  if (installed || typeof window === "undefined") return;
  installed = true;

  window.addEventListener("unhandledrejection", (event) => {
    console.error("[Iran Negasht] Unhandled promise rejection:", event.reason);
    announceStatus({ tone: "error", ...errorNotices.unexpected });
  });

  window.addEventListener("error", (event) => {
    // Resource errors (a missing image, for example) also fire here; only
    // report actual runtime exceptions so the notice is not noisy.
    if (!event.error) return;
    console.error("[Iran Negasht] Uncaught error:", event.error);
    announceStatus({ tone: "error", ...errorNotices.unexpected });
  });
}
