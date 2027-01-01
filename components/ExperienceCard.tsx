import ArrowIcon from "@/components/ArrowIcon";

type ExperienceCardProps = {
  company: string;
  summary: string;
  dates: string;
  placeholder?: boolean;
};

export default function ExperienceCard({
  company,
  summary,
  dates,
  placeholder,
}: ExperienceCardProps) {
  return (
    <article className="experience-card">
      <ArrowIcon />
      <h3>{company}</h3>
      <p>{summary}</p>
      <p className="experience-dates">{dates}</p>
      {placeholder ? <span className="placeholder-note">Placeholder</span> : null}
    </article>
  );
}
