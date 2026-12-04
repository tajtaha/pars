import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

const root = document.getElementById("root");
if (!root) throw new Error("Missing React root element.");

createRoot(root).render(<App pageId={document.body.dataset.page || "home"} />);
