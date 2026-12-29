import { CALENDLY_URL } from "../lib/config";

export default function HeroMain() {
  return (
    <main id="overview" className="hero-main hm" style={{ marginTop: "16px" }}>
      <section style={{ minWidth: "0", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "28px" }}>
        <h1
          className="hs-h1"
          style={{ margin: "0", fontSize: "54px", lineHeight: "1.14", fontWeight: "600", letterSpacing: "-0.02em", color: "#091a26" }}
        >
          {"Quantum Secure & AI proof "}
          <span className="hl" style={{ color: "#006fae" }}>
            {"everything you build and run"}
          </span>
        </h1>{" "}
        <p className="hs-lead" style={{ margin: "0", fontSize: "20px", lineHeight: "1.7", color: "#56656f", maxWidth: "540px" }}>
          {"Weak keys, broken algorithms or risky AI code. "}
          <span
            style={{
              color: "#091a26",
              fontWeight: "600",
              textDecoration: "underline",
              textDecorationColor: "#006fae",
              textDecorationThickness: "2px",
              textUnderlineOffset: "5px",
            }}
          >
            {"Octadig"}
          </span>
          {" finds them, proves what’s exploitable, and tells you what to fix first."}
        </p>{" "}
        <div
          className="hero-form"
          style={{ display: "flex", flexWrap: "wrap", gap: "12px", width: "100%", maxWidth: "560px", marginTop: "12px" }}
        >
          <input type="email" placeholder="Your work email" aria-label="Work email" />
          <a className="cta-blue" href={CALENDLY_URL} target="_blank" rel="noopener">
            {"Book a demo "}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </section>{" "}
      <div id="hs-right" className="hero-right">
        <div
          className="hero-frame"
          role="img"
          aria-label="A lens sweeps over code and flags three weak spots: RSA-1024, MD5 and a static IV"
        >
          <div
            style={{
              position: "absolute",
              left: "0",
              top: "0",
              width: "720px",
              height: "660px",
              transformOrigin: "0 0",
              transform: "scale(var(--hs-s,0.8))",
            }}
          >
            <div style={{ position: "absolute", left: "0", top: "-30px", width: "720px", height: "690px" }}>
              <div style={{ position: "relative", width: "720px", height: "690px" }}>
                <div
                  style={{
                    position: "absolute",
                    left: "0",
                    top: "150px",
                    width: "720px",
                    height: "540px",
                    overflow: "hidden",
                    borderRadius: "20px",
                    boxShadow: "0 30px 80px rgba(0,111,174,.12)",
                    backgroundColor: "#ffffff",
                    backgroundImage:
                      "linear-gradient(rgba(0,111,174,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,111,174,.07) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                    fontFamily: "Inter, system-ui, sans-serif",
                    color: "#091a26",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: "28px",
                      top: "50px",
                      width: "470px",
                      height: "440px",
                      boxSizing: "border-box",
                      borderRadius: "18px",
                      background: "#f6fafc",
                      border: "1px solid #deedf7",
                      boxShadow: "0 18px 44px rgba(0,111,174,.14)",
                      padding: "16px 0",
                      overflow: "hidden",
                    }}
                  >
                    <div style={{ display: "flex", gap: "6px", padding: "0 18px 10px" }}>
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#d4e4ee" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#d4e4ee" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#d4e4ee" }} />
                      <span style={{ marginLeft: "10px", font: "500 12px 'JetBrains Mono', monospace", color: "#8798a3" }}>
                        {"auth/token.service.ts"}
                      </span>
                    </div>{" "}
                    <div
                      className="h1"
                      style={{
                        position: "absolute",
                        left: "0",
                        right: "0",
                        top: "119px",
                        height: "26px",
                        background: "rgba(229,72,77,.22)",
                        borderLeft: "4px solid #e5484d",
                      }}
                    />{" "}
                    <div
                      className="h2"
                      style={{
                        position: "absolute",
                        left: "0",
                        right: "0",
                        top: "249px",
                        height: "26px",
                        background: "rgba(232,163,58,.30)",
                        borderLeft: "4px solid #e8a33a",
                      }}
                    />{" "}
                    <div
                      className="h3"
                      style={{
                        position: "absolute",
                        left: "0",
                        right: "0",
                        top: "379px",
                        height: "26px",
                        background: "rgba(229,72,77,.22)",
                        borderLeft: "4px solid #e5484d",
                      }}
                    />{" "}
                    <div
                      style={{
                        position: "relative",
                        font: "400 13px/26px 'JetBrains Mono', monospace",
                        color: "#274050",
                        whiteSpace: "pre",
                        paddingLeft: "18px",
                      }}
                    >
                      {"\n"}
                      <div>
                        <span style={{ color: "#006fae" }}>{"import"}</span>
                        {" crypto "}
                        <span style={{ color: "#006fae" }}>{"from"}</span>
                        {' "node:crypto";'}
                      </div>
                      <div>
                        <span style={{ color: "#006fae" }}>{"export function"}</span>
                        {" signToken(user) {"}
                      </div>
                      <div>
                        {"  "}
                        <span style={{ color: "#006fae" }}>{"const"}</span>
                        {' key = generateKeyPair("rsa",'}
                      </div>
                      <div>
                        {"    { modulusLength: "}
                        <span style={{ color: "#d9363e" }}>{"1024"}</span>
                        {" });"}
                      </div>
                      <div>
                        {"  "}
                        <span style={{ color: "#006fae" }}>{"return"}</span>
                        {" jwt.sign(user, key.privateKey);"}
                      </div>
                      <div>{"}"}</div>
                      <div> </div>
                      <div>
                        <span style={{ color: "#006fae" }}>{"export function"}</span>
                        {" cacheKey(id) {"}
                      </div>
                      <div>
                        {"  "}
                        <span style={{ color: "#006fae" }}>{"return"}</span>
                        {" crypto.createHash("}
                        <span style={{ color: "#b8700c" }}>{'"md5"'}</span>
                        {")"}
                      </div>
                      <div>{'    .update(id).digest("hex");'}</div>
                      <div>{"}"}</div>
                      <div> </div>
                      <div>
                        <span style={{ color: "#006fae" }}>{"const"}</span>
                        {" iv = Buffer.alloc("}
                        <span style={{ color: "#d9363e" }}>{"16, 0"}</span>
                        {");"}
                      </div>
                      <div>{'createCipheriv("aes-128-cbc", k, iv);'}</div>
                      {"\n"}
                    </div>
                  </div>{" "}
                  <div className="ln" style={{ position: "absolute", left: "0", top: "0", width: "120px", height: "120px" }}>
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        borderRadius: "50%",
                        border: "3px solid #8ccff9",
                        boxShadow: "0 0 34px rgba(125,201,248,.55), inset 0 0 24px rgba(125,201,248,.35)",
                        background: "rgba(125,201,248,.14)",
                      }}
                    />{" "}
                    <div
                      className="m2"
                      style={{
                        position: "absolute",
                        inset: "0",
                        borderRadius: "50%",
                        border: "3px solid #ff6b70",
                        boxShadow: "0 0 38px rgba(229,72,77,.7), inset 0 0 26px rgba(229,72,77,.45)",
                        background: "rgba(229,72,77,.16)",
                      }}
                    />
                  </div>{" "}
                  <div
                    className="g1"
                    style={{
                      position: "absolute",
                      left: "520px",
                      top: "150px",
                      width: "180px",
                      height: "74px",
                      boxSizing: "border-box",
                      border: "3px solid #e5484d",
                      borderRadius: "14px",
                      opacity: "0",
                    }}
                  />{" "}
                  <div
                    className="t1"
                    style={{
                      position: "absolute",
                      left: "520px",
                      top: "150px",
                      width: "180px",
                      boxSizing: "border-box",
                      border: "2px solid #e5484d",
                      borderRadius: "12px",
                      background: "#ffffff",
                      padding: "10px 12px",
                    }}
                  >
                    <div style={{ font: "800 15px Manrope, sans-serif", color: "#b4232a" }}>{"RSA-1024"}</div>{" "}
                    <div style={{ fontSize: "12px", lineHeight: "1.4", color: "#56656f" }}>{"Reachable from POST /login. Critical."}</div>
                  </div>{" "}
                  <div
                    className="g2"
                    style={{
                      position: "absolute",
                      left: "520px",
                      top: "282px",
                      width: "180px",
                      height: "74px",
                      boxSizing: "border-box",
                      border: "3px solid #e8a33a",
                      borderRadius: "14px",
                      opacity: "0",
                    }}
                  />{" "}
                  <div
                    className="t2"
                    style={{
                      position: "absolute",
                      left: "520px",
                      top: "282px",
                      width: "180px",
                      boxSizing: "border-box",
                      border: "2px solid #e8a33a",
                      borderRadius: "12px",
                      background: "#ffffff",
                      padding: "10px 12px",
                    }}
                  >
                    <div style={{ font: "800 15px Manrope, sans-serif", color: "#8a5a10" }}>{"MD5"}</div>{" "}
                    <div style={{ fontSize: "12px", lineHeight: "1.4", color: "#56656f" }}>{"Cache key only, not security. Low."}</div>
                  </div>{" "}
                  <div
                    className="g3"
                    style={{
                      position: "absolute",
                      left: "520px",
                      top: "386px",
                      width: "180px",
                      height: "74px",
                      boxSizing: "border-box",
                      border: "3px solid #e5484d",
                      borderRadius: "14px",
                      opacity: "0",
                    }}
                  />{" "}
                  <div
                    className="t3"
                    style={{
                      position: "absolute",
                      left: "520px",
                      top: "386px",
                      width: "180px",
                      boxSizing: "border-box",
                      border: "2px solid #e5484d",
                      borderRadius: "12px",
                      background: "#ffffff",
                      padding: "10px 12px",
                    }}
                  >
                    <div style={{ font: "800 15px Manrope, sans-serif", color: "#b4232a" }}>{"Static IV"}</div>{" "}
                    <div style={{ fontSize: "12px", lineHeight: "1.4", color: "#56656f" }}>
                      {"AES-CBC with a zero IV on session data. High."}
                    </div>
                  </div>
                </div>{" "}
                <div
                  style={{
                    position: "absolute",
                    left: "0",
                    top: "150px",
                    width: "720px",
                    height: "540px",
                    boxSizing: "border-box",
                    border: "1.5px solid #091a26",
                    borderRadius: "20px",
                    pointerEvents: "none",
                  }}
                />{" "}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
