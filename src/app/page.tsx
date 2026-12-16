import type { Metadata } from "next";
import AtlasGallery from "@/components/atlas/AtlasGallery";
import Hero from "@/components/Hero";
import HubIndex from "@/components/HubIndex";
import RiemannSurface from "@/components/riemann/RiemannSurface";

export const metadata: Metadata = {
  title: { absolute: "Rick Ren" },
  description:
    "One page, every door: the mathematics notebook, essays, gallery, Atlas, and contact.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <HubIndex />
      <RiemannSurface />
      <section id="atlas" className="atlas-home" aria-label="Atlas">
        <AtlasGallery />
      </section>

      <section className="section hub-colophon" aria-labelledby="hub-colophon-title">
        <div className="shell hub-colophon-grid">
          <div>
            <p className="eyebrow">Coda</p>
            <h2 id="hub-colophon-title">
              Dive deep. <em>Dive strong.</em>
            </h2>
          </div>
          <div className="hub-colophon-copy">
            <p>
              I&apos;m Rick Ren, a mathematics student interested in logic, geometry, and code.
              The notebook is where the work accumulates; the essays are where it is rehearsed
              in public; the images are what remains when the notation falls away.
            </p>
            <blockquote>
              The goal is not to look clever. It is to make the structure unavoidable.
            </blockquote>
          </div>
        </div>
      </section>
    </>
  );
}
