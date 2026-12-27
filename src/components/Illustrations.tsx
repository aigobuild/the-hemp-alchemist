type IllProps = { className?: string };

/** Hand-drawn hemp soap bar illustration (no photo exists for this category yet). */
export function SoapIllustration({ className }: IllProps) {
  return (
    <svg viewBox="0 0 320 320" className={className} role="img" aria-label="Illustration of a small-batch hemp soap bar with bubbles" focusable="false">
      <circle cx="160" cy="158" r="120" fill="#EFE6D3" />
      <ellipse cx="160" cy="256" rx="92" ry="10" fill="#211E1A" opacity="0.10" />

      {/* sprig */}
      <g stroke="#2A2622" strokeWidth="1.8" fill="#8FB59A" strokeLinejoin="round" strokeLinecap="round">
        <path d="M52 214 C 42 190 42 168 56 148" fill="none" />
        <path d="M51 196 C 38 190 32 182 31 170 C 44 176 50 184 51 196 Z" />
        <path d="M48 178 C 60 174 68 166 71 154 C 58 158 50 166 48 178 Z" />
        <path d="M54 160 C 42 154 36 146 35 134 C 48 140 54 148 54 160 Z" />
      </g>

      {/* soap bar */}
      <g transform="rotate(-7 160 200)">
        <rect x="60" y="152" width="200" height="106" rx="30" fill="#FBF6EA" stroke="#2A2622" strokeWidth="2.2" />
        <path d="M86 164 H 196" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
        <rect x="80" y="168" width="160" height="74" rx="20" fill="none" stroke="#2A2622" strokeOpacity="0.22" strokeWidth="1.5" />
        {/* embossed hemp leaf */}
        <g fill="#6F9C80" stroke="#2A2622" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M160 214 C 150 199 151 181 160 165 C 169 181 170 199 160 214 Z" />
          <path d="M160 214 C 142 205 132 190 131 172 C 148 180 157 195 160 214 Z" />
          <path d="M160 214 C 178 205 188 190 189 172 C 172 180 163 195 160 214 Z" />
          <path d="M160 215 C 138 216 120 211 106 200 C 124 198 146 203 160 215 Z" />
          <path d="M160 215 C 182 216 200 211 214 200 C 196 198 174 203 160 215 Z" />
        </g>
        <g stroke="#2A2622" strokeWidth="1" strokeLinecap="round" opacity="0.55" fill="none">
          <path d="M160 170 V 212" />
          <path d="M136 178 L 158 212 M184 178 L 162 212" />
          <path d="M112 202 L 158 214 M208 202 L 162 214" />
        </g>
        <g fill="#E7B5BB" opacity="0.9">
          <circle cx="160" cy="230" r="3.2" />
          <circle cx="146" cy="230" r="2.4" />
          <circle cx="174" cy="230" r="2.4" />
        </g>
      </g>

      {/* bubbles */}
      <g stroke="#2A2622" strokeWidth="1.8" fill="#F8F2E4">
        <circle cx="88" cy="92" r="13" />
        <circle cx="112" cy="68" r="6" />
        <circle cx="229" cy="100" r="10" />
        <circle cx="247" cy="78" r="4.5" />
        <circle cx="208" cy="60" r="3.4" />
      </g>
      <g fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round">
        <path d="M81 90 A 8 8 0 0 1 88 83" />
        <path d="M224 98 A 6 6 0 0 1 229 93" />
      </g>

      {/* sparkles */}
      <g fill="#C9A86A">
        <path d="M262 152 l 2.4 7.4 7.4 2.4 -7.4 2.4 -2.4 7.4 -2.4 -7.4 -7.4 -2.4 7.4 -2.4 z" />
        <path d="M64 60 l 1.7 5.2 5.2 1.7 -5.2 1.7 -1.7 5.2 -1.7 -5.2 -5.2 -1.7 5.2 -1.7 z" opacity="0.8" />
      </g>
    </svg>
  );
}

