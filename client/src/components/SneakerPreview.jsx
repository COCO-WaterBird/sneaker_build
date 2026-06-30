// export default function SneakerPreview({ item }) {
//   const upperColor = item.upper_color.toLowerCase()
//   const isDarkUpper = ['black', 'blue'].includes(upperColor)
//   const laceStroke = isDarkUpper ? '#e5e7eb' : '#1f2937'
//   const heelAccent = '#ef4444'
//   const stripeColor = '#2563eb'

//   return (
//     <div className="preview-card">
//       <div className="preview-header">
//         <h2>Live Preview</h2>
//         <div className="preview-badge">
//           <span className="badge-label">Selected</span>
//           <span className="badge-value">{item.name || 'Untitled'}</span>
//         </div>
//       </div>

//       <div className="shoe-stage">
//         <svg
//           className="shoe-svg"
//           viewBox="0 0 340 220"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <defs>
//             <linearGradient id="upperShade" x1="0" x2="0" y1="0" y2="1">
//               <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
//               <stop offset="100%" stopColor="rgba(0,0,0,0.18)" />
//             </linearGradient>
//             <linearGradient id="midGrad" x1="0" x2="0" y1="0" y2="1">
//               <stop offset="0%" stopColor="#ffffff" />
//               <stop offset="100%" stopColor="#d4d4d8" />
//             </linearGradient>
//             <linearGradient id="outGrad" x1="0" x2="0" y1="0" y2="1">
//               <stop offset="0%" stopColor="#27272a" />
//               <stop offset="100%" stopColor="#0f172a" />
//             </linearGradient>
//           </defs>

//           {/* Ground shadow */}
//           <ellipse cx="165" cy="188" rx="145" ry="7" fill="rgba(0,0,0,0.35)" />

//           {/* Outsole */}
//           <path
//             d="M38,168
//                Q30,168 30,174
//                L30,180
//                Q30,186 38,186
//                L302,186
//                Q310,186 310,180
//                L310,174
//                Q310,168 302,168
//                Z"
//             fill="url(#outGrad)"
//             stroke="#0b1220"
//             strokeWidth="3"
//           />

//           {/* Midsole */}
//           <path
//             d="M32,160
//                Q26,160 26,166
//                L26,172
//                Q26,176 32,176
//                L308,176
//                Q314,176 314,172
//                L314,166
//                Q314,160 308,160
//                Z"
//             fill="url(#midGrad)"
//             stroke="#a1a1aa"
//             strokeWidth="3"
//           />

//           {/* Heel accent */}
//           <path
//             d="M32,160 Q26,160 26,166 L26,172 Q26,176 32,176 L50,176 L50,160 Z"
//             fill={heelAccent}
//             opacity="0.95"
//           />

//           {/* Main upper - side profile */}
//           <path
//             d="M50,160
//                Q38,148 34,130
//                Q30,115 38,100
//                Q46,86 68,78
//                Q92,70 130,66
//                Q170,62 210,66
//                Q250,70 278,82
//                Q298,94 304,110
//                Q308,126 304,145
//                Q300,158 288,160
//                L50,160
//                Z"
//             fill={upperColor}
//             stroke="#0b1220"
//             strokeWidth="3.5"
//             strokeLinejoin="round"
//           />

//           {/* Upper shading */}
//           <path
//             d="M50,160 Q38,148 34,130 Q30,115 38,100 Q46,86 68,78 Q92,70 130,66 Q170,62 210,66 Q250,70 278,82 Q298,94 304,110 Q308,126 304,145 Q300,158 288,160"
//             fill="url(#upperShade)"
//           />

//           {/* Tongue / vamp top piece */}
//           <path
//             d="M130,66 Q150,60 185,62 Q210,64 225,70 L220,88 Q190,82 160,80 Q140,78 125,82 L120,70 Q124,66 130,66 Z"
//             fill={upperColor}
//             stroke="#0b1220"
//             strokeWidth="3"
//             strokeLinejoin="round"
//           />

//           {/* Tongue front */}
//           <path
//             d="M185,62 Q210,64 225,70 L240,90 Q225,84 200,80 Q175,78 160,80 Q140,78 125,82 L120,70 Q124,66 130,66 Q150,60 185,62 Z"
//             fill="#f8fafc"
//             stroke="#0b1220"
//             strokeWidth="3"
//             strokeLinejoin="round"
//           />

