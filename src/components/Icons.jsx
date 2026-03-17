function createIcon(children) {
  return function Icon({ className }) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    );
  };
}

export const SoftwareIcon = createIcon(
  <>
    <rect x="3" y="4" width="18" height="14" rx="2" />
    <path d="M8 20h8" />
    <path d="M10 9l-2 3 2 3" />
    <path d="M14 9l2 3-2 3" />
  </>,
);

export const PythonIcon = createIcon(
  <>
    <path d="M9 3h4a3 3 0 0 1 3 3v3H9a3 3 0 0 0-3 3v1" />
    <path d="M15 21h-4a3 3 0 0 1-3-3v-3h7a3 3 0 0 0 3-3v-1" />
    <circle cx="10" cy="6.5" r="0.5" fill="currentColor" />
    <circle cx="14" cy="17.5" r="0.5" fill="currentColor" />
  </>,
);

export const AnalyticsIcon = createIcon(
  <>
    <path d="M4 20V8" />
    <path d="M10 20V4" />
    <path d="M16 20v-6" />
    <path d="M22 20V11" />
  </>,
);

export const AIIcon = createIcon(
  <>
    <circle cx="12" cy="12" r="3.5" />
    <path d="M12 2v3" />
    <path d="M12 19v3" />
    <path d="M4.93 4.93l2.12 2.12" />
    <path d="M16.95 16.95l2.12 2.12" />
    <path d="M2 12h3" />
    <path d="M19 12h3" />
    <path d="M4.93 19.07l2.12-2.12" />
    <path d="M16.95 7.05l2.12-2.12" />
  </>,
);

export const ImpactIcon = createIcon(
  <>
    <path d="M12 21s-6-4.35-8-8.58C2.2 9.45 4.24 6 7.55 6c1.85 0 3.1.94 4.45 2.47C13.35 6.94 14.6 6 16.45 6 19.76 6 21.8 9.45 20 12.42 18 16.65 12 21 12 21z" />
  </>,
);

export const GlobalIcon = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3a14.5 14.5 0 0 1 0 18" />
    <path d="M12 3a14.5 14.5 0 0 0 0 18" />
  </>,
);

export const ArrowRightIcon = createIcon(
  <>
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </>,
);

export const ArrowUpRightIcon = createIcon(
  <>
    <path d="M7 17L17 7" />
    <path d="M8 7h9v9" />
  </>,
);

export const GithubIcon = createIcon(
  <>
    <path d="M9 19c-4.5 1.4-4.5-2.5-6-3m12 6v-3.5a3.04 3.04 0 0 0-.8-2.1c2.6-.3 5.3-1.3 5.3-5.9A4.6 4.6 0 0 0 18.3 7a4.3 4.3 0 0 0-.1-3.2s-1-.3-3.3 1.2a11.4 11.4 0 0 0-6 0C6.6 3.5 5.6 3.8 5.6 3.8A4.3 4.3 0 0 0 5.5 7a4.6 4.6 0 0 0-1.2 3.5c0 4.6 2.7 5.6 5.3 5.9A3.04 3.04 0 0 0 8.8 18.5V22" />
  </>,
);

export const iconMap = {
  software: SoftwareIcon,
  python: PythonIcon,
  analytics: AnalyticsIcon,
  ai: AIIcon,
  impact: ImpactIcon,
  global: GlobalIcon,
};

