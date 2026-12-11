import React from "react";
import ReactDOM from "react-dom/client";
import App from "@/App.jsx";
import { preloadInitialPages } from "@/lib/routeLoaders.js";
import "@/index.css";

async function bootstrap() {
  const container = document.getElementById("root");
  if (!container) return;

  const initialPages = await preloadInitialPages(window.location.pathname);
  const appElement = <App initialPages={initialPages} />;

  // Hydrate when static prerendered HTML is present; otherwise mount cleanly (e.g. vite dev)
  const hasPrerenderedMarkup =
    container.hasChildNodes() &&
    !(
      container.childNodes.length === 1 &&
      container.firstChild.nodeType === Node.COMMENT_NODE
    );

  if (hasPrerenderedMarkup) {
    ReactDOM.hydrateRoot(container, appElement);
  } else {
    ReactDOM.createRoot(container).render(appElement);
  }
}

bootstrap();
