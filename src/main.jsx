import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { recordVisit } from "./data/localStats.js";
import { registerServiceWorker } from "./pwa.js";

// Count this page view before React mounts so the statistics page includes the
// visit that opened it. The counter is local to this browser.
recordVisit(document.body.dataset.page || "home");

const root = document.getElementById("root");
if (!root) throw new Error("Missing React root element.");

createRoot(root).render(<App pageId={document.body.dataset.page || "home"} />);

registerServiceWorker();
