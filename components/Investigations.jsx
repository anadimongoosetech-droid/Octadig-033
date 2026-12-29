import OctadigMark from "./OctadigMark";
export default function Investigations() {
  return (
    <section
      id="investigations"
      className="hm"
      style={{ position: "relative", boxSizing: "border-box", padding: "120px 32px", background: "#ffffff" }}
    >
      <div id="sia" className="siaw">
        <div className="sec" aria-labelledby="sia-h1">
          <span className="kick">{"Octadig investigations"}</span> <h2 id="sia-h1">{"We don’t guess. We prove it with your context."}</h2>{" "}
          <p className="lead">
            {
              "You tell Octadig how your system works. Octadig traces the code, proves what’s reachable and shows its work. It works beside you, every step."
            }
          </p>{" "}
          <div className="htabs" role="tablist" id="sia-htabs" />{" "}
          <div className="ig">
            <div className="il">
              <div className="ic fade" id="sia-icard" />{" "}
              <div className="iq">
                <p>{'"Security intelligence should make uncertainty visible, not hide it behind an AI-generated score."'}</p>{" "}
                <div>
                  <span>
                    <OctadigMark className="S" />
                  </span>
                  <p style={{ font: "400 13.5px Inter", margin: "0" }}>
                    <b>{"OPSEC Octadig"}</b>
                    {"How every finding is reported"}
                  </p>
                </div>
              </div>
            </div>{" "}
            <div className="ir">
              <div className="win">
                <div className="wb">
                  <OctadigMark className="S" />
                  <small id="sia-crumb" />
                </div>{" "}
                <div className="wbody">
                  <div className="fh">
                    <div className="av">
                      <OctadigMark style={{ width: "22px", height: "26px", color: "#091a26" }} />
                    </div>
                    <div className="fbx">
                      <b id="sia-ftitle" />
                      <div className="meta" id="sia-fmeta" />
                    </div>
                  </div>{" "}
                  <div className="ih">
                    <OctadigMark />
                    {"Octadig Investigation"}
                    <em id="sia-istat">
                      <i />
                      {"investigating"}
                    </em>
                  </div>{" "}
                  <ol className="steps" id="sia-steps" aria-live="polite" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
