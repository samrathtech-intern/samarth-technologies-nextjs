/**
 * The seal is the site's one recurring signature element: a stamped
 * audit/certification mark. Used small in the header/footer (as the
 * logo mark) and large, animated, in the hero. Keep this as the only
 * "icon system" on the site instead of mixing in a generic icon font.
 */
export default function SealMark({ className = "", title = "Samarth Technoologies" }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.9" />
      <circle cx="60" cy="60" r="48" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 360) / 24;
        return (
          <line
            key={i}
            x1="60"
            y1="6"
            x2="60"
            y2="13"
            stroke="currentColor"
            strokeWidth="2"
            transform={`rotate(${angle} 60 60)`}
            opacity="0.85"
          />
        );
      })}
      <path
        d="M40 61 L53 75 L82 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
