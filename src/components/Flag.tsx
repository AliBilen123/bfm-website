// Flaggen als SVG statt Emoji: Windows stellt Flaggen-Emojis nur als Buchstaben (DE, GB, …) dar.

const flags: Record<string, React.ReactNode> = {
  de: (
    <>
      <rect width="30" height="20" fill="#FFCE00" />
      <rect width="30" height="13.33" fill="#DD0000" />
      <rect width="30" height="6.67" fill="#000" />
    </>
  ),
  en: (
    <>
      <rect width="30" height="20" fill="#012169" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" strokeWidth="4" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="1.5" />
      <path d="M15,0 V20 M0,10 H30" stroke="#fff" strokeWidth="6" />
      <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3.5" />
    </>
  ),
  tr: (
    <>
      <rect width="30" height="20" fill="#E30A17" />
      <circle cx="11.5" cy="10" r="5" fill="#fff" />
      <circle cx="12.75" cy="10" r="4" fill="#E30A17" />
      <polygon
        fill="#fff"
        points="14.60,10.00 15.95,9.53 15.98,8.10 16.85,9.24 18.22,8.82 17.40,10.00 18.22,11.18 16.85,10.76 15.98,11.90 15.95,10.47"
      />
    </>
  ),
  ar: (
    <>
      <rect width="30" height="20" fill="#006C35" />
      <path
        d="M8,8.5 q1.5,-2 3,0 t3,0 t3,0 t3,0 t2,-0.5"
        fill="none"
        stroke="#fff"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path d="M8.5,13 H21 l1.2,-0.6" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" />
    </>
  ),
  ru: (
    <>
      <rect width="30" height="20" fill="#D52B1E" />
      <rect width="30" height="13.33" fill="#0039A6" />
      <rect width="30" height="6.67" fill="#fff" />
    </>
  ),
};

export default function Flag({ code, className = "" }: { code: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 30 20"
      aria-hidden="true"
      className={`inline-block w-5 h-[13px] shrink-0 rounded-[2px] ring-1 ring-black/10 ${className}`}
      preserveAspectRatio="xMidYMid slice"
    >
      {flags[code]}
    </svg>
  );
}
