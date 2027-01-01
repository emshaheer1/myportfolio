"use client";

import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

export default function HomeMotion() {
  useGSAP(() => {
    if (prefersReducedMotion()) return;

    const timeline = gsap.timeline({ delay: 0.18 });

    timeline
      .from(".hero-title", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform,opacity",
      })
      .from(
        ".hero-copy",
        {
          y: 18,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        "-=0.4",
      )
      .from(
        ".stats > div",
        {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        "-=0.28",
      )
      .from(
        ".skill-card",
        {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        "-=0.22",
      );

    gsap.utils.toArray<HTMLElement>(".stat-value").forEach((node) => {
      const raw = node.textContent ?? "";
      const value = Number.parseInt(raw.replace(/\D/g, ""), 10);
      if (!Number.isFinite(value)) return;

      const prefix = raw.startsWith("+") ? "+" : "";
      const width = raw.replace("+", "").length;
      const counter = { n: 0 };

      gsap.to(counter, {
        n: value,
        duration: 1.15,
        delay: 0.45,
        ease: "power2.out",
        onUpdate: () => {
          node.textContent = `${prefix}${String(Math.round(counter.n)).padStart(width, "0")}`;
        },
      });
    });

    gsap.to(".skill-waves", {
      x: 10,
      duration: 3.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.25,
    });
  });

  return null;
}
