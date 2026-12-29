import Header from "../../components/Header";
import NewsTicker from "../../components/NewsTicker";
import Footer from "../../components/Footer";
import PrintButton from "../../components/PrintButton";
import { KEY_DATES, COUNTRIES, VERIFIED_ON } from "../../lib/safety-guide-data";
import { CALENDLY_URL } from "../../lib/config";

export const metadata = {
  title: "Post-Quantum Cryptography: A Practical Guide | Octadig",
  description:
    "A whitepaper by Octadig: why post-quantum cryptography matters, how to plan the migration, and where Octadig fits.",
};

const STEPS = [
  {
    t: "Find where cryptography is used",
    p: "List every place your code, services and vendors use public-key cryptography: TLS, certificates, signing, key exchange, VPNs, tokens and stored keys. You cannot plan a migration around systems you have not found. The NSA\u2019s December 2026 advisory puts an inventory of cryptographic dependencies first.",
  },
  {
    t: "Rank systems by how long their data must stay secret",
    p: "Data that must stay confidential for ten years or more is the most exposed to \u201Cstore now, decrypt later\u201D attacks, so it moves first. Short-lived data can follow.",
  },
  {
    t: "Ask your vendors",
    p: "Ask each supplier whether and when their products support the NIST post-quantum standards. The NSA publishes a list of vendor questions you can reuse.",
  },
  {
    t: "Build in the ability to change algorithms",
    p: "Avoid hard-coding algorithms, key sizes and certificate types. If swapping an algorithm is a configuration change and not a rewrite, every later step is cheaper. This is often called crypto-agility.",
  },
  {
    t: "Plan, then test",
    p: "Write a migration plan with owners and dates, then test the new algorithms in a non-production environment. Many plans use hybrid schemes that combine a classical and a post-quantum algorithm during the transition. RFC 9794 sets out the terminology.",
  },
  {
    t: "Migrate in priority order and retire the old algorithms",
    p: "Move the highest-priority systems first, then the rest, and switch off quantum-vulnerable algorithms by the dates your regulator or customers set. The national dates are listed in section 2.",
  },
];

