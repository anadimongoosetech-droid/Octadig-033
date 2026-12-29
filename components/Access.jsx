import { CALENDLY_URL } from "../lib/config";
import AccessForm from "./AccessForm";

export default function Access() {
  return (
    <section
      id="access"
      className="hm"
      style={{ position: "relative", boxSizing: "border-box", padding: "140px 32px", background: "#f7fafc" }}
    >
      <div className="ac-wrap">
        <div className="ac-copy">
          <span className="ac-kick">{"Get access"}</span> <h2 className="ac-h2">{"Get into the inner circle. Stay ahead of attackers."}</h2>{" "}
          <p className="ac-p">
            {
              "Tell us a little about your team and we’ll get back to you personally. Prefer to talk it through? Pick a time that suits you."
            }
          </p>{" "}
          <a className="cta-blue ac-cal" href={CALENDLY_URL} target="_blank" rel="noopener">
            {"Book a demo"}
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
          </a>{" "}
          <p className="ac-note">{"Octadig only reads your code. It never makes changes."}</p>
        </div>{" "}
        <AccessForm />
      </div>
    </section>
  );
}
