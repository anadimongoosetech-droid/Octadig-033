import Header from "../../components/Header";
import NewsTicker from "../../components/NewsTicker";
import Footer from "../../components/Footer";
import { BRIEF, KEY_DATES, TIMELINE, COUNTRIES, VERIFIED_ON } from "../../lib/safety-guide-data";

export const metadata = {
  title: "PQC Safety Guidelines & Official Resources | Octadig",
  description:
    "Official post-quantum cryptography security guidelines, migration handbooks, technical standards and recommendations published by leading cybersecurity authorities worldwide.",
};

const ext = { target: "_blank", rel: "noopener noreferrer" };

const Arrow = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);
const Download = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
  </svg>
);

const FLAGS = { us: "us", uk: "gb", au: "au", ca: "ca", nl: "nl", eu: "eu", in: "in" };

function Flag({ id, size = 28 }) {
  if (!FLAGS[id])
    return (
      <span className="sgp-flag sgp-flag-globe" style={{ width: size * 1.33, height: size }} aria-hidden="true">
        <svg
          width={size * 0.64}
          height={size * 0.64}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21M12 3C9.5 5.6 8.2 8.6 8.2 12S9.5 18.4 12 21" />
        </svg>
      </span>
    );
  return <img className="sgp-flag" src={`/flags/${FLAGS[id]}.svg`} alt="" width={size * 1.33} height={size} />;
}

function OrgMark({ org }) {
  if (org.logo) return <img className="sgp-logo" src={org.logo} alt={`${org.name} logo`} />;
  return null;
}


