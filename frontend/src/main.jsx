import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import Catalog from "./Catalog.jsx";
import "./styles.css";

const path = window.location.pathname.replace(/\/$/, "") || "/";
const isCatalog = path === "/catalog" || path.startsWith("/catalog/");
createRoot(document.getElementById("root")).render(
  <React.StrictMode>{isCatalog ? <Catalog /> : <App />}</React.StrictMode>
);
