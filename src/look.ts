export const css = `
    .ufo { position: fixed; left: 0; top: 0; z-index: 9998; pointer-events: none; opacity: 0; transition: opacity .4s; filter: drop-shadow(0 6px 10px rgba(0,0,0,.35)); }
    .ufo.on { opacity: 1; }
    .ufo-tilt { position: relative; transition: transform .25s ease-out; }
    .ufo svg { display: block; overflow: visible; }
    .ufo-l { fill: #64d2ff; animation: ufo-blink 1.2s infinite; filter: drop-shadow(0 0 3px #2997ff); }
    .ufo-l:nth-of-type(2) { animation-delay: .24s; }
    .ufo-l:nth-of-type(3) { animation-delay: .48s; }
    .ufo-l:nth-of-type(4) { animation-delay: .72s; }
    .ufo-l:nth-of-type(5) { animation-delay: .96s; }
    .ufo-tip { fill: #ff453a; animation: ufo-blink 1s infinite; }
    .ufo-core { animation: ufo-pulse 1.6s ease-in-out infinite; }
    .ufo-beam { position: absolute; left: 50%; top: 34px; width: 54px; height: 70px; transform: translateX(-50%) scaleY(0); transform-origin: top;
      clip-path: polygon(30% 0, 70% 0, 100% 100%, 0 100%); background: linear-gradient(rgba(100,210,255,.55), rgba(41,151,255,0)); transition: transform .5s cubic-bezier(.2,.8,.2,1); }
    .ufo.parked .ufo-beam { transform: translateX(-50%) scaleY(1); }
    .ufo.zap .ufo-beam { transform: translateX(-50%) scaleY(1.25); background: linear-gradient(rgba(170,230,255,.9), rgba(41,151,255,0)); }
    .ufo.party .ufo-l { animation: ufo-party .4s steps(1) infinite; }
    .ufo-spark { position: fixed; left: 0; top: 0; z-index: 9997; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; pointer-events: none; opacity: 0;
      background: radial-gradient(#fff, #64d2ff 40%, rgba(41,151,255,0) 70%); box-shadow: 0 0 12px 4px rgba(41,151,255,.55); }
    .abducted { display: inline-block; position: relative; z-index: 9996; color: #64d2ff; text-shadow: 0 0 12px rgba(41,151,255,.8); }
    @keyframes ufo-blink { 0%, 100% { opacity: .25 } 40% { opacity: 1 } }
    @keyframes ufo-pulse { 50% { opacity: .45 } }
    @keyframes ufo-party { 0% { fill: #ff453a } 25% { fill: #ffd60a } 50% { fill: #30d158 } 75% { fill: #bf5af2 } }
  `

export const ship = `
    <div class="ufo-tilt">
      <div class="ufo-beam"></div>
      <svg viewBox="0 0 72 46" width="66" height="42">
        <defs>
          <linearGradient id="ufo-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#c7c7cc"/><stop offset="1" stop-color="#636366"/></linearGradient>
          <linearGradient id="ufo-rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e8e93"/><stop offset="1" stop-color="#2c2c2e"/></linearGradient>
          <radialGradient id="ufo-dome" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".45" stop-color="#bfe0ff" stop-opacity=".7"/><stop offset="1" stop-color="#2997ff" stop-opacity=".55"/></radialGradient>
          <radialGradient id="ufo-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7cc0ff"/><stop offset="1" stop-color="#2997ff" stop-opacity="0"/></radialGradient>
        </defs>
        <line x1="36" y1="4" x2="36" y2="9" stroke="#8e8e93" stroke-width="1.4" stroke-linecap="round"/>
        <circle class="ufo-tip" cx="36" cy="3.2" r="1.9"/>
        <path d="M22 21 Q22 8 36 8 Q50 8 50 21 Z" fill="url(#ufo-dome)" stroke="rgba(255,255,255,.75)" stroke-width=".8"/>
        <ellipse cx="36" cy="16" rx="4" ry="4.6" fill="#30d158" opacity=".9"/>
        <ellipse cx="34.4" cy="15.6" rx="1.2" ry="1.6" fill="#0b2a12"/>
        <ellipse cx="37.6" cy="15.6" rx="1.2" ry="1.6" fill="#0b2a12"/>
        <path d="M30 21 Q36 17.5 42 21" fill="#30d158" opacity=".9"/>
        <path d="M25 13 Q27 10 31 9.5" stroke="rgba(255,255,255,.9)" stroke-width="1.2" fill="none" stroke-linecap="round"/>
        <ellipse cx="36" cy="24" rx="34" ry="9" fill="url(#ufo-body)"/>
        <ellipse cx="36" cy="27.5" rx="34" ry="4.5" fill="url(#ufo-rim)"/>
        <ellipse cx="36" cy="21.4" rx="31" ry="2.6" fill="rgba(255,255,255,.7)"/>
        <ellipse cx="36" cy="33" rx="13" ry="4" fill="#3a3a3c"/>
        <ellipse class="ufo-core" cx="36" cy="34" rx="9" ry="3" fill="url(#ufo-glow)"/>
        <circle class="ufo-l" cx="9" cy="26.5" r="2"/>
        <circle class="ufo-l" cx="20" cy="29.5" r="2"/>
        <circle class="ufo-l" cx="36" cy="30.8" r="2"/>
        <circle class="ufo-l" cx="52" cy="29.5" r="2"/>
        <circle class="ufo-l" cx="63" cy="26.5" r="2"/>
      </svg>
    </div>`
