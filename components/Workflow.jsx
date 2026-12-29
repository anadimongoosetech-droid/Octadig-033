import OctadigMark from "./OctadigMark";
export default function Workflow() {
  return (
    <section
      id="workflow"
      className="hm"
      style={{
        position: "relative",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "110px 32px 120px",
        background: "#f7fafc",
      }}
    >
      <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 76px" }}>
        <h2
          style={{
            margin: "0",
            textWrap: "balance",
            fontSize: "46px",
            lineHeight: "1.18",
            fontWeight: "600",
            letterSpacing: "-0.02em",
            color: "#091a26",
          }}
        >
          {"Your security buddy for the "}
          <span className="hl" style={{ color: "#006fae" }}>
            {"quantum and AI era."}
          </span>
        </h2>
        <p
          style={{
            margin: "26px auto 0",
            maxWidth: "680px",
            textWrap: "balance",
            lineHeight: "1.7",
            fontSize: "19px",
            fontWeight: "400",
            color: "#677883",
          }}
        >
          {"Octadig reads your code, traces what’s reachable and proves what’s real. You decide the fix."}
        </p>
      </div>
      <div id="wf">
        <div className="tabs" role="tablist" aria-label="How Octadig works">
          <button role="tab" id="wf-t0" aria-selected="true" aria-controls="wf-card">
            <svg className="ic" viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="14" cy="15" r="8" />
              <path d="M20 21l7 7" />
              <path d="M27 4l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" fill="currentColor" stroke="none" />
            </svg>
            {"Discover"}
          </button>{" "}
          <button role="tab" id="wf-t1" aria-selected="false" aria-controls="wf-card">
            <svg className="ic" viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="7" cy="9" r="3" />
              <circle cx="27" cy="25" r="3" />
              <circle cx="17" cy="17" r="3" />
              <path d="M9.5 11l5 4M19.5 19l5 4" />
              <path d="M27 4l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" fill="currentColor" stroke="none" />
            </svg>
            {"Investigate"}
          </button>{" "}
          <button role="tab" id="wf-t2" aria-selected="false" aria-controls="wf-card">
            <svg
              className="ic"
              viewBox="0 0 34 34"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 5h12l6 6v18H8z" />
              <path d="M20 5v6h6M12 20l3 3 6-6" />
              <path d="M29 2l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" fill="currentColor" stroke="none" />
            </svg>
            {"Report"}
          </button>
        </div>{" "}
        <section className="card" id="wf-card" role="tabpanel" aria-labelledby="t0">
          <div className="side">
            <svg
              className="big"
              id="wf-bigic"
              viewBox="0 0 34 34"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />{" "}
            <div className="lock">
              <OctadigMark />
              {"octadig"}
              <span id="wf-word">{"Discover"}</span>
            </div>{" "}
            <span className="sub" id="wf-sub" /> <p id="wf-desc" />{" "}
            <a className="lm" id="wf-lm" href="#access">
              {"Learn more "}
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>{" "}
            <div className="dots" id="wf-dots">
              <button aria-label="Discover" aria-current="true" />
              <button aria-label="Investigate" />
              <button aria-label="Report" />
            </div>
          </div>{" "}
          <div>
            <div className="panel">
              <div className="ph">
                <OctadigMark />
                <small id="wf-crumb" />
              </div>{" "}
              <div className="stage" id="wf-stage" aria-live="polite" />
            </div>{" "}
            <div className="agent">
              <div className="av">
                <div className="avi">
                  <OctadigMark />
                </div>
                <em id="wf-atag" />
              </div>
              <div>
                <b id="wf-atitle" />
                <p id="wf-adesc" />
              </div>
            </div>
          </div>
        </section>
      </div>
      <p
        style={{
          width: "100%",
          maxWidth: "1360px",
          boxSizing: "border-box",
          margin: "26px 0 0",
          textAlign: "right",
          fontSize: "15px",
          lineHeight: "1.6",
          fontWeight: "600",
          color: "#006fae",
          paddingRight: "6px",
        }}
      >
        {"It works beside you, not over you."}
      </p>
    </section>
  );
}
