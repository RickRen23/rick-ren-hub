import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import {
  academicDetails,
  educationEntries,
  interestGroups,
  researchGroups,
} from "@/content/academics";

export const metadata: Metadata = {
  title: "About",
  description:
    "Rick Ren — mathematics and computer science at the University of Toronto. Research, coursework, and broader interests.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <header className="page-hero shell">
        <p className="eyebrow page-kicker">About</p>
        <h1 className="page-title">
          Always another <em>why</em>.
        </h1>
        <p className="page-lede">
          我是 Rick Ren，多伦多大学数学与计算机科学本科生。I work on questions in
          mathematics, logic, and code — and on making the structure behind an answer
          unavoidable.
        </p>
      </header>

      <section className="section profile-section" aria-labelledby="about-research">
        <div className="shell">
          <Reveal>
            <div className="profile-head">
              <p className="eyebrow">Research</p>
              <h2 id="about-research">The work in progress.</h2>
            </div>
            <div className="research-grid">
              {researchGroups.map((group) => (
                <article className="research-group" key={group.label}>
                  <p className="research-label">{group.label}</p>
                  <ul className="research-list" role="list">
                    {group.items.map((item) => (
                      <li className="research-item" key={item.title}>
                        <h3 className="research-title">{item.title}</h3>
                        {item.meta ? (
                          <p className="research-meta">{item.meta}</p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section profile-section" aria-labelledby="about-education">
        <div className="shell">
          <Reveal>
            <div className="profile-head">
              <p className="eyebrow">Academics</p>
              <h2 id="about-education">Education &amp; academic interests.</h2>
            </div>
            <div className="edu-grid">
              {educationEntries.map((entry, index) => (
                <article className="edu-card" key={entry.school}>
                  <p className="edu-index">0{index + 1}</p>
                  <h3 className="edu-school">{entry.school}</h3>
                  <p className="edu-degree">{entry.degree}</p>
                  {entry.dates ? <p className="edu-date">{entry.dates}</p> : null}
                  {entry.courses ? (
                    <ul
                      className="edu-courses"
                      role="list"
                      aria-label={`${entry.school} coursework`}
                    >
                      {entry.courses.map((course) => (
                        <li key={course}>{course}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
            <dl className="academic-grid">
              {academicDetails.map((item) => (
                <div className="academic-detail" key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section profile-section" aria-labelledby="about-interests">
        <div className="shell">
          <Reveal>
            <div className="profile-head">
              <p className="eyebrow">Broader interests</p>
              <h2 id="about-interests">The questions that stay.</h2>
            </div>
            <div className="interests-grid">
              {interestGroups.map((group) => (
                <article className="interest-group" key={group.title}>
                  <p className="interest-numeral" aria-hidden="true">
                    {group.numeral}
                  </p>
                  <h3>{group.title}</h3>
                  <dl className="interest-list">
                    {group.items.map((item) => (
                      <div className="interest-item" key={item.name}>
                        <dt>{item.name}</dt>
                        {item.detail ? <dd>{item.detail}</dd> : null}
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="about-principles">
        <div className="shell about-copy">
          <Reveal>
            <p className="eyebrow">A few working beliefs</p>
            <h2 id="about-principles">Dive deep. Dive strong.</h2>
            <p>
              Depth is not a personality trait; it is a decision to stay with a problem after the
              first elegant answer. I care about the layer underneath: the invariant, the
              counterexample, the failure mode that only appears at the boundary.
            </p>
            <p>
              The same standard applies to systems. A thing should be legible before it is
              impressive; a proof should survive the removal of its decorations; code should be
              quiet enough to hear the idea.
            </p>
            <p>
              I am not interested in cleverness for its own sake. I am interested in the moment when
              a structure becomes inevitable — and in the discipline required to get there.
            </p>
            <blockquote className="about-pullquote">
              The goal is not to look clever. It is to make the structure unavoidable.
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="about-register">
        <div className="shell about-copy">
          <Reveal>
            <p className="eyebrow">The other register</p>
            <h2 id="about-register">Rigor, and the noise it makes.</h2>
            <p>
              Away from the desk, I play piano, listen to Liszt too loudly, train until the
              room goes quiet, and take unreasonable care over small domestic things — a white
              shirt, a lunch, a good knife. The contrast is not a contradiction. It is the same
              attention, pointed at different scales.
            </p>
            <p>
              I like the cold clarity of a proof and the moment a system finally holds. I also like
              the fact that neither one exempts you from washing your shirt.
            </p>
            <Link href="/contact/" className="text-button">
              Say hello
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
