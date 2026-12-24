import { message } from './celebration'
import { Artwork, Lotus, useReveal } from './SectionArt'

export function WarmWelcome() {
  const root = useReveal()
  return (
    <section id="warm-welcome" ref={root} tabIndex={-1} aria-labelledby="warm-heading"
      className="relative isolate h-full min-h-[177.78cqw] overflow-hidden bg-[#52230f] text-center font-script text-[#fff0cf] outline-none [text-shadow:0_1px_4px_#41170255]">
      <Artwork />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-[5] h-[7%] bg-[linear-gradient(to_bottom,rgba(110,67,36,0.88)_0%,rgba(110,67,36,0.36)_32%,rgba(110,67,36,0.1)_66%,rgba(110,67,36,0)_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-[7%] bg-[linear-gradient(to_top,rgba(110,54,19,0.88)_0%,rgba(110,54,19,0.36)_32%,rgba(110,54,19,0.1)_66%,rgba(110,54,19,0)_100%)]" />
      <div className="absolute inset-x-[14%] bottom-[27%] top-[9%] flex flex-col items-center justify-center gap-[min(4.2cqw,2.1dvh)] text-center">
        <div className="flex flex-col items-center">
          <p data-reveal="0" data-anim="fade" className="font-roman text-[2.75cqw] font-medium uppercase leading-none tracking-[.23em] text-[#f4c270]">
            {message.eyebrow}
          </p>
          <h2 id="warm-heading" data-reveal=".12" data-anim="title" className="mt-[min(2.4cqw,1.2dvh)] whitespace-nowrap text-[10.8cqw] font-semibold leading-[1.04] tracking-[-.02em]">
            {message.title}
          </h2>
        </div>

        <Lotus />

        <p className="text-[4.95cqw] italic leading-[1.34]">
          {message.thought.map((line, i) => (
            <span className="block" key={line} data-reveal={(0.34 + i * 0.1).toFixed(2)} data-anim="soft">{line}</span>
          ))}
        </p>

        <p className="text-[4.6cqw] italic leading-[1.34] text-[#fce7bc]">
          {message.heart.map((line, i) => (
            <span className="block" key={line} data-reveal={(0.66 + i * 0.1).toFixed(2)} data-anim="fade">{line}</span>
          ))}
        </p>

        <div aria-hidden="true" className="flex items-center justify-center gap-[2cqw] text-[#efbc6b]">
          <span data-draw=".90" data-origin="right center" className="h-px w-[11cqw] bg-[linear-gradient(90deg,transparent,currentColor)]" />
          <span data-pop=".82" className="size-[1.4cqw] rotate-45 bg-current"/>
          <span data-draw=".90" data-origin="left center" className="h-px w-[11cqw] bg-[linear-gradient(270deg,transparent,currentColor)]"/>
        </div>

        <p className="text-[4.95cqw] font-medium leading-[1.3]">
          <strong data-reveal=".96" data-anim="soft" className="mb-[min(1.4cqw,0.7dvh)] block text-[5.85cqw] font-semibold text-[#fff4dc]">{message.invite[0]}</strong>
          {message.invite.slice(1).map((line, i) => (
            <span key={line} data-reveal={(1.06 + i * 0.09).toFixed(2)} data-anim="fade" className="block">{line}</span>
          ))}
        </p>

        <p data-reveal="1.36" data-anim="wipe-c" className="mt-[min(1cqw,0.4dvh)] text-[4.75cqw] italic leading-[1.32] text-[#f4c270]">
          {message.blessing[0]}<br />{message.blessing[1]}
        </p>
      </div>
    </section>
  )
}
