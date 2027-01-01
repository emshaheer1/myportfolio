type SectionHeadingProps = {
  line1: string;
  line2: string;
  as?: "h1" | "h2";
};

export default function SectionHeading({
  line1,
  line2,
  as = "h2",
}: SectionHeadingProps) {
  const Tag = as;
  const className = as === "h1" ? "hero-title" : "section-title";

  return (
    <Tag className={className}>
      {line1}
      <br />
      <span className="ghost">{line2}</span>
    </Tag>
  );
}
