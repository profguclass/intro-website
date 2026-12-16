import { Link, useSearchParams } from "react-router";
import { archive } from "../archive";

const normalize = (value: string) => value.toLowerCase().trim().replace(/\s+/g, " ");

export default function Search() {
  const [params] = useSearchParams();
  const query = normalize(params.get("q") ?? "");
  const results = query ? Object.values(archive).flatMap(({ title, path, html }) => {
    const doc = new DOMParser().parseFromString(html, "text/html");
    return Array.from(doc.querySelectorAll(".archive-row")).flatMap((section) => {
      const items = [...section.querySelectorAll("h2, h3, h4, li, p:not(li p)")];
      const match = items.find((el) => normalize(el.textContent ?? "").includes(query));
      const label = match?.textContent?.trim().replace(/\s+/g, " ");
      return label ? [{ title, to: `${path}#${match?.id || section.id}`, label }] : [];
    });
  }) : [];

  return (
    <div className="archive-content search-results">
      <h1>Search</h1>
      {!query ? <p>Enter a word or phrase to search the site.</p> : results.length ? (
        <ul>
          {results.map(({ title, to, label }) => (
            <li key={to}><Link to={to}>{label}</Link><small>{title}</small></li>
          ))}
        </ul>
      ) : <p>No results for “{query}”. Try a different word or phrase.</p>}
    </div>
  );
}
