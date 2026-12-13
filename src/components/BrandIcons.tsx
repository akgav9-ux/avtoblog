type P = { className?: string };

export function ToyotaIcon({ className }: P) {
  return (
    <svg viewBox="0 0 40 26" className={className} fill="none" stroke="currentColor" strokeWidth="2.3">
      <ellipse cx="20" cy="13" rx="18" ry="11" />
      <ellipse cx="20" cy="13" rx="7.4" ry="11" />
      <ellipse cx="20" cy="9.6" rx="16.4" ry="4.4" />
    </svg>
  );
}

export function BmwIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <circle cx="12" cy="12" r="11" fill="#20262e" />
      <circle cx="12" cy="12" r="7.1" fill="#fff" />
      <path d="M12 4.9A7.1 7.1 0 0 1 19.1 12H12Z" fill="#3d9be9" />
      <path d="M12 19.1A7.1 7.1 0 0 1 4.9 12H12Z" fill="#3d9be9" />
    </svg>
  );
}

export function MercedesIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor">
      <circle cx="12" cy="12" r="10" strokeWidth="1.7" />
      <path d="M12 2.2V12M12 12l-8.4 5.9M12 12l8.4 5.9" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function KiaIcon({ className }: P) {
  return (
    <span className={`${className ?? ""} text-[13px] font-extrabold italic leading-none tracking-tight`}>
      KIA
    </span>
  );
}

export function HyundaiIcon({ className }: P) {
  return (
    <svg viewBox="0 0 28 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <ellipse cx="14" cy="10" rx="13" ry="8.4" />
      <path d="M9.6 5.6 12 14.4M16 5.6l2.4 8.8M10.7 10.5l6.6-.9" strokeLinecap="round" />
    </svg>
  );
}

export function VwIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M6.8 6.2 10.2 15.8 12 11.2l1.8 4.6 3.4-9.6" strokeLinecap="round" />
    </svg>
  );
}

export function RenaultIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeLinejoin="round">
      <path d="M12 2.5 21 12l-9 9.5L3 12Z" strokeWidth="2" />
      <path d="M12 7.2 16.6 12 12 16.8 7.4 12Z" strokeWidth="1.5" />
    </svg>
  );
}

export function AudiIcon({ className }: P) {
  return (
    <svg viewBox="0 0 40 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="8" cy="10" r="6.4" />
      <circle cx="16" cy="10" r="6.4" />
      <circle cx="24" cy="10" r="6.4" />
      <circle cx="32" cy="10" r="6.4" />
    </svg>
  );
}

export function LadaIcon({ className }: P) {
  return (
    <svg viewBox="0 0 28 18" className={className} fill="none" stroke="currentColor" strokeWidth="1.7">
      <ellipse cx="14" cy="9" rx="13" ry="7.6" />
      <path d="M7 12.6C10 8.6 17 6.6 21.6 7.1 18 9.1 14 11.6 12.4 13.6Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SkodaIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="12" cy="12" r="10" />
      <path d="M6 13.6 15 8.4h4l-6.6 5.6h4v2.6H9.6v-2.6Z" fill="currentColor" stroke="none" />
    </svg>
  );
}
