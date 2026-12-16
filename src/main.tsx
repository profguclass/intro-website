import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { routes } from "./routes";
import "./styles.css";
import "./academic.css";

const siteRoot = document.querySelector<HTMLMetaElement>('meta[name="site-root"]')?.content;
const basename = siteRoot ? new URL(siteRoot, window.location.href).pathname : "/";
const router = createBrowserRouter(routes, { basename });
// The BAZE preview reads the app's pages from here. Keep this line; add pages in routes.tsx.
(window as any).__baze = { ...(window as any).__baze, routes: router.routes };

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
