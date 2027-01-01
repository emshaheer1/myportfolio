import { skillCards } from "@/data/portfolio";

function LayersIcon({ color }: { color: string }) {
  return (
    <svg width="38" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <polygon
        points="12 2 2 7 12 12 22 7 12 2"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <polyline
        points="2 17 12 22 22 17"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <polyline
        points="2 12 12 17 22 12"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WaveLines({ tone }: { tone: "green" | "lime" }) {
  const stroke =
    tone === "green" ? "rgba(21, 128, 61, 0.4)" : "rgba(120, 168, 28, 0.38)";

  return (
    <div className="skill-waves" aria-hidden="true">
      <svg viewBox="0 0 360 240">
        <path
          d="M-20 70 C 40 20, 90 120, 160 70 S 280 20, 380 80"
          fill="none"
          stroke={stroke}
          strokeWidth="18"
        />
        <path
          d="M-30 130 C 50 80, 110 180, 190 120 S 300 70, 400 140"
          fill="none"
          stroke={stroke}
          strokeWidth="16"
        />
        <path
          d="M-10 190 C 60 150, 130 230, 210 180 S 310 140, 390 200"
          fill="none"
          stroke={stroke}
          strokeWidth="14"
        />
      </svg>
    </div>
  );
}

export default function SkillCards() {
  return (
    <div className="skill-row">
      {skillCards.map((card) => {
        const isLime = card.tone === "lime";
        const iconColor = isLime ? "#000000" : "#ffffff";
        return (
          <article key={card.title} className={`skill-card ${card.tone}`}>
            <WaveLines tone={card.tone} />
            <LayersIcon color={iconColor} />
            <div className="skill-copy">
              <p>{card.title}</p>
              <span className="skill-link" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15 5l-1.41 1.41L18.17 11H2v2h16.17l-4.59 4.59L15 19l7-7-7-7z" />
                </svg>
              </span>
            </div>
          </article>
        );
      })}
    </div>
  );
}
