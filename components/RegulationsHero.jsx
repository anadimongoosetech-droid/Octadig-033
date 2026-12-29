export default function RegulationsHero() {
  return (
    <div
      id="rg-hero"
      className="rg-only"
      style={{
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: "20px",
        maxWidth: "760px",
        marginTop: "88px",
        paddingBottom: "72px",
      }}
    >
      <span style={{ fontSize: "14px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#006fae" }}>
        {"Regulations"}
      </span>{" "}
      <h1 style={{ margin: "0", fontSize: "52px", lineHeight: "1.12", fontWeight: "600", letterSpacing: "-.02em", color: "#091a26" }}>
        {"Post-quantum "}
        <span className="hl">{"deadlines"}</span>
      </h1>{" "}
      <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.65", color: "#56656f" }}>
        {"Every jurisdiction below has published a date. Octadig finds the quantum-vulnerable cryptography those dates apply to."}
      </p>
    </div>
  );
}
