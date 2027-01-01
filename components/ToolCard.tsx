import ArrowIcon from "@/components/ArrowIcon";
import ToolIcon from "@/components/ToolIcon";

type ToolCardProps = {
  name: string;
  subtitle: string;
};

export default function ToolCard({ name, subtitle }: ToolCardProps) {
  return (
    <article className="tool-card">
      <ArrowIcon />
      <div className="tool-mark" aria-hidden="true">
        <ToolIcon name={name} />
      </div>
      <div>
        <h3>{name}</h3>
        <p>{subtitle}</p>
      </div>
    </article>
  );
}
