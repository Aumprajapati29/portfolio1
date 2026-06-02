/**
 * Small butterfly with flapping wings. `gid` keeps the gradient id unique when
 * several butterflies are rendered. Wing-flap lives in App.css; the flight path
 * is applied by the wrapper class.
 */
export default function Butterfly({ className = '', gid = 'bf' }) {
  return (
    <svg
      className={`bfly ${className}`}
      viewBox="0 0 80 70"
      width="30"
      height="26"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${gid}Wing`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9ec4" />
          <stop offset="0.5" stopColor="#f7766e" />
          <stop offset="1" stopColor="#9b6cff" />
        </linearGradient>
      </defs>

      {/* antennae */}
      <path d="M40 24 C36 14 32 10 30 8" stroke="#1a1a1f" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M40 24 C44 14 48 10 50 8" stroke="#1a1a1f" strokeWidth="1.4" fill="none" strokeLinecap="round" />

      {/* left wings */}
      <g className="bfly__wingL">
        <path d="M40 30 C18 6 2 22 14 36 C22 44 38 40 40 34 Z" fill={`url(#${gid}Wing)`} />
        <path d="M40 36 C26 44 18 58 30 60 C38 62 40 50 40 40 Z" fill={`url(#${gid}Wing)`} opacity="0.85" />
      </g>

      {/* right wings */}
      <g className="bfly__wingR">
        <path d="M40 30 C62 6 78 22 66 36 C58 44 42 40 40 34 Z" fill={`url(#${gid}Wing)`} />
        <path d="M40 36 C54 44 62 58 50 60 C42 62 40 50 40 40 Z" fill={`url(#${gid}Wing)`} opacity="0.85" />
      </g>

      {/* body + head */}
      <ellipse cx="40" cy="40" rx="2.6" ry="14" fill="#1a1a1f" />
      <circle cx="40" cy="25" r="3.2" fill="#1a1a1f" />
    </svg>
  );
}
