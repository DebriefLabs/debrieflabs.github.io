// Preserve previously shared links after moving the kit to its own page.
function followKitLink() {
  if (location.hash === '#media-kit') location.replace(document.querySelector('.kit-jump').href)
}
followKitLink()
window.addEventListener('hashchange', followKitLink)

const motion = matchMedia('(prefers-reduced-motion: reduce)')
// Each layer corresponds to one discipline in the work index.
function initReaderHero() {
  const canvas = document.querySelector('.folio canvas'),
    ctx = canvas.getContext('2d')
  const field = document.querySelector('.hero-field')
  let paused = false,
    highlighted = -1,
    depthOnScroll = 0,
    frame = 0,
    visible = true,
    stamp = 0,
    clock = 0,
    tiltX = 0,
    tiltY = 0,
    aimX = 0,
    aimY = 0
  const emphasis = [0, 0, 0]
  function drawSheets(phase = 0, x = 0, y = 0) {
    if (!ctx) return
    ctx.setTransform(2, 0, 0, 2, 0, 0)
    ctx.clearRect(0, 0, 740, 580)
    ctx.lineJoin = 'round'
    const floor = ctx.createRadialGradient(0, 0, 10, 0, 0, 280)
    floor.addColorStop(0, '#1a36c328')
    floor.addColorStop(1, '#1a36c300')
    ctx.save()
    ctx.translate(365, 479)
    ctx.scale(1.05, 0.26)
    ctx.fillStyle = floor
    ctx.fillRect(-280, -280, 560, 560)
    ctx.restore()
    ctx.save()
    ctx.translate(375 + 9 * x, 291 + 6 * y)
    ctx.rotate(-0.32 + 0.035 * y)
    for (let n = 0; n < 3; n++) {
      const rx = 342 + 10 * n,
        ry = 175 + n * 34
      ctx.beginPath()
      ctx.ellipse(0, 0, rx, ry, 0, 0, 2 * Math.PI)
      ctx.strokeStyle = n === 1 ? '#4272ea34' : '#5684ed22'
      ctx.lineWidth = 0.85
      ctx.setLineDash(n === 1 ? [] : [1.3, 5.4])
      ctx.stroke()
      for (let j = 0; j < 5; j++) {
        const a = phase * (0.19 + 0.045 * n) + j * 1.256 + n * 1.69
        const px = rx * Math.cos(a),
          py = ry * Math.sin(a)
        ctx.fillStyle = j ? '#466ee591' : '#1746f9'
        ctx.beginPath()
        ctx.arc(px, py, j ? 1.5 : 3.8, 0, Math.PI * 2)
        ctx.fill()
        if (!j) {
          ctx.beginPath()
          ctx.arc(px, py, 7.4, 0, Math.PI * 2)
          ctx.strokeStyle = '#4777fd55'
          ctx.setLineDash([])
          ctx.stroke()
        }
      }
    }
    ctx.restore()
    for (let sheet = 2; sheet >= 0; sheet--) {
      const focus = emphasis[sheet]
      const lift = Math.sin(phase * 1.3 + sheet * 0.62) * 8
      const step = sheet * 95 + lift + (sheet - 1) * (y * 10 - depthOnScroll * 24) - focus * 14
      const shift = 0.36 * Math.sin(phase * 0.74 + sheet * 0.2) + x * 0.34
      const spread = x * (20 - sheet * 7) + focus * 15 + (sheet - 1) * depthOnScroll * 24
      const depth = y * (16 - sheet * 6)
      const point = (u, v) => {
        const crest = Math.sin(6.4 * u - 1.6 * v + sheet * 0.36 + shift)
        const roll = Math.cos(4.6 * u + 0.8 * v + sheet * 0.4 + shift * 0.65)
        return [
          236 + 426 * u - 176 * v + 15 * crest + 9 * sheet + spread + 22 * (v - 0.5) * x,
          72 +
            77 * u +
            152 * v +
            step +
            (55 - 8 * sheet) * crest -
            29 * roll +
            26 * v * v +
            4 * sheet +
            depth +
            33 * (u - 0.5) * y +
            12 * (v - 0.5) * x,
        ]
      }
      const outline = () => {
        ctx.beginPath()
        for (let i = 0; i <= 180; i++) ctx.lineTo(...point(i / 180, 0))
        for (let i = 0; i <= 60; i++) ctx.lineTo(...point(1, i / 60))
        for (let i = 180; i >= 0; i--) ctx.lineTo(...point(i / 180, 1))
        for (let i = 60; i >= 0; i--) ctx.lineTo(...point(0, i / 60))
        ctx.closePath()
      }
      const paper = ctx.createLinearGradient(122, 65, 600, 310)
      const palettes = [
        ['#244cf6', '#cce3ff', '#f6fbff', '#e3eeff', '#789bff', '#d3e2ff'],
        ['#0929c8', '#3059f2', '#abccff', '#779dfa', '#1739df', '#648bff'],
        ['#051986', '#1635d2', '#224af4', '#1732c1', '#061775', '#1c48ec'],
      ]
      palettes[sheet].forEach((color, i) => paper.addColorStop([0, 0.23, 0.41, 0.59, 0.83, 1][i], color))
      ctx.save()
      outline()
      ctx.shadowColor = '#0b26ac35'
      ctx.shadowBlur = 36
      ctx.shadowOffsetY = 34
      ctx.fillStyle = paper
      ctx.fill()
      ctx.restore()
      ctx.save()
      outline()
      ctx.clip()
      ctx.strokeStyle = sheet === 0 ? '#103be5' : sheet === 1 ? '#122cbc' : '#779dff'
      for (let n = 0; n <= 78; n++) {
        const v = n / 78
        ctx.globalAlpha = 0.44 + 0.38 * Math.sin(Math.PI * v)
        ctx.lineWidth = n % 9 === 0 ? 1.12 : 0.61
        ctx.beginPath()
        for (let i = 0; i <= 90; i++) {
          const u = i / 90
          const t = v + 0.05 * Math.sin(9 * u + 5 * v + sheet * 0.5) * Math.sin(Math.PI * v)
          ctx.lineTo(...point(u, t))
        }
        ctx.stroke()
      }
      ctx.fillStyle = sheet === 2 ? '#d7eaff' : '#0319ab'
      ctx.globalAlpha = 0.86
      for (let j = 0; j < 48; j++) {
        ctx.beginPath()
        for (let i = 0; i < 89; i++) {
          const u = (i + 0.5) / 89,
            v = (j + 0.5) / 48
          const size = (1 + Math.cos(11 * u + 4 * v + sheet * 0.25 - phase * 0.8)) * 0.59 + 0.16
          const [x, y] = point(u, v)
          ctx.moveTo(x + size, y)
          ctx.arc(x, y, size, 0, 2 * Math.PI)
        }
        ctx.fill()
      }
      {
        const lane = (phase * 0.12 + 0.24 * sheet + 0.1) % 1
        const alpha = 0.7 * Math.sin(Math.PI * lane)
        const beam = ctx.createLinearGradient(0, 0, 740, 0)
        const line = (236 + 426 * lane - 82) / 740
        beam.addColorStop(0, '#c5ebff00')
        beam.addColorStop(Math.max(0, line - 0.15), '#c5ebff00')
        beam.addColorStop(line, '#dffbff9c')
        beam.addColorStop(Math.min(1, line + 0.12), '#efffff00')
        ctx.globalAlpha = alpha
        ctx.fillStyle = beam
        ctx.fillRect(0, 0, 740, 580)
        ctx.globalAlpha = 0.9
        for (let k = 0; k < 9; k++) {
          const s = (phase * 0.14 + k * 0.268 + sheet * 0.097) % 1,
            t = 0.1 + (k % 4) * 0.237
          const [a, b] = point(s, t)
          ctx.fillStyle = '#ffffff'
          ctx.beginPath()
          ctx.arc(a, b, 1.9, 0, Math.PI * 2)
          ctx.fill()
          ctx.strokeStyle = sheet ? '#adf1ff' : '#f0fcff'
          ctx.lineWidth = 1.1
          ctx.beginPath()
          for (let m = 0; m <= 10; m++) ctx.lineTo(...point(Math.max(0, s - 0.003 * m), t))
          ctx.stroke()
        }
      }
      ctx.restore()
      outline()
      ctx.strokeStyle = focus > 0.5 ? '#56baff' : '#1732ca'
      ctx.lineWidth = 1.3
      ctx.stroke()
    }
  }
  document.querySelectorAll('.work-index a').forEach((link, index) => {
    const focus = () => {
      highlighted = index
    }
    const clear = () => {
      if (highlighted === index) highlighted = -1
    }
    link.addEventListener('pointerenter', focus)
    link.addEventListener('pointerleave', clear)
    link.addEventListener('focus', focus)
    link.addEventListener('blur', clear)
  })
  const tick = (now) => {
    frame = 0
    if (!visible || document.hidden || paused || motion.matches) return
    const dt = Math.min(80, now - stamp)
    if (dt >= (innerWidth < 700 ? 64 : 37)) {
      stamp = now
      clock += dt / 1000
      const response = 1 - Math.exp(-dt / 120)
      tiltX += (aimX - tiltX) * response
      tiltY += (aimY - tiltY) * response
      const rect = field.getBoundingClientRect()
      const scrolled = Math.min(1, Math.max(0, -rect.top / rect.height))
      depthOnScroll += (scrolled - depthOnScroll) * response
      for (let i = 0; i < emphasis.length; i++) {
        emphasis[i] += ((highlighted === i ? 1 : 0) - emphasis[i]) * response
      }
      drawSheets(clock, tiltX, tiltY)
    }
    frame = requestAnimationFrame(tick)
  }
  function schedule() {
    if (frame) cancelAnimationFrame(frame)
    frame = 0
    if (motion.matches) {
      emphasis.fill(0)
      depthOnScroll = 0
      drawSheets()
      return
    }
    if (visible && !document.hidden && !paused) frame = requestAnimationFrame(tick)
  }
  const toggleMotion = document.querySelector('.motion-switch')
  function heroLabel() {
    const label = paused
      ? tr('Play animation', '애니메이션 재생')
      : tr('Pause animation', '애니메이션 일시정지')
    toggleMotion.setAttribute('aria-label', label)
    toggleMotion.title = label
  }
  localize(heroLabel)
  toggleMotion.onclick = () => {
    paused = !paused
    heroLabel()
    toggleMotion.querySelector('path').setAttribute('d', paused ? 'M6 4l10 6-10 6z' : 'M7 5v10m6-10v10')
    field.classList.toggle('paused', paused)
    schedule()
  }
  field.addEventListener(
    'pointermove',
    (e) => {
      if (paused || motion.matches || e.pointerType === 'touch') return
      const r = field.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width,
        py = (e.clientY - r.top) / r.height
      aimX = Math.min(1, Math.max(-1, 3 * (px - 0.64)))
      aimY = py * 2 - 1
      field.style.setProperty('--mx', px * 100 + '%')
      field.style.setProperty('--my', py * 100 + '%')
    },
    { passive: true },
  )
  field.addEventListener('pointerleave', () => {
    aimX = aimY = 0
    field.style.removeProperty('--mx')
    field.style.removeProperty('--my')
  })
  new IntersectionObserver(([v]) => {
    visible = v.isIntersecting
    schedule()
  }).observe(field)
  motion.addEventListener('change', schedule)
  document.addEventListener('visibilitychange', schedule)
}
initReaderHero()

