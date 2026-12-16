import { Search as SearchIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useNavigate } from "react-router";
import { archive } from "./archive";

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const onSearchPage = location.pathname.replace(/\/$/, "") === "/search";
  const page = Object.values(archive).find(({ path }) => path === `${location.pathname.replace(/\/$/, "")}/`);
  useEffect(() => {
    const title = onSearchPage ? "Search" : page?.title;
    document.title = title && title !== "Home" ? `${title} | Prof. Gu’s Home Page` : "Prof. Gu’s Home Page";
  }, [onSearchPage, page]);
  useEffect(() => { if (searchOpen) searchInput.current?.focus(); }, [searchOpen]);
  return (
    <div className="academic-site">
      <a className="skip-site" href="#main-content">Skip to main content</a>
      <header className="academic-header">
        <Link className="site-name" to="/">Prof. Gu's Home Page</Link>
        <nav aria-label="Main navigation">
          {Object.values(archive).map(({ title, path }) => (
            <NavLink key={path} to={path} end={path === "/"}>{title}</NavLink>
          ))}
          <button ref={searchButton} className="search-toggle" type="button" aria-label="Search this site" aria-expanded={searchOpen || onSearchPage}
            onClick={() => onSearchPage ? searchInput.current?.focus() : setSearchOpen(!searchOpen)}>
            <SearchIcon size={20} aria-hidden="true" />
          </button>
        </nav>
      </header>
      {(searchOpen || onSearchPage) && <form role="search" className="archive-search" onSubmit={(event) => {
        event.preventDefault();
        const q = searchInput.current?.value.trim();
        if (q) { setSearchOpen(false); navigate(`/search/?${new URLSearchParams({ q })}`); }
      }} onKeyDown={(event) => {
        if (event.key === "Escape" && !onSearchPage) { setSearchOpen(false); searchButton.current?.focus(); }
      }}>
        <label htmlFor="site-search">Search this site</label>
        <input id="site-search" name="q" type="search" ref={searchInput} required maxLength={180} key={location.search}
          defaultValue={new URLSearchParams(location.search).get("q") ?? ""} />
        <button type="submit">Search</button>
      </form>}
      <main id="main-content" tabIndex={-1}><Outlet /></main>
      <ScrollRestoration />
    </div>
  );
}
