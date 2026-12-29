import { getNews } from "../lib/news";

function Siren() {
  return (
    <svg
      className="nt-siren"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 18v-5a5 5 0 0 1 10 0v5" />
      <path d="M5 21h14" />
      <path className="nt-rays" d="M12 2.5v1.8M4.4 5.6l1.3 1.2M19.6 5.6l-1.3 1.2M1.8 12h1.8M20.4 12h1.8" />
    </svg>
  );
}

function fmt(d) {
  const t = Date.parse(d);
  if (!t) return "";
  return new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}

function Item({ n }) {
  const body = (
    <>
      <Siren />
      {n.source && <b>{n.source}</b>}
      {n.publishedOn && <time>{fmt(n.publishedOn)}</time>}
      <span>{n.title}</span>
    </>
  );
  return n.url ? (
    <a className="nt-item" href={n.url} target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  ) : (
    <span className="nt-item">{body}</span>
  );
}

export default async function NewsTicker() {
  const items = await getNews();
  if (!items.length) return null;
  const secs = Math.max(30, items.length * 9);
  return (
    <div className="nt hm" role="region" aria-label="Security news">
      <div className="nt-view">
        <div className="nt-track" style={{ animationDuration: `${secs}s` }}>
          <div className="nt-set">
            {items.map((n) => (
              <Item key={n.id} n={n} />
            ))}
          </div>
          <div className="nt-set" aria-hidden="true">
            {items.map((n) => (
              <Item key={"d" + n.id} n={n} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
