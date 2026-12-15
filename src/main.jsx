import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import { EffectsProvider } from "./contexts/EffectsContext";
import App from "./App";
// SourDonut 디자인 시스템(github:thumbjiho/sourdonut): 토큰과 sd-* 클래스를 먼저 읽는다
import "sourdonut/tokens.css";
import "sourdonut/components.css";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <EffectsProvider>
          <App />
        </EffectsProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
