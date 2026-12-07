import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import "./polish.css";
import { HelmetProvider } from "react-helmet-async";
const params = new URLSearchParams(window.location.search);
const redirect = params.get("p");

if (redirect) {
  window.history.replaceState(null, "", "/rm-consultoria-site" + redirect);
}

// Remove as tags de SEO fixas do index.html: com o site carregado,
// cada página coloca as suas pelo componente SEO.
document
  .querySelectorAll("head [data-static-seo]")
  .forEach((tag) => tag.remove());

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter basename="/">
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>,
);
