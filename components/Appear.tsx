"use client";

import { ReactNode, useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

type AppearProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export default function Appear({
  children,
  className = "",
  delay = 0,
}: AppearProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;

      gsap.from(ref.current, {
        y: 22,
        opacity: 0,
        duration: 0.85,
        delay: delay / 1000,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
