import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { LangProvider } from "./i18n";
import Cv from "./components/Cv";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LangProvider>
      <Cv />
    </LangProvider>
  </StrictMode>
);
