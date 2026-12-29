import Header from "../components/Header";
import RegulationsHero from "../components/RegulationsHero";
import HeroMain from "../components/HeroMain";
import NewsTicker from "../components/NewsTicker";
import TrustedBy from "../components/TrustedBy";
import Workflow from "../components/Workflow";
import LiveDemo from "../components/LiveDemo";
import Investigations from "../components/Investigations";
import Visibility from "../components/Visibility";
import Regulations from "../components/Regulations";
import Access from "../components/Access";
import Footer from "../components/Footer";
import Behaviors from "../components/Behaviors";

export default function Page() {
  return (
    <>
      <div id="hs-root" style={{ background: "#ffffff", fontFamily: "Inter,system-ui,sans-serif", color: "#091a26" }}>
        <div
          id="hs-hero"
          className="hero"
          style={{
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "12px 32px 0",
            background: "#ffffff",
          }}
        >
          <Header />
          <RegulationsHero />
          <HeroMain />
          <TrustedBy />
          <div className="nt-home">
            <NewsTicker />
          </div>
        </div>
        <Workflow />
        <LiveDemo />
        <Investigations />
        <Visibility />
        <Regulations />
        <Access />
        <Footer />
      </div>
      <Behaviors />
    </>
  );
}
