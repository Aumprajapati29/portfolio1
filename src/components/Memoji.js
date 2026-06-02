/**
 * Hand-built memoji-style character (matches the avatar photo: long black hair,
 * fair skin, big dark eyes). Pure SVG so it stays crisp and loads instantly.
 * Animation (blink / smile crossfade / hand wave / float) lives in App.css.
 */
export default function Memoji({ className = '' }) {
  return (
    <svg
      className={`memoji ${className}`}
      viewBox="0 0 230 220"
      width="170"
      height="170"
      role="img"
      aria-label="Animated avatar of Aum Prajapati waving hello"
    >
      <defs>
        <linearGradient id="mSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f8dcc7" />
          <stop offset="1" stopColor="#e6bda3" />
        </linearGradient>
        <linearGradient id="mHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c2c34" />
          <stop offset="1" stopColor="#0d0d11" />
        </linearGradient>
        <radialGradient id="mIris" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#7a5436" />
          <stop offset="1" stopColor="#34200f" />
        </radialGradient>
        <radialGradient id="mHalo" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="rgba(79,70,229,0.18)" />
          <stop offset="1" stopColor="rgba(79,70,229,0)" />
        </radialGradient>
      </defs>

      <g className="memoji__float">
        {/* soft glow behind the head */}
        <circle cx="105" cy="100" r="92" fill="url(#mHalo)" />

        {/* hair behind the face + long side locks */}
        <path
          d="M40 94 C40 24 170 24 170 94 L170 178 C170 189 154 189 152 177 L146 118 C137 150 73 150 64 118 L58 177 C56 189 40 189 40 178 Z"
          fill="url(#mHair)"
        />

        {/* ears */}
        <ellipse cx="61" cy="110" rx="9" ry="13" fill="#e3b196" />
        <ellipse cx="149" cy="110" rx="9" ry="13" fill="#e3b196" />

        {/* face */}
        <ellipse cx="105" cy="102" rx="44" ry="50" fill="url(#mSkin)" />

        {/* cheeks */}
        <ellipse cx="74" cy="124" rx="7" ry="4.5" fill="#ef9aa0" opacity="0.35" />
        <ellipse cx="136" cy="124" rx="7" ry="4.5" fill="#ef9aa0" opacity="0.35" />

        {/* front hair fringe, parted in the middle */}
        <path d="M105 52 C80 48 60 70 62 126 L77 124 C79 84 92 70 105 68 Z" fill="url(#mHair)" />
        <path d="M105 52 C130 48 150 70 148 126 L133 124 C131 84 118 70 105 68 Z" fill="url(#mHair)" />
        <path d="M105 50 L100 67 L110 67 Z" fill="url(#mHair)" />

        {/* eyebrows */}
        <path d="M74 93 Q88 84 102 92 L102 95 Q88 88 74 96 Z" fill="#1a1a1f" />
        <path d="M136 93 Q122 84 108 92 L108 95 Q122 88 136 96 Z" fill="#1a1a1f" />

        {/* eyes (each blinks around its own centre) */}
        <g className="memoji__eye" transform="translate(88 106)">
          <ellipse rx="10" ry="12" fill="#fbf7f4" />
          <circle cy="1" r="8.5" fill="url(#mIris)" />
          <circle cy="1" r="4" fill="#160d06" />
          <circle cx="-3" cy="-3" r="2.4" fill="#ffffff" />
        </g>
        <g className="memoji__eye" transform="translate(122 106)">
          <ellipse rx="10" ry="12" fill="#fbf7f4" />
          <circle cy="1" r="8.5" fill="url(#mIris)" />
          <circle cy="1" r="4" fill="#160d06" />
          <circle cx="-3" cy="-3" r="2.4" fill="#ffffff" />
        </g>

        {/* nose */}
        <ellipse cx="105" cy="122" rx="6" ry="4" fill="#d9a98c" opacity="0.5" />
        <ellipse cx="105" cy="118" rx="4" ry="3" fill="#fbe4d4" opacity="0.6" />

        {/* soft resting smile (always visible) */}
        <path className="memoji__smileSoft" d="M88 138 Q105 150 122 138 Q105 145 88 138 Z" fill="#d6757e" />

        {/* big happy smile (crossfades in) */}
        <g className="memoji__smileOpen">
          <path d="M84 136 Q105 164 126 136 Q105 150 84 136 Z" fill="#c25b66" />
          <path d="M89 139 Q105 158 121 139 Q105 148 89 139 Z" fill="#7a2f3a" />
          <path d="M91 139 Q105 146 119 139 L117 142 Q105 148 93 142 Z" fill="#ffffff" />
        </g>

        {/* waving hand */}
        <g className="memoji__hand">
          <rect x="160" y="128" width="11" height="24" rx="5" fill="url(#mSkin)" transform="rotate(-25 165 140)" />
          <rect x="168" y="120" width="34" height="40" rx="15" fill="url(#mSkin)" />
          <rect x="170" y="100" width="7" height="24" rx="3.5" fill="url(#mSkin)" />
          <rect x="178" y="96" width="7" height="28" rx="3.5" fill="url(#mSkin)" />
          <rect x="186" y="98" width="7" height="26" rx="3.5" fill="url(#mSkin)" />
          <rect x="194" y="102" width="7" height="22" rx="3.5" fill="url(#mSkin)" />
        </g>
      </g>
    </svg>
  );
}