// The mascot's eight arms: each one is a tapered, gently curved shape that runs from the centre to one country chip.
const ARM_R = 178;
function armPath(i, n) {
  const a = ((-90 + (360 / n) * i) * Math.PI) / 180;
  const ex = ARM_R * Math.cos(a),
    ey = ARM_R * Math.sin(a);
  const nx = -Math.sin(a),
    ny = Math.cos(a);
  const bend = i % 2 ? 26 : -26;
  const P = [
    [0, 0],
    [ex * 0.34 + nx * bend, ey * 0.34 + ny * bend],
    [ex * 0.68 - nx * bend, ey * 0.68 - ny * bend],
    [ex, ey],
  ];
  const at = (t) => {
    const u = 1 - t;
    const b = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    return [0, 1].map((k) => b[0] * P[0][k] + b[1] * P[1][k] + b[2] * P[2][k] + b[3] * P[3][k]);
  };
  const left = [],
    right = [];
  const N = 28;
  for (let k = 0; k <= N; k++) {
    const t = k / N;
    const p = at(t),
      q = at(Math.min(1, t + 0.01)),
      r = at(Math.max(0, t - 0.01));
    let dx = q[0] - r[0],
      dy = q[1] - r[1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;
    const w = (15 - 11.5 * t) / 2;
    left.push([p[0] - dy * w, p[1] + dx * w]);
    right.push([p[0] + dy * w, p[1] - dx * w]);
  }
  const pts = left.concat(right.reverse());
  return "M" + pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L") + "Z";
}

const countOf = (c) => c.orgs.reduce((m, o) => m + o.docs.length, 0);

export default function SafetyGuidePage() {
  return (
    <div className="sgp">
      <div className="sgp-top">
        <Header page="safety" />
      </div>
      <div className="nt-strip wp-chrome">
        <NewsTicker />
      </div>

      <section className="sgp-hero">
        <div className="sgp-in sgp-hero-grid">
          <div className="sgp-hero-text">
            <nav className="sgp-crumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Safety guide</span>
            </nav>
            <span className="sgp-pill">
              <i aria-hidden="true" />
              Official sources &middot; checked {VERIFIED_ON}
            </span>
            <h1 className="sgp-h1">
              PQC Safety Guidelines <span className="sgp-h1-em">&amp; Official Resources</span>
            </h1>
            <p className="sgp-sub">
              Explore official post-quantum cryptography security guidelines, migration handbooks, technical standards and
              recommendations published by leading cybersecurity authorities worldwide.
            </p>
            <div className="sgp-chips" aria-label="Jump to">
              <a href="#brief">In brief</a>
              <a href="#dates">Dates to know</a>
              <a href="#timeline">Timeline</a>
              <a href={`#sg-${COUNTRIES[0].id}`}>Resources by country</a>
            </div>
          </div>

          <div className="sgp-hero-art" aria-hidden="true">
            <span className="sgp-ring sgp-ring-b" />
            <div className="sgp-orbit">
              <svg className="sgp-arms" viewBox="-190 -190 380 380" width="380" height="380">
                {COUNTRIES.map((c, i) => (
                  <path key={c.id} className="sgp-arm" style={{ "--i": i }} d={armPath(i, COUNTRIES.length)} />
                ))}
              </svg>
              {COUNTRIES.map((c, i) => (
                <a key={c.id} href={`#sg-${c.id}`} className={`sgp-orb sgp-orb-${i}`} tabIndex={-1}>
                  <span className="sgp-orb-in">
                    <Flag id={c.id} size={18} />
                    <span>{c.id === "intl" ? "International" : c.name}</span>
                  </span>
                </a>
              ))}
            </div>
            <span className="sgp-mascot">
              <img src="/assets/octadig-mascot.svg" alt="" width="104" height="104" />
            </span>
          </div>
        </div>
      </section>

      <div className="sgp-body">
        <aside className="sgp-side" aria-label="On this page">
          <p className="sgp-side-h">On this page</p>
          <ul>
            <li>
              <a href="#brief">In brief</a>
            </li>
            <li>
              <a href="#dates">Dates to know</a>
            </li>
            <li>
              <a href="#timeline">Timeline</a>
            </li>
          </ul>
          <p className="sgp-side-h">Resources by country</p>
          <ul>
            {COUNTRIES.map((c) => (
              <li key={c.id}>
                <a href={`#sg-${c.id}`}>
                  <span className="sgp-side-n">
                    <Flag id={c.id} size={14} />
                    {c.name}
                  </span>
                  <em>{countOf(c)}</em>
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <main className="sgp-main">
          <section id="brief" className="sgp-sec">
            <h2 className="sgp-h2">In brief</h2>
            <div className="sgp-brief">
              {BRIEF.map((b, i) => (
                <div key={b.title} className="sgp-brief-i">
                  <span className="sgp-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="dates" className="sgp-sec">
            <h2 className="sgp-h2">Dates to know</h2>
            <div className="sgp-dates">
              {KEY_DATES.map((d) => (
                <div key={d.when + d.who} className="sgp-date">
                  <span className="sgp-date-y">{d.when}</span>
                  <span className="sgp-date-w">{d.what}</span>
                  <span className="sgp-date-o">{d.who}</span>
                </div>
              ))}
            </div>
          </section>

          <section id="timeline" className="sgp-sec">
            <h2 className="sgp-h2">Timeline of guidance</h2>
            <ol className="sgp-tl">
              {TIMELINE.map((t) => (
                <li key={t.when + t.who}>
                  <span className="sgp-tl-when">{t.when}</span>
                  <div>
                    <p className="sgp-tl-who">{t.who}</p>
                    <p className="sgp-tl-what">{t.what}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {COUNTRIES.map((c) => (
            <section key={c.id} id={`sg-${c.id}`} className="sgp-sec sgp-country" aria-labelledby={`sg-${c.id}-h`}>
              <div className="sgp-ch">
                <Flag id={c.id} />
                <h2 id={`sg-${c.id}-h`} className="sgp-h2">
                  {c.name}
                </h2>
              </div>
              {c.orgs.map((o) => (
                <article key={o.name} className="sgp-org">
                  <header className="sgp-org-h">
                    <div className="sgp-org-id">
                      <OrgMark org={o} />
                      <div>
                        <h3>{o.name}</h3>
                        <p>{o.full}</p>
                      </div>
                    </div>
                    <a href={o.site} {...ext}>
                      Official site <Arrow />
                    </a>
                  </header>
                  <ul className="sgp-docs">
                    {o.docs.map((d) => (
                      <li key={d.title} className="sgp-doc">
                        <div className="sgp-doc-main">
                          <h4>{d.title}</h4>
                          <p className="sgp-doc-meta">
                            <span className="sgp-yr">{d.year}</span>
                            <span>{d.kind}</span>
                          </p>
                          <p className="sgp-doc-desc">{d.desc}</p>
                        </div>
                        <div className="sgp-doc-links">
                          {d.page && (
                            <a className="sgp-btn sgp-btn-main" href={d.page} {...ext}>
                              {d.pageLabel || "View Official Guide"} <Arrow />
                            </a>
                          )}
                          {d.pdf && (
                            <a className="sgp-btn" href={d.pdf} {...ext}>
                              {d.pdfLabel || "Download PDF"} <Download />
                            </a>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </section>
          ))}

          <p className="sgp-note">
            Every link goes to the publisher&rsquo;s own website and was checked in {VERIFIED_ON}. Where an organisation offers no direct
            PDF, only its official page is listed. Guidance is revised often, so confirm the latest version with the publisher before you
            act on it.
          </p>
        </main>
      </div>

      <Footer sub />
    </div>
  );
}
