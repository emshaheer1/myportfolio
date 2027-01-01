import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects · Muhammad Shaheer",
};

export default function ProjectsPage() {
  return (
    <>
      <section>
        <Reveal>
          <SectionHeading as="h1" line1="RECENT" line2="PROJECTS" />
        </Reveal>
        <div className="stack">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 60}>
              <ProjectCard {...project} />
            </Reveal>
          ))}
        </div>
      </section>
      <ContactSection />
    </>
  );
}
