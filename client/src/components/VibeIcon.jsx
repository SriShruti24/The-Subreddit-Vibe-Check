export default function VibeIcon({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
      <rect x="4" y="4" width="56" height="56" rx="16" fill="#FF4B4B" stroke="#111111" strokeWidth="4" />
      <circle cx="24" cy="28" r="4.5" fill="#111111" />
      <circle cx="40" cy="28" r="4.5" fill="#111111" />
      <path d="M20 40c4 5 20 5 24 0" stroke="#111111" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
}