// The protocol scenes and interactive examples use the same lighting, materials and USDC token.
function opticalTools(g) {
  const { sin, PI } = Math
  const TAU = PI * 2
  function gradient(x0, y0, x1, y1, colors) {
    const grad = g.createLinearGradient(x0, y0, x1, y1)
    colors.forEach((color, i) => grad.addColorStop(i / (colors.length - 1), color))
    return grad
  }
  function halo(cx, cy, r, rgb, strength) {
    const glow = g.createRadialGradient(cx, cy, 0, cx, cy, r)
    glow.addColorStop(0, 'rgba(' + rgb + ',' + strength + ')')
    glow.addColorStop(1, 'rgba(' + rgb + ',0)')
    g.fillStyle = glow
    g.fillRect(cx - r, cy - r, 2 * r, 2 * r)
  }
  function dot(cx, cy, r, color) {
    g.beginPath()
    g.arc(cx, cy, r, 0, TAU)
    g.fillStyle = color
    g.fill()
  }
  function stroke(points, color, width = 1) {
    g.beginPath()
    for (const point of points) g.lineTo(...point)
    g.strokeStyle = color
    g.lineWidth = width
    g.stroke()
  }
  // A beveled USDC coin on the near side of the orbit.
  function coin(cx, cy, angle) {
    g.save()
    g.translate(cx, cy)
    g.rotate(-0.19 + 0.1 * sin(angle))
    halo(0, 0, 94, '31,115,255', 0.54)
    g.scale(0.845 + 0.061 * sin(angle), 1)
    for (let n = 12; n >= 0; n -= 1.5)
      dot(
        n,
        n * 0.32,
        54,
        gradient(0, -54, 0, 54, ['#e4ffff', '#4e99ff', '#2949b6', '#91cfff', '#1a3189', '#517cff']),
      )
    dot(0, 0, 54, gradient(0, -50, 0, 49, ['#f4fdff', '#539cff', '#183586', '#8edfff']))
    dot(0, 0, 51.7, gradient(-16, -52, 18, 46, ['#6edfff', '#2673ee', '#1449dc', '#0f299d']))
    for (const r of [46.7, 49]) {
      g.strokeStyle = r === 49 ? '#9ae8ff91' : '#0075de'
      g.lineWidth = 1.5
      g.beginPath()
      g.arc(0, 0, r, 0, TAU)
      g.stroke()
    }
    g.strokeStyle = '#fff'
    g.lineWidth = 4.1
    g.lineCap = 'round'
    for (const t of [0, PI]) {
      g.beginPath()
      g.arc(0, 0, 35, t - 1.13, t + 1.13)
      g.stroke()
    }
    g.stroke(
      new Path2D('M12 -12C10 -22 -12 -23 -12 -10C-12 3 13 -4 13 10C13 23 -11 23 -14 11M0 -20V-26M0 20V26'),
    )
    g.restore()
  }
  // The shared optical surfaces are drawn in their local plane, including their side walls.
  function surface(u, v, w, h, r, fill, border, lineWidth = 1.5) {
    g.beginPath()
    g.roundRect(u, v, w, h, r)
    if (fill) {
      g.fillStyle = fill
      g.fill()
    }
    if (border) {
      g.strokeStyle = border
      g.lineWidth = lineWidth
      g.stroke()
    }
  }
  function ring(u, v, rx, ry, edge, width = 1, start = 0, end = TAU) {
    g.beginPath()
    g.ellipse(u, v, rx, ry, 0, start, end)
    g.lineWidth = width
    g.strokeStyle = edge
    g.stroke()
  }
  return { gradient, halo, dot, stroke, coin, surface, ring }
}
function initPaymentScene(panel) {
  const field = panel.closest('.protocol-band')
  const scene = panel.dataset.scene
  const wallet = scene === 'wallet'
  const canvas = panel.querySelector('canvas')
  const g = canvas.getContext('2d')
  const toggle = panel.querySelector('.scene-toggle')
  const { sin, cos, PI } = Math
  const clamp = (x) => Math.max(0, Math.min(1, x))
  const TAU = PI * 2
  const logo = new Path2D(document.querySelector('#mark path').getAttribute('d'))
  const intensity = [1, 1, 1]
  let time = 0,
    last = 0,
    frame = 0,
    paused = false,
    visible = false
  let aimX = 0,
    aimY = 0,
    x = 0,
    y = 0,
    scroll = 0,
    targetScroll = 0
  const active = () => !paused && !motion.matches && visible && !panel.hidden && !document.hidden
  const { gradient, halo, dot, stroke, coin, surface, ring } = opticalTools(g)
  function plate(d, r, fill, edge, width = 1) {
    g.beginPath()
    g.roundRect(-d, -d, d * 2, d * 2, r)
    if (fill) {
      g.fillStyle = fill
      g.fill()
    }
    if (edge) {
      g.strokeStyle = edge
      g.lineWidth = width
      g.stroke()
    }
  }
  // Layer coordinates and the etched price graph share the same orthographic projection.
  function article() {
    g.save()
    g.translate(-117, -115)
    g.scale(0.91, 0.91)
    g.fillStyle = '#f1fdff'
    g.fill(logo)
    g.restore()
    for (const [a, b, v] of [
      [-66, 51, -105],
      [-66, 8, -91],
      [-114, 74, 94],
      [-114, 18, 108],
    ]) {
      stroke(
        [
          [a, v],
          [b, v],
        ],
        v === -105 ? '#d9ecff' : '#b5d5ff91',
        v === -105 ? 7 : 4,
      )
    }
    for (let k = -65; k <= 69; k += 27)
      stroke(
        [
          [-116, k],
          [116, k],
        ],
        '#b6dfff36',
        1.1,
      )
    const data = [37, 26, 32, 7, 11, -19, 4, 19, 3, 7, -9, -18, -7, -36, -21, -33, -56]
    const points = data.map((v, i) => [-114 + i * 14.25, v + 4 * sin(time * 1.2 + i * 1.8)])
    for (const [u, v] of points)
      stroke(
        [
          [u, v + 11],
          [u, 68],
        ],
        '#6fa8ff78',
        6,
      )
    const graph = gradient(-110, 0, 113, 0, ['#99bbff', '#bbfaff', '#fff'])
    g.shadowColor = '#41ecff'
    g.shadowBlur = 12
    stroke(points, graph, 3.9)
    g.shadowBlur = 0
    const pos = (time * 2.45 + scroll * 6 + 10.5) % 16
    const i = Math.floor(pos)
    const h = points[i][1] + (points[i + 1][1] - points[i][1]) * (pos - i)
    dot(-114 + pos * 14.25, h, 8.1, '#8ce8ff70')
    dot(-114 + pos * 14.25, h, 4, '#fff')
    dot(...points[16], 4.5, '#fff')
  }
  // Keep the quote hidden until the API has accepted payment. The plate shows the
  // actual operation at each step, including when the user steps through it manually.
  function quoteFace() {
    if (stage === 3) return article()
    glyph(-115, -115, 34)
    trace(-65, -105, 105, '#def6ff', 7)
    trace(-65, -89, 68, '#b1dbff9c', 4)
    for (let j = 0; j < 3; j++) dot(81 + j * 15, -100, 3, '#d0efff')
    if (stage === 0) {
      // Search the data feed.
      for (let j = 0; j < 4; j++) trace(-108, -38 + j * 32, 216, '#92ccff55', 1.7)
      ring(-13, 0, 60, 60, '#b9f0ff99', 1.6)
      ring(-13, 0, 60, 60, '#c5ffff', 3, time * 1.4, time * 1.4 + 1.55)
      g.shadowColor = '#46f4ff'
      g.shadowBlur = 14
      ring(-13, 0, 43, 43, '#f1fbff', 9)
      stroke(
        [
          [19, 32],
          [63, 76],
        ],
        '#f1fbff',
        12,
      )
      stroke(
        [
          [-36, 9],
          [-20, -6],
          [-8, 4],
          [10, -17],
        ],
        '#8fffff',
        5,
      )
      g.shadowBlur = 0
      trace(-108, 101, 121, '#c4e9ff96', 5)
    } else if (stage === 1) {
      // The API returns a price, before any transfer takes place.
      surface(-113, -62, 226, 137, 16, '#21105496', '#e1d4ffb0', 2)
      g.textAlign = 'center'
      g.fillStyle = '#fff'
      g.font = '680 74px Lab, sans-serif'
      g.fillText('0.02', 0, 12)
      g.font = '640 32px Lab, sans-serif'
      g.fillStyle = '#ded4ff'
      g.fillText('USDC', 0, 54)
      g.setLineDash([7, 8])
      trace(-105, 100, 210, '#e0dfff', 2.8)
      g.setLineDash([])
    } else {
      // Reveal the signed authorization as a single handwritten stroke.
      trace(-108, 67, 216, '#c5ffff99', 2.5)
      trace(-106, 92, 88, '#a7deffb0', 5)
      trace(-106, -52, 136, '#a7deffb0', 4)
      const f = smooth(clamp(progress * 2.4))
      g.save()
      g.setLineDash([480, 480])
      g.lineDashOffset = 480 * (1 - f)
      g.lineWidth = 7
      g.strokeStyle = '#f4ffff'
      g.shadowColor = '#33ffff'
      g.shadowBlur = 14
      g.stroke(signature)
      g.restore()
      stroke(
        [
          [79, 96],
          [90, 107],
          [111, 83],
        ],
        '#c6ffff',
        6,
      )
    }
  }
  const signature =
    scene === 'quote' &&
    new Path2D(
      'M-104 40 C-44 -43 -20 -66 -57 10 S-14 22 6 -13 Q-17 56 26 12 Q43 -5 39 19 Q49 33 72 11 L108 -10',
    )
  const quoteSurfaces = [
    ['#1e4dc4', '#3474f5', '#1150d8', '#1537ae', '#302eaf'],
    ['#613ac0', '#9564ff', '#6432d2', '#482ca6', '#291677'],
    ['#064498', '#0c8dda', '#086bcb', '#1554b9', '#10297e'],
    ['#075e89', '#0da9be', '#08799e', '#07598e', '#113481'],
  ]
  function drawLayer(i, a, b, tilt) {
    const lit = intensity[i]
    const lift = 1 - i
    const pulse = sin(PI * progress) ** 2
    const gap = stage === 1 ? pulse * 19 : stage === 2 ? -pulse * 28 : stage === 3 ? pulse * 13 : 0
    const z = wallet ? 0 : lift * (77 - 23 * scroll + gap) + 7 * sin(time * 1.23 + i * 0.51) + lift * y * 8
    const centerY = wallet ? walletHeight(i) : 290 + scroll * 32 + y * (15 - i * 4)
    const d = 153 + i * 2
    const dark = i === 2
    const depth = dark ? 18 : i === 1 ? 10 : 9
    const plane = (v) =>
      g.setTransform(
        2 * a,
        -2 * b * tilt,
        2 * b,
        2 * a * tilt,
        2 * (372 + x * (25 - i * 8)),
        2 * (centerY - v),
      )
    g.save()
    plane(z - depth)
    plate(d, 21, '#04113adb', '#577fdb', 2)
    // Side walls use the same projected coordinates as the upper rim.
    const metal = gradient(
      -d,
      -d,
      d,
      d,
      dark
        ? ['#295aba', '#92cbff', '#305097', '#0a2151', '#4664b5', '#172b6c', '#040d2a', '#5c67ed', '#9ac8ff']
        : ['#247fff', '#76b7ff', '#1c56e4', '#2e59db', '#aadfff', '#394cec', '#2f35a3', '#7784ff', '#c1d6ff'],
    )
    for (let k = depth; k > 0; k -= 1.25) {
      plane(z - k)
      plate(d, 21, metal)
    }
    plane(z - depth + 2)
    plate(d, 21, null, '#abdfffbd', 1.45)
    plane(z)
    const front =
      i === 0
        ? quoteSurfaces[wallet ? 0 : stage]
        : dark
          ? ['#0a1650', '#183b8f', '#18358b', '#102471', '#170e44']
          : ['#0d398e', '#2165ff', '#399bfa', '#2449c7', '#3323a4']
    plate(d, 21, gradient(-d, d, d, -d, front), '#d4eeff', 2.6)
    plate(d - 4, 18, null, '#9ecdffb8', 1.1)
    plate(d - 17, 12, null, '#b6e4ff75', 1.2)
    for (let k = 0; k < 4; k++) {
      stroke(
        [
          [-127, -94],
          [-127, -116],
          [-116, -127],
          [-97, -127],
        ],
        '#c2eaffbc',
        2.1,
      )
      for (let n = -95; n <= 95; n += 10)
        stroke(
          [
            [n, -146],
            [n, -142],
          ],
          '#b5dbff99',
          1.1,
        )
      g.rotate(PI / 2)
    }
    if (wallet && i === 0) emitter()
    else if (i === 0) {
      quoteFace()
      const scan = -126 + 252 * progress
      const beam = gradient(scan - 44, 0, scan + 3, 0, ['#c5efff00', '#81f3ff33', '#d6ffffbe'])
      g.save()
      g.globalAlpha = (stage === 1 || stage === 2 ? 0.2 : 0.65) * sin(PI * progress) ** 2
      g.fillStyle = beam
      g.fillRect(scan - 44, -121, 46, 242)
      stroke(
        [
          [scan, -121],
          [scan, 121],
        ],
        stage === 3 ? '#acffe1' : '#d5faff',
        1.85,
      )
      g.restore()
    } else {
      for (let k = 0; k < 4; k++) {
        for (let j = -105; j <= 105; j += 10)
          stroke(
            [
              [j, -133],
              [j, -119],
              [j * 0.72, -90],
            ],
            '#a3f7ff95',
            1.6,
          )
        g.rotate(PI / 2)
      }
    }
    plate(d - 2, 21, 'rgba(5,14,52,' + (1 - lit) * 0.84 + ')')
    g.clip()
    const shine = sin(time * 0.71 + x * 0.66 + scroll * 1.1) * 178
    g.fillStyle = gradient(shine - 143, 55, shine + 108, -50, [
      '#aae4ff00',
      '#d4f4ff11',
      '#cdffff40',
      '#8cbaff08',
      '#73c8ff00',
    ])
    g.fillRect(-d, -d, d * 2, d * 2)
    g.restore()
    // Light guides travel around the front edge, including when the layers compress on scroll.
    g.save()
    plane(z + 1)
    g.globalAlpha = 0.25 + 0.75 * lit
    g.lineCap = 'round'
    g.setLineDash([65, 1147])
    g.lineDashOffset = -((time * 115 + 390 * i + 495 * scroll + 750) % 1212)
    g.shadowColor = '#50aaff'
    g.shadowBlur = 14
    plate(d, 21, null, '#eeffff', 3.3)
    g.restore()
  }
  function orbit(front) {
    g.save()
    g.translate(370 + x * 9, 295 + y * 8 + scroll * 30)
    g.rotate(-0.31 + 0.055 * y + 0.18 * scroll)
    for (let k = 0; k < 3; k++) {
      const rx = 319 + 13 * k,
        ry = 105 + 21 * k + scroll * 20
      g.lineWidth = k === 1 ? 1.42 : 1
      g.strokeStyle =
        k === 1
          ? gradient(-rx, 0, rx, 0, ['#7fbaff35', '#67baffae', '#a0c4ff79', '#8d8afefa', '#9384ff4a'])
          : '#6e9eff45'
      g.beginPath()
      g.ellipse(0, 0, rx, ry, 0, front ? 0 : PI, front ? PI : TAU)
      g.stroke()
      const phase = (time * (0.24 + k * 0.043) + 2.9 * k + scroll * 3.6 + 1.28) % TAU
      if (phase < PI === front) {
        const u = rx * cos(phase),
          v = ry * sin(phase)
        g.strokeStyle = '#b4dfff'
        g.lineWidth = 1.8
        g.beginPath()
        g.ellipse(0, 0, rx, ry, 0, phase - 0.09, phase)
        g.stroke()
        halo(u, v, 18, '111,184,255', 0.9)
        dot(u, v, 2.8, '#fff')
      }
    }
    g.restore()
  }
  function glass(w, h, r, depth, colors, drawFace) {
    const u = -w / 2,
      v = -h / 2
    const edge = gradient(u, v, -u, -v, [
      '#b5e6ff',
      '#20429b',
      '#708bff',
      '#13226d',
      '#8caeff',
      '#2948b2',
      '#c8e9ff',
    ])
    for (let n = depth; n > 0; n -= 1.2) surface(u + n * 0.44, v + n, w, h, r, edge)
    surface(u, v, w, h, r, gradient(u, v, -u, -v, colors), '#b9deff', 2.3)
    surface(u + 5, v + 5, w - 10, h - 10, r - 3, null, '#aaccff8c', 1.15)
    g.save()
    g.clip()
    drawFace()
    const q = sin(0.87 * time + 0.5 * x + scroll) * w * 0.67
    g.fillStyle = gradient(q - w * 0.43, h * 0.23, q + w * 0.23, 0, [
      '#ffffff00',
      '#b7deff10',
      '#d0f1ff35',
      '#72adff0c',
      '#ffffff00',
    ])
    g.fillRect(u, v, w, h)
    g.restore()
  }
  const cobalt = ['#204daa', '#2660de', '#1949bd', '#162e84', '#181966']
  const indigo = ['#1a348f', '#3360e0', '#2244b9', '#443acb', '#241958']
  const night = ['#154fb1', '#133179', '#0d1949', '#263392', '#241953']
  function glyph(u, v, size) {
    g.save()
    g.translate(u, v)
    g.scale(size / 40, size / 40)
    g.fillStyle = '#f2fbff'
    g.fill(logo)
    g.restore()
  }
  function trace(u, v, w, color = '#b2dfff', weight = 4) {
    stroke(
      [
        [u, v],
        [u + w, v],
      ],
      color,
      weight,
    )
  }
  function medallion(u, v, r, kind, tilt = 0) {
    g.save()
    g.translate(u, v)
    g.rotate(tilt)
    g.scale(r / 50, r / 50)
    const ok = kind === 'verified'
    const tint = ok ? '69,240,212' : '54,133,255'
    halo(0, 0, 94, tint, 0.58)
    const edge = gradient(0, -50, 0, 52, ['#fff', '#3f79f5', '#103172', '#759cff', '#233891', '#9eefff'])
    for (let k = 8; k > 0; k--) dot(k * 0.75, k * 0.5, 50, edge)
    dot(
      0,
      0,
      50,
      gradient(
        -30,
        -44,
        28,
        40,
        ok ? ['#82ffeb', '#0b9cb2', '#084b7f', '#042867'] : ['#9fceff', '#2969ff', '#204bd7', '#172081'],
      ),
    )
    ring(0, 0, 49, 49, '#cdedff', 2)
    ring(0, 0, 43, 43, ok ? '#9affe8' : '#6cc8ff', 1.8)
    g.shadowColor = ok ? '#67fbe2' : '#65dfff'
    g.shadowBlur = 12
    if (ok) {
      stroke(
        [
          [-22, 0],
          [-6, 15],
          [23, -16],
        ],
        '#edffff',
        7,
      )
    } else if (kind === 'request') {
      stroke(
        [
          [-20, 19],
          [18, -19],
          [17, 6],
        ],
        '#f1ffff',
        6,
      )
      trace(-7, -19, 25, '#f1ffff', 6)
    } else if (kind === 'revoked') {
      ring(0, 0, 22, 22, '#f5fbff', 5)
      stroke(
        [
          [-15, -15],
          [15, 15],
        ],
        '#f5fbff',
        5,
      )
    } else if (kind === 'key') {
      ring(-9, -9, 12, 12, '#fff', 5.5)
      stroke(
        [
          [0, 0],
          [19, 19],
          [24, 14],
        ],
        '#fff',
        5.5,
      )
      stroke(
        [
          [10, 10],
          [15, 5],
        ],
        '#fff',
        5.5,
      )
    } else {
      const lift = kind === 'open' ? 9 : 0
      ring(0, -7 - lift, 12, 14, '#f5ffff', 5, PI, TAU)
      stroke(
        [
          [-12, -7 - lift],
          [-12, 0],
        ],
        '#f5ffff',
        5,
      )
      if (!lift)
        stroke(
          [
            [12, -7],
            [12, 0],
          ],
          '#fff',
          5,
        )
      surface(-20, -4, 40, 29, 6, '#f1fcff')
      dot(0, 7, 4.7, '#2057cc')
      stroke(
        [
          [0, 8],
          [0, 15],
        ],
        '#2057cc',
        4,
      )
    }
    g.restore()
  }
  // Circular escrow vault with registration ticks, a luminous rim and a scanning gate.
  function vault(cx, cy, open) {
    g.save()
    g.translate(cx, cy)
    const t = 0.37 + 0.045 * y
    const side = gradient(-202, 0, 202, 0, [
      '#4778d4',
      '#132c6d',
      '#85bdff',
      '#21398a',
      '#051834',
      '#4659ca',
      '#849fff',
      '#2e44a8',
    ])
    for (let j = 31; j > 0; j -= 1.2) {
      g.beginPath()
      g.ellipse(0, j, 205, 205 * t, 0, 0, TAU)
      g.fillStyle = j > 10 && j < 16 ? '#3e9aff' : side
      g.fill()
    }
    g.beginPath()
    g.ellipse(0, 0, 205, 205 * t, 0, 0, TAU)
    g.fillStyle = gradient(-167, -48, 137, 61, ['#0b337f', '#244ed7', '#11236f', '#162f88'])
    g.fill()
    for (const r of [205, 198, 184, 143, 117])
      ring(0, 0, r, r * t, r === 205 ? '#b1ddff' : '#82afffbf', r === 205 ? 2.5 : 1.2)
    for (let i = 0; i < 80; i++) {
      const a = (i * TAU) / 80 + time * 0.16
      const p = i % 5 === 0 ? 156 : 168
      stroke(
        [
          [p * cos(a), p * sin(a) * t],
          [178 * cos(a), 178 * sin(a) * t],
        ],
        i % 5 === 0 ? '#def9ff' : '#88b8ff',
        i % 5 === 0 ? 2.7 : 1.2,
      )
    }
    for (const a of [time, time + PI]) {
      ring(0, 0, 198, 198 * t, '#ecffff', 3.7, a, a + 0.53)
      halo(198 * cos(a + 0.53), 198 * t * sin(a + 0.53), 21, '81,221,255', 0.9)
    }
    if (open > 0) {
      const h = 95 * open
      const gate = gradient(0, -h - 6, 0, 42, ['#7fcfff00', '#4dcbff36', '#52eaff99'])
      for (let i = 0; i < 34; i++) {
        const a = (TAU * i) / 34 + time * 0.15
        stroke(
          [
            [118 * cos(a), 41 * sin(a)],
            [118 * cos(a), 41 * sin(a) - h],
          ],
          gate,
          1.6,
        )
      }
      ring(0, -h, 118, 41, '#7be5ff98', 1.75)
    }
    g.restore()
  }
  function reportPage(front, review) {
    glass(241, 312, 16, 7, front ? cobalt : night, () => {
      if (!front) {
        for (let j = 0; j < 11; j++)
          trace(-97, -124 + j * 23, j % 3 === 0 ? 145 : 186, j % 3 === 0 ? '#8ac7ff97' : '#74a5fa60', 3)
        return
      }
      glyph(-94, -128, 35)
      trace(-44, -118, 101, '#e1f5ff', 8)
      trace(-44, -102, 71, '#b3d7ff', 4)
      trace(-93, -79, 186, '#a8cbff7a', 1.5)
      // Printed chart and supporting figures on the commissioned document.
      for (let j = 0; j < 4; j++) trace(-91, -48 + j * 20, 108, '#cbefff44', 1.3)
      const bars = [24, 44, 33, 65, 48, 77]
      bars.forEach((height, i) => {
        const h = height * (0.93 + 0.07 * sin(time * 1.9 + i))
        surface(-90 + i * 19, 18 - h, 11, h, 2, gradient(0, -55, 0, 19, ['#c2f8ff', '#51c0ff', '#5182f7']))
      })
      ring(64, -17, 27, 27, '#819aff', 10)
      ring(64, -17, 27, 27, '#aaf5ff', 10, -PI / 2, 2.2)
      for (let i = 0; i < 5; i++)
        trace(
          -92,
          45 + i * 17,
          [184, 145, 177, 157, 91][i],
          i === 0 ? '#dbedff' : '#a4caffb5',
          i === 0 ? 6 : 4,
        )
      if (review > 0) {
        const sy = -146 + 292 * review
        g.fillStyle = gradient(0, sy - 81, 0, sy, ['#60edff00', '#45ebff25', '#88ffff92'])
        g.fillRect(-115, sy - 81, 230, 81)
        trace(-115, sy, 230, '#c4ffff', 3)
      }
    })
  }
  function reportScene() {
    const f = smooth(progress)
    const sweep = sin(PI * progress) ** 2
    const cx = 368 + 17 * x,
      cy = 247 + 12 * y + 11 * scroll + 7 * sin(time * 1.28)
    const secured = stage === 1 ? f : stage === 2 ? 1 : stage === 3 ? 1 - f : 0
    const reviewed =
      stage === 2
        ? clamp((progress - 0.71) * 4)
        : stage === 3
          ? 1 - smooth(clamp((progress - 0.76) * 4.2))
          : 0
    vault(cx, 410 + 8 * y, secured)
    const spread = stage === 0 ? 36 * sweep : stage === 2 ? 14 * sweep : 0
    for (let j = 2; j >= 0; j--) {
      g.save()
      g.translate(cx + 8 - j * (26 + spread * 0.44), cy - 8 * j - 16 * secured + spread * 0.25)
      g.transform(
        0.96 + 0.04 * x,
        -0.145 + 0.105 * x - j * 0.038,
        0.09 + 0.075 * y - j * 0.06,
        0.95 - 0.06 * scroll,
        0,
        0,
      )
      g.rotate(0.065 - j * 0.061)
      reportPage(j === 0, stage === 2 ? progress : 0)
      g.restore()
    }
    orbit(true)
    const pay = stage === 3 ? f : 0
    const tokenX =
      stage === 0 ? 167 + 11 * cos(time) : stage === 1 ? 167 + 148 * f : stage === 2 ? 315 : 315 + 251 * pay
    const tokenY =
      stage === 0
        ? 390 + 11 * sin(time)
        : stage === 1
          ? 390 + 33 * f - 52 * sweep
          : stage === 2
            ? 423
            : 423 - 80 * pay + 65 * sweep
    if (stage === 3) {
      for (let i = 0; i < 19; i++) {
        const v = clamp(progress - i * 0.013)
        const px = 315 + 251 * smooth(v),
          py = 423 - 80 * smooth(v) + 65 * sin(PI * v) ** 2
        halo(px, py, 15, '72,224,255', 0.21)
        dot(px, py, 1.8, '#9affff')
      }
    }
    g.save()
    if (stage === 3) g.globalAlpha = clamp((1 - progress) * 6)
    if (stage === 0) g.globalAlpha = clamp(progress * 6)
    coin(tokenX, tokenY, time * 0.8)
    g.restore()
    if (secured > 0.001) {
      g.save()
      g.globalAlpha = secured
      medallion(349 + 7 * x, 443 + 5 * y, 36, 'lock', 0.08)
      g.restore()
    }
    if (reviewed > 0) {
      g.save()
      g.globalAlpha = reviewed
      medallion(cx + 99, cy + 60, 47 * reviewed, 'verified', -0.12)
      g.restore()
    }
  }
  // A monthly pass, a checkout slip, and a delegated payment token.
  function membershipCard(layer, active) {
    glass(388, 236, 24, 11, layer === 2 ? night : layer === 1 ? indigo : cobalt, () => {
      for (let n = 0; n < 21; n++) {
        const offset = n * 7.5 + 4 * sin(time * 0.8)
        g.beginPath()
        g.moveTo(-199, 155 + offset)
        g.bezierCurveTo(-6, 112 + offset, 50, -156 + offset, 218, -121 + offset)
        g.strokeStyle = n % 4 === 0 ? '#bde6ff6a' : '#86baff5e'
        g.lineWidth = n % 4 === 0 ? 1.5 : 1
        g.stroke()
      }
      if (layer > 0) {
        for (let i = 0; i < 33; i++) {
          const u = -163 + i * 10
          stroke(
            [
              [u, 85],
              [u, 85 + (i % 5 === 0 ? 10 : 5)],
            ],
            '#c3dfff70',
            1.5,
          )
        }
        trace(-164, -78, 190, '#86d4ff99', 4)
        return
      }
      glyph(-163, -88, 41)
      g.fillStyle = '#f6fbff'
      g.font = '620 24px Lab, Arial, sans-serif'
      g.fillText(tr('Research', '리서치'), -108, -60)
      g.font = '520 16px Lab, Arial, sans-serif'
      g.fillStyle = '#dbedff'
      g.fillText(tr('Monthly pass', '월간 구독'), -160, 87)
      // The chip and the contactless field stay registered to the rotating card.
      const metal = gradient(-159, -14, -98, 32, ['#fcffff', '#75bfff', '#c8f2ff', '#738eca'])
      surface(-160, -15, 60, 45, 8, metal, '#e3fcff', 1.5)
      const etch = '#4278bd'
      surface(-142, -7, 24, 29, 6, null, etch)
      for (const row of [0, 13]) {
        trace(-160, row, 18, etch, 1.5)
        trace(-118, row, 18, etch, 1.5)
      }
      for (const a of [-146, -114]) {
        const end = a === -146 ? a + 7 : a - 7
        stroke(
          [
            [a, -15],
            [end, -7],
          ],
          etch,
          1.5,
        )
        stroke(
          [
            [a, 30],
            [end, 22],
          ],
          etch,
          1.5,
        )
      }
      for (let k = 0; k < 3; k++) {
        ring(-90, 7, 12 + k * 9, 12 + k * 9, '#cffaff', 3, -0.69, 0.69)
      }
      for (let k = 0; k < 4; k++) {
        const left = 61 + k * 22
        trace(left, 81, 12, '#c5ecff', 4)
      }
      if (active > 0) {
        g.globalAlpha = active
        g.shadowBlur = 22
        g.shadowColor = '#5ef4ef'
        surface(-182, -106, 364, 212, 16, null, '#9affea', 2.5)
      }
    })
  }
  function orderSlip(f) {
    g.save()
    g.translate(492 + 14 * x, 329 + 86 * (1 - f) + y * 8)
    g.rotate(0.12 + x * 0.05)
    g.globalAlpha = f
    glass(187, 138, 15, 6, night, () => {
      g.font = '600 16px Lab, Arial, sans-serif'
      g.fillStyle = '#e2f6ff'
      g.fillText(tr('Checkout', '결제'), -69, -31)
      trace(-67, -11, 134, '#73baff80', 1.7)
      for (let n = 0; n < 2; n++) {
        const line = 10 + n * 24
        stroke(
          [
            [-68, line],
            [-63, line + 5],
            [-54, line - 5],
          ],
          '#84edff',
          3,
        )
        trace(-40, line, n === 0 ? 101 : 77, '#bce4ff', 4)
      }
    })
    g.restore()
  }
  function subscriptionScene() {
    const f = smooth(progress),
      pulse = sin(PI * progress) ** 2
    const choose = stage === 0 ? pulse : 0
    const detail =
      stage === 1 ? smooth(clamp(progress * 2.8)) : stage === 2 ? 1 - smooth(clamp(progress * 3.5)) : 0
    const granted =
      stage === 3 ? smooth(clamp(progress * 3.8)) * (1 - smooth(clamp((progress - 0.8) * 5))) : 0
    const settle = stage === 2 ? pulse : 0
    const cx = 368 + 20 * x - 25 * detail
    const cy = 249 + 8 * sin(time * 1.3) + 13 * y + 13 * scroll - 19 * choose
    g.save()
    g.translate(cx, 437 + y * 10)
    g.scale(1, 0.25)
    halo(0, 0, 244, '46,93,255', 0.57)
    for (let n = 0; n < 3; n++) {
      const r = 185 + n * 38 + granted * 15
      ring(0, 0, r, r, '#77baff58', 2.4)
      ring(0, 0, r, r, '#84deff', 3.5, n * 2 + time * 0.96, n * 2 + time * 0.96 + 0.7)
    }
    g.restore()
    for (let j = 2; j >= 0; j--) {
      const fan = j * (0.025 + 0.108 * choose)
      g.save()
      g.translate(
        cx + (j - 1) * (17 + choose * 17) - 7 * j * x,
        cy + j * (48 - 19 * settle - 15 * detail + 13 * choose),
      )
      g.rotate(-0.18 + x * 0.094 + fan + 0.08 * scroll)
      g.transform(
        0.995 - 0.05 * Math.abs(x),
        0.025 * x,
        0.105 + 0.11 * y,
        0.925 - 0.08 * scroll + 0.03 * y,
        0,
        0,
      )
      membershipCard(j, j === 0 ? granted : 0)
      g.restore()
    }
    orbit(true)
    if (detail > 0) orderSlip(detail)
    if (stage === 2) {
      const send = smooth(clamp((progress - 0.1) * 1.25))
      const px = 577 - 300 * send,
        py = 414 - 125 * send + 42 * sin(send * PI)
      g.save()
      g.globalAlpha = clamp(progress * 5) * clamp((1 - progress) * 9)
      for (let i = 1; i < 15; i++) {
        const t = clamp(send - i * 0.026)
        const u = 577 - 300 * t,
          v = 414 - 125 * t + 42 * sin(t * PI)
        halo(u, v, 16, '80,253,255', 0.16)
        dot(u, v, 2.4, '#adfaff')
      }
      medallion(px, py, 52 - 19 * send, 'key', time * 0.62)
      g.restore()
    }
    if (stage !== 2) {
      const r = stage === 0 ? 1 : stage === 1 ? 1 - detail : (1 - granted) * clamp(1 - 2 * progress)
      if (r > 0) {
        g.save()
        g.globalAlpha = r
        medallion(534 + 12 * x, 337 + 12 * y + 5 * sin(time), 52, stage === 3 ? 'open' : 'lock', -0.045)
        g.restore()
      }
    }
    if (granted > 0) {
      const q = smooth(progress)
      g.save()
      g.globalAlpha = granted
      ring(534 + 12 * x, 337 + 12 * y, 54 + 88 * q, 54 + 88 * q, 'rgba(96,255,237,' + (1 - q) * 0.78 + ')', 2)
      medallion(534 + 12 * x, 337 + 12 * y, 60 * granted, 'verified', -0.08)
      g.restore()
    }
  }
  // The wallet stays anchored to the same projected chip as the quote. Its light
  // column, shield and travelling signature all follow the top plate.
  const weights = [1, 0, 0, 0]
  const shield =
    wallet &&
    new Path2D(
      'M0 -119 C33 -96 69 -86 103 -80 L103 -9 Q103 74 0 123 Q-103 74 -103 -9 L-103 -80 C-69 -86 -33 -96 0 -119 Z',
    )
  const fingerprint =
    wallet &&
    new Path2D(
      'M-44 -22 C-24 -66 37 -58 47 -14 M-52 9 C-49 -2 -50 -6 -49 -10 M-40 25 C-35 15 -38 -1 -34 -12 C-24 -46 32 -46 35 -2 Q36 18 45 27 M-28 38 C-19 20 -26 -1 -18 -12 C-6 -29 18 -21 20 -1 Q21 28 34 39 M-15 48 C0 18 -14 -5 0 -6 C11 -6 0 20 21 50 M-1 52 L3 38 M49 0 L52 11',
    )
  const keyShape = wallet && new Path2D('M-8 -5 L-52 39 V54 H-32 V41 H-18 V28 H-6 L6 16 A36 36 0 1 0 -8 -5 Z')
  function blendWallet(target, amount = 1) {
    weights.forEach((w, i) => {
      weights[i] = w + (Number(i === target) - w) * amount
    })
  }
  function walletHeight(i) {
    const gap = 48 + weights[1] * 7 + weights[2] * 4 - weights[3] * 16 - 8 * scroll
    return 310 + 13 * scroll + y * (13 - i * 4) + gap * i + 6 * sin(time * 1.25 - i * 0.48)
  }
  function emitter() {
    for (const r of [117, 105, 90, 68]) {
      ring(0, 0, r, r, r === 105 ? '#cefbff' : '#9fdaff99', r === 105 ? 2.8 : 1.5)
    }
    for (let n = 0; n < 72; n++) {
      const a = (n * TAU) / 72
      const r = n % 6 ? 121 : 126
      stroke(
        [
          [114 * cos(a), 114 * sin(a)],
          [r * cos(a), r * sin(a)],
        ],
        '#c3f6ffbc',
        2,
      )
    }
    for (let i = 0; i < 3; i++) {
      const start = (i * TAU) / 3 + time * 0.55
      ring(0, 0, 96, 96, '#98fbff', 4, start, start + 0.91)
    }
    halo(0, 0, 100, '61,229,255', 0.88)
    glyph(-24, -22, 48)
  }
  function walletSymbol(index, p) {
    g.strokeStyle = '#f5feff'
    g.fillStyle = '#f5feff'
    g.shadowColor = '#63e7ff'
    g.shadowBlur = 12
    g.lineWidth = 5
    if (index === 0) {
      g.stroke(fingerprint)
      const line = -65 * cos(p * TAU)
      g.globalAlpha *= 0.72 * sin(p * PI) ** 2
      g.fillStyle = gradient(0, line - 28, 0, line, ['#64eaff00', '#81ffff78'])
      g.fillRect(-61, line - 28, 122, 28)
      trace(-61, line, 122, '#edffff', 2.6)
    } else if (index === 1) {
      // Three arcs correspond to the three approved sections, each worth 0.02 USDC.
      const fill = smooth(clamp(p * 2.45))
      for (let i = 0; i < 3; i++) {
        const start = (i * TAU) / 3 - PI / 2 + 0.095
        ring(0, 0, 64, 64, '#94c5ff70', 7, start, start + 1.9)
        if (3 * fill > i) ring(0, 0, 64, 64, '#b8ffff', 7, start, start + 1.9 * clamp(3 * fill - i))
      }
      g.textAlign = 'center'
      g.font = '650 41px Lab, sans-serif'
      g.fillText('0.06', 0, 6)
      g.font = '600 17px Lab, sans-serif'
      g.fillText('USDC', 0, 30)
    } else if (index === 2) {
      g.translate(0, -3)
      g.rotate(-0.2 * sin(p * PI * 2) ** 2)
      g.lineWidth = 8
      g.stroke(keyShape)
      ring(31, -26, 7, 7, '#f5feff', 6)
    } else {
      const lift = 21 * (1 - smooth(clamp(p * 3.4)))
      g.lineWidth = 8
      g.beginPath()
      g.moveTo(-28, -6)
      g.lineTo(-28, -19 - lift)
      g.arc(0, -19 - lift, 28, PI, TAU)
      g.lineTo(28, -6 - lift)
      g.stroke()
      surface(-43, -9, 86, 62, 11, '#ecfeff')
      dot(0, 16, 9, '#1542b3')
      stroke(
        [
          [0, 17],
          [0, 31],
        ],
        '#1542b3',
        7,
      )
    }
  }
  function walletScene(a, b, tilt) {
    for (let i = 2; i >= 0; i--) drawLayer(i, a, b, tilt)
    const cx = 372 + 25 * x
    const cy = walletHeight(0)
    const lift = 142 + 7 * weights[1] + 4 * sin(time * 1.33) - 17 * weights[3]
    g.save()
    g.translate(cx, cy)
    const light = gradient(0, -145, 0, 12, ['#5adfff00', '#7bddff21', '#7effff85'])
    g.globalAlpha = 1 - 0.8 * weights[3]
    for (let i = 0; i < 32; i++) {
      const angle = (i * TAU) / 32 + time * 0.28
      const u = 84 * cos(angle),
        v = 33 * sin(angle)
      stroke(
        [
          [u, v],
          [u * 0.8, v - 149],
        ],
        light,
        1.65,
      )
    }
    ring(0, 0, 84, 33, '#acffffc2', 2)
    halo(0, -28, 115, '104,245,255', 0.5)
    g.restore()
    // A single, beveled security seal persists when the selected permission changes.
    g.save()
    g.translate(cx + 9 * x, cy - lift)
    g.transform(0.97 - 0.035 * x, -0.06 + 0.08 * x, 0.015 + 0.04 * y, 1, 0, 0)
    halo(0, 5, 183, '44,127,255', 0.64)
    const side = gradient(0, -110, 0, 124, ['#bff8ff', '#557cff', '#2645bf', '#87caff', '#2d52d1', '#b1f1ff'])
    g.fillStyle = side
    for (let n = 12; n > 0; n -= 1.5) {
      g.save()
      g.translate(n, n * 0.39)
      g.fill(shield)
      g.restore()
    }
    g.fillStyle = gradient(-79, -104, 78, 100, ['#9deeff', '#397dff', '#1541c0', '#1c257f', '#5c72fa'])
    g.fill(shield)
    g.strokeStyle = '#defaff'
    g.lineWidth = 3
    g.stroke(shield)
    g.save()
    g.scale(0.91, 0.91)
    g.fillStyle = gradient(-66, -106, 60, 93, ['#508ffc', '#1e58da', '#133390', '#101f66'])
    g.fill(shield)
    g.strokeStyle = '#8cedff'
    g.lineWidth = 1.6
    g.stroke(shield)
    g.clip(shield)
    const glint = 152 * sin(time * 0.73 + x)
    g.fillStyle = gradient(glint - 75, 25, glint + 50, -36, ['#b9eaff00', '#cbfaff30', '#e4ffff05'])
    g.fillRect(-110, -115, 220, 245)
    g.restore()
    for (const [i, weight] of weights.entries()) {
      if (weight < 0.002) continue
      g.save()
      g.globalAlpha = weight
      const scale = 0.82 + 0.18 * weight
      g.scale(scale, scale)
      walletSymbol(i, i === stage ? progress : 1)
      g.restore()
    }
    g.restore()
    orbit(true)
    // The same foreground route carries the key, the approved budget and a signed request.
    const angle = 2.42 + 0.075 * sin(time * 0.92) - 0.13 * scroll - 0.24 * weights[2] + 0.19 * weights[3]
    const tx = 370 + 308 * cos(angle) + x * 9
    const ty = 290 + 128 * sin(angle) - 91 * cos(angle) + y * 8
    const pulse = (progress * 2) % 1
    if (stage === 2) {
      g.save()
      g.globalAlpha = weights[2] * sin(pulse * PI) ** 2
      for (let n = 0; n < 23; n++) {
        const t = clamp(pulse * 1.24 - n * 0.011)
        const u = cx + (tx - cx) * t,
          v = cy + (ty - cy) * t + 46 * sin(t * PI)
        halo(u, v, 14, '98,230,255', 0.28 * (1 - n / 23))
        dot(u, v, 3 - n / 10, '#d9ffff')
      }
      g.restore()
    }
    for (const [i, weight] of weights.entries()) {
      if (weight < 0.002) continue
      g.save()
      g.globalAlpha = weight
      g.translate(tx, ty - 15 * (1 - weight))
      const k = 0.66 + 0.34 * weight
      g.scale(k, k)
      if (i === 1) coin(0, 0, time)
      else medallion(0, 0, 47, ['key', null, 'verified', 'revoked'][i], -0.11 + 0.09 * sin(time))
      g.restore()
    }
  }
  function draw() {
    if (!g) return
    g.setTransform(2, 0, 0, 2, 0, 0)
    g.clearRect(0, 0, 740, 580)
    g.lineCap = g.lineJoin = 'round'
    const angle = 0.716 + x * 0.154 + scroll * 0.35 + 0.035 * sin(time * 0.48)
    const tilt = (wallet ? 0.51 : 0.548) + y * 0.068 - scroll * 0.059
    const a = cos(angle),
      b = sin(angle)
    for (let n = 0; n < 70; n++) {
      const u = 45 + ((181 * n) % 657),
        v = 44 + ((107 * n) % 494)
      if (Math.abs(u - 370) < 225 && Math.abs(v - 282) < 159) continue
      const q = (1 + sin(time * 0.76 + n)) * 0.5
      dot(u + 11 * x, v + 6 * y + 8 * q, 0.65 + q * 0.69, 'rgba(150,201,255,' + (0.17 + q * 0.62) + ')')
    }
    halo(378, 308, 263, '31,97,255', 0.4)
    // A perspective footprint remains registered under the floating pages.
    g.save()
    g.translate(372 + 7 * x, 400 + 5 * y + scroll * 21)
    g.transform(a, -b * tilt, b, a * tilt, 0, 0)
    for (let i = 0; i < 4; i++) {
      for (let k = -6; k <= 6; k++) {
        const u = k * 21
        const length = 197 + (((i + 3) * 17 + (k + 7) * 25) % 104)
        const color = gradient(0, -153, 0, -length, ['#699cff88', '#3885ff00'])
        stroke(
          [
            [u, -143],
            [u, -185],
            [u + k * 4, -213],
            [u + k * 4, -length],
          ],
          color,
          1.1,
        )
        if ((k + i) % 3 === 0) dot(u, -185, 2.5, '#94c8ff90')
      }
      g.rotate(PI / 2)
    }
    g.restore()
    orbit(false)
    if (wallet) return walletScene(a, b, tilt)
    if (scene === 'report') return reportScene()
    if (scene === 'subscription') return subscriptionScene()
    for (let i = 2; i >= 0; i--) drawLayer(i, a, b, tilt)
    orbit(true)
    // Only the signed retry carries a coin. The other stages identify what travels back and forth.
    const travel = [
      0.3 * smooth(progress),
      0.92 - 0.14 * smooth(progress),
      smooth(progress),
      0.87 - 0.58 * smooth(progress),
    ][stage]
    const theta = 2.37 + 0.17 * sin(time * 0.69) + x * 0.11 - 0.32 * scroll - travel * 1.49
    const tx = 370 + 318 * cos(theta) + x * 17,
      ty = 286 + 149 * sin(theta) - 102 * cos(theta) + y * 16 - 28 * scroll
    if (stage === 2) {
      for (let n = 1; n < 23; n++) {
        const tail = theta + n * 0.018
        const X = 370 + 318 * cos(tail) + x * 17,
          Y = 286 + 149 * sin(tail) - 102 * cos(tail) + y * 16 - 28 * scroll
        halo(X, Y, 9, '82,215,255', (23 - n) * 0.032)
        dot(X, Y, 2, '#cffbff')
      }
    }
    if (stage === 3) {
      const radius = 80 + progress * 191
      g.save()
      g.globalAlpha = (1 - progress) ** 2
      g.strokeStyle = '#92ffee'
      g.lineWidth = 2
      g.beginPath()
      g.ellipse(372, 275, radius, radius * 0.54, -0.16, 0, TAU)
      g.stroke()
      g.restore()
    }
    if (stage === 2) coin(tx, ty, time * 0.93 + scroll * 3)
    else medallion(tx, ty, 51, ['request', 'lock', null, 'verified'][stage], -0.08)
  }
  const steps = [...panel.querySelectorAll('.scene-controls li button')]
  const copy = steps.map((step) =>
    el(step.getAttribute('aria-controls') || step.getAttribute('aria-describedby')),
  )
  const code = panel.querySelector('.scene-code span')
  const direction = panel.querySelector('.quote-direction')
  const animationName = ({ quote: 'x402', wallet: 'Agent Wallet' }[scene] ?? scene) + ' animation'
  const sceneName = { quote: 'x402', wallet: '에이전트 지갑', report: '보고서 의뢰', subscription: '구독' }[
    scene
  ]
  const duration = wallet ? 7 : 3.2
  let stage = 0,
    progress = 0
  const smooth = (n) => n * n * (3 - 2 * n)
  function paint() {
    panel.style.setProperty('--step-progress', motion.matches ? 1 : Math.max(0.03, progress))
    draw()
  }
  function select(i, manual = false) {
    // A chosen quote is a still, readable keyframe. Only Play resumes the cycle.
    if (manual && scene === 'quote' && !motion.matches) {
      setPaused(true)
      if (i !== stage) {
        canvas.animate(
          [
            { opacity: 0.68, transform: 'translateY(5px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 300, easing: 'ease-out' },
        )
      }
    }
    stage = i
    progress = 0
    panel.dataset.step = String(i)
    updateSceneLabels()
    steps.forEach((step, j) => {
      step.setAttribute('aria-pressed', String(i === j))
      copy[j].hidden = i !== j
    })
    if (wallet && !active()) blendWallet(i)
    if (manual && !active()) {
      progress = 0.5
      intensity[1] = i === 2 ? 1 : 0.82
      intensity[0] = i === 1 && wallet ? 0.7 : 1
    }
    paint()
  }
  steps.forEach((button, i) => {
    button.onclick = () => select(i, true)
    button.onkeydown = (event) => {
      const next = {
        ArrowRight: (i + 1) % steps.length,
        ArrowLeft: (i + steps.length - 1) % steps.length,
        Home: 0,
        End: steps.length - 1,
      }[event.key]
      if (next === undefined) return
      event.preventDefault()
      steps[next].focus({ preventScroll: true })
      select(next, true)
    }
  })
  function track() {
    const rect = canvas.getBoundingClientRect()
    targetScroll = clamp(
      (innerHeight * 0.72 - (rect.top + rect.height / 2)) / Math.max(1, innerHeight * 0.66),
    )
  }
  function tick(now) {
    frame = 0
    if (!active()) return
    const dt = Math.min(64, now - last)
    if (dt >= (innerWidth < 700 ? 30 : 16)) {
      last = now
      time += dt / 1000
      const ease = 1 - Math.exp(-dt / 130)
      x += (aimX - x) * ease
      y += (aimY - y) * ease
      scroll += (targetScroll - scroll) * (1 - Math.exp(-dt / 100))
      if (wallet) {
        // Blend from the current pose, including rapid manual changes between non-adjacent steps.
        blendWallet(stage, 1 - Math.exp(-dt / 190))
      }
      intensity[0] += ((stage === 1 && wallet ? 0.66 : 1) - intensity[0]) * ease
      intensity[1] += ((stage === 2 ? 1 : 0.8) - intensity[1]) * ease
      field.style.setProperty('--drift', (scroll * 32).toFixed(2) + 'px')
      progress += dt / (duration * 1000)
      if (progress >= 1) select((stage + 1) % steps.length)
      else paint()
    }
    frame = requestAnimationFrame(tick)
  }
  function schedule() {
    cancelAnimationFrame(frame)
    frame = 0
    toggle.hidden = motion.matches
    if (motion.matches) {
      if (wallet) blendWallet(stage)
      aimX = aimY = x = y = scroll = time = 0
      field.style.removeProperty('--drift')
      field.style.removeProperty('--mx')
      field.style.removeProperty('--my')
      progress = 0.5
    }
    if (panel.hidden || !visible || document.hidden) return
    track()
    paint()
    if (active()) {
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
  }
  function updateSceneLabels() {
    const step = steps[stage].dataset
    code.textContent = tr(step.code, step.koCode ?? step.code)
    if (direction)
      direction.textContent =
        stage % 2 === 0 ? tr('Agent → API', '에이전트 → API') : tr('API → Agent', 'API → 에이전트')
    toggle.title = tr(
      (paused ? 'Play ' : 'Pause ') + animationName,
      sceneName + ' 애니메이션 ' + (paused ? '재생' : '일시정지'),
    )
    toggle.setAttribute('aria-label', toggle.title)
  }
  localize(() => {
    updateSceneLabels()
    schedule()
  })
  function setPaused(value) {
    paused = value
    toggle.querySelector('path').setAttribute('d', paused ? 'M6 4l10 6-10 6z' : 'M7 5v10m6-10v10')
    panel.classList.toggle('scene-paused', paused)
  }
  toggle.onclick = () => {
    setPaused(!paused)
    updateSceneLabels()
    schedule()
  }
  field.addEventListener(
    'pointermove',
    (e) => {
      if (!active() || e.pointerType === 'touch') return
      const r = canvas.getBoundingClientRect()
      const px = clamp((e.clientX - r.left) / r.width),
        py = clamp((e.clientY - r.top) / r.height)
      aimX = 2 * px - 1
      aimY = 2 * py - 1
      const box = field.getBoundingClientRect()
      field.style.setProperty('--mx', ((e.clientX - box.left) / box.width) * 100 + '%')
      field.style.setProperty('--my', ((e.clientY - box.top) / box.height) * 100 + '%')
    },
    { passive: true },
  )
  field.addEventListener('pointerleave', () => {
    aimX = aimY = 0
    if (!paused) {
      field.style.removeProperty('--mx')
      field.style.removeProperty('--my')
    }
  })
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting && (!wallet || entry.intersectionRatio >= 0.35)
      schedule()
    },
    { threshold: wallet ? 0.35 : 0 },
  ).observe(canvas)
  new MutationObserver(() => {
    if (panel.hidden) {
      field.style.removeProperty('--mx')
      field.style.removeProperty('--my')
      aimX = aimY = 0
    }
    schedule()
  }).observe(panel, { attributes: true, attributeFilter: ['hidden'] })
  window.addEventListener(
    'scroll',
    () => {
      if (active()) track()
    },
    { passive: true },
  )
  new ResizeObserver(track).observe(canvas)
  document.addEventListener('visibilitychange', schedule)
  motion.addEventListener('change', schedule)
  toggle.hidden = motion.matches
  if (!panel.hidden) select(0)
}
document.querySelectorAll('[data-scene]').forEach(initPaymentScene)
// A short entrance and one motion per change. Data stays in the HTML even without canvas.
function illustration(id, draw) {
  const canvas = el(id)
  const g = canvas.getContext('2d')
  if (!g) return () => {}
  const brush = opticalTools(g)
  const panel = canvas.closest('.meter, .split')
  const width = canvas.width / 3,
    height = canvas.height / 3
  let value,
    previous,
    start,
    visible = false,
    frame = 0
  let x = 0,
    y = 0,
    aimX = 0,
    aimY = 0,
    last = 0
  const isMoving = () => visible && !document.hidden && !motion.matches
  function paint(now) {
    frame = 0
    const animate = isMoving()
    const elapsed = animate ? (now - start) / 1000 : 5
    const f = Math.min(1, Math.max(0, elapsed / (previous === undefined ? 2.8 : 1.55)))
    const chase = 1 - Math.exp(-Math.min(65, now - last) / 75)
    last = now
    x = animate ? x + (aimX - x) * chase : 0
    y = animate ? y + (aimY - y) * chase : 0
    g.save()
    g.setTransform(3, 0, 0, 3, 0, 0)
    g.clearRect(0, 0, width, height)
    g.lineJoin = g.lineCap = 'round'
    draw(g, brush, { x, y, f, value, previous })
    g.restore()
    if (animate && (f < 1 || Math.abs(aimX - x) + Math.abs(aimY - y) > 0.001)) queue()
  }
  function queue() {
    if (!frame && isMoving()) frame = requestAnimationFrame(paint)
  }
  function sync() {
    cancelAnimationFrame(frame)
    frame = 0
    if (!visible || document.hidden) return
    start = performance.now()
    previous = undefined
    paint(start)
  }
  new IntersectionObserver(([entry]) => {
    if (visible === entry.isIntersecting) return
    visible = entry.isIntersecting
    sync()
  }).observe(canvas)
  motion.addEventListener('change', sync)
  document.addEventListener('visibilitychange', sync)
  panel.addEventListener(
    'pointermove',
    (e) => {
      if (!isMoving() || e.pointerType === 'touch') return
      const r = panel.getBoundingClientRect()
      aimX = ((e.clientX - r.left) * 2) / r.width - 1
      aimY = ((e.clientY - r.top) * 2) / r.height - 1
      queue()
    },
    { passive: true },
  )
  panel.addEventListener('pointerleave', () => {
    aimX = aimY = 0
    queue()
  })
  return (next) => {
    if (value === next) return
    previous = value
    value = next
    start = performance.now()
    if (visible && !document.hidden) {
      if (motion.matches) paint(start)
      else queue()
    }
  }
}

const emblem = new Path2D(document.querySelector('#mark path').getAttribute('d'))
const tau = 2 * Math.PI
function caustic(g, brush, x, y, w, h, rgb, strength) {
  g.save()
  g.translate(x, y)
  g.scale(w, h)
  brush.halo(0, 0, 1, rgb, strength)
  g.restore()
}
function tracer(g, brush, rx, ry, rotation, angle, color) {
  g.save()
  g.rotate(rotation)
  brush.ring(0, 0, rx, ry, color + '49', 0.75)
  brush.ring(0, 0, rx, ry, color + 'a0', 1.35, angle - 0.32, angle)
  const x = Math.cos(angle) * rx,
    y = Math.sin(angle) * ry
  brush.dot(x, y, 3, color)
  brush.dot(x, y, 1.7, '#fff')
  g.restore()
}
function drawWallet(g, brush, { x, y, f, value, previous }) {
  const { surface, gradient, coin, dot, stroke } = brush
  const action = value > previous
  const wave = Math.sin(f * Math.PI)
  const lift = action ? wave * 9 : wave * 4
  caustic(g, brush, 109, 134, 85, 17, '28,79,174', 0.26)
  g.translate(105 + 5 * x, 85 + 4 * y)
  tracer(g, brush, 99, 32, -0.3 + y * 0.06, f * tau + 2.97 + x * 0.4, '#6b99ff')
  g.translate(0, -lift)
  g.transform(1, -0.18 + x * 0.06, 0.016 * y, 1, 0, 0)
  // Three open leaves of the wallet and the card behind the clasp.
  surface(-57, -40, 108, 77, 10, gradient(-50, -40, 44, 40, ['#8ad4ff', '#3064ef', '#142f9b']), '#4973e7')
  for (let i = 0; i < 2; i++) {
    g.save()
    g.translate(-5 + i * 8, -6 + 12 * i - wave * (9 - i * 2))
    g.rotate(-0.1 + i * 0.16)
    surface(
      -45,
      -39,
      94,
      53,
      6,
      gradient(-44, -40, 42, 8, i ? ['#2d77ff', '#79e2ff', '#8b9ffd'] : ['#fbfeff', '#bcd6ff', '#83aeff']),
      '#fff',
      1.3,
    )
    stroke(
      [
        [-35, -30],
        [-11, -30],
      ],
      i ? '#b6faff' : '#558bf3',
      2,
    )
    g.restore()
  }
  surface(
    -58,
    -24,
    117,
    76,
    11,
    gradient(-58, 0, 59, 0, ['#a5dfff', '#1453ea', '#11278d', '#89adff']),
    '#284ee5',
    0.6,
  )
  surface(
    -56,
    -27,
    117,
    75,
    10,
    gradient(-27, -30, 25, 51, ['#a5e6ff', '#518fff', '#2864f4', '#163bd2']),
    '#efffff',
    1.5,
  )
  surface(-53, -24, 111, 69, 8, null, '#c6efff91', 0.85)
  g.save()
  g.translate(-40, -5)
  g.scale(0.61, 0.61)
  g.fillStyle = '#f3fcff'
  g.fill(emblem)
  g.restore()
  surface(20, -4, 44, 28, 12, gradient(23, -4, 54, 21, ['#203fcc', '#4486ff', '#bbefff']), '#335dcd')
  surface(22, -5, 43, 26, 12, gradient(25, -4, 55, 22, ['#f2fcff', '#9dd9ff', '#6aa0f9']), '#e1faff', 1.1)
  dot(35, 8, 5.7, '#3162db')
  dot(35, 7.7, 4, gradient(34, 3, 36, 12, ['#e3ffff', '#458aff', '#1f4dce']))
  g.transform(1, 0.18 - x * 0.06, 0, 1, 0, 0)
  g.translate(51 + 8 * x + (action ? 18 * wave : 0), -39 + 6 * y + wave * 5)
  g.scale(0.46, 0.46)
  coin(0, 0, f * tau + x)
  if (action && f < 1) {
    g.globalAlpha = 1 - f
    brush.ring(0, 0, 53 + f * 30, 53 + f * 30, '#4e88ff', 2.5)
  }
}

function drawRevenue(g, brush, { x, y, f, value, previous }) {
  const { gradient, ring, coin } = brush
  const fill = previous === undefined ? 1 - 0.88 * (1 - f) ** 5 : 1
  const wave = Math.sin(Math.PI * f)
  const filled = value > 0
  const direction = previous > value ? -1 : 1
  const phase = f * tau + 0.3 * x
  caustic(g, brush, 149, 159, 141, 45, '51,85,210', 0.23)
  g.translate(147 + 4 * x, 101 + 6 * y)
  const tilt = 0.535 - 0.055 * y
  const depth = 23 + wave * 6 * direction
  const angle = 0.12 * x - 0.12 * wave * direction
  const a = angle - 0.04 * tau
  const iris = gradient(-107, 0, 105, 0, [
    '#2956e5',
    '#6495ff',
    '#81d5ff',
    '#3a64f0',
    '#2857de',
    '#a7deff',
    '#1f49da',
  ])
  const side = gradient(-110, 0, 110, 0, [
    '#1d46c5',
    '#3679f8',
    '#8adbff',
    '#4476fb',
    '#183dbf',
    '#3368f5',
    '#1e42ba',
  ])
  const lilac = gradient(15, 0, 115, 0, ['#8c77fc', '#b99bff', '#7a52ee', '#bdadff', '#927fff'])
  const edge = gradient(10, 0, 116, 0, ['#5c4ac9', '#947bf5', '#6444d0', '#432bbc', '#a29cff'])
  for (const r of [124, 133]) ring(0, 17, r, r * tilt, '#81aaff55', 0.9)
  for (let i = 0; i < 96; i++) {
    const t = (i * tau) / 96
    const end = i % 4 === 0 ? 132 : 127
    brush.stroke(
      [
        [121 * Math.cos(t), 17 + 121 * tilt * Math.sin(t)],
        [end * Math.cos(t), 17 + end * tilt * Math.sin(t)],
      ],
      '#799aff82',
      i % 4 === 0 ? 1.25 : 0.65,
    )
  }
  function sector(from, to, top, wall, pop) {
    if (to - from <= 0.001) return
    g.save()
    g.translate(pop * 7, pop * 3 - 4 * wave)
    const plane = new Path2D()
    plane.ellipse(0, 0, 110, 110 * tilt, 0, from, to)
    plane.ellipse(0, 0, 64, 64 * tilt, 0, to, from, true)
    plane.closePath()
    for (let z = depth; z > 0; z -= 1) {
      g.save()
      g.translate(0, z)
      g.fillStyle = z < 2 || (z > depth - 4 && z < depth - 2) ? '#b9e4ff' : wall
      g.fill(plane)
      g.restore()
    }
    g.fillStyle = top
    g.fill(plane)
    g.strokeStyle = '#f2fdff'
    g.lineWidth = 1.4
    g.stroke(plane)
    for (const r of [68, 106]) ring(0, 0, r, r * tilt, '#ffffff8a', 0.75, from, to)
    g.restore()
  }
  const boundary = a + tau * 0.2
  if (!filled) sector(a, a + tau, '#e2eaf9', '#c1d0ee', 0)
  else {
    // Keep the two arc lengths in the same ratio throughout the reveal.
    sector(boundary, boundary + tau * 0.8 * fill, iris, side, 0)
    sector(a, a + tau * 0.2 * fill, lilac, edge, 1 + wave * 0.85)
  }
  if (!filled) return
  g.save()
  g.translate(-1 - 4 * x, -17 - 10 * wave)
  g.scale(0.67, 0.67)
  coin(0, 0, phase)
  g.restore()
  tracer(g, brush, 137, 68, -0.11, phase + 1.8, '#578aff')
}
// A rotating mesh links nearby points on the unit sphere. The closer prediction sets its hue.
function makeForecast() {
  const nodes = Array.from({ length: 108 }, (_, i) => {
    const y = (i + 0.5) / 54 - 1,
      radius = Math.sqrt(1 - y * y)
    const t = i * Math.PI * (3 - Math.sqrt(5))
    return [radius * Math.cos(t), y, radius * Math.sin(t)]
  })
  const edges = []
  nodes.forEach(([x, y, z], i) => {
    for (let j = 0; j < i; j++) {
      const [u, v, w] = nodes[j]
      if ((x - u) ** 2 + (y - v) ** 2 + (z - w) ** 2 < 0.181) edges.push([i, j])
    }
  })
  return (g, brush, { x, y, f, value, previous }) => {
    const { ring, gradient, stroke, dot } = brush
    const { sin, cos, PI } = Math
    const winner = value ? '#2655e7' : '#6942dd'
    const lights = value ? '77,161,255' : '158,116,255'
    const targetAngle = value ? 1.1 : -1.1
    const fromAngle = previous === undefined ? 0 : -targetAngle
    const rotation = x * 0.48 + targetAngle + (fromAngle - targetAngle) * (1 - f) ** 3
    const pitch = 0.15 + y * 0.38
    const lift = sin(f * PI)
    const beam = f * tau
    caustic(g, brush, 141, 178, 116, 26, lights, 0.32)
    g.translate(147 + 4 * x, 97 + 6 * y)
    for (const r of [69, 81, 105]) ring(0, 79, r, r * 0.21, '#78a5fd76', 0.95)
    ring(0, 79, 87, 18, winner, 2.25, beam + 0.36, beam + 1.6)
    ring(0, 79, 87, 18, '#82b6ff', 2.25, beam + 2.3, beam + 4.7)
    g.translate(0, -lift * 6)
    const pts = nodes.map(([u, v, w]) => {
      const z = cos(rotation) * w - sin(rotation) * u
      return [
        70 * (cos(rotation) * u + sin(rotation) * w),
        70 * (cos(pitch) * v - sin(pitch) * z),
        sin(pitch) * v + cos(pitch) * z,
      ]
    })
    const globe = g.createRadialGradient(-28, -39, 0, 3, 6, 79)
    ;[
      '#e2fbff',
      '#76cbff',
      value ? '#468aff' : '#8f8bff',
      winner,
      value ? '#2945c3' : '#4827bf',
      '#b9ecff',
    ].forEach((c, i) => globe.addColorStop(i / 5, c))
    brush.halo(0, 0, 95, lights, 0.46)
    tracer(g, brush, 127, 36, -0.35 + y * 0.1, beam + 3.2, '#518aff')
    dot(0, 0, 71, globe)
    for (const [i, j] of edges) {
      const [u, v, z] = pts[i],
        [a, b, d] = pts[j]
      const intensity = 0.4 + 0.5 * sin(0.12 * i + 0.23 * j - beam * 2)
      const alpha = z + d > 0 ? 0.33 + intensity * 0.45 : 0.09
      stroke(
        [
          [u, v],
          [a, b],
        ],
        'rgba(223,251,255,' + alpha + ')',
        0.8,
      )
    }
    for (const [i, [u, v, z]] of pts.entries()) {
      if (z < 0) continue
      const flash = 0.5 + 0.5 * sin(beam * 2 + i * 2.81)
      if (i % 5 === 0) brush.halo(u, v, 9, '186,249,255', flash)
      dot(u, v, 0.85 + 1.6 * flash, '#f6ffff')
    }
    ring(0, 0, 71, 71, '#ffffffd6', 1.6)
    ring(0, 0, 75, 75, '#6798ff9c', 0.85)
    g.rotate(-0.35 + y * 0.1)
    ring(0, 0, 127, 36, gradient(-128, 0, 128, 0, ['#5d86f6', '#f8ffff', '#77aaff']), 1.3, 0, PI)
    const angle = (beam + 3.2) % tau
    if (angle < PI) {
      const u = 127 * cos(angle),
        v = 36 * sin(angle)
      brush.halo(u, v, 14, '195,252,255', 0.83)
      dot(u, v, 3.5, 'white')
    }
    g.rotate(0.58)
    ring(0, 0, 121, 45, '#86a2ff8e', 0.95, 0, PI)
    ring(0, 0, 121, 45, '#b99fff', 2.4, 0.28, 0.66)
  }
}
const walletScene = illustration('wallet-art', drawWallet)
const revenueScene = illustration('revenue-art', drawRevenue)
const forecastScene = illustration('forecast-art', makeForecast())

const links = [...el('nav').querySelectorAll('a'), document.querySelector('.profile-link')]
// A simulation scoped to the sample article. All amounts below are integer USDC millionths.
const reader = el('reader'),
  parts = [...reader.querySelectorAll('.part')]
const each = 20000,
  initial = 10000000
const picker = [...document.querySelectorAll('.page-picker button')]
let limit = parts.length,
  count = 0,
  running = false,
  last = 0
const money = (micros, digits = 2) => (micros / 1e6).toFixed(digits)
const names = ['Free preview', 'Section 1 of 3', 'Section 2 of 3', 'All sections open']
const koreanSections = ['무료 미리보기', '1구간 열람', '2구간 열람', '전체 열람']
picker.forEach((button, i) => {
  button.addEventListener('click', () => {
    if (running || i + 1 < count) return
    limit = i + 1
    render()
  })
})
function render() {
  const maximum = limit * each,
    paid = count * each,
    publisher = (paid * 80) / 100
  picker.forEach((button, i) => {
    button.disabled = running || i + 1 < count
    button.setAttribute('aria-pressed', String(i + 1 === limit))
  })
  document.querySelector('.figure-price').textContent =
    tr(limit + (limit === 1 ? ' section' : ' sections') + ' for ', limit + '개 구간에 ') +
    money(maximum) +
    ' USDC'
  parts.forEach((part, i) => {
    part.toggleAttribute('data-open', i < count)
    part.querySelector('.state').textContent =
      i < count ? tr('Unlocked · ', '열람 완료 · ') + money(each) : money(each) + ' USDC'
  })
  document.querySelectorAll('.meter-track i').forEach((segment, i) => {
    segment.classList.toggle('used', i < count)
    segment.classList.toggle('outside-limit', i >= limit)
  })
  walletScene(count)
  el('balance').value = money(initial - paid)
  el('spent').textContent = money(paid) + ' / ' + money(maximum) + ' USDC'
  el('publisher-share').textContent = money(publisher, 3) + ' USDC'
  el('labs-share').textContent = money(paid - publisher, 3) + ' USDC'
  el('start').querySelector('span').textContent =
    paid === maximum
      ? tr('Run again', '다시 체험하기')
      : running
        ? tr('Pause simulation', '잠시 멈추기')
        : count
          ? tr('Resume simulation', '이어서 체험하기')
          : tr('Start simulation', '시뮬레이션 시작')
  el('start').querySelector('svg').style.display = running ? 'none' : 'block'
  el('advance').disabled = !running
  el('reading-status').textContent =
    tr(names, koreanSections)[count] +
    (paid === maximum
      ? limit < parts.length
        ? tr(' · Limit reached', ' · 한도 도달')
        : tr(' · Complete', ' · 완료')
      : running
        ? tr(' · Scroll to read', ' · 스크롤해서 읽기')
        : count
          ? tr(' · Paused', ' · 일시정지')
          : tr(' · Simulation off', ' · 시작 전'))
}
function reset() {
  running = false
  count = 0
  el('debit')
    .getAnimations()
    .forEach((animation) => animation.cancel())
  last = reader.scrollTop = 0
  render()
}
el('restart').onclick = reset
el('start').onclick = () => {
  if (count === limit) reset()
  running = !running
  if (running) {
    const target = count ? parts[count - 1] : null
    reader.scrollTop = target
      ? target.getBoundingClientRect().top - reader.getBoundingClientRect().top + reader.scrollTop
      : 0
    last = reader.scrollTop
    reader.focus({ preventScroll: true })
    if (window.innerWidth < 811)
      document.querySelector('.demo-shell').scrollIntoView({ block: 'center', behavior: 'instant' })
  }
  render()
}
function advance(by = 1) {
  if (!running || count >= limit || document.hidden) return
  by = Math.min(by, limit - count)
  count += by
  if (!motion.matches) {
    const debit = el('debit')
    debit.textContent = '−' + money(by * each)
    debit.getAnimations().forEach((animation) => animation.cancel())
    debit.animate(
      [
        { opacity: 0, transform: 'translateY(5px)' },
        { opacity: 1, transform: 'translateY(0)', offset: 0.14 },
        { opacity: 1, transform: 'translateY(0)', offset: 0.75 },
        { opacity: 0, transform: 'translateY(-4px)' },
      ],
      { duration: 1450, easing: 'ease-out' },
    )
    el('balance').animate(
      [
        { color: '#2048de', transform: 'translateY(-4px)' },
        { color: '#2048de', offset: 0.48 },
        { color: 'var(--ink)', transform: 'translateY(0)' },
      ],
      { duration: 720, easing: 'ease-out' },
    )
  }
  if (count === limit) running = false
  render()
}
reader.addEventListener(
  'scroll',
  () => {
    const moved = reader.scrollTop > last
    last = reader.scrollTop
    if (!running || !moved) return
    const boundary = reader.getBoundingClientRect().top + reader.clientHeight * 0.7
    let next = count
    while (next < limit && parts[next].getBoundingClientRect().top < boundary) next++
    if (next > count) advance(next - count)
  },
  { passive: true },
)
el('advance').onclick = () => {
  if (!running) return
  const next = parts[count]
  reader.scrollTop += next.getBoundingClientRect().top - reader.getBoundingClientRect().top
  last = reader.scrollTop
  advance()
}
render()

const amountFormat = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 })
const usdc = (micros) => amountFormat.format(micros / 1e6) + ' USDC'
const inputs = [el('subscriber-count'), el('section-count'), el('course-count')]
function calculate() {
  const invalid = inputs.some((input) => !input.validity.valid)
  inputs.forEach((input) => input.setAttribute('aria-invalid', String(!input.validity.valid)))
  const revenue = inputs.reduce((sum, input, i) => sum + input.valueAsNumber * [6000000, each, 1490000][i], 0)
  const share = revenue / 5
  revenueScene(invalid ? null : revenue)
  ;['gross', 'publisher', 'debrief'].forEach(
    (key, i) => (el(key + '-revenue').value = invalid ? '—' : usdc([revenue, revenue - share, share][i])),
  )
  el('calculator-feedback').textContent = invalid
    ? tr(
        'Use a whole number from 0 to 10,000,000 in each field.',
        '각 항목에 0부터 10,000,000까지의 정수를 입력하세요.',
      )
    : ''
}
document.querySelector('.calc').onsubmit = (e) => e.preventDefault()
document.querySelector('.calc').oninput = calculate
calculate()
function score() {
  const result = Number(document.querySelector('input[name=outcome]:checked').value)
  const agent = (0.72 - result) ** 2
  const base = (0.5 - result) ** 2
  const gain = base - agent
  forecastScene(gain > 0)
  el('agent-loss').parentElement.querySelector('small').hidden = gain <= 0
  el('baseline-loss').parentElement.querySelector('small').hidden = gain >= 0
  el('agent-loss').parentElement.style.setProperty('--loss', agent)
  el('baseline-loss').parentElement.style.setProperty('--loss', base)
  el('agent-loss').textContent = agent.toFixed(4)
  el('baseline-loss').textContent = base.toFixed(4)
  el('score-gain').textContent = (gain > 0 ? '+' : '') + gain.toFixed(4)
  el('score-gain').className = gain > 0 ? 'positive' : 'negative'
}
document.querySelector('.choices').onchange = score
score()

