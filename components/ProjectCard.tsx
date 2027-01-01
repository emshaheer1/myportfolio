import Image from "next/image";
import ArrowIcon from "@/components/ArrowIcon";

type ProjectCardProps = {
  title: string;
  subtitle: string;
  href: string;
  image: string;
  placeholder?: boolean;
};

export default function ProjectCard({
  title,
  subtitle,
  href,
  image,
  placeholder,
}: ProjectCardProps) {
  const content = (
    <>
      <ArrowIcon />
      <div className="project-thumb">
        <Image src={image} alt={`${title} preview`} fill sizes="130px" />
      </div>
      <div className="project-copy">
        <h3>{title}</h3>
        <p>{subtitle}</p>
        {placeholder ? <span className="placeholder-note">Placeholder</span> : null}
      </div>
    </>
  );

  if (placeholder || href === "#") {
    return <article className="project-card">{content}</article>;
  }

  return (
    <a className="project-card" href={href} target="_blank" rel="noreferrer">
      {content}
    </a>
  );
}
