import type { SubjectIconName } from "@/data/curriculum";
import type { SVGProps } from "react";

type SubjectIconProps = SVGProps<SVGSVGElement> & {
  name: SubjectIconName;
};

export function SubjectIcon({ name, ...props }: SubjectIconProps) {
  const shared = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };

  switch (name) {
    case "flask":
      return (
        <svg {...shared}>
          <path d="M9 3h6M10 3v5.2L4.7 18a2 2 0 0 0 1.8 3h11a2 2 0 0 0 1.8-3L14 8.2V3" />
          <path d="M8 14h8M10.5 10.5h.01M14 17h.01" />
        </svg>
      );
    case "book":
      return (
        <svg {...shared}>
          <path d="M12 6.2C10.4 4.8 8.4 4 5.7 4c-.9 0-1.8.1-2.7.4v14.2c1.7-.5 3.3-.6 5.5-.1 1.4.3 2.6.9 3.5 1.7 1-.8 2.2-1.4 3.6-1.7 2.1-.5 3.8-.4 5.4.1V4.4c-.9-.3-1.8-.4-2.7-.4-2.7 0-4.6.8-6.3 2.2Z" />
          <path d="M12 6.2v14" />
          <path d="M7 9h2.5M7 12.5h2.5" />
        </svg>
      );
    case "globe":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.4 2.4 3.6 5.4 3.6 9s-1.2 6.6-3.6 9c-2.4-2.4-3.6-5.4-3.6-9S9.6 5.4 12 3Z" />
          <path d="M6.3 7.8c1.7.9 3.6 1.4 5.7 1.4s4-.5 5.7-1.4M6.3 16.2c1.7-.9 3.6-1.4 5.7-1.4s4 .5 5.7 1.4" />
        </svg>
      );
    case "calculator":
      return (
        <svg {...shared}>
          <rect x="4.5" y="3" width="15" height="18" rx="2.5" />
          <rect x="7.5" y="6" width="9" height="4" rx="1" />
          <path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01M16 17.5h.01" />
        </svg>
      );
    case "map":
      return (
        <svg {...shared}>
          <path d="m9 18-5.2 2.4a.8.8 0 0 1-1.1-.7V6.6c0-.3.2-.6.5-.8L9 3l6 3 5.2-2.4a.8.8 0 0 1 1.1.7v13.1c0 .3-.2.6-.5.8L15 21l-6-3Z" />
          <path d="M9 3v15M15 6v15" />
          <path d="M12 8.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
        </svg>
      );
    case "cpu":
      return (
        <svg {...shared}>
          <rect x="6" y="6" width="12" height="12" rx="2.5" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
          <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
        </svg>
      );
  }
}