// The landing page only visualizes an existing example. No wallet or payment API is called here.
// An orthographic cutaway of the payment router. All optical layers are drawn locally.
function initPaymentFlow() {
  const flow = el('flow'),
    route = el('routing'),
    g = route.getContext('2d')
  const buttons = [...flow.querySelectorAll('.flow-steps button')],
    pauseButton = flow.querySelector('.flow-toggle')
  const progress = document.querySelector('.scroll-meter i')
  const clamp = (x) => Math.max(0, Math.min(1, x))
  const { sin, cos, PI } = Math
  let w = 0,
    h = 0,
    cx = 0,
    cy = 0,
    scale = 1,
    ends = [],
    stage = 0,
    lastStage = -1,
    active = false,
    frozen = false
  let frame = 0,
    time = 0,
    elapsed = 0,
    prior = 0,
    scrollPending = false,
    dx = 0,
    dy = 0,
    px = 0,
    py = 0
  const cycle = 3.6
  const background = document.createElement('canvas')
  // Project the stationary grid once per size, separate from the moving glass layers.
  function prepareFloor() {
    background.width = route.width
    background.height = route.height
    g.clearRect(0, 0, w, h)
    floor()
    background.getContext('2d').drawImage(route, 0, 0)
  }
  function select(index) {
    stage = index
    elapsed = 0
    flow.dataset.stage = String(stage)
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === stage)))
    draw()
  }
  buttons.forEach((b, i) => (b.onclick = () => select(i)))
  function paint(stops, ...coords) {
    const result = g.createLinearGradient(...coords)
    stops.forEach((color, i) => result.addColorStop(i / (stops.length - 1), color))
    return result
  }
  function glow(x, y, r, color, power = 1) {
    const grd = g.createRadialGradient(x, y, 0, x, y, r)
    grd.addColorStop(0, 'rgba(' + color + ',' + power + ')')
    grd.addColorStop(1, 'rgba(' + color + ',0)')
    g.fillStyle = grd
    g.fillRect(x - r, y - r, 2 * r, 2 * r)
  }
  function dot(x, y, r, color) {
    g.fillStyle = color
    g.beginPath()
    g.arc(x, y, r, 0, PI * 2)
    g.fill()
  }
  function line(points, color, weight = 1) {
    g.beginPath()
    points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)))
    g.lineWidth = weight
    g.strokeStyle = color
    g.stroke()
  }
  // A rounded plate is projected from the same local plane as its etched traces.
  function prism() {
    const angle = PI * 0.25 + dx * 0.08,
      a = cos(angle),
      b = sin(angle),
      tilt = 0.51 + dy * 0.035
    const project = (x, y, z) => [a * x - b * y, (b * x + a * y) * tilt - z]
    const uv = (x, y, z, d, fn) => {
      g.save()
      g.transform(a, b * tilt, -b, a * tilt, ...project(x, y, z))
      fn(d)
      g.restore()
    }
    const face = (z, d, corner, fill, stroke, weight = 1) => {
      uv(0, 0, z, d, () => {
        g.beginPath()
        g.roundRect(-d, -d, d * 2, d * 2, corner)
        if (fill) {
          g.fillStyle = fill
          g.fill()
        }
        if (stroke) {
          g.strokeStyle = stroke
          g.lineWidth = weight
          g.stroke()
        }
      })
    }
    const slab = (z, d, depth, corner, casing, top, rim) => {
      const gradient = paint(casing, -d * 1.4, 0, d * 1.4, 0)
      face(z - depth - 1, d, corner, '#040921', '#5894ff84', 1.3)
      for (let j = depth; j > 0; j -= 0.85) face(z - j, d, corner, gradient)
      face(z - depth + 1, d, corner, null, '#8bb1ffc2', 1.2)
      face(z, d, corner, paint(top, -d, -d, d, d), rim, 2.25)
      face(z + 0.6, d - 3, corner - 2, null, '#cfe7ff73', 1.2)
    }
    const beat = stage === 1 ? sin((PI * elapsed) / cycle) ** 2 : 0
    const float = 2.7 * sin(time * 1.52) + beat * 19
    g.save()
    g.translate(cx, cy + 9 * scale)
    g.scale(scale, scale)
    g.lineJoin = 'round'
    g.lineCap = 'round'
    const edge = [
      '#132757',
      '#739dd9',
      '#223d77',
      '#0a193b',
      '#4670be',
      '#102350',
      '#244579',
      '#81b3ff',
      '#0a1840',
    ]
    const lens = [
      '#4783fc',
      '#aedcff',
      '#3450ef',
      '#2b5aff',
      '#92d7ff',
      '#315bff',
      '#2230bd',
      '#79afff',
      '#4766f7',
    ]
    const aura = '46,106,255'
    glow(0, 10, 205, aura, 0.33 + beat * 0.12)
    // Solder lands at the base, with contacts along all four edges.
    for (const side of [-1, 1])
      for (let j = -78; j <= 78; j += 7.8) {
        const metal = j > 12 && j < 32 ? '#9ac6ff' : '#5474b4'
        for (const axis of [0, 1]) {
          const pin = (p) => project(...(axis ? [j, side * p, -46] : [side * p, j, -46]))
          line([pin(91), pin(110)], '#111f48', 4)
          line([pin(94), pin(107)], metal, 2)
          line([pin(100), pin(104)], '#d0e6ff', 1.2)
        }
      }
    slab(-29, 101, 15, 14, edge, ['#375999', '#112961', '#233675', '#0a1744'], '#88bcff')
    face(-28, 94, 9, '#102252', '#426bd8', 1.8)
    face(-26, 88, 8, '#0027aa', '#53a3ff', 1.5)
    glow(0, 0, 138, '0,132,255', 0.55)
    // Transmission layer: a narrow lit cross-section with small vertical conductors.
    const middle = -4 + float * 0.36
    slab(middle, 94, 9, 12, lens, ['#71e4ff', '#2355ff', '#779aff', '#0e26ba'], '#bcefff')
    for (let j = -78; j <= 78; j += 6) {
      for (const axis of [0, 1]) {
        const point = (z) => project(...(axis ? [j, 91, z] : [91, j, z]))
        line([point(middle - 9), point(-25)], j % 12 ? '#62c8ff9c' : '#5488ff82', 1.35)
      }
    }
    face(middle + 1, 90, 10, '#2067ff', '#abfaff', 2.4)
    face(middle + 4, 83, 8, '#2254f1', '#77b6ff', 1.6)
    const roof = 34 + float
    glow(0, -14, 142, '32,98,255', 0.42)
    for (let j = -74; j <= 75; j += 9)
      for (const axis of [0, 1]) {
        const post = (z) => project(...(axis ? [j, 82, z] : [82, j, z]))
        line([post(middle + 3), post(roof - 20)], '#6ba2ff77', 1.1)
      }
    face(roof - 21, 88, 11, '#2d75ff', '#89f1ff', 2.5)
    slab(
      roof,
      98,
      19,
      15,
      ['#6aabff', '#28458f', '#1a2d6d', '#2446b9', '#99ceff', '#233998', '#101f53', '#285499', '#a7e7ff'],
      ['#143290', '#4167e9', '#183cb8', '#041873', '#081855'],
      '#b6dcff',
    )
    // Glass cover with a moving reflection, inset rails and engraved registration marks.
    uv(0, 0, roof + 1, 98, () => {
      g.beginPath()
      g.roundRect(-96, -96, 192, 192, 14)
      g.clip()
      const k = sin(time * 0.68 + dx * 0.48) * 97
      const reflection = g.createLinearGradient(k - 110, 0, k + 55, 55)
      ;[
        [0, '#aecbff00'],
        [0.42, '#b5e2ff12'],
        [0.46, '#eeffff3d'],
        [0.76, '#d1f9ff09'],
        [1, '#acbfff00'],
      ].forEach(([p, c]) => reflection.addColorStop(p, c))
      g.fillStyle = reflection
      g.fillRect(-100, -100, 200, 200)
      for (let i = 0; i < 4; i++) {
        line(
          [
            [-79, -51],
            [-79, -73],
            [-73, -79],
            [-51, -79],
          ],
          '#d1eaffaf',
          1.45,
        )
        for (let j = -36; j <= 36; j += 6)
          line(
            [
              [j, -84],
              [j, -80],
            ],
            '#cef1ff88',
            1,
          )
        g.rotate(PI / 2)
      }
    })
    face(roof + 1, 88, 10, null, '#9ac6ff87', 1.1)
    // The raised white Debrief glyph follows the top plane of the component.
    const logo = new Path2D(
      'M1 10 23 0l16 8-22 10zM1 20l7-3 9 4 15-7 7 4-22 10zM1 30l7-3 9 4 15-7 7 4-22 10z',
    )
    g.save()
    g.translate(0, -roof - 2)
    g.rotate(dx * 0.055)
    g.scale(2.49, 1.89 + dy * 0.1)
    g.translate(-20, -20)
    g.shadowColor = '#91d8ff'
    g.shadowBlur = 17
    g.fillStyle = '#e6f9ff'
    g.fill(logo)
    g.shadowBlur = 0
    g.fillStyle = '#8fb3ff'
    g.translate(0, 1.7)
    g.fill(logo)
    g.translate(0, -1.7)
    g.fillStyle = '#ffffff'
    g.fill(logo)
    g.restore()
    for (const sx of [-1, 1]) {
      glow(sx * 128, -roof + 8, 19, '122,207,255', 0.62)
      glow(sx * 102, 10, 27, '65,182,255', 0.42)
    }
    g.restore()
  }
  function floor() {
    const size = 31 * scale
    g.save()
    g.translate(cx, cy + scale * 48)
    g.transform(1, 0.49, -1, 0.49, 0, 0)
    const reach = 1.4 * Math.max(w, h)
    for (let n = -30; n <= 30; n++) {
      const d = n * size
      const tint = n % 4 === 0 ? '#8fafff21' : '#739aff15'
      line(
        [
          [-reach, d],
          [reach, d],
        ],
        tint,
        0.8,
      )
      line(
        [
          [d, -reach],
          [d, reach],
        ],
        tint,
        0.8,
      )
      for (let j = -14; j < 15; j += 2) if (n % 2 === 0) dot(j * size, d, 1.15, '#a6caff41')
    }
    g.restore()
    // Thin broken paths on the board give the chip a consistent physical scale.
    for (const mirror of [-1, 1]) {
      g.save()
      g.translate(cx, cy + scale * 40)
      g.scale(scale * mirror, scale)
      for (let i = 0; i < 7; i++) {
        const k = i * 9,
          f = (i % 3) * 19
        const p = [
          [66 + k, -36 + k * 0.49],
          [151 + k, -78 + k * 0.49],
          [201 + k, -54 + k * 0.49],
          [282 + f, -94 + k * 0.49 - f * 0.49],
        ]
        line(p, i === 3 ? '#74afff56' : '#739ffc2b', 1.3)
        dot(...p.at(-1), 2.8, '#83b6ff70')
      }
      for (let i = 0; i < 4; i++) {
        const p = [
          [56, 37 + i * 9],
          [137, 77 + i * 9],
          [260, 17 + i * 9],
          [290, 32 + i * 9],
        ]
        line(p, '#699af538', 1.3)
        dot(...p.at(-1), 2.4, '#6393f97a')
      }
      g.restore()
    }
    g.save()
    g.globalCompositeOperation = 'destination-in'
    g.translate(cx, cy)
    g.scale(w * 0.55, h * 0.6)
    const mask = g.createRadialGradient(0, 0, 0.18, 0, 0, 1)
    mask.addColorStop(0, '#000')
    mask.addColorStop(0.6, '#0009')
    mask.addColorStop(1, '#0000')
    g.fillStyle = mask
    g.fillRect(-2, -2, 4, 4)
    g.restore()
  }
  function conduit(start, end, index) {
    const [x, y] = start,
      [X, Y] = end
    const rgb = ['88,151,255', '59,202,255', '156,129,255'][index]
    const activeRoute = index === 0 ? stage === 0 : stage === 2
    const bend = index === 0 ? 0 : Math.min(Math.abs(X - x) * 0.47, (Y - y) * 0.85)
    const path = new Path2D()
    path.moveTo(x, y)
    if (!index) path.lineTo(X, Y)
    else {
      const dir = Math.sign(X - x)
      const r = Math.min(18 * scale, bend * 0.55)
      path.lineTo(X - dir * r, y + bend - r * 0.47)
      path.quadraticCurveTo(X, y + bend, X, y + bend + r)
      path.lineTo(X, Y)
    }
    g.lineCap = 'round'
    for (const [width, opacity] of [
      [15, 0.038],
      [8, 0.084],
      [4, 0.16],
      [1.6, 0.84],
    ]) {
      g.lineWidth = width * (index === 2 ? 0.85 : 1) * Math.max(0.72, scale)
      g.strokeStyle = 'rgba(' + rgb + ',' + opacity + ')'
      g.stroke(path)
    }
    const routeLength = Math.hypot(X - x, bend) + Y - y - bend
    const f = activeRoute ? Math.min(1.14, (elapsed / cycle) * 1.24) : 0.46
    const at = routeLength * f
    g.save()
    g.lineWidth = activeRoute ? 3 : 1.4
    g.shadowColor = 'rgb(' + rgb + ')'
    g.shadowBlur = 13
    g.strokeStyle = activeRoute ? '#efffff' : 'rgba(' + rgb + ',.64)'
    g.setLineDash([Math.max(6, scale * 18), routeLength + 100])
    g.lineDashOffset = -at
    g.stroke(path)
    g.restore()
    if (activeRoute && f > 0.78 && f < 1.14 && index !== 0) {
      const size = clamp((f - 0.78) / 0.36)
      g.strokeStyle = 'rgba(' + rgb + ',' + 0.86 * (1 - size) + ')'
      g.beginPath()
      g.arc(X, Y, 7 + size * 29 * scale, 0, PI * 2)
      g.lineWidth = 1.7
      g.stroke()
    }
    const halo = activeRoute ? clamp((f - 0.72) * 5) : 0.16
    glow(X, Y, 34 * scale, rgb, halo * 0.6)
  }
  function draw() {
    if (!g || !w || !ends.length) return
    g.clearRect(0, 0, w, h)
    g.drawImage(background, 0, 0, w, h)
    flow.style.setProperty('--completion', (motion.matches ? 100 : (100 * elapsed) / cycle) + '%')
    glow(cx, cy, 217 * scale, '41,92,255', 0.21)
    conduit(ends[0], [cx, cy - 96 * scale], 0)
    conduit([cx - 69 * scale, cy + 42 * scale], ends[1], 1)
    conduit([cx + 69 * scale, cy + 42 * scale], ends[2], 2)
    prism()
  }
  function measure() {
    const rect = route.getBoundingClientRect()
    w = rect.width
    h = rect.height
    const dpr = Math.min(2, Math.max(w < 500 ? 2 : 1.5, devicePixelRatio || 1))
    route.width = Math.round(w * dpr)
    route.height = Math.round(h * dpr)
    g?.setTransform(dpr, 0, 0, dpr, 0, 0)
    ends = [...flow.querySelectorAll('.endpoint')].map((item, i) => {
      const box = item.getBoundingClientRect()
      return [box.left - rect.left + box.width * 0.5, (i === 0 ? box.bottom : box.top) - rect.top]
    })
    cx = w / 2
    cy = (ends[0][1] + ends[1][1]) / 2
    scale = Math.max(0.35, Math.min(w / 640, (ends[1][1] - ends[0][1]) / 282, 1.26))
    if (w && h && g) prepareFloor()
    draw()
    queue()
  }
  const moving = () => active && !document.hidden && !frozen && !motion.matches
  function tick(now) {
    frame = 0
    if (!moving()) return
    const dt = Math.min(80, now - prior)
    if (dt >= 32) {
      prior = now
      time += dt / 1000
      elapsed += dt / 1000
      dx += (px - dx) * 0.13
      dy += (py - dy) * 0.13
      if (elapsed >= cycle) select((stage + 1) % 3)
      else draw()
    }
    frame = requestAnimationFrame(tick)
  }
  function scheduleFlow() {
    if (frame) cancelAnimationFrame(frame)
    frame = 0
    pauseButton.hidden = motion.matches
    if (moving()) frame = requestAnimationFrame(tick)
    else draw()
  }
  function track() {
    scrollPending = false
    const range = document.documentElement.scrollHeight - innerHeight
    progress.style.transform = 'scaleX(' + (range > 0 ? clamp(scrollY / range) : 0) + ')'
    const box = route.getBoundingClientRect()
    const y = box.top + box.height / 2
    const s = y > innerHeight * 0.66 ? 0 : y > innerHeight * 0.37 ? 1 : 2
    if (s !== lastStage) {
      lastStage = s
      if (!motion.matches && !frozen) select(s)
    }
    let current = ''
    for (const link of links) {
      if (document.querySelector(link.hash).getBoundingClientRect().top < Math.max(116, innerHeight * 0.32))
        current = link.hash
    }
    links.forEach((link) => {
      link.classList.toggle('current', link.hash === current)
      if (link.hash === current) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    })
  }
  function queue() {
    if (!scrollPending) {
      scrollPending = true
      requestAnimationFrame(track)
    }
  }
  window.addEventListener('scroll', queue, { passive: true })
  window.addEventListener('resize', queue, { passive: true })
  new ResizeObserver(queue).observe(document.body)
  const dimensions = new ResizeObserver(measure)
  dimensions.observe(route)
  flow.querySelectorAll('.endpoint').forEach((node) => dimensions.observe(node))
  new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting
    scheduleFlow()
  }).observe(route)
  flow.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch' || !moving()) return
      const r = route.getBoundingClientRect()
      px = 2 * clamp((e.clientX - r.left) / w) - 1
      py = 2 * clamp((e.clientY - r.top) / h) - 1
    },
    { passive: true },
  )
  flow.addEventListener('pointerleave', () => {
    px = py = 0
  })
  function paymentLabel() {
    const text = frozen ? tr('Play', '재생') : tr('Pause', '일시정지')
    pauseButton.setAttribute('aria-label', tr(text + ' payment animation', '결제 애니메이션 ' + text))
    pauseButton.querySelector('span').textContent = text
  }
  localize(paymentLabel)
  pauseButton.onclick = () => {
    frozen = !frozen
    paymentLabel()
    pauseButton.querySelector('path').setAttribute('d', frozen ? 'M6 4l10 6-10 6z' : 'M7 5v10m6-10v10')
    scheduleFlow()
  }
  motion.addEventListener('change', scheduleFlow)
  document.addEventListener('visibilitychange', scheduleFlow)
  measure()
  scheduleFlow()
  track()
}
initPaymentFlow()
const readBar = document.querySelector('.read-meter i')
function readerProgress() {
  const f = Math.max(
    0,
    Math.min(1, reader.scrollTop / Math.max(1, reader.scrollHeight - reader.clientHeight)),
  )
  readBar.style.transform = 'scaleX(' + f + ')'
  el('read-percent').textContent = Math.round(f * 100) + tr('% read', '% 읽음')
}
reader.addEventListener('scroll', readerProgress, { passive: true })
const readerSize = new ResizeObserver(readerProgress)
readerSize.observe(reader)
readerSize.observe(reader.querySelector('article'))

