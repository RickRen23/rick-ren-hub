import type { Metadata } from "next";
import NotebookPreview from "@/components/NotebookPreview";
import { notebookNotes, notebookUrl } from "@/content/notes";
import { ArrowUpRight } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Notes",
  description: "Selected pages from Rick's mathematics notebook: measure theory, asymptotic order, and the smooth geometry of GL(n).",
  alternates: { canonical: "/notes/" },
};

export default function NotesPage() {
  return (
    <>
      <header className="page-hero shell">
        <p className="eyebrow page-kicker">The working notebook</p>
        <h1 className="page-title">Follow the <em>reasoning</em>.</h1>
        <p className="page-lede">Definitions, proofs, counterexamples, and the questions between them. Three pages from the notebook — measure theory, asymptotic order, and a global diffeomorphism — with room to read before following a link.</p>
        <a className="text-button notes-home-link" href={notebookUrl} target="_blank" rel="noreferrer">Explore the full notebook <ArrowUpRight width={15} height={15} /></a>
      </header>
      <section className="section" aria-label="Selected mathematical notes">
        <div className="shell notes-library">
          {notebookNotes.map((note, index) => (
            <div className="notes-library-row" key={note.id}>
              <div className="notes-context"><p className="eyebrow">{String(index + 1).padStart(2, "0")} · {note.course}</p><h2>{note.description}</h2><div className="note-topic-list">{note.tags.slice(1, 4).map((tag) => <span key={tag}>{tag}</span>)}</div></div>
              <NotebookPreview noteIds={[note.id]} id={`note-${note.id}`} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
