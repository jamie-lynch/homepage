// Brings the pictures to life under a mouse or keyboard focus.
// The page works without it: the still versions are in index.html.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  acht(document.querySelector('.acht'))
  patch(document.querySelector('.patch'))
  touchline(document.querySelector('.touchline'))
}

// The eight counts up like the message counter in Acht, and tips over when full.
function acht(panel) {
  const svg = panel.querySelector('svg')
  const parts = [...svg.querySelectorAll('circle')]
  const start = svg.querySelectorAll('.on').length
  let count = start

  const show = (n) => {
    count = n
    parts.forEach((part, i) => part.classList.toggle('on', i < n))
    svg.classList.toggle('full', n === parts.length)
  }
  const step = () => show((count % parts.length) + 1)
  whileActive(panel, step, 450, () => show(start))
}

// Moving across the panel works like Patch's filter: rounder left, sharper right.
function patch(panel) {
  const wave = panel.querySelector('.wave')
  const still = wave.getAttribute('d')

  panel.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return
    const box = panel.getBoundingClientRect()
    wave.setAttribute('d', saw(1.2 * 25 ** ((e.clientX - box.left) / box.width)))
  })
  panel.addEventListener('pointerleave', () => wave.setAttribute('d', still))
}

// A saw wave built from sine waves, with those above the cutoff turned down.
function saw(cutoff) {
  const points = []
  for (let x = 0; x <= 400; x += 1) {
    let y = 0
    for (let n = 1; n <= 40; n++) {
      const level = (n % 2 ? 1 : -1) / n / (1 + (n / cutoff) ** 4)
      y += level * Math.sin((n * x * Math.PI * 6) / 400)
    }
    points.push(`${x} ${(100 - y * 42).toFixed(1)}`)
  }
  return 'M' + points.join('L')
}

// The match clock runs, and the scores go up as it passes each entry.
function touchline(panel) {
  const clock = panel.querySelector('.clock')
  const scores = [...panel.querySelectorAll('.score')]
  const start = 23 * 60 + 42
  const end = start + 180
  // Seconds after the start, then the score: a try, its conversion, a penalty.
  const log = [
    [0, 12, 10],
    [30, 12, 15],
    [75, 12, 17],
    [135, 15, 17],
  ]
  let now = start

  const show = (t) => {
    now = t
    clock.textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`
    const [, home, away] = log.findLast(([after]) => t - start >= after)
    scores[0].textContent = home
    scores[1].textContent = away
  }
  whileActive(panel, () => show(now < end ? now + 3 : start), 100, () => show(start))
}

// Repeats a step while the panel has the mouse over it or keyboard focus.
function whileActive(panel, step, ms, reset) {
  let timer
  const play = () => {
    clearInterval(timer)
    step()
    timer = setInterval(step, ms)
  }
  const stop = () => {
    clearInterval(timer)
    reset()
  }

  panel.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') play()
  })
  panel.addEventListener('pointerleave', stop)
  panel.addEventListener('focus', () => {
    if (panel.matches(':focus-visible')) play()
  })
  panel.addEventListener('blur', stop)
}
