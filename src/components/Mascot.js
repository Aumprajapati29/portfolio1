/**
 * Full-body memoji mascot (front-facing, striped tee + dark trousers from the
 * photos). One synced timeline (see App.css) choreographs her: she walks in
 * from the left, stops in the middle, raises a hand and waves "Hi!", then walks
 * off to the right. Blink + smile run independently.
 */
export default function Mascot({ className = '' }) {
  return (
    <svg
      className={`mascot ${className}`}
      viewBox="0 0 160 258"
      role="img"
      aria-label="Animated character walking in, waving hello, and walking off"
    >
      <defs>
        <linearGradient id="sSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f8dcc7" />
          <stop offset="1" stopColor="#e6bda3" />
        </linearGradient>
        <linearGradient id="sHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c2c34" />
          <stop offset="1" stopColor="#0d0d11" />
        </linearGradient>
        <radialGradient id="sIris" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#7a5436" />
          <stop offset="1" stopColor="#34200f" />
        </radialGradient>
        <clipPath id="sShirt">
          <path d="M58 98 C66 92 94 92 102 98 L105 150 C106 157 100 161 92 161 L68 161 C60 161 54 157 55 150 Z" />
        </clipPath>
      </defs>

      {/* soft ground shadow (stays on the ground, squashes with each step) */}
      <ellipse className="mascot__shadow" cx="80" cy="250" rx="40" ry="7" fill="rgba(20,21,26,0.18)" />

      <g className="mascot__bob">
        {/* legs (walk cycle) */}
        <g className="mascot__legL">
          <path d="M73 158 L70 242" stroke="#36313c" strokeWidth="15" strokeLinecap="round" fill="none" />
          <ellipse cx="69" cy="247" rx="11" ry="5" fill="#16161a" />
        </g>
        <g className="mascot__legR">
          <path d="M87 158 L92 242" stroke="#2a262f" strokeWidth="15" strokeLinecap="round" fill="none" />
          <ellipse cx="93" cy="247" rx="11" ry="5" fill="#121216" />
        </g>

        {/* pelvis */}
        <rect x="63" y="150" width="34" height="14" rx="6" fill="#36313c" />

        {/* striped tee */}
        <g clipPath="url(#sShirt)">
          <rect x="46" y="88" width="68" height="80" fill="#fbf2f2" />
          <rect x="46" y="98" width="68" height="6" fill="#e58a9a" />
          <rect x="46" y="110" width="68" height="6" fill="#e58a9a" />
          <rect x="46" y="122" width="68" height="6" fill="#e58a9a" />
          <rect x="46" y="134" width="68" height="6" fill="#e58a9a" />
          <rect x="46" y="146" width="68" height="6" fill="#e58a9a" />
          <rect x="46" y="158" width="68" height="6" fill="#e58a9a" />
        </g>

        {/* sleeves */}
        <path d="M58 98 L46 112 L54 120 L66 106 Z" fill="#fbf2f2" />
        <path d="M102 98 L114 112 L106 120 L94 106 Z" fill="#fbf2f2" />

        {/* left arm (swings while walking, rests during wave) */}
        <g className="mascot__armB">
          <path d="M56 108 C48 120 46 132 49 144" stroke="url(#sSkin)" strokeWidth="11" strokeLinecap="round" fill="none" />
          <circle cx="49" cy="145" r="7" fill="url(#sSkin)" />
        </g>

        {/* neck */}
        <rect x="73" y="82" width="14" height="14" fill="#eac4ac" />

        {/* head (front-facing memoji) */}
        <g>
          <path d="M48 56 C48 18 112 18 112 56 L112 96 C112 104 102 104 100 96 L97 74 C90 90 70 90 63 74 L60 96 C58 104 48 104 48 96 Z" fill="url(#sHair)" />
          <ellipse cx="51" cy="60" rx="6" ry="9" fill="#e3b196" />
          <ellipse cx="109" cy="60" rx="6" ry="9" fill="#e3b196" />
          <ellipse cx="80" cy="54" rx="30" ry="34" fill="url(#sSkin)" />
          <ellipse cx="62" cy="68" rx="5" ry="3" fill="#ef9aa0" opacity="0.35" />
          <ellipse cx="98" cy="68" rx="5" ry="3" fill="#ef9aa0" opacity="0.35" />
          <path d="M80 26 C62 23 50 40 51 80 L61 79 C62 50 70 40 80 39 Z" fill="url(#sHair)" />
          <path d="M80 26 C98 23 110 40 109 80 L99 79 C98 50 90 40 80 39 Z" fill="url(#sHair)" />
          <path d="M80 25 L76 38 L84 38 Z" fill="url(#sHair)" />
          <path d="M58 47 Q68 41 78 47 L78 49 Q68 44 58 50 Z" fill="#1a1a1f" />
          <path d="M102 47 Q92 41 82 47 L82 49 Q92 44 102 50 Z" fill="#1a1a1f" />
          <g className="memoji__eye" transform="translate(66 56)">
            <ellipse rx="7" ry="8.5" fill="#fbf7f4" />
            <circle cy="1" r="6" fill="url(#sIris)" />
            <circle cy="1" r="2.8" fill="#160d06" />
            <circle cx="-2" cy="-2" r="1.7" fill="#ffffff" />
          </g>
          <g className="memoji__eye" transform="translate(94 56)">
            <ellipse rx="7" ry="8.5" fill="#fbf7f4" />
            <circle cy="1" r="6" fill="url(#sIris)" />
            <circle cy="1" r="2.8" fill="#160d06" />
            <circle cx="-2" cy="-2" r="1.7" fill="#ffffff" />
          </g>
          <ellipse cx="80" cy="66" rx="4" ry="3" fill="#d9a98c" opacity="0.5" />
          <ellipse cx="80" cy="63" rx="2.6" ry="2" fill="#fbe4d4" opacity="0.6" />
          <path className="memoji__smileSoft" d="M68 74 Q80 84 92 74 Q80 80 68 74 Z" fill="#d6757e" />
          <g className="memoji__smileOpen">
            <path d="M65 72 Q80 92 95 72 Q80 84 65 72 Z" fill="#c25b66" />
            <path d="M69 75 Q80 88 91 75 Q80 82 69 75 Z" fill="#7a2f3a" />
            <path d="M71 75 Q80 80 89 75 L87 78 Q80 82 73 78 Z" fill="#ffffff" />
          </g>
        </g>

        {/* right arm (swings while walking, then raises and waves) */}
        <g className="mascot__arm">
          <path d="M104 108 C112 120 116 134 113 148" stroke="url(#sSkin)" strokeWidth="11" strokeLinecap="round" fill="none" />
          <circle cx="113" cy="149" r="7.5" fill="url(#sSkin)" />
        </g>

        {/* "Hi!" speech bubble (pops in during the wave) */}
        <g className="mascot__hi">
          <rect x="100" y="2" width="42" height="26" rx="9" fill="#ffffff" stroke="#14151a" strokeWidth="2" />
          <path d="M108 26 L104 35 L118 27 Z" fill="#ffffff" stroke="#14151a" strokeWidth="2" />
          <path d="M108 26 L118 27" stroke="#ffffff" strokeWidth="3" />
          <text x="121" y="20" textAnchor="middle" fontFamily="'Poppins', sans-serif" fontWeight="700" fontSize="15" fill="#14151a">Hi!</text>
        </g>

        {/* sparkles that twinkle around the wave */}
        <path className="mascot__spark mascot__spark--a" transform="translate(94 12)" d="M0 -5 L1.4 -1.4 L5 0 L1.4 1.4 L0 5 L-1.4 1.4 L-5 0 L-1.4 -1.4 Z" fill="#ffd23f" />
        <path className="mascot__spark mascot__spark--b" transform="translate(146 18)" d="M0 -4 L1.1 -1.1 L4 0 L1.1 1.1 L0 4 L-1.1 1.1 L-4 0 L-1.1 -1.1 Z" fill="#7f7fff" />
        <path className="mascot__spark mascot__spark--a" transform="translate(132 60)" d="M0 -4 L1.1 -1.1 L4 0 L1.1 1.1 L0 4 L-1.1 1.1 L-4 0 L-1.1 -1.1 Z" fill="#ff7eb3" />
      </g>
    </svg>
  );
}