//           {/* Lace eyelets */}
//           <circle cx="148" cy="78" r="3" fill="#0b1220" />
//           <circle cx="168" cy="76" r="3" fill="#0b1220" />
//           <circle cx="188" cy="76" r="3" fill="#0b1220" />
//           <circle cx="208" cy="78" r="3" fill="#0b1220" />
//           <circle cx="228" cy="82" r="3" fill="#0b1220" />

//           {/* Laces */}
//           <g stroke={laceStroke} strokeWidth="2.6" strokeLinecap="round" fill="none">
//             <line x1="148" y1="78" x2="168" y2="76" />
//             <line x1="188" y1="76" x2="208" y2="78" />
//             <line x1="168" y1="76" x2="188" y2="76" />
//             <line x1="208" y1="78" x2="228" y2="82" />
//           </g>
//           <g stroke="#0b1220" strokeWidth="2.6" strokeLinecap="round" fill="none">
//             <line x1="148" y1="78" x2="188" y2="76" />
//             <line x1="168" y1="76" x2="208" y2="78" />
//             <line x1="188" y1="76" x2="228" y2="82" />
//           </g>

//           {/* Side stripes */}
//           <path
//             d="M75,118 L115,102 L125,102 L88,120 Z"
//             fill={stripeColor}
//             stroke="#0b1220"
//             strokeWidth="3"
//             strokeLinejoin="round"
//           />
//           <path
//             d="M100,128 L145,108 L155,108 L112,132 Z"
//             fill={stripeColor}
//             stroke="#0b1220"
//             strokeWidth="3"
//             strokeLinejoin="round"
//           />

//           {/* Heel pull loop */}
//           <path
//             d="M36,118 Q26,108 32,98 Q38,108 42,118"
//             fill="none"
//             stroke="#0b1220"
//             strokeWidth="2.8"
//             strokeLinecap="round"
//           />

//           {/* Toe cap reinforcement */}
//           <path
//             d="M280,82 Q298,94 304,110 Q308,126 304,145 Q300,158 288,160 L270,160 Q278,148 280,130 Q282,110 280,82 Z"
//             fill="rgba(0,0,0,0.1)"
//           />

//           {/* Ankle collar */}
//           <path
//             d="M90,78 Q85,65 100,58 Q130,50 160,52 Q190,54 210,62 Q220,66 218,78"
//             fill="none"
//             stroke="#0b1220"
//             strokeWidth="3.5"
//             strokeLinecap="round"
//           />

//           {/* LED addon */}
//           {item.addon === 'LED Lights' && (
//             <rect
//               x="34"
//               y="180"
//               width="272"
//               height="3"
//               fill="#22c55e"
//               style={{ filter: 'drop-shadow(0 0 5px #22c55e)' }}
//             />
//           )}

//           {/* Custom laces text */}
//           {item.addon === 'Custom Laces' && item.shoe_type !== 'Slip-On' && (
//             <text
//               x="175"
//               y="145"
//               textAnchor="middle"
//               fill="#0b1220"
//               fontSize="9"
//               fontWeight="800"
//               letterSpacing="1.5"
//             >
//               CUSTOM LACES
//             </text>
//           )}

//           {/* Slip-On elastic band */}
//           {item.shoe_type === 'Slip-On' && (
//             <path
//               d="M100,88 Q165,80 240,88"
//               fill="none"
//               stroke="#0b1220"
//               strokeWidth="2.8"
//               strokeDasharray="5 4"
//             />
//           )}
//         </svg>
//       </div>

//       <div className="preview-meta">
//         <div className="meta-row">
//           <span className="meta-label">Type</span>
//           <span className="meta-value">{item.shoe_type}</span>
//         </div>
//         <div className="meta-row">
//           <span className="meta-label">Color</span>
//           <span className="meta-value">{item.upper_color}</span>
//         </div>
//         <div className="meta-row">
//           <span className="meta-label">Material</span>
//           <span className="meta-value">{item.material}</span>
//         </div>
//         <div className="meta-row">
//           <span className="meta-label">Sole</span>
//           <span className="meta-value">{item.sole_type}</span>
//         </div>
//         <div className="meta-row">
//           <span className="meta-label">Add-on</span>
//           <span className="meta-value">{item.addon}</span>
//         </div>
//       </div>
//     </div>
//   )
// }

