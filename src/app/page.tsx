import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { TechMarquee } from "@/components/TechMarquee";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Process } from "@/components/Process";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { getResumeHref } from "@/lib/resume";
import { personJsonLd } from "@/lib/jsonld";

export default function HomePage() {
  const resumeHref = getResumeHref();
  const year = new Date().getFullYear();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd() }} />
      <Nav resumeHref={resumeHref} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        <Process />
        <Achievements />
        <Contact resumeHref={resumeHref} />
      </main>
      <Footer year={year} />
    </>
  );
}
