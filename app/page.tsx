import ContactSection from "@/components/ContactSection";
import ExperienceCard from "@/components/ExperienceCard";
import HeroRole from "@/components/HeroRole";
import HomeMotion from "@/components/HomeMotion";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import SkillCards from "@/components/SkillCards";
import ToolCard from "@/components/ToolCard";
import { experience, projects, stats, tools } from "@/data/portfolio";

export default function HomePage() {
  return (
    <>
      <HomeMotion />
      <section>
        <HeroRole />

        <div className="stats">
          {stats.map((stat) => (
            <div key={stat.label.join("-")}>
              <p className="stat-value">{stat.value}</p>
              <p className="stat-label">
                {stat.label[0]}
                <br />
                {stat.label[1]}
              </p>
            </div>
          ))}
        </div>

        <SkillCards />
      </section>

      <Reveal>
        <section className="section-block">
          <SectionHeading line1="RECENT" line2="PROJECTS" />
          <div className="stack">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section-block">
          <SectionHeading line1="WORK" line2="EXPERIENCE" />
          <div className="stack">
            {experience.slice(0, 3).map((item) => (
              <ExperienceCard key={item.company} {...item} />
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section-block">
          <SectionHeading line1="PREMIUM" line2="TOOLS" />
          <div className="tools-grid">
            {tools.slice(0, 8).map((tool) => (
              <ToolCard key={tool.name} {...tool} />
            ))}
          </div>
        </section>
      </Reveal>

      <ContactSection />
    </>
  );
}
