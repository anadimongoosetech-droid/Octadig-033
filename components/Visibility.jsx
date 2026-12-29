import OctadigMark from "./OctadigMark";
export default function Visibility() {
  return (
    <section
      id="section-5"
      className="hm"
      style={{ position: "relative", boxSizing: "border-box", padding: "120px 32px", background: "#f7fafc" }}
    >
      <div id="sia2" className="siaw">
        <div className="sec" aria-labelledby="sia-h2">
          <span className="kick">{"Cryptographic visibility"}</span> <h2 id="sia-h2">{"You can’t fix what you can’t see."}</h2>{" "}
          <p className="lead">{"Every algorithm, key and library in your code, on one screen, ranked by what’s at risk."}</p>{" "}
          <div className="vg">
            <div className="vt" role="tablist" id="sia-vtabs" />{" "}
            <div>
              <div className="vh fade" id="sia-vh" />{" "}
              <div className="dash">
                <div className="wb">
                  <OctadigMark className="S" />
                  <small>{"acme · 6 repositories"}</small>
                </div>{" "}
                <div className="db">
                  <nav className="nav" aria-label="Dashboard sections (illustrative)">
                    <div className="for">
                      {"for "}
                      <span>
                        <i>
                          <OctadigMark className="S" style={{ width: "10px", height: "12px", color: "#006fae" }} />
                        </i>
                        {"Crypto Security"}
                      </span>
                    </div>
                    <h5>{"Inventory"}</h5>
                    <div id="sia-vnav" />
                  </nav>{" "}
                  <div className="main fade" id="sia-vmain" />
                </div>
              </div>{" "}
              <p className="vnote">{"Illustrative sample data, not customer findings."}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
