import { archive } from "../archive";

export default function ArchivePage({ name }: { name: Exclude<keyof typeof archive, "home"> }) {
  const { title, html } = archive[name];
  return (
    <>
      <header className="desk-banner"><h1>{title}</h1></header>
      <div className="archive-content" dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
