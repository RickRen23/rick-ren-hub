import Link from "next/link";
import { gallery } from "@/content/gallery";
import { notebookNotes, notebookUrl } from "@/content/notes";
import { siteConfig } from "@/content/site";
import { formatDate, getPostMetas } from "@/lib/posts";
import { ArrowUpRight, OrbitMark } from "./Icons";

type HubLink = {
  index: number;
  label: string;
  href: string;
  meta: string;
  description: string;
  external?: boolean;
};

type HubGroup = {
  numeral: string;
  title: string;
  kicker: string;
  links: HubLink[];
  liveNote?: {
    title: string;
    lines: string[];
  };
};

export default function HubIndex() {
  const posts = getPostMetas();
  let serial = 0;
  const next = () => ++serial;

  const groups: HubGroup[] = [
    {
      numeral: "I",
      title: "Mathematics",
      kicker: "The notebook, and three doors straight into it.",
      links: [
        {
          index: next(),
          label: "Rick's Math Note",
          href: notebookUrl,
          meta: "Notebook · all courses",
          description: "Definitions, proofs, counterexamples, and problems — the complete working notebook.",
          external: true,
        },
        ...notebookNotes.map((note) => ({
          index: next(),
          label: note.title,
          href: note.sectionUrl,
          meta: `${note.course} · ${formatDate(note.date)}`,
          description: note.description,
          external: true,
        })),
      ],
    },
    {
      numeral: "II",
      title: "Writing",
      kicker: "Four essays, each a single step away.",
      links: posts.map((post) => ({
        index: next(),
        label: post.title,
        href: `/writing/${post.slug}/`,
        meta: `${formatDate(post.date)} · ${post.tags.slice(0, 2).join(" / ")}`,
        description: post.description,
      })),
    },
    {
      numeral: "III",
      title: "Visual works",
      kicker: "One door to the image archive.",
      links: [
        {
          index: next(),
          label: "Gallery",
          href: "/gallery/",
          meta: `${String(gallery.length).padStart(2, "0")} works · computed & photographed`,
          description: "Linked circles, knotted curves, a Lorenz attractor, and chalk on a blackboard.",
        },
      ],
      liveNote: {
        title: "Live on this page",
        lines: ["Riemann surface · log z", "Atlas — Hopf fibration, Calabi–Yau quintic, Klein bottle, Enneper surface"],
      },
    },
    {
      numeral: "IV",
      title: "Elsewhere",
      kicker: "The work, the person, the way in.",
      links: [
        {
          index: next(),
          label: "GitHub",
          href: siteConfig.github,
          meta: "Code · repositories",
          description: "The source behind this site and the projects around it.",
          external: true,
        },
        {
          index: next(),
          label: "About",
          href: "/about/",
          meta: "The longer version",
          description: "Logic, mathematics, code, and the habits that hold them together.",
        },
        {
          index: next(),
          label: "Contact",
          href: "/contact/",
          meta: "Questions · corrections · books",
          description: "A small inbox, open to better arguments and good problems.",
        },
      ],
    },
  ];

  return (
    <section className="section hub-section" id="index" aria-labelledby="hub-title">
      <div className="shell">
        <div className="hub-head">
          <div>
            <p className="eyebrow">Index — {serial} direct paths</p>
            <h2 className="hub-title" id="hub-title">
              The whole <em>map</em>.
            </h2>
            <p className="hub-lede">
              Every destination sits at the same depth. No index behind an index:
              each line below opens the thing itself.
            </p>
          </div>
          <div className="hub-count" aria-hidden="true">
            <OrbitMark width={30} height={30} />
            <span>{String(serial).padStart(2, "0")} / 15</span>
            <small>direct links</small>
          </div>
        </div>

        <nav className="hub-grid" aria-label="Complete site index">
          {groups.map((group) => (
            <div className="hub-group" key={group.numeral}>
              <div className="hub-group-head">
                <span className="hub-numeral">{group.numeral}</span>
                <h3>{group.title}</h3>
                <p>{group.kicker}</p>
              </div>

              <ul className="hub-list">
                {group.links.map((link) => {
                  const body = (
                    <>
                      <span className="hub-link-index">{String(link.index).padStart(2, "0")}</span>
                      <span className="hub-link-body">
                        <span className="hub-link-title">{link.label}</span>
                        <span className="hub-link-meta">{link.meta}</span>
                        <span className="hub-link-description">{link.description}</span>
                      </span>
                      <ArrowUpRight className="hub-link-arrow" width={17} height={17} aria-hidden="true" />
                    </>
                  );

                  return (
                    <li key={link.href}>
                      {link.external ? (
                        <a className="hub-link" href={link.href} target="_blank" rel="noreferrer">
                          {body}
                        </a>
                      ) : (
                        <Link className="hub-link" href={link.href}>
                          {body}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>

              {group.liveNote ? (
                <div className="hub-live">
                  <span className="hub-live-dot" aria-hidden="true" />
                  <div>
                    <p>{group.liveNote.title}</p>
                    {group.liveNote.lines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </nav>
      </div>
    </section>
  );
}
