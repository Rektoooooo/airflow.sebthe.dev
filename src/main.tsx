import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Self-hosted fonts (no requests to other servers). Mona Sans with its width axis, for the semi-expanded display.
import "@fontsource-variable/mona-sans/wdth.css";
import "@fontsource-variable/jetbrains-mono";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
