export default function Logo() {
  return (
    <span className="flex shrink-0 items-center gap-2">
      <svg
        viewBox="0 0 58 30"
        className="h-7 w-[52px] text-brand-500"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2 22h7M18 22h15M42 22h14" />
        <path d="M8 22c0-4 2.4-6.2 6.2-7l3.6-5.6C18.9 7.6 21 6.5 23.3 6.5h8.4c2.3 0 4.5 1 5.9 2.8l3.8 5.2c4.2.9 6.6 3 6.6 7" />
        <circle cx="13.5" cy="22" r="4.2" fill="#fff" />
        <circle cx="37.5" cy="22" r="4.2" fill="#fff" />
      </svg>
      <span className="text-[24px] font-extrabold leading-none tracking-tight">
        <span className="text-ink-900">Авто</span>
        <span className="text-brand-500">Блог</span>
      </span>
    </span>
  );
}