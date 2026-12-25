/** 统一的线性图标集：1.2–1.4 描边，24 视框，颜色跟随 currentColor */
const paths = {
  phone: (
    <path
      d="M7 3.5h3l1.2 3.4-1.9 1.5a11 11 0 005.3 5.3l1.5-1.9 3.4 1.2v3c0 .9-.7 1.6-1.6 1.6A15.4 15.4 0 015.4 5.1C5.4 4.2 6.1 3.5 7 3.5z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
  ),
  mail: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2" stroke="currentColor" strokeWidth="1.3" />
      <path d="M3.2 6.4L12 12.6l8.8-6.2" stroke="currentColor" strokeWidth="1.3" />
    </>
  ),
  pin: (
    <>
      <path
        d="M12 21s7-6.3 7-11.2A7 7 0 005 9.8C5 14.7 12 21 12 21z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="9.6" r="2.4" stroke="currentColor" strokeWidth="1.3" />
    </>
  ),
  pen: (
    <>
      <path d="M4 20l4.2-1 9.4-9.4-3.2-3.2L5 15.8 4 20z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M13.6 6.4l3.2 3.2" stroke="currentColor" strokeWidth="1.3" />
    </>
  ),
  film: (
    <>
      <rect x="2.8" y="5" width="18.4" height="14" rx="1.6" stroke="currentColor" strokeWidth="1.3" />
      <path d="M7.6 5v14M16.4 5v14M2.8 12h18.4" stroke="currentColor" strokeWidth="1.2" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7.4" height="7.4" rx="1.2" stroke="currentColor" strokeWidth="1.3" />
      <rect x="13.6" y="3" width="7.4" height="7.4" rx="1.2" stroke="currentColor" strokeWidth="1.3" />
      <rect x="3" y="13.6" width="7.4" height="7.4" rx="1.2" stroke="currentColor" strokeWidth="1.3" />
      <rect x="13.6" y="13.6" width="7.4" height="7.4" rx="1.2" stroke="currentColor" strokeWidth="1.3" />
    </>
  ),
  spark: (
    <>
      <path d="M12 2.8l2 6.1 6.2 2-6.2 2-2 6.1-2-6.1-6.2-2 6.2-2 2-6.1z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
    </>
  ),
  flow: (
    <>
      <rect x="2.8" y="3.4" width="7" height="5.4" rx="1.2" stroke="currentColor" strokeWidth="1.25" />
      <rect x="14.2" y="3.4" width="7" height="5.4" rx="1.2" stroke="currentColor" strokeWidth="1.25" />
      <rect x="8.5" y="15.2" width="7" height="5.4" rx="1.2" stroke="currentColor" strokeWidth="1.25" />
      <path d="M6.3 8.8v3.4h11.4V8.8M12 12.2v3" stroke="currentColor" strokeWidth="1.2" />
    </>
  ),
  stage: (
    <>
      <path d="M4 4l5 9M20 4l-5 9" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      <rect x="3" y="15.5" width="18" height="3.5" rx="1" stroke="currentColor" strokeWidth="1.25" />
    </>
  ),
  megaphone: (
    <>
      <path d="M3.5 10v4a1 1 0 001 1H6l5.5 4V5L6 9H4.5a1 1 0 00-1 1z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      <path d="M16 8.2a4 4 0 010 7.6M18.6 5.6a8 8 0 010 12.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
  arrow: (
    <path d="M5 19L19 5M19 5H9M19 5v10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  ),
}

export default function Icon({ name, size = 20, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {paths[name] ?? null}
    </svg>
  )
}
