"use client";

import { ReactNode, useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;

      const heading = root.querySelector(".section-title, .hero-title");
      const items = root.querySelectorAll(
        ".stack > *, .tools-grid > *, .contact-form",
      );

      const timeline = gsap.timeline({
        delay: delay / 1000,
        scrollTrigger: {
          trigger: root,
          start: "top 86%",
          once: true,
        },
      });

      if (heading) {
        timeline.from(heading, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      if (items.length) {
        timeline.from(
          items,
          {
            y: 24,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          heading ? "-=0.28" : 0,
        );
      } else if (!heading) {
        timeline.from(root, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
