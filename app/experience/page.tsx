import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import ExperienceCard from "@/components/ExperienceCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience · Muhammad Shaheer",
};

export default function ExperiencePage() {
  return (
    <>
      <section>
        <Reveal>
          <SectionHeading as="h1" line1="WORK" line2="EXPERIENCE" />
        </Reveal>
        <div className="stack">
          {experience.map((item, index) => (
            <Reveal key={item.company} delay={index * 60}>
              <ExperienceCard {...item} />
            </Reveal>
          ))}
        </div>
      </section>
      <ContactSection />
    </>
  );
}
