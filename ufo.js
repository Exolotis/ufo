// ufo.js - a little UFO that follows your mouse
// add <script src="ufo.js"></script> to any page

(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!matchMedia('(pointer: fine)').matches) return;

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
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var ufo = document.createElement('div');
  ufo.className = 'ufo';
  ufo.setAttribute('aria-hidden', 'true');
  ufo.innerHTML = `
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
  document.body.appendChild(ufo);
  var tilt = ufo.firstElementChild;

  var mx = -200, my = -200;
  var x = -200, y = -200;
  var lastMove = 0, shown = false, running = false;
  var loopStart = 0, loopX = 0, loopY = 0;
  var stops = [], stopAt = 0, stopIdx = 0;

  function start() {
    if (!running) { running = true; requestAnimationFrame(fly); }
  }

  addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY;
    lastMove = performance.now();
    if (!shown) { x = mx; y = my; shown = true; ufo.classList.add('on'); }
    ufo.classList.remove('parked', 'exploring');
    stops = [];
    start();
  }, { passive: true });

  document.addEventListener('mouseout', function (e) {
    if (!e.relatedTarget) { ufo.classList.remove('on'); shown = false; }
  });

  // sparks when it flies fast
  var sparks = [], sparkN = 0;
  for (var i = 0; i < 26; i++) {
    var s = document.createElement('i');
    s.className = 'ufo-spark';
    document.body.appendChild(s);
    sparks.push(s);
  }
  function spark(px, py, speed) {
    var s = sparks[sparkN++ % sparks.length];
    s.style.transition = 'none';
    s.style.opacity = Math.min(1, speed / 30);
    s.style.transform = 'translate(' + px + 'px,' + py + 'px) scale(1)';
    void s.offsetWidth;
    s.style.transition = 'opacity .5s ease-out, transform .5s ease-out';
    s.style.opacity = 0;
    s.style.transform = 'translate(' + px + 'px,' + py + 'px) scale(.2)';
  }

  // when the mouse sits still it goes for a wander over the headings on screen
  function planTrip() {
    stops = [];
    document.querySelectorAll('h1, h2, h3, img').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.width && r.bottom > 80 && r.top < innerHeight - 60 && stops.length < 8) {
        stops.push([Math.min(innerWidth - 50, r.left + Math.min(r.width, 300) * Math.random() + 30), Math.max(90, r.top - 20)]);
      }
    });
    if (!stops.length) stops = [[innerWidth * .25, innerHeight * .3], [innerWidth * .75, innerHeight * .35], [innerWidth * .5, innerHeight * .6]];
    stops.push([mx + 34, my - 48]);
    stopIdx = 0;
    stopAt = performance.now();
  }

  // click a word under the beam and it gets beamed up
  document.addEventListener('click', function (e) {
    if (!shown || !ufo.classList.contains('parked')) return;
    if (e.target.closest('a, button, input, textarea, select, label, canvas, iframe')) return;
    if (!document.caretRangeFromPoint) return;
    var range = document.caretRangeFromPoint(e.clientX, e.clientY);
    if (!range || range.startContainer.nodeType !== 3) return;

    var node = range.startContainer, text = node.textContent;
    var a = range.startOffset, b = a;
    while (a > 0 && /\S/.test(text[a - 1])) a--;
    while (b < text.length && /\S/.test(text[b])) b++;
    if (b - a < 2 || b - a > 30) return;

    var r = document.createRange();
    r.setStart(node, a);
    r.setEnd(node, b);
    var word = document.createElement('span');
    word.className = 'abducted';
    try { r.surroundContents(word); } catch (err) { return; }

    var box = word.getBoundingClientRect();
    var up = 'translate(' + (x - (box.left + box.width / 2)) + 'px,' + (y + 10 - (box.top + box.height / 2)) + 'px) scale(.15) rotate(-20deg)';
    word.animate([
      { transform: 'none', opacity: 1 },
      { transform: up, opacity: .2, offset: .45 },
      { transform: up, opacity: .2, offset: .65 },
      { transform: 'none', opacity: 1 }
    ], { duration: 2400, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = function () {
      var p = word.parentNode;
      if (!p) return;
      p.replaceChild(document.createTextNode(word.textContent), word);
      p.normalize();
    };
    ufo.classList.add('zap');
    setTimeout(function () { ufo.classList.remove('zap'); }, 1100);
  });

  // type "ufo" for a loop
  var typed = '';
  addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest && e.target.closest('input, textarea, [contenteditable]')) return;
    typed = (typed + (e.key || '').toLowerCase()).slice(-3);
    if (typed !== 'ufo') return;
    typed = '';
    if (!shown) { x = mx = innerWidth / 2; y = my = innerHeight / 2; shown = true; ufo.classList.add('on'); }
    loopStart = performance.now(); loopX = x; loopY = y;
    ufo.classList.add('party');
    setTimeout(function () { ufo.classList.remove('party'); }, 2600);
    lastMove = performance.now();
    start();
  });

  function fly(now) {
    var still = now - lastMove, idle = still > 450, tx, ty;

    if (loopStart && now - loopStart < 1800) {
      var t = (now - loopStart) / 1800, ang = t * Math.PI * 2;
      x = loopX + Math.sin(ang) * 90;
      y = loopY - (1 - Math.cos(ang)) * 70;
      ufo.style.transform = 'translate(' + (x - 33) + 'px,' + (y - 21) + 'px)';
      tilt.style.transform = 'rotate(' + (t * 720) + 'deg)';
      requestAnimationFrame(fly);
      return;
    }
    loopStart = 0;

    if (still > 5000 && still < 60000) {
      if (!stops.length) { planTrip(); ufo.classList.remove('parked'); ufo.classList.add('exploring'); }
      var stop = stops[Math.min(stopIdx, stops.length - 1)];
      tx = stop[0]; ty = stop[1];
      if (Math.abs(tx - x) + Math.abs(ty - y) < 12 && now - stopAt > 1200 && stopIdx < stops.length - 1) { stopIdx++; stopAt = now; }
    } else {
      tx = mx + (idle ? 34 : -26);
      ty = my + (idle ? -48 : 22);
    }

    var dx = tx - x, dy = ty - y;
    var k = ufo.classList.contains('exploring') ? .045 : .08;
    var vx = dx * k, vy = dy * k, speed = Math.hypot(vx, vy);
    x += vx; y += vy;
    if (speed > 9) spark(x - vx * 2 - 4, y + 4, speed);

    var bob = idle ? Math.sin(now / 380) * 3 : 0;
    var lean = Math.max(-22, Math.min(22, dx * .35));
    ufo.style.transform = 'translate(' + (x - 33) + 'px,' + (y - 21 + bob) + 'px)';
    tilt.style.transform = 'rotate(' + lean + 'deg)';

    if (idle && still < 5000 && Math.abs(dx) + Math.abs(dy) < 2 && still > 1400) ufo.classList.add('parked');

    running = shown && (Math.abs(dx) + Math.abs(dy) > .3 || still < 60000);
    if (running) requestAnimationFrame(fly);
  }
})();
