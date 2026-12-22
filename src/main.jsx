import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import App from "./App.jsx";
import { AppProviders } from "./context/AppProviders.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppProviders>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </AppProviders>
  </StrictMode>,
);