// A tab changes only the illustrated research example. None of these examples requests a payment.
function initProtocolExamples() {
  const tablist = document.querySelector('.protocol-list')
  const tabs = [...tablist.querySelectorAll('[role="tab"]')]
  const compact = matchMedia('(max-width:880px)')
  const orientation = () =>
    tablist.setAttribute('aria-orientation', compact.matches ? 'horizontal' : 'vertical')
  orientation()
  compact.addEventListener('change', orientation)
  function show(index) {
    tabs.forEach((button, i) => {
      const current = i === index
      button.setAttribute('aria-selected', String(current))
      button.tabIndex = current ? 0 : -1
      el(button.getAttribute('aria-controls')).hidden = !current
    })
  }
  const fromHash = () => {
    const index = ['#x402', '#report', '#subscription'].indexOf(location.hash)
    if (index >= 0) show(index)
  }
  fromHash()
  window.addEventListener('hashchange', fromHash)
  tabs.forEach((tab, i) => {
    tab.onclick = () => show(i)
    tab.onkeydown = (e) => {
      const next = compact.matches ? 'ArrowRight' : 'ArrowDown'
      const previous = compact.matches ? 'ArrowLeft' : 'ArrowUp'
      const key = e.key
      if (![next, previous, 'Home', 'End'].includes(key)) return
      e.preventDefault()
      const j =
        key === 'Home'
          ? 0
          : key === 'End'
            ? tabs.length - 1
            : (i + tabs.length + (key === next ? 1 : -1)) % tabs.length
      show(j)
      tabs[j].focus({ preventScroll: true })
    }
  })
}
initProtocolExamples()

languageUpdates.push(() => {
  render()
  calculate()
  // Text reflow is not an intentional scroll through the simulated article.
  last = reader.scrollTop
  readerProgress()
})
el('print-profile').addEventListener('click', () => {
  document.body.classList.add('print-brief')
  window.print()
})
window.addEventListener('afterprint', () => document.body.classList.remove('print-brief'))
