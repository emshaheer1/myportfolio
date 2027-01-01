import Image from "next/image";
import { profile } from "@/data/portfolio";

export default function ProfileCard() {
  return (
    <aside className="profile-card">
      <div className="profile-arc profile-arc-lg" aria-hidden="true">
        <svg viewBox="0 0 194 100">
          <path
            d="M 2 36 C 22 82 64 98 97 98 C 132 98 174 80 192 34"
            fill="none"
            stroke="#22c55e"
            strokeWidth="3"
            strokeDasharray="8 9"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="photo-frame">
        <Image
          src={profile.photo}
          alt={profile.name}
          fill
          sizes="240px"
          preload
          fetchPriority="high"
          style={{ objectFit: "cover", objectPosition: "center 12%" }}
        />
      </div>

      <p className="profile-name">{profile.name}</p>

      <div className="flame-stage">
        <div className="profile-arc profile-arc-sm" aria-hidden="true">
          <svg viewBox="0 0 270 166">
            <path
              d="M 6 148 C 48 42 128 10 214 30"
              fill="none"
              stroke="#22c55e"
              strokeWidth="3"
              strokeDasharray="8 9"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <span className="flame-badge" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 3s2.2 3.1 2.2 5.4c0 1.3-.7 2.3-1.6 2.9.9-.2 2.6-1.3 3.3-3.3 1.6 2.1 2.6 4.1 2.6 6.3A6.5 6.5 0 0 1 12 21a6.5 6.5 0 0 1-6.5-6.7c0-3.6 2.6-6.2 4.3-8.1C11 4.8 12 3 12 3Z"
              fill="#ffffff"
            />
          </svg>
        </span>
      </div>

      <p className="profile-bio">{profile.shortBio}</p>

      <div className="socials">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.93.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86v2.76c0 .26.18.58.69.48A10 10 0 0 0 12 2Z" />
          </svg>
        </a>
        <a href={`mailto:${profile.email}`} aria-label="Email">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect
              x="3.5"
              y="5.5"
              width="17"
              height="13"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <path
              d="m5 8 7 5 7-5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </aside>
  );
}
