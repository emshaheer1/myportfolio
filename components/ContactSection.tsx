import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function ContactSection() {
  return (
    <Reveal>
      <section className="section-block" id="contact">
        <SectionHeading line1="LET'S WORK" line2="TOGETHER" />
        <ContactForm />
      </section>
    </Reveal>
  );
}