/** Hand-drawn spell jar illustration (no photo exists for this category yet). */
export function SpellJarIllustration({ className }: IllProps) {
  return (
    <svg viewBox="0 0 320 320" className={className} role="img" aria-label="Illustration of a spell jar with herbs, crystals and twine" focusable="false">
      <circle cx="160" cy="160" r="120" fill="#EFE6D3" />
      <ellipse cx="160" cy="278" rx="70" ry="9" fill="#211E1A" opacity="0.10" />

      {/* crescent moon */}
      <path d="M74 132 A 22 22 0 1 0 96 100 A 17 17 0 1 1 74 132 Z" fill="#C9A86A" opacity="0.85" />

      {/* cork */}
      <rect x="131" y="44" width="58" height="26" rx="5" fill="#C9A86A" stroke="#2A2622" strokeWidth="2.2" />
      <path d="M142 52 l 6 6 M156 50 l 5 5 M172 54 l 6 6 M162 62 l 6 4" stroke="#8B6A3A" strokeWidth="1.4" strokeLinecap="round" fill="none" />

      {/* glass body */}
      <path
        d="M128 86 L 128 104 C 104 116 92 140 92 168 L 92 236 C 92 256 106 268 126 268 L 194 268 C 214 268 228 256 228 236 L 228 168 C 228 140 216 116 192 104 L 192 86 Z"
        fill="#FBF7EC"
        fillOpacity="0.78"
        stroke="#2A2622"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="128" y="72" width="64" height="15" rx="4" fill="#F8F3E6" stroke="#2A2622" strokeWidth="2.2" />

      {/* twine */}
      <g fill="none" stroke="#8B6A3A" strokeWidth="2.4" strokeLinecap="round">
        <path d="M127 88 Q 160 98 193 88" />
        <path d="M127 94 Q 160 104 193 94" />
        <path d="M192 92 C 204 86 214 90 210 98 C 206 104 198 100 192 94" />
        <path d="M192 94 C 204 102 214 112 207 118 C 200 122 194 108 192 96" />
        <path d="M192 95 C 182 104 176 114 182 118 C 188 121 191 106 192 97" />
      </g>

      {/* herbs inside */}
      <g stroke="#2A2622" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M160 246 C 158 222 160 200 168 184" fill="none" stroke="#4C7A5E" />
        <path d="M163 206 C 150 204 140 196 136 184 C 150 186 160 194 163 206 Z" fill="#8FB59A" />
        <path d="M164 220 C 178 218 188 210 192 198 C 178 200 167 208 164 220 Z" fill="#6F9C80" />
        <path d="M160 236 C 146 234 134 226 130 214 C 146 216 156 224 160 236 Z" fill="#6F9C80" />
        <path d="M161 244 C 174 242 186 234 190 224 C 176 226 165 234 161 244 Z" fill="#8FB59A" />
      </g>

      {/* crystals and beads */}
      <g stroke="#2A2622" strokeWidth="1.5">
        <circle cx="122" cy="252" r="9" fill="#C2A8E2" />
        <circle cx="142" cy="257" r="6" fill="#E7B5BB" />
        <circle cx="184" cy="255" r="8" fill="#D7A03A" />
        <circle cx="202" cy="249" r="6.5" fill="#86A6E4" />
        <path d="M162 252 l 9 8 -9 6 -9 -6 z" fill="#E7B5BB" />
      </g>
      <g fill="#FFFFFF" opacity="0.85">
        <circle cx="119" cy="249" r="2.2" />
        <circle cx="181" cy="252" r="2" />
        <circle cx="159" cy="257" r="1.8" />
      </g>

      {/* glass highlights */}
      <g fill="none" stroke="#FFFFFF" strokeLinecap="round">
        <path d="M103 176 C 103 154 110 138 124 126" strokeWidth="5" opacity="0.95" />
        <path d="M103 238 C 103 246 105 252 109 257" strokeWidth="3.4" opacity="0.85" />
      </g>

      {/* sparkles */}
      <g fill="#C9A86A">
        <path d="M244 118 l 2.6 8 8 2.6 -8 2.6 -2.6 8 -2.6 -8 -8 -2.6 8 -2.6 z" />
        <path d="M66 190 l 2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 z" opacity="0.85" />
        <path d="M238 216 l 1.6 5 5 1.6 -5 1.6 -1.6 5 -1.6 -5 -5 -1.6 5 -1.6 z" opacity="0.75" />
        <circle cx="86" cy="78" r="2.4" />
        <circle cx="232" cy="58" r="2" />
        <circle cx="256" cy="164" r="1.8" />
      </g>
    </svg>
  );
}
