"use client";

import { Allura } from "next/font/google";
import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const allura = Allura({
  subsets: ["latin"],
  weight: "400",
});

export default function Signature() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const name = root.querySelector<HTMLElement>(".signature-name");
      const pen = root.querySelector<HTMLElement>(".signature-pen");
      const role = root.querySelector<HTMLElement>(".signature-role");
      if (!name || !pen || !role) return;

      if (prefersReducedMotion()) {
        name.style.setProperty("--sign-progress", "100%");
        gsap.set(pen, { opacity: 0 });
        gsap.set(role, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(role, { opacity: 0, y: 8 });
      gsap.set(pen, { opacity: 0, left: "0%", top: "46%" });

      const draw = { value: 0 };
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 92%",
          once: true,
        },
      });

      timeline
        .to(pen, { opacity: 1, duration: 0.4, ease: "power1.out" })
        .to(
          draw,
          {
            value: 108,
            duration: 6.4,
            ease: "none",
            onUpdate: () => {
              const progress = Math.min(draw.value, 100);
              const wave = Math.sin(progress * 0.38) * 7;
              const tilt = -30 + Math.sin(progress * 0.34) * 7;
              name.style.setProperty("--sign-progress", `${draw.value}%`);
              pen.style.left = `${progress}%`;
              pen.style.top = `calc(46% + ${wave}px)`;
              pen.style.transform = `translate(-18%, -78%) rotate(${tilt}deg)`;
            },
          },
          "+=0.15",
        )
        .to(pen, { opacity: 0, duration: 0.4, ease: "power1.in" })
        .to(role, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
        });
    },
    { scope: rootRef },
  );

  return (
    <footer ref={rootRef} className="signature-footer">
      <div className="signature-block">
        <div className="signature-write">
          <p className={`signature-name ${allura.className}`}>Muhammad Shaheer</p>
          <span className="signature-pen" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path
                d="M6.2 25.8 8 20.4 22.7 5.7a2.1 2.1 0 0 1 3 0l.6.6a2.1 2.1 0 0 1 0 3L11.6 24l-5.4 1.8Z"
                fill="#f4f4f4"
              />
              <path d="M20.8 7.6 24.4 11.2" stroke="#151312" strokeWidth="1.4" />
              <path d="M8 20.4 11.6 24" stroke="#22c55e" strokeWidth="1.5" />
              <path d="M6.2 25.8 8.7 24.9 7.1 23.3 6.2 25.8Z" fill="#22c55e" />
            </svg>
          </span>
        </div>
        <p className="signature-role">Full Stack Developer</p>
      </div>
    </footer>
  );
}
