import { Fragment, useLayoutEffect, useRef } from 'react'
import { familyCopy, type FamiliesCopy } from '../../config/wedding'

export { familyCopy, type FamiliesCopy }
type Props = { first: string; second: string; copy: FamiliesCopy }

function renderNames(text: string) {
  const parts = text.split('&')
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <span className="fm-amp inline text-[#F6CD85]">&amp;</span>}
      {part}
    </Fragment>
  ))
}

export default function Families({ first, second, copy }: Props) {
  const section = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = section.current!
    const rows = el.querySelectorAll<HTMLElement>('.fm-name')
    let alive = true
    const fit = () => {
      if (!alive || !el.clientWidth) return
      for (const row of rows) {
        row.style.removeProperty('font-size')
        const size = parseFloat(getComputedStyle(row).fontSize)
        if (row.scrollWidth > row.clientWidth) {
          // Keep each pair on one line; shrink long names cleanly if needed.
          row.style.fontSize = Math.max(size * .72, size * row.clientWidth / row.scrollWidth * .98) + 'px'
        }
      }
    }
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    fit()
    void document.fonts.ready.then(fit)
    return () => { alive = false; ro.disconnect() }
  }, [first, second, copy])

  return (
    <section ref={section} className="fm-screen absolute inset-0 w-full text-center text-[#FFF0D2] outline-none" aria-label={copy.title} tabIndex={-1}>
      <div className="fm-stack absolute inset-0 box-border flex flex-col items-center justify-start">
        <h2 className="fm-row fm-heading box-border w-full tracking-normal text-[#FFF0D2] opacity-0 will-change-[transform,opacity,filter]">{copy.title}</h2>
        <p className="fm-row fm-invitation box-border w-full text-[#FFF0D2]">
          {copy.invitation.map((line, i) => <span key={i} className="block opacity-0 will-change-[transform,opacity,filter]">{line} </span>)}
        </p>
        <div className="fm-row fm-group box-border flex w-full flex-col items-center">
          <h3 className="fm-label m-0 uppercase text-[#F6CD85] opacity-0 will-change-[transform,opacity,letter-spacing]">{copy.parentLabel(first)}</h3>
          <p className="fm-name m-0 box-border w-full whitespace-nowrap px-[0.15em] tracking-normal text-[#FFF0D2] opacity-0 will-change-[clip-path,opacity]">{renderNames(copy.firstParents)}</p>
        </div>
        <div className="fm-row fm-rule box-border flex w-full items-center justify-center" aria-hidden="true"><i className="aspect-square shrink-0 rotate-45 bg-[#F6CD85] opacity-0 will-change-[transform,opacity]" /></div>
        <div className="fm-row fm-group box-border flex w-full flex-col items-center">
          <h3 className="fm-label m-0 uppercase text-[#F6CD85] opacity-0 will-change-[transform,opacity,letter-spacing]">{copy.parentLabel(second)}</h3>
          <p className="fm-name m-0 box-border w-full whitespace-nowrap px-[0.15em] tracking-normal text-[#FFF0D2] opacity-0 will-change-[clip-path,opacity]">{renderNames(copy.secondParents)}</p>
        </div>
      </div>
    </section>
  )
}
