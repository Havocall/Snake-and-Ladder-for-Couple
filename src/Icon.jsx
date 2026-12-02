// Ikon SVG garis tipis, satu gaya untuk seluruh aplikasi (pengganti emoji).
const P = {
  logo: (
    <>
      <path d="M10 19s-6-3.8-6-8.6A3.4 3.4 0 0 1 10 8.2a3.4 3.4 0 0 1 6 2.2" />
      <path d="M15 21s-5-3.2-5-7.2A2.9 2.9 0 0 1 15 12a2.9 2.9 0 0 1 5 1.8c0 4-5 7.2-5 7.2z" />
    </>
  ),
  fire: <path d="M12 3c1 3 4 4.5 4 9a4 4 0 0 1-8 0c0-1.6.8-2.7 1.6-3.5C10 10.5 11 11 11 11c0-2.5 0-5 1-8z" />,
  snake: (
    <>
      <path d="M4 19c3 0 4-3 7-3s3 3 6 3 3-4 0-6-6-1-6-4 3-5 6-5" />
      <circle cx="17.6" cy="4.2" r=".5" />
    </>
  ),
  ladder: <path d="M8 3v18M16 3v18M8 7h8M8 11h8M8 15h8M8 19h8" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  question: (
    <>
      <path d="M9 9a3 3 0 1 1 4.5 2.6c-.9.5-1.5 1.1-1.5 2.4" />
      <circle cx="12" cy="18" r=".6" />
    </>
  ),
  dice: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <circle cx="9" cy="9" r=".8" />
      <circle cx="15" cy="15" r=".8" />
      <circle cx="12" cy="12" r=".8" />
    </>
  ),
  together: (
    <>
      <circle cx="9" cy="12" r="6" />
      <circle cx="15" cy="12" r="6" />
    </>
  ),
  crown: <path d="M4 8l4 4 4-6 4 6 4-4-2 10H6z" />,
  hanger: <path d="M12 7a2 2 0 1 1 2-2M12 7v2L3 16h18l-9-7" />,
  speaker: (
    <>
      <path d="M4 10v4h4l5 4V6l-5 4z" />
      <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" />
    </>
  ),
  mute: (
    <>
      <path d="M4 10v4h4l5 4V6l-5 4z" />
      <path d="M16 9.5l5 5M21 9.5l-5 5" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V6l10-2v12" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="16" r="2" />
    </>
  ),
  pause: <path d="M9 5v14M15 5v14" />,
  play: <path d="M8 5l11 7-11 7z" />,
  down: <path d="M12 5v14M6 13l6 6 6-6" />,
  book: (
    <>
      <path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" />
      <path d="M5 17a3 3 0 0 1 3-3h10" />
    </>
  ),
  refresh: <path d="M20 11a8 8 0 1 0-2 5.3M20 4v7h-7" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  skip: <path d="M5 5l10 7-10 7zM19 5v14" />,
  timer: (
    <>
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 9.5v4l2.5 2M9.5 2.5h5M12 2.5V6M18.5 6.5l1.5-1.5" />
    </>
  ),
  petal: <path d="M12 3c4 4 4 10 0 18-4-8-4-14 0-18z" fill="currentColor" stroke="none" />,
};

export default function Icon({ name, size = '1em', className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24" width={size} height={size} className={`ico ${className}`.trim()}
      aria-hidden="true" focusable="false" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
    >
      {P[name]}
    </svg>
  );
}
