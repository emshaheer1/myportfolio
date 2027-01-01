"use client";

import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

export default function SiteMotion() {
  useGSAP(() => {
    if (prefersReducedMotion()) return;

    gsap.from(".icon-nav", {
      y: -18,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
      clearProps: "transform,opacity",
    });

    gsap.fromTo(
      ".profile-arc path",
      { strokeDashoffset: 72 },
      {
        strokeDashoffset: 0,
        duration: 1.5,
        ease: "power2.out",
        stagger: 0.12,
      },
    );

    gsap.to(".profile-arc-lg", {
      y: 10,
      duration: 2.6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".profile-arc-sm", {
      y: -8,
      duration: 2.3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".flame-badge", {
      scale: 1.1,
      duration: 0.9,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });

  return null;
}
