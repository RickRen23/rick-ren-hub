import Link from "next/link";
import { educationEntries, interestGroups, researchGroups } from "@/content/academics";
import { ArrowUpRight } from "./Icons";
import LocalClock from "./LocalClock";
import MoonPhase from "./MoonPhase";

export default function Hero() {
  const currentResearch = researchGroups[0].items[0].title;
  const papersInPreparation = researchGroups[1].items.length;
  const ongoing = researchGroups[2].items[0];
  const schools = educationEntries.map((entry) => entry.school).join(" · ");
  const interestTitles = interestGroups.map((group) => group.title.toLowerCase());
  const interestLine =
    interestTitles.length > 1
      ? `${interestTitles.slice(0, -1).join(", ")} and ${interestTitles[interestTitles.length - 1]}`
      : interestTitles[0];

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

      <p className="hero-current">
        Mathematics &amp; computer science at the <strong>University of Toronto</strong>.<br />
        Research: tensor rank, power sums, prime gaps, and characteristic classes.
      </p>

      <Link className="hero-about-preview" href="/about/">
        <span className="hero-about-top">
          <span className="eyebrow">About · preview</span>
          <span className="hero-about-arrow" aria-hidden="true">↗</span>
        </span>
        <span className="hero-about-title">The longer version.</span>
        <span className="hero-about-copy">
          Research, education, and the questions that stay
          {interestLine ? ` — including ${interestLine}.` : "."}
        </span>
        <span className="hero-about-grid">
          <span className="hero-about-cell">
            <span className="hero-about-label">Research</span>
            <span className="hero-about-value">{currentResearch}</span>
          </span>
          <span className="hero-about-cell">
            <span className="hero-about-label">In preparation</span>
            <span className="hero-about-value">{papersInPreparation} papers</span>
          </span>
          <span className="hero-about-cell">
            <span className="hero-about-label">Education</span>
            <span className="hero-about-value">{schools}</span>
          </span>
          <span className="hero-about-cell">
            <span className="hero-about-label">Now</span>
            <span className="hero-about-value">
              {ongoing.title}{ongoing.meta ? ` · ${ongoing.meta}` : ""}
            </span>
          </span>
        </span>
        <span className="hero-about-cta">
          Open the full About
          <ArrowUpRight width={16} height={16} aria-hidden="true" />
        </span>
      </Link>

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
