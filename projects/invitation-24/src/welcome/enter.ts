import { gsap } from 'gsap'

// A single scalar from 0 to 1 drives the doorway zoom & courtyard framing.
// As soon as the visitor reaches the Welcome background inside the doorway (p >= 0.30),
// the doorway smoothly finishes opening and the full creative typography reveal plays
// automatically — no extra scrolling required to read Welcome.
const ease = (a: number, b: number, p: number) => {
  const u = Math.min(1, Math.max(0, (p - a) / (b - a)))
  return u * u * (3 - 2 * u)
}
export function entrance(stage: HTMLElement) {
  const select = (selector: string) => stage.querySelector<HTMLElement>(selector)!
  const portal = select('.cw-portal'),
    exterior = select('.cw-exterior')
  const art = select('.cw-art'),
    branch = select('.cw-blossom'),
    bowl = select('.cw-vessel'),
    petal = select('.cw-petal')

  const greetingInk = portal.querySelector<HTMLElement>('.cw-greeting .cw-ink-sweep')
  const emblem = portal.querySelector<HTMLElement>('.cw-emblem')
  const leadLines = [...portal.querySelectorAll<HTMLElement>('.cw-lead .cw-line-inner')]
  const msgLines = [...portal.querySelectorAll<HTMLElement>('.cw-message .cw-line-inner')]
  const signoff = portal.querySelector<HTMLElement>('.cw-signoff')
  const nameLeft = portal.querySelector<HTMLElement>('.cw-name-l')
  const nameAmp = portal.querySelector<HTMLElement>('.cw-name-amp')
  const nameRight = portal.querySelector<HTMLElement>('.cw-name-r')

  const resetHidden = () => {
    if (greetingInk) {
      gsap.set(greetingInk, {
        opacity: 0,
        y: 12,
        rotation: -1.6,
        filter: 'blur(5px)',
        clipPath: 'inset(-22% 106% -26% -8%)',
      })
    }
    if (emblem) {
      gsap.set(emblem, {
        opacity: 0,
        scale: 0.36,
        rotation: -18,
        xPercent: -50,
        yPercent: -50,
        filter: 'brightness(1.65)',
      })
    }
    if (leadLines.length) gsap.set(leadLines, { opacity: 0, yPercent: 112 })
    if (msgLines.length) gsap.set(msgLines, { opacity: 0, yPercent: 112 })
    if (signoff) {
      gsap.set(signoff, {
        opacity: 0,
        y: 8,
        yPercent: -50,
        letterSpacing: '0.58em',
        textIndent: '0.58em',
      })
    }
    if (nameLeft) {
      gsap.set(nameLeft, {
        opacity: 0,
        x: -18,
        y: 10,
        rotation: -1.8,
        filter: 'blur(4px)',
        clipPath: 'inset(-24% 104% -24% -10%)',
      })
    }
    if (nameAmp) {
      gsap.set(nameAmp, {
        opacity: 0,
        scale: 0.38,
        rotation: -16,
        filter: 'brightness(1.6)',
      })
    }
    if (nameRight) {
      gsap.set(nameRight, {
        opacity: 0,
        x: 18,
        y: 10,
        rotation: 1.8,
        filter: 'blur(4px)',
        clipPath: 'inset(-24% -10% -24% 104%)',
      })
    }
  }

  const buildRevealTimeline = () => {
    const tl = gsap.timeline({ paused: true })
    if (greetingInk) {
      tl.to(
        greetingInk,
        {
          opacity: 1,
          y: 0,
          rotation: 0,
          filter: 'blur(0px)',
          clipPath: 'inset(-22% -8% -26% -8%)',
          duration: 0.72,
          ease: 'power3.out',
        },
        0,
      )
    }
    if (emblem) {
      tl.to(
        emblem,
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          filter: 'brightness(1)',
          duration: 0.54,
          ease: 'back.out(1.6)',
        },
        0.24,
      )
    }
    if (leadLines.length) {
      tl.to(
        leadLines,
        {
          opacity: 1,
          yPercent: 0,
          duration: 0.54,
          stagger: 0.11,
          ease: 'power3.out',
        },
        0.38,
      )
    }
    if (msgLines.length) {
      tl.to(
        msgLines,
        {
          opacity: 1,
          yPercent: 0,
          duration: 0.5,
          stagger: 0.09,
          ease: 'power3.out',
        },
        0.66,
      )
    }
    if (signoff) {
      tl.to(
        signoff,
        {
          opacity: 1,
          y: 0,
          letterSpacing: '0.29em',
          textIndent: '0.29em',
          duration: 0.52,
          ease: 'power2.out',
        },
        1.12,
      )
    }
    if (nameLeft) {
      tl.to(
        nameLeft,
        {
          opacity: 1,
          x: 0,
          y: 0,
          rotation: 0,
          filter: 'blur(0px)',
          clipPath: 'inset(-24% -10% -24% -10%)',
          duration: 0.6,
          ease: 'power3.out',
        },
        1.26,
      )
    }
    if (nameAmp) {
      tl.to(
        nameAmp,
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          filter: 'brightness(1)',
          duration: 0.46,
          ease: 'back.out(1.75)',
        },
        1.4,
      )
    }
    if (nameRight) {
      tl.to(
        nameRight,
        {
          opacity: 1,
          x: 0,
          y: 0,
          rotation: 0,
          filter: 'blur(0px)',
          clipPath: 'inset(-24% -10% -24% -10%)',
          duration: 0.6,
          ease: 'power3.out',
        },
        1.32,
      )
    }
    return tl
  }

  resetHidden()
  const revealTl = buildRevealTimeline()
  const openProxy = { v: 0 }
  let openTween: gsap.core.Tween | null = null
  let revealed = false
  let lastScrollP = 0
  let lastPlateW = 1

  const renderFrame = (ep: number, plateWidth: number) => {
    const progress = ease(0.018, 0.59, ep)
    const scale = Math.exp(2.64 * progress)
    const centerY = 59.3 - 9.3 * progress
    const halfWidth = 4.37 * plateWidth * scale,
      halfHeight = 6.14 * scale
    const top = Math.max(0, centerY - halfHeight)
    const side = Math.max(0, 50 - halfWidth)
    const bottom = Math.max(0, 100 - centerY - halfHeight)
    exterior.style.visibility = side + top + bottom === 0 ? 'hidden' : 'visible'
    exterior.style.transform =
      progress === 0 ? 'none' : 'translate3d(0,' + (centerY - 59.3) + '%,0) scale(' + scale + ')'
    portal.style.clipPath =
      side + top + bottom === 0
        ? 'none'
        : 'inset(' + top + '% ' + side + '% ' + bottom + '% ' + side + '%)'
    portal.style.opacity = String(ease(0.21, 0.355, ep))
    portal.style.visibility = ep <= 0.21 ? 'hidden' : 'visible'
    const settle = ease(0.24, 0.625, ep)
    art.style.transform = 'scale(' + (1.19 - 0.19 * settle) + ')'
    if (branch) branch.style.translate = -9 * (1 - settle) + '% 0'
    if (bowl)
      bowl.style.transform =
        'translateY(' + (1 - settle) * 34 + '%) scale(' + (1.18 - 0.18 * settle) + ')'
    if (petal) {
      const path = ease(0.4, 0.9, ep)
      petal.style.transform =
        'translate3d(' +
        -3 * Math.sin(path * 6) +
        'cqw,' +
        (-42 + 74 * path) +
        'cqh,0) rotate(' +
        (path * 213 - 34) +
        'deg)'
      petal.style.opacity = String(0.82 * ease(0.41, 0.48, ep) * (1 - ease(0.76, 0.89, ep)))
    }
  }

  let prior = -1,
    priorWidth = -1
  const set = function (p: number, plateWidth: number) {
    if (p === prior && plateWidth === priorWidth) return
    const isInitialPaint = prior === -1
    prior = p
    priorWidth = plateWidth
    lastScrollP = p
    lastPlateW = plateWidth

    // Trigger automatic doorway completion + creative text reveal the moment Welcome bg appears
    if (p >= 0.3 && !revealed) {
      revealed = true
      openTween?.kill()
      if (isInitialPaint && p >= 0.9) {
        openProxy.v = p
        renderFrame(p, plateWidth)
        revealTl.progress(1)
        return
      }
      openProxy.v = p
      if (p < 0.64) {
        openTween = gsap.to(openProxy, {
          v: 0.64,
          duration: 0.72,
          ease: 'power2.out',
          onUpdate: () => {
            if (!revealed) return
            renderFrame(Math.max(lastScrollP, openProxy.v), lastPlateW)
          },
          onComplete: () => {
            openTween = null
          },
        })
      }
      revealTl.restart()
    } else if (p < 0.22 && revealed) {
      // User scrolled cleanly back out to the temple pond — reset for smooth replay
      revealed = false
      openTween?.kill()
      openTween = null
      openProxy.v = p
      revealTl.pause(0)
      resetHidden()
      renderFrame(p, plateWidth)
      return
    }

    const ep = revealed ? Math.max(p, openProxy.v) : p
    renderFrame(ep, plateWidth)
  }

  set.dispose = () => {
    openTween?.kill()
    openTween = null
    revealTl.kill()
  }

  return set
}
