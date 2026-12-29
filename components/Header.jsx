import { CALENDLY_URL } from "../lib/config";

export default function Header({ page = "home" }) {
  const sub = page !== "home";
  const base = sub ? "/" : "";
  const on = { fontWeight: "600", color: "#006fae" };
  const off = { fontWeight: "500", color: "#56656f" };
  return (
    <header id="hs-head" className="top">
      <div className="hd-brand">
        <a className="logo hd-logo" href={sub ? "/" : "#overview"} aria-label="Octadig home">
          <img src="/assets/octadig-logo.svg" alt="" style={{ height: "54px", width: "auto", display: "block" }} />
        </a>
        <span className="hd-tag">{"Your Security Buddy in Quantum & AI Era"}</span>
      </div>{" "}
      <nav className="hd-nav" aria-label="Main">
        <a className="nav-link" href={sub ? "/" : "#overview"} {...(sub ? {} : { "aria-current": "page" })} style={sub ? off : on}>
          {"Overview"}
        </a>{" "}
        <a
          className="nav-link"
          href="/safety-guide"
          {...(page === "safety" ? { "aria-current": "page" } : {})}
          style={page === "safety" ? on : off}
        >
          {"Safety guide"}
        </a>{" "}
        <a className="nav-link" href={base + "#regulations"} style={off}>
          {"Regulations"}
        </a>{" "}
        <a className="nav-link" href={base + "#access"} style={off}>
          {"Get access"}
        </a>
      </nav>{" "}
      <div className="hd-right">
        <a className="cta-blue cta-top" href={CALENDLY_URL} target="_blank" rel="noopener">
          {"Book a demo"}
          <span className="hd-arr">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#091a26"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
      </div>
    </header>
  );
}
