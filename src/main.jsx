/**
 * Entry point: records the visit, installs global error handlers, mounts React inside the ErrorBoundary, and registers the service worker.
 */
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { installGlobalErrorHandlers } from "./appErrors.js";
import { recordVisit } from "./data/localStats.js";
import { registerServiceWorker } from "./pwa.js";

// Count this page view before React mounts so the statistics page includes the
// visit that opened it. The counter is local to this browser.
recordVisit(document.body.dataset.page || "home");

// Event-handler and promise errors never reach an ErrorBoundary, so they get a
// site-wide notice instead of failing silently.
installGlobalErrorHandlers();

const root = document.getElementById("root");
if (!root) throw new Error("Missing React root element.");

createRoot(root).render(
  <ErrorBoundary>
    <App pageId={document.body.dataset.page || "home"} />
  </ErrorBoundary>
);

registerServiceWorker();
