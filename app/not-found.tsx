import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";

export default function NotFound() {
  return (
    <section>
      <SectionHeading as="h1" line1="PAGE NOT" line2="FOUND" />
      <p className="hero-copy">The page you are looking for does not exist.</p>
      <p className="hero-copy">
        <Link href="/">Back to home</Link>
      </p>
    </section>
  );
}
