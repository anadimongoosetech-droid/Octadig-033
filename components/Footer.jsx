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
        <div
          style={{
            marginTop: "44px",
            paddingTop: "22px",
            borderTop: "1px solid #e6eff5",
            display: "flex",
            justifyContent: "space-between",
            gap: "12px",
            flexWrap: "wrap",
            fontSize: "14px",
            color: "#8a9ba6",
          }}
        >
          <span>{"© 2026 Octadig · v0.11.1"}</span>
        </div>
      </div>
    </footer>
  );
}
