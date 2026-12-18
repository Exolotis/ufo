import { css, ship } from './look'

export type UfoOptions = {
  boredAfter?: number   // ms of a still mouse before it wanders off
  secret?: string       // type this to make it loop
}

type Point = [number, number]

export function startUfo(options: UfoOptions = {}): () => void {
  const boredAfter = options.boredAfter ?? 5000
  const secret = (options.secret ?? 'ufo').toLowerCase()

  if (typeof window === 'undefined') return () => {}
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  if (!matchMedia('(pointer: fine)').matches) return () => {}

  const style = document.createElement('style')
  style.textContent = css
  document.head.appendChild(style)

  const ufo = document.createElement('div')
  ufo.className = 'ufo'
  ufo.setAttribute('aria-hidden', 'true')
  ufo.innerHTML = ship
  document.body.appendChild(ufo)
  const tilt = ufo.firstElementChild as HTMLElement

  const sparks: HTMLElement[] = []
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('i')
    s.className = 'ufo-spark'
    document.body.appendChild(s)
    sparks.push(s)
  }

  let mx = -200, my = -200
  let x = -200, y = -200
  let lastMove = 0
  let shown = false
  let running = false
  let stopped = false
  let loopStart = 0, loopX = 0, loopY = 0
  let stops: Point[] = []
  let stopIdx = 0, stopAt = 0
  let sparkN = 0
  let typed = ''

  const wake = () => {
    if (!running && !stopped) {
      running = true
      requestAnimationFrame(fly)
    }
  }

  const show = (px: number, py: number) => {
    x = mx = px
    y = my = py
    shown = true
    ufo.classList.add('on')
  }

  const hide = () => {
    shown = false
    ufo.classList.remove('on')
  }

  const spark = (px: number, py: number, speed: number) => {
    const s = sparks[sparkN++ % sparks.length]
    s.style.transition = 'none'
    s.style.opacity = String(Math.min(1, speed / 30))
    s.style.transform = `translate(${px}px, ${py}px) scale(1)`
    void s.offsetWidth
    s.style.transition = 'opacity .5s ease-out, transform .5s ease-out'
    s.style.opacity = '0'
    s.style.transform = `translate(${px}px, ${py}px) scale(.2)`
  }

  const planTrip = () => {
    stops = []
    const onScreen = (r: DOMRect) => r.width > 0 && r.bottom > 80 && r.top < innerHeight - 60

    document.querySelectorAll('h1, h2, h3, img').forEach(el => {
      const r = el.getBoundingClientRect()
      if (onScreen(r) && stops.length < 8) {
        stops.push([Math.min(innerWidth - 50, r.left + Math.min(r.width, 300) * Math.random() + 30), Math.max(90, r.top - 20)])
      }
    })
    if (!stops.length) {
      stops = [[innerWidth * .25, innerHeight * .3], [innerWidth * .75, innerHeight * .35], [innerWidth * .5, innerHeight * .6]]
    }
    stops.push([mx + 34, my - 48])
    stopIdx = 0
    stopAt = performance.now()
  }

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    if (!shown) show(e.clientX, e.clientY)
    mx = e.clientX
    my = e.clientY
    lastMove = performance.now()
    ufo.classList.remove('parked', 'exploring')
    stops = []
    wake()
  }

  const onLeave = (e: MouseEvent) => {
    if (!e.relatedTarget) hide()
  }

  const onClick = (e: MouseEvent) => {
    if (!shown || !ufo.classList.contains('parked')) return
    if ((e.target as Element).closest('a, button, input, textarea, select, label, canvas, iframe')) return
    if (!document.caretRangeFromPoint) return

    const range = document.caretRangeFromPoint(e.clientX, e.clientY)
    if (!range || range.startContainer.nodeType !== Node.TEXT_NODE) return

    const node = range.startContainer as Text
    const text = node.textContent ?? ''
    let a = range.startOffset, b = a
    while (a > 0 && /\S/.test(text[a - 1])) a--
    while (b < text.length && /\S/.test(text[b])) b++
    if (b - a < 2 || b - a > 30) return

    const r = document.createRange()
    r.setStart(node, a)
    r.setEnd(node, b)
    const word = document.createElement('span')
    word.className = 'abducted'
    try { r.surroundContents(word) } catch { return }

    const box = word.getBoundingClientRect()
    const up = `translate(${x - (box.left + box.width / 2)}px, ${y + 10 - (box.top + box.height / 2)}px) scale(.15) rotate(-20deg)`
    const beam = word.animate([
      { transform: 'none', opacity: 1 },
      { transform: up, opacity: .2, offset: .45 },
      { transform: up, opacity: .2, offset: .65 },
      { transform: 'none', opacity: 1 },
    ], { duration: 2400, easing: 'cubic-bezier(.5, 0, .3, 1)' })

    beam.onfinish = () => {
      const parent = word.parentNode
      if (!parent) return
      parent.replaceChild(document.createTextNode(word.textContent ?? ''), word)
      parent.normalize()
    }

    ufo.classList.add('zap')
    setTimeout(() => ufo.classList.remove('zap'), 1100)
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if ((e.target as Element).closest?.('input, textarea, [contenteditable]')) return
    typed = (typed + (e.key ?? '').toLowerCase()).slice(-secret.length)
    if (typed !== secret) return

    typed = ''
    if (!shown) show(innerWidth / 2, innerHeight / 2)
    loopStart = performance.now()
    loopX = x
    loopY = y
    ufo.classList.add('party')
    setTimeout(() => ufo.classList.remove('party'), 2600)
    lastMove = performance.now()
    wake()
  }

  function fly() {
    if (stopped) return
    const now = performance.now()
    const still = now - lastMove
    const idle = still > 450
    let tx: number, ty: number

    if (loopStart && now - loopStart < 1800) {
      const t = (now - loopStart) / 1800
      const angle = t * Math.PI * 2
      x = loopX + Math.sin(angle) * 90
      y = loopY - (1 - Math.cos(angle)) * 70
      ufo.style.transform = `translate(${x - 33}px, ${y - 21}px)`
      tilt.style.transform = `rotate(${t * 720}deg)`
      requestAnimationFrame(fly)
      return
    }
    loopStart = 0

    if (still > boredAfter && still < 60000) {
      if (!stops.length) {
        planTrip()
        ufo.classList.remove('parked')
        ufo.classList.add('exploring')
      }
      const [sx, sy] = stops[Math.min(stopIdx, stops.length - 1)]
      tx = sx
      ty = sy
      const arrived = Math.abs(tx - x) + Math.abs(ty - y) < 12
      if (arrived && now - stopAt > 1200 && stopIdx < stops.length - 1) {
        stopIdx++
        stopAt = now
      }
    } else {
      tx = mx + (idle ? 34 : -26)
      ty = my + (idle ? -48 : 22)
    }

    const dx = tx - x, dy = ty - y
    const pull = ufo.classList.contains('exploring') ? .045 : .08
    const vx = dx * pull, vy = dy * pull
    const speed = Math.hypot(vx, vy)
    x += vx
    y += vy
    if (speed > 9) spark(x - vx * 2 - 4, y + 4, speed)

    const bob = idle ? Math.sin(now / 380) * 3 : 0
    const lean = Math.max(-22, Math.min(22, dx * .35))
    ufo.style.transform = `translate(${x - 33}px, ${y - 21 + bob}px)`
    tilt.style.transform = `rotate(${lean}deg)`

    if (idle && still < boredAfter && still > 1400 && Math.abs(dx) + Math.abs(dy) < 2) {
      ufo.classList.add('parked')
    }

    running = shown && (Math.abs(dx) + Math.abs(dy) > .3 || still < 60000)
    if (running) requestAnimationFrame(fly)
  }

  addEventListener('pointermove', onMove, { passive: true })
  addEventListener('keydown', onKey)
  document.addEventListener('mouseout', onLeave)
  document.addEventListener('click', onClick)

  return () => {
    stopped = true
    removeEventListener('pointermove', onMove)
    removeEventListener('keydown', onKey)
    document.removeEventListener('mouseout', onLeave)
    document.removeEventListener('click', onClick)
    ufo.remove()
    style.remove()
    sparks.forEach(s => s.remove())
  }
}
