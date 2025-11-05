import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import App from "./App.jsx";

import UserContext from "./context/UserContext.jsx";

createRoot(document.getElementById("root")).render(<App />);
