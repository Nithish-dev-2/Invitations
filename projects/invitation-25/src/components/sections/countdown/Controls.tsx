import { motion } from 'framer-motion'
import { useId, useRef, useState } from 'react'
import { copy, wedding } from './content'
import music from '../../../assets/audio/wedding-theme.mp3'

export function Sound({ reduced }: { reduced: boolean }) {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  async function toggle() {
    const node = audio.current!
    if (!node.paused) return node.pause()
    setError(false)
    node.volume = 0.45
    try { await node.play() } catch { setError(true) }
  }
  return <>
    <audio ref={audio} src={music} loop preload="none" onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)} onError={() => setError(true)} />
    <motion.button type="button" aria-label={playing ? copy.pause : copy.music}
      aria-pressed={playing} onClick={toggle} whileTap={reduced ? undefined : { scale: .94 }}
      className="grid place-items-center rounded-full cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#8c0b20] focus-visible:outline-offset-[3px] absolute right-[3.65%] bottom-[max(5.3cqw,env(safe-area-inset-bottom))] w-[clamp(30px,9.9cqw,65px)] aspect-square z-[4] text-[#8c0b20] bg-[linear-gradient(140deg,#ffffef,#ffe3c3)] border-[max(1px,0.18cqw)] border-solid border-[#fffbde] shadow-[0_0.5cqw_1cqw_#6d2b1352,0_0.2cqw_0.2cqw_#ad6c18] before:content-[''] before:absolute before:min-w-[44px] before:min-h-[44px] before:w-full before:h-full">
      <svg viewBox="0 0 32 32" className="w-[48%]" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.15" strokeLinejoin="round" strokeLinecap="round">
        {playing ? <path d="M11 7v18M21 7v18" strokeWidth="4" /> :
          <><path d="M11 24V7L26 3v17" /><ellipse cx="7" cy="24" rx="4" ry="3.5" />
            <ellipse cx="22" cy="20" rx="4" ry="3.5" /></>}
      </svg>
    </motion.button>
    {error && <span className="absolute bottom-[19%] right-[4%] bg-[#fff5e1] rounded-[12px] px-[9px] py-[6px] text-[#721527]" role="status">{copy.musicError}</span>}
  </>
}

export function Blessing({ reduced, onBlessing }: { reduced: boolean; onBlessing?: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const textarea = useRef<HTMLTextAreaElement>(null)
  const [message, setMessage] = useState(copy.initialWish)
  const [feedback, setFeedback] = useState('')
  const heading = useId()
  function open() {
    if (onBlessing) return onBlessing()
    setFeedback('')
    dialog.current?.showModal()
  }
  async function share() {
    try { await navigator.share({ title: copy.shareTitle, text: message.trim() }) }
    catch (error) {
      if ((error as Error).name !== 'AbortError') setFeedback(copy.shareFailed)
    }
  }
  async function copyText() {
    try {
      await navigator.clipboard.writeText(message.trim())
      setFeedback(copy.copied)
    } catch {
      textarea.current?.focus()
      textarea.current?.select()
      setFeedback(copy.copyManual)
    }
  }
  return <>
    <div className="fc-action w-[65.1%] focus-within:!opacity-100 focus-within:!transform-none [&:focus-within_button]:bg-[#fff9ee]">
      <motion.button
        className="flex items-center justify-center w-full h-[11.68cqw] relative rounded-full border-[max(1px,0.22cqw)] border-solid border-[#b8873f] gap-[2.36cqw] bg-[linear-gradient(140deg,#fffaf0e8,#fff4e3dd)] shadow-[inset_0_0_0.25cqw_#fff,0.1cqw_0.7cqw_1.1cqw_#88332326] font-semibold text-[#831228] text-[3.77cqw] tracking-[0.123em] leading-none uppercase whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#8c0b20] focus-visible:outline-offset-[3px] before:content-[''] before:absolute before:min-w-[44px] before:min-h-[44px] before:w-full before:h-full [&>span]:relative"
        type="button"
        onClick={open} whileHover={reduced ? undefined : { scale: 1.025 }}
        whileTap={reduced ? undefined : { scale: .97 }} aria-haspopup={onBlessing ? undefined : 'dialog'}>
        <i className="absolute inset-0 overflow-hidden rounded-[inherit] pointer-events-none" aria-hidden="true">
          <i className="fc-shine absolute inset-0 -translate-x-[105%] bg-[linear-gradient(110deg,transparent_32%,#ffdf8b40_44%,#fff_49%,transparent_62%)]" />
        </i>
        <svg className="fc-heart w-[5.54cqw] text-[#b77c25] relative" viewBox="0 0 48 48" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="2.3">
          <path d="M24 42C20 38 3 26 3 15C3 4 17 0 24 12C32 0 45 4 45 15C45 26 27 40 24 42Z" />
        </svg>
        <span>{copy.bless}</span>
      </motion.button>
    </div>
    {!onBlessing && <dialog ref={dialog}
      className="m-auto max-h-dvh w-[min(89vw,390px)] max-w-full rounded-[23px] p-0 text-[#63341c] bg-[linear-gradient(155deg,#fff9ea,#ffe2dd)] border border-[#d6a46a] shadow-[0_22px_80px_#49222055] text-center backdrop:bg-[#42152361] backdrop:backdrop-blur-[4px]"
      aria-labelledby={heading}
      onClick={e => { if (e.currentTarget === e.target) dialog.current?.close() }}>
      <div className="px-[22px] pt-[34px] pb-[26px]">
        <button type="button" aria-label={copy.close}
          className="absolute right-[4px] top-[4px] w-[42px] h-[42px] text-[#8c0b20] text-[28px] cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#8c0b20] focus-visible:outline-offset-[3px]"
          onClick={() => dialog.current?.close()}>×</button>
        <h3 id={heading} className="font-['FC_Script',cursive] font-normal text-[clamp(33px,9vw,45px)] leading-[1.38] text-[#8c0b20] m-0">{copy.bless}</h3>
        <p className="text-[20px] italic mb-[24px]">{wedding.couple}</p>
        <label className="block text-left text-[#8c0b20] text-[18px]">{copy.message}
          <textarea ref={textarea} rows={4} value={message} placeholder={copy.placeholder}
            className="block w-full font-['FC_Garamond',Georgia,serif] text-[18px] leading-[1.3] text-[#412515] resize-y mt-[7px] mb-[18px] bg-[#fff8ec] px-[14px] py-[12px] border border-[#cb9e63] rounded-[14px] focus-visible:outline-2 focus-visible:outline-[#8c0b20] focus-visible:outline-offset-[3px]"
            onChange={e => { setMessage(e.target.value); setFeedback('') }} />
        </label>
        <div className="flex gap-[10px] justify-center flex-wrap [&_button]:px-[17px] [&_button]:py-[12px] [&_button]:rounded-full [&_button]:bg-[#8c0b20] [&_button]:text-[#fff7ec] [&_button]:min-h-[44px] [&_button]:text-[17px] [&_button]:cursor-pointer [&_button:disabled]:opacity-55 [&_button:disabled]:cursor-default">
          <button type="button" disabled={!message.trim()} onClick={copyText}>{copy.copy}</button>
          {typeof navigator.share === 'function' &&
            <button type="button" disabled={!message.trim()} onClick={share}>{copy.share}</button>}
        </div>
        <small className="hidden [&:not(:empty)]:block text-[16px] leading-[1.2] mt-[14px]" role="status">{feedback}</small>
      </div>
    </dialog>}
  </>
}
