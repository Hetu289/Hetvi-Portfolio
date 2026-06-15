import React from 'react'

// Cute girl developer cartoon SVG
export default function GirlCartoon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 260 380"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Hetvi - Girl Developer Cartoon"
    >
      {/* Shadow */}
      <ellipse cx="130" cy="365" rx="55" ry="10" fill="#f9a8d4" opacity="0.4" />

      {/* Body / Outfit - Pink dress */}
      <path d="M80 220 Q65 260 60 310 L200 310 Q195 260 180 220 Z" fill="#ec4899" />
      {/* Dress collar/top */}
      <path d="M95 215 Q130 235 165 215 L165 225 Q130 245 95 225 Z" fill="#be185d" />
      {/* Dress skirt flare */}
      <path d="M60 310 Q55 335 50 355 L210 355 Q205 335 200 310 Z" fill="#f472b6" />
      {/* Dress belt detail */}
      <rect x="85" y="240" width="90" height="8" rx="4" fill="#be185d" opacity="0.7" />

      {/* Laptop / coding device */}
      <rect x="70" y="260" width="70" height="48" rx="5" fill="#1e1b4b" />
      <rect x="74" y="264" width="62" height="38" rx="3" fill="#312e81" />
      {/* Screen content - code lines */}
      <rect x="78" y="270" width="30" height="3" rx="1.5" fill="#f472b6" />
      <rect x="82" y="276" width="22" height="3" rx="1.5" fill="#a78bfa" />
      <rect x="78" y="282" width="35" height="3" rx="1.5" fill="#34d399" />
      <rect x="82" y="288" width="18" height="3" rx="1.5" fill="#f472b6" />
      <rect x="78" y="294" width="28" height="3" rx="1.5" fill="#a78bfa" />
      {/* Laptop base */}
      <rect x="65" y="308" width="80" height="6" rx="3" fill="#1e1b4b" />

      {/* Right arm holding laptop */}
      <path d="M162 225 Q175 240 172 268 Q168 272 162 268 Q158 244 148 232 Z" fill="#fdbcb4" />

      {/* Left arm */}
      <path d="M98 225 Q82 240 80 265 Q84 270 90 268 Q94 245 106 232 Z" fill="#fdbcb4" />

      {/* Neck */}
      <rect x="116" y="190" width="28" height="28" rx="8" fill="#fdbcb4" />

      {/* Head */}
      <ellipse cx="130" cy="165" rx="52" ry="55" fill="#fdbcb4" />

      {/* Hair - long with pink highlights */}
      {/* Back hair */}
      <ellipse cx="130" cy="140" rx="56" ry="58" fill="#2d1b09" />
      {/* Side hair left */}
      <path d="M78 140 Q62 170 65 220 Q72 225 78 218 Q76 175 88 150 Z" fill="#2d1b09" />
      {/* Side hair right */}
      <path d="M182 140 Q198 170 195 220 Q188 225 182 218 Q184 175 172 150 Z" fill="#2d1b09" />
      {/* Face overlay on hair */}
      <ellipse cx="130" cy="172" rx="48" ry="50" fill="#fdbcb4" />
      {/* Top hair */}
      <ellipse cx="130" cy="122" rx="52" ry="22" fill="#2d1b09" />
      {/* Hair highlight */}
      <ellipse cx="115" cy="118" rx="14" ry="7" fill="#4a2c0a" opacity="0.5" />

      {/* Hair accessories - pink bow/clip */}
      <path d="M155 118 Q165 108 172 116 Q165 124 155 118 Z" fill="#ec4899" />
      <path d="M172 116 Q180 108 185 118 Q178 124 172 116 Z" fill="#ec4899" />
      <circle cx="172" cy="116" r="5" fill="#be185d" />

      {/* Ponytail / hair strand */}
      <path d="M182 140 Q195 155 188 190 Q184 192 180 188 Q185 162 176 148 Z" fill="#2d1b09" />

      {/* Face features */}
      {/* Eyes */}
      <ellipse cx="112" cy="168" rx="10" ry="11" fill="white" />
      <ellipse cx="148" cy="168" rx="10" ry="11" fill="white" />
      <ellipse cx="113" cy="170" rx="7" ry="8" fill="#1a0a00" />
      <ellipse cx="149" cy="170" rx="7" ry="8" fill="#1a0a00" />
      {/* Eye shine */}
      <circle cx="116" cy="167" r="2.5" fill="white" />
      <circle cx="152" cy="167" r="2.5" fill="white" />
      {/* Eyelashes */}
      <path d="M102 162 Q106 156 110 160" stroke="#2d1b09" strokeWidth="1.5" fill="none" />
      <path d="M104 159 Q108 153 113 156" stroke="#2d1b09" strokeWidth="1.5" fill="none" />
      <path d="M158 160 Q154 156 150 160" stroke="#2d1b09" strokeWidth="1.5" fill="none" />
      <path d="M156 157 Q152 153 148 156" stroke="#2d1b09" strokeWidth="1.5" fill="none" />

      {/* Eyebrows */}
      <path d="M103 157 Q112 152 120 156" stroke="#2d1b09" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M140 156 Q148 152 157 157" stroke="#2d1b09" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Blush cheeks */}
      <ellipse cx="100" cy="182" rx="12" ry="8" fill="#fda4af" opacity="0.6" />
      <ellipse cx="160" cy="182" rx="12" ry="8" fill="#fda4af" opacity="0.6" />

      {/* Nose */}
      <path d="M127 178 Q130 183 133 178" stroke="#e8a090" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Smile */}
      <path d="M116 195 Q130 207 144 195" stroke="#be185d" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Legs */}
      <rect x="100" y="352" width="22" height="22" rx="6" fill="#fdbcb4" />
      <rect x="138" y="352" width="22" height="22" rx="6" fill="#fdbcb4" />
      {/* Shoes */}
      <ellipse cx="111" cy="374" rx="14" ry="7" fill="#be185d" />
      <ellipse cx="149" cy="374" rx="14" ry="7" fill="#be185d" />

      {/* Floating sparkles/stars */}
      <text x="28" y="155" fontSize="14" fill="#ec4899" opacity="0.8">✦</text>
      <text x="210" y="135" fontSize="10" fill="#f472b6" opacity="0.7">✦</text>
      <text x="198" y="260" fontSize="12" fill="#ec4899" opacity="0.6">✦</text>
      <text x="35" y="280" fontSize="8" fill="#f472b6" opacity="0.5">✦</text>

      {/* React logo floating */}
      <g transform="translate(200,195) rotate(15)" opacity="0.85">
        <circle cx="0" cy="0" r="8" fill="none" stroke="#61dafb" strokeWidth="1.5" />
        <ellipse cx="0" cy="0" rx="18" ry="7" fill="none" stroke="#61dafb" strokeWidth="1.5" />
        <ellipse cx="0" cy="0" rx="18" ry="7" fill="none" stroke="#61dafb" strokeWidth="1.5" transform="rotate(60)" />
        <ellipse cx="0" cy="0" rx="18" ry="7" fill="none" stroke="#61dafb" strokeWidth="1.5" transform="rotate(-60)" />
        <circle cx="0" cy="0" r="3" fill="#61dafb" />
      </g>
    </svg>
  )
}
