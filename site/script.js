// Brings the two pictures to life under a mouse or keyboard focus.
// The page works without it: the still versions are in index.html.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  acht(document.querySelector('.acht'))
  patch(document.querySelector('.patch'))
}

// The eight counts up like the message counter in Acht, and tips over when full.
function acht(panel) {
  const svg = panel.querySelector('svg')
  const parts = [...svg.querySelectorAll('circle')]
  const start = svg.querySelectorAll('.on').length
  let count = start
  let timer

  const show = (n) => {
    count = n
    parts.forEach((part, i) => part.classList.toggle('on', i < n))
    svg.classList.toggle('full', n === parts.length)
  }
  const step = () => show((count % parts.length) + 1)
  const play = () => {
    clearInterval(timer)
    step()
    timer = setInterval(step, 450)
  }
  const stop = () => {
    clearInterval(timer)
    show(start)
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
