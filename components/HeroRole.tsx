"use client";

import { useEffect, useRef, useState } from "react";
import { roles } from "@/data/portfolio";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export default function HeroRole() {
  const rootRef = useRef<HTMLDivElement>(null);
  const isFirstRef = useRef(true);
  const [index, setIndex] = useState(0);
  const role = roles[index];

  useEffect(() => {
    const root = rootRef.current;
    const title = root?.querySelector<HTMLElement>(".hero-title");
    const copy = root?.querySelector<HTMLElement>(".hero-copy");
    if (!title || !copy) return;

    let cancelled = false;
    let timer = 0;
    const reduceMotion = prefersReducedMotion();

    const goNext = () => {
      if (cancelled) return;
      setIndex((current) => (current + 1) % roles.length);
    };

    const scheduleSwap = (delay: number) => {
      timer = window.setTimeout(() => {
        if (cancelled) return;

        if (reduceMotion) {
          goNext();
          return;
        }

        gsap.to([title, copy], {
          y: -16,
          opacity: 0,
          duration: 0.38,
          stagger: 0.05,
          ease: "power2.in",
          onComplete: goNext,
        });
      }, delay);
    };

    if (isFirstRef.current) {
      isFirstRef.current = false;
      scheduleSwap(4200);
    } else if (reduceMotion) {
      scheduleSwap(3600);
    } else {
      gsap.fromTo(
        [title, copy],
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          onComplete: () => scheduleSwap(3400),
        },
      );
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      gsap.killTweensOf([title, copy]);
    };
  }, [index]);

  return (
    <div ref={rootRef} className="hero-role">
      <h1 className="hero-title">
        {role.line1}
        <br />
        <span className="ghost">{role.line2}</span>
      </h1>
      <p className="hero-copy">{role.description}</p>
    </div>
  );
}
