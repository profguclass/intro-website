import type { RouteObject } from "react-router";
import App from "./App";
import { Link } from "react-router";
import Home from "./pages/Home";
import ArchivePage from "./pages/ArchivePage";
import Search from "./pages/Search";

// Every page of the app is listed here, and only here. main.tsx builds the router from this
// array and exposes it as window.__baze.routes so the BAZE preview can list the pages.
// App (src/App.tsx) is the shell around every page; it renders the current page in <Outlet />.
export const routes: RouteObject[] = [
  {
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "home", element: <Home /> },
      { path: "education", element: <ArchivePage name="education" /> },
      { path: "research", element: <ArchivePage name="research" /> },
      { path: "websites", element: <ArchivePage name="websites" /> },
      { path: "short-bio", element: <ArchivePage name="short-bio" /> },
      { path: "search", element: <Search /> },
      { path: "*", element: <div className="archive-content"><h1>Page not found</h1><p><Link to="/">Return to the homepage</Link></p></div> },
    ],
  },
];
