type ToolIconProps = {
  name: string;
};

export default function ToolIcon({ name }: ToolIconProps) {
  switch (name) {
    case "React.js":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.2">
            <ellipse cx="12" cy="12" rx="10" ry="4.2" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#ffffff" />
          <path
            d="M8.2 7.4h1.7l6.1 9.2h-1.8L9.9 10v6.6H8.2V7.4Zm7.1 0H17v6.3h-1.7V7.4Z"
            fill="#000000"
          />
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="3" fill="#3178C6" />
          <path
            d="M13.4 17.6v-1.7c.5.3 1.1.6 1.8.6.7 0 1.1-.3 1.1-.8 0-.4-.3-.7-1.3-1.1-1.5-.6-2.2-1.3-2.2-2.6 0-1.5 1.2-2.6 3.1-2.6.9 0 1.6.2 2.1.5v1.6c-.5-.3-1.1-.5-1.8-.5-.7 0-1.1.3-1.1.8 0 .4.3.7 1.4 1.1 1.5.6 2.2 1.3 2.2 2.6 0 1.6-1.2 2.6-3.3 2.6-.9 0-1.6-.2-2-.5ZM6.2 11.1h5.3V9.5H4.6v1.6h1.6v6.5h1.8v-6.5Z"
            fill="#ffffff"
          />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2.2 20.2 7v10L12 21.8 3.8 17V7L12 2.2Z"
            fill="#539E43"
          />
          <path
            d="M12 6.4c-1.8 0-3.1.9-3.1 2.4 0 1.6 1.1 2.1 2.7 2.6 1.2.4 1.6.6 1.6 1.2 0 .5-.5.9-1.3.9-.9 0-1.6-.4-2.1-1l-1.2 1c.7.9 1.8 1.5 3.3 1.5 1.9 0 3.2-1 3.2-2.5 0-1.6-1-2.2-2.8-2.7-1.1-.3-1.5-.6-1.5-1.1 0-.5.4-.8 1.1-.8.7 0 1.3.3 1.7.8l1.2-1c-.6-.8-1.6-1.3-2.8-1.3Z"
            fill="#ffffff"
          />
        </svg>
      );
    case "AWS":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <text
            x="12"
            y="12.2"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="8.2"
            fontWeight="700"
            fontFamily="Arial, sans-serif"
          >
            aws
          </text>
          <path
            d="M5.4 16.6c2 1.6 4.4 2.4 6.8 2.4s4.7-.8 6.6-2.2"
            fill="none"
            stroke="#22C55E"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path d="M17.8 15.4 20.4 16.8l-2.6.9Z" fill="#22C55E" />
        </svg>
      );
    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12.1 2.2c.3 2.6 1.8 4.3 3.3 6.1 1.6 1.9 3.1 3.8 3.1 6.6 0 3.3-2.2 5.8-5.3 6.7v-3.3c1.6-.6 2.6-1.9 2.6-3.5 0-2.1-1.3-3.6-2.7-5.3-1.3 1.6-2.6 3.1-2.6 5.3 0 1.6 1 2.9 2.6 3.5v3.3C8.9 20.7 6.7 18.2 6.7 14.9c0-2.8 1.5-4.7 3.1-6.6 1.5-1.8 3-3.5 3.3-6.1Z"
            fill="#13AA52"
          />
          <path d="M12.1 18.3v3.5c-.4.1-.8.1-1.1 0v-3.4c.3.1.7.1 1.1-.1Z" fill="#B8C4C2" />
        </svg>
      );
    case "Python":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M11.9 2.2c-3.3 0-3.1 1.4-3.1 1.4v1.5h3.2v.5H6.6S4 5.3 4 8.6s1.8 3.2 1.8 3.2h1.1V10s-.1-1.8 1.8-1.8h3.1s1.7 0 1.7-1.7V3.9s.3-1.7-1.6-1.7Zm-1.7 1.1c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21.8c3.3 0 3.1-1.4 3.1-1.4v-1.5h-3.2v-.5h5.4s2.6.3 2.6-3.1-1.8-3.2-1.8-3.2h-1.1V14s.1 1.8-1.8 1.8H12s-1.7 0-1.7 1.7v2.6s-.3 1.7 1.8 1.7Zm1.7-1.1c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case "Figma":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8.5 2.5H12v5H8.5a2.5 2.5 0 0 1 0-5Z" fill="#22C55E" />
          <path d="M12 2.5h3.5a2.5 2.5 0 0 1 0 5H12v-5Z" fill="#4ADE80" />
          <path d="M8.5 7.5H12v5H8.5a2.5 2.5 0 0 1 0-5Z" fill="#A259FF" />
          <path d="M12 10a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0Z" fill="#1ABCFE" />
          <path d="M8.5 12.5H12v2.5a2.5 2.5 0 1 1-3.5-2.5Z" fill="#0ACF83" />
        </svg>
      );
    case "Galileo AI":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2.4 13.4 8l5.6 1.4L13.4 10.8 12 16.4 10.6 10.8 5 9.4 10.6 8 12 2.4Z"
            fill="#C5FF41"
          />
          <path
            d="M18.2 13.2 19 16l2.8.8L19 17.6 18.2 20.4 17.4 17.6 14.6 16.8 17.4 16 18.2 13.2Z"
            fill="#22C55E"
          />
          <path
            d="M6.2 14.4 6.8 16.4 8.8 17 6.8 17.6 6.2 19.6 5.6 17.6 3.6 17 5.6 16.4 6.2 14.4Z"
            fill="#4ADE80"
          />
        </svg>
      );
    case "Uizard":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 3.2 14.1 8l5.2.5-3.9 3.4 1.2 5.1L12 14.6 7.4 17l1.2-5.1L4.7 8.5 9.9 8 12 3.2Z"
            fill="#22C55E"
          />
          <path
            d="M16.8 15.2 20.6 21H18l-1.5-2.4L15 21h-2.5l3.3-5.8Z"
            fill="#C5FF41"
          />
        </svg>
      );
    case "Git":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M21.6 11.2 12.8 2.4a1.7 1.7 0 0 0-2.4 0L8.6 4.2l2.3 2.3a2 2 0 0 1 2.5 2.5l2.2 2.2a2 2 0 1 1-1.1 1.1l-2.1-2.1v5.4a2 2 0 1 1-1.6 0V10a2 2 0 0 1-1.1-2.6L7.5 5.2 2.4 10.3a1.7 1.7 0 0 0 0 2.4l8.8 8.8a1.7 1.7 0 0 0 2.4 0l8-8a1.7 1.7 0 0 0 0-2.3Z"
            fill="#22C55E"
          />
        </svg>
      );
    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.93.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86v2.76c0 .26.18.58.69.48A10 10 0 0 0 12 2Z"
            fill="#ffffff"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#22c55e" />
        </svg>
      );
  }
}