export default function SneakerPreview({ item }) {
  const colorMap = {
    Black: '#000000',
    White: '#ffffff',
    Red: '#ef4444',
    Blue: '#2563eb'
  }

  const upperColor = colorMap[item.upper_color] || '#000000'
  const isWhiteShoe = item.upper_color === 'White'
  const outlineColor = '#000000'
  const laceColor = isWhiteShoe ? '#000000' : '#ffffff'
  const soleHeight = item.sole_type === 'Platform' ? 34 : 26

  return (
    <div className="preview-card simple-preview-card">
      <h2>Live Preview</h2>

      <div className="simple-shoe-stage">
        <svg
          className="simple-shoe-svg"
          viewBox="0 0 360 220"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Shoe upper */}
          <path
            d="
              M45 138
              C45 110 60 82 82 62
              C96 78 112 84 132 82
              C145 80 154 72 158 58
              C166 35 185 28 205 42
              L246 70
              C266 84 286 95 306 102
              C328 110 340 122 338 136
              C336 150 322 156 296 156
              L70 156
              C55 156 45 149 45 138
              Z
            "
            fill={upperColor}
            stroke={outlineColor}
            strokeWidth="5"
            strokeLinejoin="round"
          />

          {/* Tongue / top opening */}
          <path
            d="
              M160 58
              C168 36 186 30 205 42
              L242 68
              C224 76 198 78 172 72
              C166 70 162 64 160 58
              Z
            "
            fill={upperColor}
            stroke={outlineColor}
            strokeWidth="5"
            strokeLinejoin="round"
          />

          {/* Sole white separator */}
          <path
            d="
              M42 150
              C42 162 50 170 66 170
              L302 170
              C323 170 337 160 340 146
              L340 158
              C338 177 324 188 302 188
              L60 188
              C42 188 32 178 32 162
              L32 146
              C34 150 38 150 42 150
              Z
            "
            fill="#ffffff"
            stroke={outlineColor}
            strokeWidth="5"
            strokeLinejoin="round"
          />

          {/* Outsole */}
          <path
            d={`
              M35 ${170 - (soleHeight - 26)}
              C35 184 46 194 64 194
              L303 194
              C323 194 338 184 342 168
              L342 180
              C342 196 328 206 306 206
              L58 206
              C38 206 25 194 25 176
              L25 160
              C28 166 31 169 35 ${170 - (soleHeight - 26)}
              Z
            `}
            fill="#000000"
          />

          {/* Laces */}
          {item.shoe_type !== 'Slip-On' && (
            <g
              stroke={laceColor}
              strokeWidth="9"
              strokeLinecap="round"
            >
              <line x1="142" y1="98" x2="120" y2="130" />
              <line x1="172" y1="98" x2="150" y2="132" />
              <line x1="202" y1="100" x2="180" y2="132" />
            </g>
          )}

          {/* Eyelets */}
          {item.shoe_type !== 'Slip-On' && (
            <g fill={outlineColor}>
              <circle cx="159" cy="82" r="7" />
              <circle cx="183" cy="84" r="7" />
              <circle cx="207" cy="88" r="7" />
              <circle cx="230" cy="94" r="7" />
            </g>
          )}

          {/* Slip-On elastic band */}
          {item.shoe_type === 'Slip-On' && (
            <path
              d="M120 98 C165 88 215 90 260 104"
              fill="none"
              stroke={laceColor}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="14 10"
            />
          )}

          {/* LED Lights addon */}
          {item.addon === 'LED Lights' && (
            <path
              d="M54 198 L310 198"
              stroke="#22c55e"
              strokeWidth="5"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 6px #22c55e)' }}
            />
          )}

          {/* Custom Laces addon */}
          {item.addon === 'Custom Laces' && item.shoe_type !== 'Slip-On' && (
            <g
              stroke="#facc15"
              strokeWidth="4"
              strokeLinecap="round"
            >
              <line x1="136" y1="113" x2="184" y2="94" />
              <line x1="160" y1="116" x2="210" y2="97" />
              <line x1="185" y1="118" x2="235" y2="102" />
            </g>
          )}
        </svg>
      </div>

      <div className="preview-meta">
        <div className="meta-row">
          <span className="meta-label">Type</span>
          <span className="meta-value">{item.shoe_type}</span>
        </div>

        <div className="meta-row">
          <span className="meta-label">Color</span>
          <span className="meta-value">{item.upper_color}</span>
        </div>

        <div className="meta-row">
          <span className="meta-label">Material</span>
          <span className="meta-value">{item.material}</span>
        </div>

        <div className="meta-row">
          <span className="meta-label">Sole</span>
          <span className="meta-value">{item.sole_type}</span>
        </div>

        <div className="meta-row">
          <span className="meta-label">Add-on</span>
          <span className="meta-value">{item.addon}</span>
        </div>
      </div>
    </div>
  )
}