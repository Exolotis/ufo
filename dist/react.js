// src/react.tsx
import { useEffect } from "react";

// src/look.ts
var css = `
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
  `;
var ship = `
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
    </div>`;

// src/ufo.ts
function startUfo(options = {}) {
  const boredAfter = options.boredAfter ?? 5e3;
  const secret = (options.secret ?? "ufo").toLowerCase();
  if (typeof window === "undefined") return () => {
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {
  };
  if (!matchMedia("(pointer: fine)").matches) return () => {
  };
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);
  const ufo = document.createElement("div");
  ufo.className = "ufo";
  ufo.setAttribute("aria-hidden", "true");
  ufo.innerHTML = ship;
  document.body.appendChild(ufo);
  const tilt = ufo.firstElementChild;
  const sparks = [];
  for (let i = 0; i < 26; i++) {
    const s = document.createElement("i");
    s.className = "ufo-spark";
    document.body.appendChild(s);
    sparks.push(s);
  }
  let mx = -200, my = -200;
  let x = -200, y = -200;
  let lastMove = 0;
  let shown = false;
  let running = false;
  let stopped = false;
  let loopStart = 0, loopX = 0, loopY = 0;
  let stops = [];
  let stopIdx = 0, stopAt = 0;
  let sparkN = 0;
  let typed = "";
  const wake = () => {
    if (!running && !stopped) {
      running = true;
      requestAnimationFrame(fly);
    }
  };
  const show = (px, py) => {
    x = mx = px;
    y = my = py;
    shown = true;
    ufo.classList.add("on");
  };
  const hide = () => {
    shown = false;
    ufo.classList.remove("on");
  };
  const spark = (px, py, speed) => {
    const s = sparks[sparkN++ % sparks.length];
    s.style.transition = "none";
    s.style.opacity = String(Math.min(1, speed / 30));
    s.style.transform = `translate(${px}px, ${py}px) scale(1)`;
    void s.offsetWidth;
    s.style.transition = "opacity .5s ease-out, transform .5s ease-out";
    s.style.opacity = "0";
    s.style.transform = `translate(${px}px, ${py}px) scale(.2)`;
  };
  const planTrip = () => {
    stops = [];
    const onScreen = (r) => r.width > 0 && r.bottom > 80 && r.top < innerHeight - 60;
    document.querySelectorAll("h1, h2, h3, img").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (onScreen(r) && stops.length < 8) {
        stops.push([Math.min(innerWidth - 50, r.left + Math.min(r.width, 300) * Math.random() + 30), Math.max(90, r.top - 20)]);
      }
    });
    if (!stops.length) {
      stops = [[innerWidth * 0.25, innerHeight * 0.3], [innerWidth * 0.75, innerHeight * 0.35], [innerWidth * 0.5, innerHeight * 0.6]];
    }
    stops.push([mx + 34, my - 48]);
    stopIdx = 0;
    stopAt = performance.now();
  };
  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    if (!shown) show(e.clientX, e.clientY);
    mx = e.clientX;
    my = e.clientY;
    lastMove = performance.now();
    ufo.classList.remove("parked", "exploring");
    stops = [];
    wake();
  };
  const onLeave = (e) => {
    if (!e.relatedTarget) hide();
  };
  const onClick = (e) => {
    if (!shown || !ufo.classList.contains("parked")) return;
    if (e.target.closest("a, button, input, textarea, select, label, canvas, iframe")) return;
    if (!document.caretRangeFromPoint) return;
    const range = document.caretRangeFromPoint(e.clientX, e.clientY);
    if (!range || range.startContainer.nodeType !== Node.TEXT_NODE) return;
    const node = range.startContainer;
    const text = node.textContent ?? "";
    let a = range.startOffset, b = a;
    while (a > 0 && /\S/.test(text[a - 1])) a--;
    while (b < text.length && /\S/.test(text[b])) b++;
    if (b - a < 2 || b - a > 30) return;
    const r = document.createRange();
    r.setStart(node, a);
    r.setEnd(node, b);
    const word = document.createElement("span");
    word.className = "abducted";
    try {
      r.surroundContents(word);
    } catch {
      return;
    }
    const box = word.getBoundingClientRect();
    const up = `translate(${x - (box.left + box.width / 2)}px, ${y + 10 - (box.top + box.height / 2)}px) scale(.15) rotate(-20deg)`;
    const beam = word.animate([
      { transform: "none", opacity: 1 },
      { transform: up, opacity: 0.2, offset: 0.45 },
      { transform: up, opacity: 0.2, offset: 0.65 },
      { transform: "none", opacity: 1 }
    ], { duration: 2400, easing: "cubic-bezier(.5, 0, .3, 1)" });
    beam.onfinish = () => {
      const parent = word.parentNode;
      if (!parent) return;
      parent.replaceChild(document.createTextNode(word.textContent ?? ""), word);
      parent.normalize();
    };
    ufo.classList.add("zap");
    setTimeout(() => ufo.classList.remove("zap"), 1100);
  };
  const onKey = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest?.("input, textarea, [contenteditable]")) return;
    typed = (typed + (e.key ?? "").toLowerCase()).slice(-secret.length);
    if (typed !== secret) return;
    typed = "";
    if (!shown) show(innerWidth / 2, innerHeight / 2);
    loopStart = performance.now();
    loopX = x;
    loopY = y;
    ufo.classList.add("party");
    setTimeout(() => ufo.classList.remove("party"), 2600);
    lastMove = performance.now();
    wake();
  };
  function fly() {
    if (stopped) return;
    const now = performance.now();
    const still = now - lastMove;
    const idle = still > 450;
    let tx, ty;
    if (loopStart && now - loopStart < 1800) {
      const t = (now - loopStart) / 1800;
      const angle = t * Math.PI * 2;
      x = loopX + Math.sin(angle) * 90;
      y = loopY - (1 - Math.cos(angle)) * 70;
      ufo.style.transform = `translate(${x - 33}px, ${y - 21}px)`;
      tilt.style.transform = `rotate(${t * 720}deg)`;
      requestAnimationFrame(fly);
      return;
    }
    loopStart = 0;
    if (still > boredAfter && still < 6e4) {
      if (!stops.length) {
        planTrip();
        ufo.classList.remove("parked");
        ufo.classList.add("exploring");
      }
      const [sx, sy] = stops[Math.min(stopIdx, stops.length - 1)];
      tx = sx;
      ty = sy;
      const arrived = Math.abs(tx - x) + Math.abs(ty - y) < 12;
      if (arrived && now - stopAt > 1200 && stopIdx < stops.length - 1) {
        stopIdx++;
        stopAt = now;
      }
    } else {
      tx = mx + (idle ? 34 : -26);
      ty = my + (idle ? -48 : 22);
    }
    const dx = tx - x, dy = ty - y;
    const pull = ufo.classList.contains("exploring") ? 0.045 : 0.08;
    const vx = dx * pull, vy = dy * pull;
    const speed = Math.hypot(vx, vy);
    x += vx;
    y += vy;
    if (speed > 9) spark(x - vx * 2 - 4, y + 4, speed);
    const bob = idle ? Math.sin(now / 380) * 3 : 0;
    const lean = Math.max(-22, Math.min(22, dx * 0.35));
    ufo.style.transform = `translate(${x - 33}px, ${y - 21 + bob}px)`;
    tilt.style.transform = `rotate(${lean}deg)`;
    if (idle && still < boredAfter && still > 1400 && Math.abs(dx) + Math.abs(dy) < 2) {
      ufo.classList.add("parked");
    }
    running = shown && (Math.abs(dx) + Math.abs(dy) > 0.3 || still < 6e4);
    if (running) requestAnimationFrame(fly);
  }
  addEventListener("pointermove", onMove, { passive: true });
  addEventListener("keydown", onKey);
  document.addEventListener("mouseout", onLeave);
  document.addEventListener("click", onClick);
  return () => {
    stopped = true;
    removeEventListener("pointermove", onMove);
    removeEventListener("keydown", onKey);
    document.removeEventListener("mouseout", onLeave);
    document.removeEventListener("click", onClick);
    ufo.remove();
    style.remove();
    sparks.forEach((s) => s.remove());
  };
}

// src/react.tsx
function Ufo(props) {
  useEffect(() => startUfo(props), [props.boredAfter, props.secret]);
  return null;
}
export {
  Ufo
};
