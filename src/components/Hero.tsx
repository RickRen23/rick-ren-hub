import LocalClock from "./LocalClock";
import MoonPhase from "./MoonPhase";

export default function Hero() {
  return (
    <section className="hero hero-home shell">
      <div className="hero-orbit" aria-hidden="true">
        <span />
        <span />
      </div>

      <p className="eyebrow hero-eyebrow">Mathematics, logic &amp; code</p>

      <h1 className="hero-title">
        Rick <em>Ren</em>
      </h1>

      <p className="hero-chinese">不问如何，先问为何。</p>
      <p className="hero-sub">ask not How, but Why</p>

      <p className="hero-current">Currently studying <strong>Advanced Calculus</strong>.<br />Preparing for a DRP on characteristic classes &amp; mapping class groups.</p>

      <div className="hero-index-cue">
        <span className="hero-index-rule" aria-hidden="true" />
        <span>One page. Every door below.</span>
      </div>

      <div className="hero-foot">
        <div className="sky-stats">
          <LocalClock />
          <MoonPhase />
        </div>
        <span className="hero-scroll hero-scroll-static">
          <span>Scroll to the map</span>
          <span className="scroll-line" aria-hidden="true" />
        </span>
      </div>
    </section>
  );
}
