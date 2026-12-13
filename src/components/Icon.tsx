const P: Record<string, string> = {
  home: "M3 11l9-8 9 8M5 10v10h14V10",
  book: "M4 4h12a3 3 0 013 3v13H7a3 3 0 01-3-3V4zM8 8h7M8 12h7",
  repeat: "M17 2l4 4-4 4M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 01-3 3H3",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  library: "M4 4v16M9 4v16M14 6l5 14M4 20h8",
  heart: "M12 21s-8-5.5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.5-8 11-8 11z",
  chart: "M4 20V4M4 20h16M8 16v-5M13 16V8M18 16v-3",
  user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",
  info: "M12 22a10 10 0 100-20 10 10 0 000 20zM12 11v6M12 7.5v.01",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  check: "M5 12l5 5L20 7",
  play: "M7 4l13 8-13 8V4z",
  stop: "M6 6h12v12H6z",
  copy: "M9 9h11v11H9zM5 15V5a1 1 0 011-1h10",
  share: "M12 3v12M7 8l5-5 5 5M5 14v6h14v-6",
  question: "M12 22a10 10 0 100-20 10 10 0 000 20zM9.5 9.5a2.5 2.5 0 115 0c0 1.7-2.5 2-2.5 4M12 17v.01",
  flame: "M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z",
  cloud: "M7 18a4 4 0 110-8 6 6 0 0111.5 1.5A3.5 3.5 0 0117 18H7z",
  alert: "M12 3l10 18H2L12 3zM12 10v5M12 18v.01",
  moon: "M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z",
  download: "M12 3v12M7 10l5 5 5-5M5 20h14",
  plus: "M12 5v14M5 12h14",
  x: "M6 6l12 12M18 6L6 18",
  arrow: "M5 12h14M13 6l6 6-6 6",
  back: "M19 12H5M11 6l-6 6 6 6",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z",
  bell: "M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8M10 21h4",
  target: "M12 22a10 10 0 100-20 10 10 0 000 20zM12 17a5 5 0 100-10 5 5 0 000 10z",
  mic: "M12 15a3 3 0 003-3V6a3 3 0 00-6 0v6a3 3 0 003 3zM6 11a6 6 0 0012 0M12 17v4",
  search: "M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3",
  image: "M3 5h18v14H3zM3 16l5-5 5 5 3-3 5 5",
  sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
  lock: "M6 11h12v9H6zM8 11V8a4 4 0 018 0v3",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z",
  volume: "M4 9v6h4l5 4V5L8 9H4zM17 9a4 4 0 010 6",
};

export function Icon({ name, className = "h-5 w-5", fill = false }: { name: keyof typeof P | string; className?: string; fill?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={fill ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={name === "more" ? 3 : 1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={P[name] ?? P.info} />
    </svg>
  );
}
