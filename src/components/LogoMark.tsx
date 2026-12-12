type LogoMarkProps = {
  className?: string;
};

export function LogoMark({ className = "size-10" }: LogoMarkProps) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br from-teal-600 via-emerald-600 to-teal-800 text-white shadow-lg shadow-teal-900/20 ring-1 ring-white/20 ${className}`}
      aria-hidden="true"
    >
      <span className="absolute -top-2 -end-2 size-5 rounded-full bg-white/15 blur-[2px]" />
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="relative size-[62%]"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 6.5c2.8 0 5 .8 8 2.8 3-2 5.2-2.8 8-2.8v11c-2.8 0-5 .8-8 2.8-3-2-5.2-2.8-8-2.8v-11Z" />
        <path d="M12 9.3v11" />
        <path d="m12 2 .7 1.9L15 4.6l-2.3.7L12 7.2l-.7-1.9L9 4.6l2.3-.7L12 2Z" fill="currentColor" stroke="none" />
      </svg>
    </span>
  );
}
