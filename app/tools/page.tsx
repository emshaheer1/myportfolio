import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ToolCard from "@/components/ToolCard";
import { tools } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Tools · Muhammad Shaheer",
};

export default function ToolsPage() {
  return (
    <>
      <section>
        <Reveal>
          <SectionHeading as="h1" line1="PREMIUM" line2="TOOLS" />
        </Reveal>
        <div className="tools-grid">
          {tools.map((tool, index) => (
            <Reveal key={tool.name} delay={index * 40}>
              <ToolCard {...tool} />
            </Reveal>
          ))}
        </div>
      </section>
      <ContactSection />
    </>
  );
}