const WANT = [
  "IR 8547",
  "FIPS 203",
  "FIPS 204",
  "FIPS 205",
  "Immediate Actions",
  "questions to ask",
  "Planning for post-quantum",
  "Roadmap for the migration",
  "Coordinated Implementation",
  "PQC Migration Handbook",
];
const all = COUNTRIES.flatMap((c) => c.orgs.flatMap((o) => o.docs.map((d) => ({ ...d, org: o.name }))));
const SOURCES = WANT.map((w) => all.find((d) => d.title.toLowerCase().includes(w.toLowerCase()))).filter(Boolean);

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function WhitepaperPage() {
  return (
    <div className="sgp wp">
      <div className="sgp-top wp-chrome">
        <Header page="whitepaper" />
      </div>
      <div className="nt-strip wp-chrome">
        <NewsTicker />
      </div>

      <section className="wp-cover">
        <div className="wp-in">
          <nav className="sgp-crumb wp-chrome" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <a href="/safety-guide">Safety guide</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Whitepaper</span>
          </nav>
          <span className="sgp-kick">Whitepaper</span>
          <h1 className="sgp-h1">Post-Quantum Cryptography: A Practical Guide for Security Teams</h1>
          <p className="sgp-sub">Why the change is coming, what the official guidance asks you to do, and where to start.</p>
          <div className="wp-by">
            <div>
              <span>Published by</span>
              <img className="wp-logo" src="/assets/octadig-logo.svg" alt="Octadig" height="52" />
            </div>
            <div>
              <span>Version</span>
              <strong>1.0, {VERIFIED_ON}</strong>
            </div>
            <PrintButton />
          </div>
        </div>
      </section>

      <div className="wp-body">
        <nav className="wp-toc" aria-label="Contents">
          <p className="sgp-side-h">Contents</p>
          <ol>
            <li>
              <a href="#summary">Summary</a>
            </li>
            <li>
              <a href="#why">Why it matters</a>
            </li>
            <li>
              <a href="#steps">Migration steps</a>
            </li>
            <li>
              <a href="#octadig">Where Octadig fits</a>
            </li>
            <li>
              <a href="#sources">Sources</a>
            </li>
          </ol>
        </nav>

        <article className="wp-doc">
          <section id="summary">
            <h2>Summary</h2>
            <p>
              Most of the cryptography that protects logins, certificates, VPNs and signed software relies on public-key algorithms such as
              RSA, Diffie-Hellman and elliptic curves. A large enough quantum computer could break them. Replacements now exist: in August
              2024 NIST published the first three post-quantum standards, and governments in the UK, US, Canada, Australia, the EU and
              elsewhere have published migration plans with dates.
            </p>
            <ul className="wp-points">
              <li>Start with an inventory. Every official plan does.</li>
              <li>Move data that must stay secret for years first, because it can be recorded today and decrypted later.</li>
              <li>Make algorithms easy to swap, so this is the last migration you do by hand.</li>
            </ul>
          </section>

          <section id="why">
            <h2>1. Why it matters</h2>
            <h3>The risk</h3>
            <p>
              Attackers can already record encrypted traffic and store it. If a quantum computer capable of breaking today&rsquo;s
              public-key algorithms arrives later, that stored traffic can be decrypted then. This is why long-lived secrets are the first
              concern, even though such a computer does not yet exist at scale.
            </p>
            <h3>The standards</h3>
            <p>
              NIST published three standards in August 2024: FIPS 203 (ML-KEM) for establishing shared keys, FIPS 204 (ML-DSA) for digital
              signatures, and FIPS 205 (SLH-DSA), a hash-based signature scheme that serves as a backup. Symmetric algorithms and hash
              functions are affected far less, so the main work is replacing public-key cryptography.
            </p>
            <h2 className="wp-h2b" id="dates">
              2. Dates to plan around
            </h2>
            <p>
              These are the milestones published by national authorities. Check the publisher for the latest version before you commit to a
              plan.
            </p>
            <div className="sgp-dates wp-dates">
              {KEY_DATES.map((d) => (
                <div key={d.when + d.who} className="sgp-date">
                  <span className="sgp-date-y">{d.when}</span>
                  <span className="sgp-date-w">{d.what}</span>
                  <span className="sgp-date-o">{d.who}</span>
                </div>
              ))}
            </div>
          </section>

          <section id="steps">
            <h2>3. Migration steps</h2>
            <p>The steps below follow the common thread of the official guidance listed in the sources.</p>
            <ol className="wp-steps">
              {STEPS.map((s, i) => (
                <li key={s.t}>
                  <span className="wp-n">{i + 1}</span>
                  <div>
                    <h3>{s.t}</h3>
                    <p>{s.p}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="octadig">
            <h2>4. Where Octadig fits</h2>
            <p>
              Octadig is a chat-first cryptographic security scanner for code. It reads your code, finds weak keys, broken
              algorithms and risky AI-generated code, proves what is actually exploitable, and tells you what to fix first. It only reads:
              it never changes a line.
            </p>
            <p>That maps directly onto the first steps above:</p>
            <ul className="wp-points">
              <li>
                <strong>Inventory (step 1).</strong> Octadig shows where cryptography is used in your code, for example an RSA key
                generated in a login path.
              </li>
              <li>
                <strong>Ranking (step 2).</strong> It separates what an attacker can reach from what sits unused, so the fix list starts
                with real exposure.
              </li>
              <li>
                <strong>Agility (step 4).</strong> Hard-coded algorithms and key sizes are exactly what it flags, which is the work that
                makes later swaps cheap.
              </li>
            </ul>
            <div className="wp-cta">
              <div>
                <strong>See it on your own code.</strong>
                <span>Book a short demo, or ask for access.</span>
              </div>
              <a className="cta-blue" href={CALENDLY_URL} {...ext}>
                Book a demo
              </a>
            </div>
          </section>

          <section id="sources">
            <h2>Sources</h2>
            <p>
              Official documents this paper draws on. Every link goes to the publisher&rsquo;s own site. The full directory is on the{" "}
              <a href="/safety-guide">Safety guide</a>.
            </p>
            <ul className="wp-src">
              {SOURCES.map((d) => (
                <li key={d.title}>
                  <a href={d.page || d.pdf} {...ext}>
                    {d.title}
                  </a>
                  <span>
                    {d.org}, {d.year}
                  </span>
                </li>
              ))}
            </ul>
            <p className="sgp-note">
              This whitepaper is a plain-language summary for security teams. It is not legal or compliance advice and does not replace the
              official documents. Links were checked in {VERIFIED_ON}.
            </p>
          </section>
        </article>
      </div>

      <div className="wp-chrome">
        <Footer sub />
      </div>
    </div>
  );
}
