import { SOCIAL_LINKS } from "../lib/config";

const ICONS = {
  x: <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />,
  linkedin: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z" />,
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.9">
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </g>
  ),
};

export default function Footer({ sub = false }) {
  const b = sub ? "/" : "";
  return (
    <footer
      id="contact"
      style={{
        boxSizing: "border-box",
        padding: "96px 32px 48px",
        background: "#ffffff",
        borderTop: "1px solid #e6eff5",
        color: "#091a26",
      }}
    >
      <div style={{ maxWidth: "1240px", margin: "0 auto" }}>
        <div
          className="ft-row"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "32px", flexWrap: "wrap" }}
        >
          <div style={{ maxWidth: "360px", display: "flex", flexDirection: "column", gap: "14px" }}>
            <div className="ft-brand">
              <img src="/assets/octadig-logo.svg" alt="Octadig" style={{ height: "54px", width: "auto", display: "block" }} />
              <span className="hd-tag">{"Your Security Buddy in Quantum & AI Era"}</span>
            </div>
          </div>{" "}
          <nav aria-label="Footer" style={{ display: "flex", gap: "28px", flexWrap: "wrap", fontSize: "15px", fontWeight: "500" }}>
            <a className="ft-a" href={sub ? "/" : "#overview"}>
              {"Overview"}
            </a>
            <a className="ft-a" href="/whitepaper">
              {"Whitepaper"}
            </a>
            <a className="ft-a" href="/safety-guide">
              {"Safety guide"}
            </a>
            <a className="ft-a" href={b + "#regulations"}>
              {"Regulations"}
            </a>
            <a className="ft-a" href={b + "#access"}>
              {"Get access"}
            </a>
          </nav>
        </div>{" "}
        <div className="ft-bottom">
          {SOCIAL_LINKS.length > 0 && (
            <div className="ft-social" role="list">
              {SOCIAL_LINKS.map((l) => (
                <a key={l.id} role="listitem" className="ft-soc" href={l.url} target="_blank" rel="noopener noreferrer" aria-label={l.label}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" width="20" height="20">
                    {ICONS[l.id]}
                  </svg>
                </a>
              ))}
            </div>
          )}
          <div className="ft-legal">
            <span>{"\u00A9 2026 Octadig \u00B7 v0.11.1"}</span>
            <span className="ft-legal-sep">{"Powered by CodeMongoose Technology Pvt Ltd"}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}